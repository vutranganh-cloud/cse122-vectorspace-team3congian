create table if not exists public.shared_teaching_content (
  course_id integer not null references public.shared_courses (course_id) on delete cascade,
  collection text not null check (collection in ('chapters', 'lessons', 'assignments', 'exams', 'questions')),
  record_id text not null check (char_length(record_id) between 1 and 120),
  public_data jsonb not null default '{}'::jsonb check (jsonb_typeof(public_data) = 'object'),
  private_data jsonb not null default '{}'::jsonb check (jsonb_typeof(private_data) = 'object'),
  is_published boolean not null default false,
  updated_by uuid not null default auth.uid() references public.profiles (id),
  updated_at timestamptz not null default now(),
  primary key (course_id, collection, record_id)
);

create index if not exists shared_teaching_content_published_idx
  on public.shared_teaching_content (course_id, collection, is_published);

create table if not exists public.shared_submissions (
  id bigint generated always as identity primary key,
  course_id integer not null references public.shared_courses (course_id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('assignment', 'exam', 'practice')),
  ref_id text not null,
  title text not null check (char_length(btrim(title)) between 1 and 240),
  answers jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),
  essay_text text not null default '',
  score numeric,
  max_score numeric not null check (max_score > 0),
  status text not null default 'pending' check (status in ('pending', 'graded', 'cancelled')),
  submitted_at timestamptz not null default now(),
  feedback text not null default '',
  graded_at timestamptz,
  graded_by uuid references public.profiles (id),
  check (score is null or (score >= 0 and score <= max_score)),
  check (
    (status = 'graded' and score is not null and graded_at is not null and graded_by is not null)
    or (status <> 'graded' and graded_at is null and graded_by is null)
  )
);

create index if not exists shared_submissions_student_idx
  on public.shared_submissions (student_id, submitted_at desc);
create index if not exists shared_submissions_course_idx
  on public.shared_submissions (course_id, status, submitted_at desc);

alter table public.shared_teaching_content enable row level security;
alter table public.shared_submissions enable row level security;

drop policy if exists "assigned staff manage teaching content" on public.shared_teaching_content;
create policy "assigned staff manage teaching content"
on public.shared_teaching_content
for all to authenticated
using (private.is_enrollment_manager(course_id))
with check (
  private.is_enrollment_manager(course_id)
  and updated_by = auth.uid()
);

drop policy if exists "students and assigned staff read submissions" on public.shared_submissions;
create policy "students and assigned staff read submissions"
on public.shared_submissions
for select to authenticated
using (
  student_id = auth.uid()
  or private.is_enrollment_manager(course_id)
);

grant select, insert, update, delete on public.shared_teaching_content to authenticated;
grant select on public.shared_submissions to authenticated;

