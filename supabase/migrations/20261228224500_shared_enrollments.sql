create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  status text not null default 'active' check (status in ('active', 'pending', 'locked'))
);

create table if not exists public.shared_courses (
  course_id integer primary key,
  code text not null,
  title text not null,
  is_open boolean not null default false,
  student_count integer not null default 0 check (student_count >= 0)
);

create table if not exists public.course_instructors (
  course_id integer not null references public.shared_courses (course_id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  primary key (course_id, user_id)
);

create table if not exists public.enrollment_requests (
  id bigint generated always as identity primary key,
  course_id integer not null references public.shared_courses (course_id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles (id),
  rejection_reason text not null default '',
  unique (course_id, student_id),
  check (
    (status = 'pending' and reviewed_at is null and reviewed_by is null)
    or (status <> 'pending' and reviewed_at is not null and reviewed_by is not null)
  ),
  check (char_length(rejection_reason) <= 240)
);

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create or replace function public.sync_profile_from_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1))
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = excluded.full_name;
  return new;
end;
$$;

drop trigger if exists sync_profile_after_auth_insert on auth.users;
create trigger sync_profile_after_auth_insert
after insert on auth.users
for each row execute function public.sync_profile_from_auth_user();

drop trigger if exists sync_profile_after_auth_update on auth.users;
create trigger sync_profile_after_auth_update
after update of email, raw_user_meta_data on auth.users
for each row execute function public.sync_profile_from_auth_user();

insert into public.profiles (id, email, full_name)
select
  u.id,
  u.email,
  coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), split_part(u.email, '@', 1))
from auth.users u
where u.email is not null
on conflict (id) do update
set email = excluded.email,
    full_name = excluded.full_name;

create or replace function private.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
      and p.status = 'active'
  );
$$;

create or replace function private.is_enrollment_manager(p_course_id integer)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.status = 'active'
      and (
        p.role = 'admin'
        or (
          p.role = 'teacher'
          and exists (
            select 1
            from public.course_instructors ci
            where ci.course_id = p_course_id
              and ci.user_id = p.id
          )
        )
      )
  );
$$;

