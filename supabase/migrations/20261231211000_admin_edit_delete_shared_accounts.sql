-- Add safe administrator operations for shared Supabase profiles.
-- Keep historical records when an account is removed by clearing only the
-- deleted user's attribution fields. Student-owned requests/submissions still
-- follow their existing cascade rules.
alter table public.shared_teaching_content
  alter column updated_by drop not null;
alter table public.shared_teaching_content
  drop constraint if exists shared_teaching_content_updated_by_fkey;
alter table public.shared_teaching_content
  add constraint shared_teaching_content_updated_by_fkey
  foreign key (updated_by) references public.profiles(id) on delete set null;

alter table public.enrollment_requests
  drop constraint if exists enrollment_requests_reviewed_by_fkey;
alter table public.enrollment_requests
  add constraint enrollment_requests_reviewed_by_fkey
  foreign key (reviewed_by) references public.profiles(id) on delete set null;
do $$
declare
  check_row record;
begin
  for check_row in
    select conname from pg_constraint
    where conrelid = 'public.enrollment_requests'::regclass
      and contype = 'c'
      and position('REVIEWED_BY IS NOT NULL' in upper(pg_get_constraintdef(oid))) > 0
  loop
    execute format('alter table public.enrollment_requests drop constraint %I', check_row.conname);
  end loop;
end;
$$;
alter table public.enrollment_requests
  add constraint enrollment_requests_reviewed_state_check
  check (
    (status = 'pending' and reviewed_at is null and reviewed_by is null)
    or (status <> 'pending' and reviewed_at is not null)
  );

alter table public.shared_submissions
  drop constraint if exists shared_submissions_graded_by_fkey;
alter table public.shared_submissions
  add constraint shared_submissions_graded_by_fkey
  foreign key (graded_by) references public.profiles(id) on delete set null;
do $$
declare
  check_row record;
begin
  for check_row in
    select conname from pg_constraint
    where conrelid = 'public.shared_submissions'::regclass
      and contype = 'c'
      and position('GRADED_BY IS NOT NULL' in upper(pg_get_constraintdef(oid))) > 0
  loop
    execute format('alter table public.shared_submissions drop constraint %I', check_row.conname);
  end loop;
end;
$$;
alter table public.shared_submissions
  add constraint shared_submissions_grade_state_check
  check (
    (status = 'graded' and score is not null and graded_at is not null)
    or (status <> 'graded' and graded_at is null and graded_by is null)
  );

-- The earlier lock migration initially excluded other administrator profiles.
-- Allow managing them too, while always protecting the currently signed-in admin.
create or replace function public.admin_set_shared_account_status(
  p_user_id uuid,
  p_status text
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_profile public.profiles%rowtype;
begin
  if not public.is_active_signup_admin() then
    raise exception 'Only active administrators can change shared account status.' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('active', 'locked') then
    raise exception 'Only active and locked statuses are supported.' using errcode = '22023';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot lock or unlock your own account.' using errcode = '42501';
  end if;

  select * into target_profile
  from public.profiles
  where id = p_user_id
  for update;
  if not found then
    raise exception 'Shared account was not found.' using errcode = 'P0002';
  end if;
  if target_profile.status not in ('active', 'locked') then
    raise exception 'Only active or locked accounts can be changed here.' using errcode = '22023';
  end if;

  update public.profiles
  set status = p_status
  where id = p_user_id
  returning * into target_profile;
  return target_profile;
end;
$$;
revoke all on function public.admin_set_shared_account_status(uuid, text) from public, anon;
grant execute on function public.admin_set_shared_account_status(uuid, text) to authenticated;

create or replace function public.admin_update_shared_account(
  p_user_id uuid,
  p_full_name text,
  p_role text
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_profile public.profiles%rowtype;
  cleaned_name text := btrim(coalesce(p_full_name, ''));
begin
  if not public.is_active_signup_admin() then
    raise exception 'Only active administrators can edit shared accounts.' using errcode = '42501';
  end if;
  if p_role is null then
    raise exception 'A role is required.' using errcode = '22023';
  end if;
  if char_length(cleaned_name) < 2 or char_length(cleaned_name) > 120 then
    raise exception 'Name must contain between 2 and 120 characters.' using errcode = '22023';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot edit your own account here.' using errcode = '42501';
  end if;

  select * into target_profile
  from public.profiles
  where id = p_user_id
  for update;
  if not found then
    raise exception 'Shared account was not found.' using errcode = 'P0002';
  end if;
  if (target_profile.role = 'admin' and p_role <> 'admin')
     or (target_profile.role <> 'admin' and p_role not in ('student', 'teacher')) then
    raise exception 'The account role cannot be changed to or from administrator here.' using errcode = '42501';
  end if;

  update public.profiles
  set full_name = cleaned_name,
      role = p_role
  where id = p_user_id
  returning * into target_profile;
  return target_profile;
end;
$$;

create or replace function public.admin_delete_shared_account(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_active_signup_admin() then
    raise exception 'Only active administrators can delete shared accounts.' using errcode = '42501';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot delete your own account.' using errcode = '42501';
  end if;

  perform 1 from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'Shared account was not found.' using errcode = 'P0002';
  end if;
  -- profiles.id references auth.users(id) with ON DELETE CASCADE. Deleting the
  -- Auth user also removes the profile and cascading records attached to it.
  delete from auth.users where id = p_user_id;
end;
$$;

revoke all on function public.admin_update_shared_account(uuid, text, text) from public, anon;
revoke all on function public.admin_delete_shared_account(uuid) from public, anon;
grant execute on function public.admin_update_shared_account(uuid, text, text) to authenticated;
grant execute on function public.admin_delete_shared_account(uuid) to authenticated;
