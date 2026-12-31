alter table public.profiles drop constraint if exists profiles_status_check;
alter table public.profiles
  add constraint profiles_status_check
  check (status in ('active', 'pending', 'locked', 'rejected'));

create or replace function public.sync_profile_from_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role, status)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1)),
    'student',
    'pending'
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = excluded.full_name;
  return new;
end;
$$;

create or replace function public.get_pending_student_accounts()
returns table (
  id uuid,
  email text,
  full_name text,
  role text,
  status text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.status = 'active'
      and p.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can review student accounts';
  end if;

  return query
    select p.id, p.email, p.full_name, p.role, p.status
    from public.profiles p
    where p.role = 'student'
      and p.status = 'pending'
    order by p.full_name, p.email;
end;
$$;

create or replace function public.review_shared_student_account(
  p_profile_id uuid,
  p_decision text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile public.profiles%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if p_decision is null or p_decision not in ('approve', 'reject') then
    raise exception 'Invalid account decision';
  end if;

  if not exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.status = 'active'
      and p.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can review student accounts';
  end if;

  select * into v_profile
  from public.profiles p
  where p.id = p_profile_id
  for update;

  if not found or v_profile.role <> 'student' or v_profile.status <> 'pending' then
    raise exception 'This student account does not exist or has already been reviewed';
  end if;

  update public.profiles p
  set status = case when p_decision = 'approve' then 'active' else 'rejected' end
  where p.id = p_profile_id
  returning * into v_profile;

  return to_jsonb(v_profile);
end;
$$;

revoke all on function public.sync_profile_from_auth_user() from public, anon, authenticated;
revoke all on function public.get_pending_student_accounts() from public, anon;
revoke all on function public.review_shared_student_account(uuid, text) from public, anon;

grant execute on function public.get_pending_student_accounts() to authenticated;
grant execute on function public.review_shared_student_account(uuid, text) to authenticated;
