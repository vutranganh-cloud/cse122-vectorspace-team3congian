-- Restore signup review requests for recent shared accounts that were created
-- before the signup queue trigger was installed or while it was unavailable.
-- Existing reviewed requests are left untouched.
insert into public.signup_review_requests (
  user_id,
  email,
  full_name,
  requested_role,
  requested_at
)
select
  p.id,
  coalesce(p.email, u.email, ''),
  coalesce(nullif(p.full_name, ''), u.raw_user_meta_data ->> 'full_name', ''),
  case
    when u.raw_user_meta_data ->> 'requested_role' = 'teacher' then 'teacher'
    else 'student'
  end,
  u.created_at
from public.profiles p
join auth.users u on u.id = p.id
where p.role <> 'admin'
  and (
    p.status = 'pending'
    or (
      u.created_at >= now() - interval '30 days'
      and u.raw_user_meta_data ? 'requested_role'
    )
  )
  and not exists (
    select 1
    from public.signup_review_requests r
    where r.user_id = p.id
  )
on conflict (user_id) do nothing;

-- New app registrations in the recovery window must remain blocked until review.
-- Do not change accounts that already have an approved or rejected queue record.
update public.profiles p
set status = 'pending'
from auth.users u
where u.id = p.id
  and p.role <> 'admin'
  and u.created_at >= now() - interval '30 days'
  and u.raw_user_meta_data ? 'requested_role'
  and exists (
    select 1
    from public.signup_review_requests r
    where r.user_id = p.id
      and r.status = 'pending'
  );