create or replace function public.get_published_teaching_content(
  p_course_id integer,
  p_collection text default null
)
returns table (
  course_id integer,
  collection text,
  record_id text,
  data jsonb,
  updated_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_collection is not null
    and p_collection not in ('chapters', 'lessons', 'assignments', 'exams', 'questions') then
    raise exception 'Unsupported teaching content collection';
  end if;

  if not exists (
    select 1
    from public.shared_courses c
    where c.course_id = p_course_id
  ) then
    raise exception 'Course does not exist';
  end if;

  return query
    select content.course_id, content.collection, content.record_id,
      case
        when content.collection = 'questions' then content.public_data - 'answer' - 'solution'
        else content.public_data
      end,
      content.updated_at
    from public.shared_teaching_content content
    where content.course_id = p_course_id
      and content.is_published
      and (p_collection is null or content.collection = p_collection)
    order by content.collection, content.record_id;
end;
$$;

create or replace function public.submit_shared_work(
  p_course_id integer,
  p_kind text,
  p_ref_id text,
  p_title text,
  p_answers jsonb,
  p_essay_text text,
  p_max_score numeric
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_submission public.shared_submissions%rowtype;
  v_profile public.profiles%rowtype;
  v_content public.shared_teaching_content%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in before submitting work';
  end if;

  select * into v_profile
  from public.profiles p
  where p.id = auth.uid();

  if not found or v_profile.role <> 'student' or v_profile.status <> 'active' then
    raise exception 'An active student account is required';
  end if;

  if p_kind is null or p_kind not in ('assignment', 'exam', 'practice')
    or nullif(btrim(coalesce(p_ref_id, '')), '') is null
    or nullif(btrim(coalesce(p_title, '')), '') is null
    or char_length(btrim(p_title)) > 240
    or p_max_score is null or p_max_score <= 0
    or p_answers is null or jsonb_typeof(p_answers) <> 'object'
    or octet_length(p_answers::text) > 1048576
    or char_length(coalesce(p_essay_text, '')) > 100000 then
    raise exception 'Submission data is invalid';
  end if;

  if p_kind in ('assignment', 'exam') then
    select * into v_content
    from public.shared_teaching_content content
    where content.course_id = p_course_id
      and content.collection = case when p_kind = 'assignment' then 'assignments' else 'exams' end
      and content.record_id = p_ref_id
      and content.is_published;

    if not found then
      raise exception 'The assignment or exam is not available';
    end if;

    if p_kind = 'assignment' and v_content.public_data ->> 'status' is distinct from 'open' then
      raise exception 'This assignment is closed';
    end if;

    if p_kind = 'exam' and v_content.public_data ->> 'status' is distinct from 'published' then
      raise exception 'This exam is not published';
    end if;
  elsif not exists (
    select 1 from public.shared_courses c where c.course_id = p_course_id
  ) then
    raise exception 'Course does not exist';
  end if;

  if not exists (
    select 1
    from public.enrollment_requests er
    where er.course_id = p_course_id
      and er.student_id = auth.uid()
      and er.status = 'approved'
  ) then
    raise exception 'Approved course enrollment is required';
  end if;

  insert into public.shared_submissions (
    course_id, student_id, kind, ref_id, title, answers, essay_text, max_score
  )
  values (
    p_course_id, auth.uid(), p_kind, btrim(p_ref_id), btrim(p_title),
    p_answers, coalesce(p_essay_text, ''), p_max_score
  )
  returning * into v_submission;

  return to_jsonb(v_submission);
end;
$$;

create or replace function public.grade_shared_submission(
  p_submission_id bigint,
  p_score numeric,
  p_feedback text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_submission public.shared_submissions%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in before grading submissions';
  end if;

  select * into v_submission
  from public.shared_submissions submission
  where submission.id = p_submission_id
  for update;

  if not found then
    raise exception 'Submission does not exist';
  end if;

  if not private.is_enrollment_manager(v_submission.course_id) then
    raise exception 'You cannot grade submissions for this course';
  end if;

  if p_score is null or p_score < 0 or p_score > v_submission.max_score then
    raise exception 'Score must be between zero and the maximum score';
  end if;

  if char_length(coalesce(p_feedback, '')) > 10000 then
    raise exception 'Feedback is too long';
  end if;

  update public.shared_submissions submission
  set score = p_score,
      feedback = coalesce(p_feedback, ''),
      status = 'graded',
      graded_at = now(),
      graded_by = auth.uid()
  where submission.id = p_submission_id
  returning * into v_submission;

  return to_jsonb(v_submission);
end;
$$;

revoke all on function public.get_published_teaching_content(integer, text) from public;
revoke all on function public.submit_shared_work(integer, text, text, text, jsonb, text, numeric) from public, anon;
revoke all on function public.grade_shared_submission(bigint, numeric, text) from public, anon;

grant execute on function public.get_published_teaching_content(integer, text) to anon, authenticated;
grant execute on function public.submit_shared_work(integer, text, text, text, jsonb, text, numeric) to authenticated;
grant execute on function public.grade_shared_submission(bigint, numeric, text) to authenticated;
