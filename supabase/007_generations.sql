-- History: every script, ad and video prompt set a signed-in user generates.
-- New table only. Does not touch any existing table.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists public.generations (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users (id) on delete cascade,
  type        text        not null check (type in ('script', 'ad', 'video_prompt')),
  title       text        not null default '',
  inputs      jsonb       not null default '{}'::jsonb,
  output      jsonb       not null default '{}'::jsonb,
  model       text        not null default '',
  created_at  timestamptz not null default now()
);

create index if not exists generations_user_created_idx
  on public.generations (user_id, created_at desc);

-- Row-level security: a user can only see, add and delete their own rows.
-- (The server saves rows with the service role, which bypasses RLS.)
alter table public.generations enable row level security;

drop policy if exists "Users read own generations" on public.generations;
create policy "Users read own generations"
  on public.generations for select
  using (auth.uid() = user_id);

drop policy if exists "Users add own generations" on public.generations;
create policy "Users add own generations"
  on public.generations for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own generations" on public.generations;
create policy "Users delete own generations"
  on public.generations for delete
  using (auth.uid() = user_id);
