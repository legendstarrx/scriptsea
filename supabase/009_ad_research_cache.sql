-- Cached Meta Ad Library searches for Ad Scripts research (server-only).
-- One row per search; reused for a few days so regenerating an ad doesn't pay for the same search.
create table if not exists public.ad_research_cache (
  key text primary key,
  ads jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.ad_research_cache enable row level security;
-- No policies: only the server (service role) reads and writes this table.
