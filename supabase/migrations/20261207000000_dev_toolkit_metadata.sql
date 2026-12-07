-- Additive migration adding Development & Engineering SDLC filter metadata
-- onto public.websites while preserving existing rows, RLS, and indexes.

alter table public.websites
  add column if not exists dev_categories text[] not null default '{}',
  add column if not exists languages text[] not null default '{}',
  add column if not exists frameworks text[] not null default '{}',
  add column if not exists hosting_mode text,
  add column if not exists experience_level text,
  add column if not exists docs_url text,
  add column if not exists repo_url text,
  add column if not exists package_registry text,
  add column if not exists is_open_source boolean not null default false;

create index if not exists websites_dev_categories_idx
  on public.websites using gin (dev_categories);

create index if not exists websites_languages_idx
  on public.websites using gin (languages);

create index if not exists websites_frameworks_idx
  on public.websites using gin (frameworks);
