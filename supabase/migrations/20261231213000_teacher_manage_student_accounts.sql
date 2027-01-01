-- Let active instructors manage student accounts from class statistics.
-- Every query and mutation is scoped to student profiles in the database;
-- teachers cannot operate on another teacher or an administrator.
create or replace function public.get_managed_student_accounts()
returns table (
  id uuid,
  email text,
  full_name text,
  status text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.profiles actor
    where actor.id = (select auth.uid())
      and actor.status = 'active'
      and actor.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can manage student accounts.' using errcode = '42501';
  end if;

  return query
    select student.id, student.email, student.full_name, student.status, account.created_at
    from public.profiles student
    left join auth.users account on account.id = student.id
    where student.role = 'student'
      and not exists (
        select 1 from public.signup_review_requests request
        where request.user_id = student.id
          and request.requested_role = 'teacher'
      )
    order by account.created_at desc nulls last, student.full_name, student.email;
end;
$$;

create or replace function public.manage_student_account_status(
  p_user_id uuid,
  p_status text
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  student public.profiles%rowtype;
begin
  if not exists (
    select 1 from public.profiles actor
    where actor.id = (select auth.uid())
      and actor.status = 'active'
      and actor.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can manage student accounts.' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('active', 'locked') then
    raise exception 'Only active and locked statuses are supported.' using errcode = '22023';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot change your own account here.' using errcode = '42501';
  end if;

  select profile.* into student
  from public.profiles profile
  where profile.id = p_user_id and profile.role = 'student'
    and not exists (
      select 1 from public.signup_review_requests request
      where request.user_id = profile.id
        and request.requested_role = 'teacher'
    )
  for update;
  if not found then
    raise exception 'Student account was not found.' using errcode = 'P0002';
  end if;
  if student.status not in ('active', 'locked') then
    raise exception 'Only active or locked student accounts can be changed here.' using errcode = '22023';
  end if;

  update public.profiles
  set status = p_status
  where id = p_user_id
  returning * into student;
  return student;
end;
$$;

create or replace function public.update_student_account_name(
  p_user_id uuid,
  p_full_name text
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  student public.profiles%rowtype;
  cleaned_name text := btrim(coalesce(p_full_name, ''));
begin
  if not exists (
    select 1 from public.profiles actor
    where actor.id = (select auth.uid())
      and actor.status = 'active'
      and actor.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can manage student accounts.' using errcode = '42501';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot edit your own account here.' using errcode = '42501';
  end if;
  if char_length(cleaned_name) < 2 or char_length(cleaned_name) > 120 then
    raise exception 'Name must contain between 2 and 120 characters.' using errcode = '22023';
  end if;

  update public.profiles profile
  set full_name = cleaned_name
  where profile.id = p_user_id and profile.role = 'student'
    and not exists (
      select 1 from public.signup_review_requests request
      where request.user_id = profile.id
        and request.requested_role = 'teacher'
    )
  returning profile.* into student;
  if not found then
    raise exception 'Student account was not found.' using errcode = 'P0002';
  end if;
  update public.signup_review_requests
  set full_name = cleaned_name
  where user_id = p_user_id;
  return student;
end;
$$;

create or replace function public.delete_student_account(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.profiles actor
    where actor.id = (select auth.uid())
      and actor.status = 'active'
      and actor.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can manage student accounts.' using errcode = '42501';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot delete your own account here.' using errcode = '42501';
  end if;
  perform 1 from public.profiles profile
  where profile.id = p_user_id and profile.role = 'student'
    and not exists (
      select 1 from public.signup_review_requests request
      where request.user_id = profile.id
        and request.requested_role = 'teacher'
    )
  for update;
  if not found then
    raise exception 'Student account was not found.' using errcode = 'P0002';
  end if;

  -- Deleting the Auth user cascades to the student profile and its owned data.
  delete from auth.users where id = p_user_id;
end;
$$;

revoke all on function public.get_managed_student_accounts() from public, anon;
revoke all on function public.manage_student_account_status(uuid, text) from public, anon;
revoke all on function public.update_student_account_name(uuid, text) from public, anon;
revoke all on function public.delete_student_account(uuid) from public, anon;
grant execute on function public.get_managed_student_accounts() to authenticated;
grant execute on function public.manage_student_account_status(uuid, text) to authenticated;
grant execute on function public.update_student_account_name(uuid, text) to authenticated;
grant execute on function public.delete_student_account(uuid) to authenticated;
