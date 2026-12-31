-- Let active administrators directly reapprove a shared signup they rejected.
-- The class review page uses the same directory and RPC, so a rejected student
-- remains visible there with a reapproval action as well.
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
  if not exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
      and p.status = 'active'
      and p.role in ('teacher', 'admin')
  ) then
    raise exception 'Only active instructors and admins can review student accounts' using errcode = '42501';
  end if;

  return query
    select p.id, p.email, p.full_name, p.role, p.status
    from public.profiles p
    where p.role = 'student'
      and (
        p.status = 'pending'
        or p.status = 'rejected'
      )
      and not exists (
        select 1 from public.signup_review_requests r
        where r.user_id = p.id
          and r.requested_role = 'teacher'
      )
    order by p.full_name, p.email;
end;
$$;
revoke all on function public.get_pending_student_accounts() from public, anon;
grant execute on function public.get_pending_student_accounts() to authenticated;

create or replace function public.admin_reapprove_signup(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_row public.signup_review_requests%rowtype;
  profile_row public.profiles%rowtype;
  actor_role text;
  requested_role_value text;
begin
  select p.role into actor_role
  from public.profiles p
  where p.id = (select auth.uid())
    and p.status = 'active'
    and p.role in ('teacher', 'admin');
  if not found then
    raise exception 'Only active instructors and admins can reapprove signups.' using errcode = '42501';
  end if;

  select * into profile_row
  from public.profiles
  where id = p_user_id
  for update;
  if not found or profile_row.role = 'admin' or profile_row.status <> 'rejected' then
    raise exception 'This account is not a rejected student or teacher signup.' using errcode = '42501';
  end if;

  select * into request_row
  from public.signup_review_requests
  where user_id = p_user_id
  for update;
  if found then
    requested_role_value := request_row.requested_role;
  else
    requested_role_value := profile_row.role;
    insert into public.signup_review_requests (user_id, email, full_name, requested_role, requested_at)
    select p.id,
           p.email,
           p.full_name,
           requested_role_value,
           coalesce(u.created_at, now())
    from public.profiles p
    left join auth.users u on u.id = p.id
    where p.id = p_user_id;
  end if;

  if requested_role_value not in ('student', 'teacher') then
    raise exception 'The requested role is not valid.' using errcode = '22023';
  end if;
  if actor_role = 'teacher' and requested_role_value <> 'student' then
    raise exception 'Instructors can only reapprove student accounts.' using errcode = '42501';
  end if;

  update public.profiles
  set role = requested_role_value,
      status = 'active'
  where id = p_user_id;

  update public.signup_review_requests
  set status = 'approved',
      reviewed_at = now(),
      reviewed_by = (select auth.uid()),
      review_note = 'Reapproved by administrator'
  where user_id = p_user_id;
end;
$$;

revoke all on function public.admin_reapprove_signup(uuid) from public, anon;
grant execute on function public.admin_reapprove_signup(uuid) to authenticated;
