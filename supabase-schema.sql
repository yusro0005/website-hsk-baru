create table if not exists public.study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  word_status jsonb not null default '{}'::jsonb,
  lesson_status jsonb not null default '{}'::jsonb,
  sessions jsonb not null default '{}'::jsonb,
  session_logs jsonb not null default '[]'::jsonb,
  daily jsonb not null default '{}'::jsonb,
  examples jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.study_progress enable row level security;
drop policy if exists "Users can read own progress" on public.study_progress;
create policy "Users can read own progress" on public.study_progress for select using (auth.uid() = user_id);
drop policy if exists "Users can insert own progress" on public.study_progress;
create policy "Users can insert own progress" on public.study_progress for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update own progress" on public.study_progress;
create policy "Users can update own progress" on public.study_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