create or replace function private.can_view_profile(p_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_profile_id = auth.uid()
    or private.is_active_admin()
    or exists (
      select 1
      from public.enrollment_requests er
      where er.student_id = p_profile_id
        and private.is_enrollment_manager(er.course_id)
    );
$$;

create or replace function public.get_my_managed_course_ids()
returns table (course_id integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if private.is_active_admin() then
    return query select c.course_id from public.shared_courses c order by c.course_id;
  elsif exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'teacher'
      and p.status = 'active'
  ) then
    return query
      select ci.course_id
      from public.course_instructors ci
      where ci.user_id = auth.uid()
      order by ci.course_id;
  else
    raise exception 'Only active instructors and admins can view managed courses';
  end if;
end;
$$;

create or replace function public.request_course_enrollment(p_course_id integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile public.profiles%rowtype;
  v_request public.enrollment_requests%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in before requesting enrollment';
  end if;

  select * into v_profile
  from public.profiles p
  where p.id = auth.uid();

  if not found or v_profile.role <> 'student' or v_profile.status <> 'active' then
    raise exception 'An active student account is required';
  end if;

  if not exists (
    select 1 from public.shared_courses c
    where c.course_id = p_course_id and c.is_open
  ) then
    raise exception 'This course is not open for enrollment';
  end if;

  insert into public.enrollment_requests as existing_request (course_id, student_id)
  values (p_course_id, auth.uid())
  on conflict (course_id, student_id) do update
    set status = 'pending',
        requested_at = now(),
        reviewed_at = null,
        reviewed_by = null,
        rejection_reason = ''
    where existing_request.status = 'rejected'
  returning * into v_request;

  if not found then
    raise exception 'An enrollment request is already pending or approved';
  end if;

  return to_jsonb(v_request);
end;
$$;

create or replace function public.review_course_enrollment(
  p_enrollment_id bigint,
  p_decision text,
  p_reason text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_request public.enrollment_requests%rowtype;
  v_student public.profiles%rowtype;
begin
  if p_decision is null or p_decision not in ('approve', 'reject') then
    raise exception 'Invalid enrollment decision';
  end if;

  if char_length(coalesce(p_reason, '')) > 240 then
    raise exception 'Rejection reason cannot exceed 240 characters';
  end if;

  select * into v_request
  from public.enrollment_requests er
  where er.id = p_enrollment_id
  for update;

  if not found or v_request.status <> 'pending' then
    raise exception 'This request does not exist or has already been reviewed';
  end if;

  if not private.is_enrollment_manager(v_request.course_id) then
    raise exception 'You cannot review requests for this course';
  end if;

  select * into v_student
  from public.profiles p
  where p.id = v_request.student_id;

  if not found or v_student.role <> 'student' or v_student.status <> 'active' then
    raise exception 'The student account is not active';
  end if;

  update public.enrollment_requests er
  set status = case when p_decision = 'approve' then 'approved' else 'rejected' end,
      reviewed_at = now(),
      reviewed_by = auth.uid(),
      rejection_reason = case when p_decision = 'reject' then btrim(coalesce(p_reason, '')) else '' end
  where er.id = p_enrollment_id
  returning * into v_request;

  if p_decision = 'approve' then
    update public.shared_courses c
    set student_count = c.student_count + 1
    where c.course_id = v_request.course_id;
  end if;

  return to_jsonb(v_request);
end;
$$;

alter table public.profiles enable row level security;
alter table public.shared_courses enable row level security;
alter table public.course_instructors enable row level security;
alter table public.enrollment_requests enable row level security;

drop policy if exists "profiles are visible to their owner and course staff" on public.profiles;
create policy "profiles are visible to their owner and course staff"
on public.profiles for select to authenticated
using (private.can_view_profile(id));

drop policy if exists "course catalog is readable" on public.shared_courses;
create policy "course catalog is readable"
on public.shared_courses for select to anon, authenticated
using (true);

drop policy if exists "instructors can read their assignments" on public.course_instructors;
create policy "instructors can read their assignments"
on public.course_instructors for select to authenticated
using (user_id = auth.uid() or private.is_active_admin());

drop policy if exists "students and assigned staff can read enrollment requests" on public.enrollment_requests;
create policy "students and assigned staff can read enrollment requests"
on public.enrollment_requests for select to authenticated
using (student_id = auth.uid() or private.is_enrollment_manager(course_id));

grant select on public.profiles to authenticated;
grant select on public.shared_courses to anon, authenticated;
grant select on public.course_instructors to authenticated;
grant select on public.enrollment_requests to authenticated;
grant usage, select on sequence public.enrollment_requests_id_seq to authenticated;

revoke all on function public.sync_profile_from_auth_user() from public, anon, authenticated;
revoke all on function private.is_active_admin() from public, anon, authenticated;
revoke all on function private.is_enrollment_manager(integer) from public, anon, authenticated;
revoke all on function private.can_view_profile(uuid) from public, anon, authenticated;
revoke all on function public.get_my_managed_course_ids() from public, anon;
revoke all on function public.request_course_enrollment(integer) from public, anon;
revoke all on function public.review_course_enrollment(bigint, text, text) from public, anon;

grant execute on function private.is_active_admin() to authenticated;
grant execute on function private.is_enrollment_manager(integer) to authenticated;
grant execute on function private.can_view_profile(uuid) to authenticated;
grant execute on function public.get_my_managed_course_ids() to authenticated;
grant execute on function public.request_course_enrollment(integer) to authenticated;
grant execute on function public.review_course_enrollment(bigint, text, text) to authenticated;

insert into public.shared_courses (course_id, code, title, is_open, student_count)
values
  (1, 'CSE122', 'Đại số tuyến tính', true, 42),
  (2, 'CSE223', 'Đại số tuyến tính nâng cao', false, 0),
  (3, 'GE102', 'Toán cao cấp B', false, 130)
on conflict (course_id) do update
set code = excluded.code,
    title = excluded.title,
    is_open = excluded.is_open;
