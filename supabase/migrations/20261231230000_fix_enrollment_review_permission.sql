-- Fix: review_course_enrollment called public.is_enrollment_manager,
-- but the helper lives in the private schema, so the RPC failed for every reviewer.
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

revoke all on function public.review_course_enrollment(bigint, text, text) from public, anon;
grant execute on function public.review_course_enrollment(bigint, text, text) to authenticated;
