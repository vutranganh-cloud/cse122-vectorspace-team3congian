-- Allow active administrators to lock and unlock shared Supabase accounts.
-- The profile status is checked by the app during sign-in, so a locked account
-- cannot enter the site while its Auth account and data remain intact.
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

  if target_profile.role = 'admin' then
    raise exception 'Administrator accounts cannot be locked from this screen.' using errcode = '42501';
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
