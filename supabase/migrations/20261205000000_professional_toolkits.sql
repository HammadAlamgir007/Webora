-- Additive Supabase schema extension for Professional Toolkits discovery.
-- Extends existing tables (public.listings, public.submissions) without altering them.

create table if not exists public.websites (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null check (char_length(name) between 1 and 200),
  slug                text unique not null,
  domain              text unique not null,
  official_url        text not null check (official_url like 'https://%'),
  description         text,
  pricing_model       text,
  free_plan_note      text,
  platform            text[] not null default '{}',
  logo_url            text,
  website_status      text not null default 'candidate'
                      check (website_status in ('candidate', 'verified', 'published', 'hidden')),
  pricing_verified_at timestamptz,
  features_verified_at timestamptz,
  last_verified_at    timestamptz,
  source_type         text,
  source_url          text,
  verification_method text,
  confidence_score    numeric(4, 2),
  editorial_notes     text,
  created_at          timestamptz not null default now()
);

create index if not exists websites_status_idx on public.websites (website_status);
create index if not exists websites_domain_idx on public.websites (domain);

create table if not exists public.professions (
  id          uuid primary key default gen_random_uuid(),
  name        text unique not null,
  slug        text unique not null,
  description text
);

create table if not exists public.website_professions (
  website_id    uuid references public.websites(id) on delete cascade,
  profession_id uuid references public.professions(id) on delete cascade,
  primary key (website_id, profession_id)
);

create table if not exists public.professional_categories (
  id            uuid primary key default gen_random_uuid(),
  profession_id uuid references public.professions(id) on delete cascade,
  name          text not null,
  slug          text not null,
  description   text,
  unique (profession_id, slug)
);

create table if not exists public.website_sources (
  id           uuid primary key default gen_random_uuid(),
  website_id   uuid references public.websites(id) on delete cascade,
  source_url   text not null,
  source_type  text,
  extracted_at timestamptz not null default now()
);

-- Public read access is limited strictly to verified/published records.
alter table public.websites enable row level security;
alter table public.professions enable row level security;
alter table public.website_professions enable row level security;
alter table public.professional_categories enable row level security;
alter table public.website_sources enable row level security;

revoke all on public.websites from anon, authenticated;
revoke all on public.professions from anon, authenticated;
revoke all on public.website_professions from anon, authenticated;
revoke all on public.professional_categories from anon, authenticated;
revoke all on public.website_sources from anon, authenticated;

grant select on public.websites to anon, authenticated;
grant select on public.professions to anon, authenticated;
grant select on public.website_professions to anon, authenticated;
grant select on public.professional_categories to anon, authenticated;

create policy "Published or verified websites are public" on public.websites
  for select to anon, authenticated
  using (website_status in ('verified', 'published'));

create policy "Professions are public" on public.professions
  for select to anon, authenticated
  using (true);

create policy "Profession links for visible websites are public" on public.website_professions
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.websites w
      where w.id = website_id
        and w.website_status in ('verified', 'published')
    )
  );

create policy "Professional categories are public" on public.professional_categories
  for select to anon, authenticated
  using (true);
