-- Keep the shared user directory, admin signup queue, and teacher review queue
-- consistent regardless of which review screen processes a student account.

update public.profiles p
set role = r.requested_role,
    status = 'active'
from public.signup_review_requests r
where r.user_id = p.id
  and r.status = 'approved'
  and p.role <> 'admin'
  and p.status = 'pending';

update public.profiles p
set status = 'rejected'
from public.signup_review_requests r
where r.user_id = p.id
  and r.status = 'rejected'
  and p.role <> 'admin'
  and p.status = 'pending';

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
      and not exists (
        select 1
        from public.signup_review_requests r
        where r.user_id = p.id
          and r.requested_role = 'teacher'
          and r.status = 'pending'
      )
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
  v_user auth.users%rowtype;
  v_request public.signup_review_requests%rowtype;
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

  select * into v_request
  from public.signup_review_requests r
  where r.user_id = p_profile_id
  for update;

  if found and (v_request.status <> 'pending' or v_request.requested_role <> 'student') then
    raise exception 'This account is not a pending student signup request';
  end if;

  if not found then
    select * into v_user from auth.users u where u.id = p_profile_id;
    insert into public.signup_review_requests (user_id, email, full_name, requested_role, requested_at)
    values (
      p_profile_id,
      coalesce(v_profile.email, v_user.email, ''),
      coalesce(nullif(v_profile.full_name, ''), v_user.raw_user_meta_data ->> 'full_name', ''),
      'student',
      coalesce(v_user.created_at, now())
    )
    on conflict (user_id) do nothing;
  end if;

  update public.profiles p
  set status = case when p_decision = 'approve' then 'active' else 'rejected' end
  where p.id = p_profile_id
  returning * into v_profile;

  update public.signup_review_requests r
  set status = case when p_decision = 'approve' then 'approved' else 'rejected' end,
      reviewed_at = now(),
      reviewed_by = auth.uid(),
      review_note = ''
  where r.user_id = p_profile_id and r.status = 'pending';

  return to_jsonb(v_profile);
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

  update public.profiles set status = 'rejected' where id = p_user_id and role <> 'admin';
end;
$$;

revoke all on function public.get_pending_student_accounts() from public, anon;
revoke all on function public.review_shared_student_account(uuid, text) from public, anon;
revoke all on function public.admin_reject_signup(uuid, text) from public, anon;
grant execute on function public.get_pending_student_accounts() to authenticated;
grant execute on function public.review_shared_student_account(uuid, text) to authenticated;
grant execute on function public.admin_reject_signup(uuid, text) to authenticated;
