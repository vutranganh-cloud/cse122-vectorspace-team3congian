-- Shared signup approval queue. Run this migration in the Supabase SQL editor.
create table if not exists public.signup_review_requests (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  requested_role text not null check (requested_role in ('student', 'teacher')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  review_note text not null default ''
);

alter table public.signup_review_requests enable row level security;
revoke all on public.signup_review_requests from anon, authenticated;
grant select on public.signup_review_requests to authenticated;

create or replace function public.is_active_signup_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
      and p.status = 'active'
  );
$$;

revoke all on function public.is_active_signup_admin() from public, anon;
grant execute on function public.is_active_signup_admin() to authenticated;

drop policy if exists "Active admins can read signup review requests" on public.signup_review_requests;
create policy "Active admins can read signup review requests"
  on public.signup_review_requests for select to authenticated
  using ((select public.is_active_signup_admin()));

create or replace function public.queue_shared_signup_for_review()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  signup_user auth.users%rowtype;
  role_value text;
begin
  select * into signup_user from auth.users where id = new.id;
  role_value := case
    when signup_user.raw_user_meta_data ->> 'requested_role' = 'teacher' then 'teacher'
    else 'student'
  end;

  if new.role = 'admin' then
    return new;
  end if;

  insert into public.signup_review_requests (user_id, email, full_name, requested_role)
  values (
    new.id,
    coalesce(new.email, signup_user.email, ''),
    coalesce(new.full_name, signup_user.raw_user_meta_data ->> 'full_name', ''),
    role_value
  )
  on conflict (user_id) do update set
    email = excluded.email,
    full_name = excluded.full_name,
    requested_role = excluded.requested_role;

  update public.profiles set status = 'pending' where id = new.id and role <> 'admin';
  return new;
end;
$$;

drop trigger if exists queue_shared_signup_for_review on public.profiles;
create trigger queue_shared_signup_for_review
  after insert on public.profiles
  for each row execute function public.queue_shared_signup_for_review();

-- Backfill recent registrations created before this migration, based on signup metadata.
-- Keep the one-time backfill narrow so established accounts are not moved back to pending.
insert into public.signup_review_requests (user_id, email, full_name, requested_role)
select p.id,
       coalesce(p.email, u.email, ''),
       coalesce(p.full_name, u.raw_user_meta_data ->> 'full_name', ''),
       case when u.raw_user_meta_data ->> 'requested_role' = 'teacher' then 'teacher' else 'student' end
from public.profiles p
join auth.users u on u.id = p.id
where p.role <> 'admin'
  and u.created_at >= now() - interval '7 days'
  and u.raw_user_meta_data ? 'requested_role'
on conflict (user_id) do nothing;

update public.profiles p
set status = 'pending'
from auth.users u
where u.id = p.id
  and p.role <> 'admin'
  and u.created_at >= now() - interval '7 days'
  and u.raw_user_meta_data ? 'requested_role'
  and exists (select 1 from public.signup_review_requests r where r.user_id = p.id and r.status = 'pending');

create or replace function public.admin_approve_signup(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_row public.signup_review_requests%rowtype;
begin
  if not public.is_active_signup_admin() then
    raise exception 'Chỉ quản trị viên đang hoạt động mới được duyệt tài khoản.' using errcode = '42501';
  end if;

  select * into request_row from public.signup_review_requests
  where user_id = p_user_id and status = 'pending' for update;
  if not found then raise exception 'Yêu cầu không tồn tại hoặc đã được xử lý.'; end if;

  update public.profiles set role = request_row.requested_role, status = 'active' where id = p_user_id;
  update public.signup_review_requests
  set status = 'approved', reviewed_at = now(), reviewed_by = (select auth.uid()), review_note = ''
  where user_id = p_user_id;
end;
$$;

create or replace function public.admin_reject_signup(p_user_id uuid, p_note text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_active_signup_admin() then
    raise exception 'Chỉ quản trị viên đang hoạt động mới được từ chối tài khoản.' using errcode = '42501';
  end if;

  update public.signup_review_requests
  set status = 'rejected', reviewed_at = now(), reviewed_by = (select auth.uid()),
      review_note = left(coalesce(p_note, ''), 500)
  where user_id = p_user_id and status = 'pending';
  if not found then raise exception 'Yêu cầu không tồn tại hoặc đã được xử lý.'; end if;

  update public.profiles set status = 'pending' where id = p_user_id and role <> 'admin';
end;
$$;

revoke all on function public.admin_approve_signup(uuid) from public, anon;
revoke all on function public.admin_reject_signup(uuid, text) from public, anon;
grant execute on function public.admin_approve_signup(uuid) to authenticated;
grant execute on function public.admin_reject_signup(uuid, text) to authenticated;
