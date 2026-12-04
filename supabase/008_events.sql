-- What signed-in users do on the way to paying (written by /api/track).
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  props jsonb not null default '{}'::jsonb,
  path text
);
create index if not exists events_name_created_idx on public.events (name, created_at desc);
create index if not exists events_user_idx on public.events (user_id);
-- Only the server (service role) reads and writes this table.
alter table public.events enable row level security;
