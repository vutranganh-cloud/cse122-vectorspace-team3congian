create table if not exists public.lesson_read_progress (
  student_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id text not null check (char_length(btrim(lesson_id)) between 1 and 120),
  first_read_percent integer not null default 0 check (first_read_percent between 0 and 100),
  first_visit_id uuid not null,
  is_locked boolean not null default false,
  first_read_at timestamptz not null default now(),
  locked_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (student_id, lesson_id),
  check ((is_locked and locked_at is not null) or (not is_locked and locked_at is null))
);

alter table public.lesson_read_progress enable row level security;
revoke all on table public.lesson_read_progress from public, anon, authenticated;

create or replace function public.get_my_lesson_read_progress(p_lesson_id text default null)
returns setof public.lesson_read_progress
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if p_lesson_id is not null
    and (nullif(btrim(p_lesson_id), '') is null or char_length(btrim(p_lesson_id)) > 120) then
    raise exception 'Lesson ID is invalid';
  end if;

  if not exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'student'
      and p.status = 'active'
  ) then
    raise exception 'An active student account is required';
  end if;

  return query
    select progress.*
    from public.lesson_read_progress progress
    where progress.student_id = auth.uid()
      and (p_lesson_id is null or progress.lesson_id = btrim(p_lesson_id))
    order by progress.lesson_id;
end;
$$;

create or replace function public.start_lesson_read(
  p_lesson_id text,
  p_visit_id uuid,
  p_legacy_percent integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_progress public.lesson_read_progress%rowtype;
  v_now timestamptz := now();
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if nullif(btrim(coalesce(p_lesson_id, '')), '') is null
    or char_length(btrim(p_lesson_id)) > 120
    or p_visit_id is null
    or (p_legacy_percent is not null and p_legacy_percent not between 0 and 100) then
    raise exception 'Lesson read session is invalid';
  end if;

  if not exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'student'
      and p.status = 'active'
  ) then
    raise exception 'An active student account is required';
  end if;

  insert into public.lesson_read_progress (
    student_id, lesson_id, first_read_percent, first_visit_id, is_locked,
    first_read_at, locked_at, updated_at
  )
  values (
    auth.uid(),
    btrim(p_lesson_id),
    coalesce(p_legacy_percent, 0),
    p_visit_id,
    p_legacy_percent is not null,
    v_now,
    case when p_legacy_percent is not null then v_now else null end,
    v_now
  )
  on conflict (student_id, lesson_id) do nothing;

  select progress.* into v_progress
  from public.lesson_read_progress progress
  where progress.student_id = auth.uid()
    and progress.lesson_id = btrim(p_lesson_id)
  for update;

  if not v_progress.is_locked and v_progress.first_visit_id <> p_visit_id then
    update public.lesson_read_progress progress
    set is_locked = true,
        locked_at = v_now,
        updated_at = v_now
    where progress.student_id = auth.uid()
      and progress.lesson_id = btrim(p_lesson_id)
    returning progress.* into v_progress;
  end if;

  return to_jsonb(v_progress);
end;
$$;

create or replace function public.update_my_lesson_read_progress(
  p_lesson_id text,
  p_visit_id uuid,
  p_percent integer,
  p_lock boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_progress public.lesson_read_progress%rowtype;
  v_now timestamptz := now();
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if nullif(btrim(coalesce(p_lesson_id, '')), '') is null
    or char_length(btrim(p_lesson_id)) > 120
    or p_visit_id is null
    or p_percent is null
    or p_percent not between 0 and 100 then
    raise exception 'Lesson progress update is invalid';
  end if;

  if not exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'student'
      and p.status = 'active'
  ) then
    raise exception 'An active student account is required';
  end if;

  select progress.* into v_progress
  from public.lesson_read_progress progress
  where progress.student_id = auth.uid()
    and progress.lesson_id = btrim(p_lesson_id)
  for update;

  if not found then
    raise exception 'Lesson read session has not been started';
  end if;

  if v_progress.is_locked then
    return to_jsonb(v_progress);
  end if;

  if v_progress.first_visit_id <> p_visit_id then
    update public.lesson_read_progress progress
    set is_locked = true,
        locked_at = v_now,
        updated_at = v_now
    where progress.student_id = auth.uid()
      and progress.lesson_id = btrim(p_lesson_id)
    returning progress.* into v_progress;
    return to_jsonb(v_progress);
  end if;

  if p_lock then
    if p_percent > v_progress.first_read_percent then
      update public.lesson_read_progress progress
      set first_read_percent = p_percent,
          is_locked = true,
          locked_at = v_now,
          updated_at = v_now
      where progress.student_id = auth.uid()
        and progress.lesson_id = btrim(p_lesson_id)
      returning progress.* into v_progress;
    else
      update public.lesson_read_progress progress
      set is_locked = true,
          locked_at = v_now,
          updated_at = v_now
      where progress.student_id = auth.uid()
        and progress.lesson_id = btrim(p_lesson_id)
      returning progress.* into v_progress;
    end if;
  elsif p_percent > v_progress.first_read_percent then
    update public.lesson_read_progress progress
    set first_read_percent = p_percent,
        updated_at = v_now
    where progress.student_id = auth.uid()
      and progress.lesson_id = btrim(p_lesson_id)
    returning progress.* into v_progress;
  end if;

  return to_jsonb(v_progress);
end;
$$;

revoke all on function public.get_my_lesson_read_progress(text) from public, anon;
revoke all on function public.start_lesson_read(text, uuid, integer) from public, anon;
revoke all on function public.update_my_lesson_read_progress(text, uuid, integer, boolean) from public, anon;

grant execute on function public.get_my_lesson_read_progress(text) to authenticated;
grant execute on function public.start_lesson_read(text, uuid, integer) to authenticated;
grant execute on function public.update_my_lesson_read_progress(text, uuid, integer, boolean) to authenticated;
