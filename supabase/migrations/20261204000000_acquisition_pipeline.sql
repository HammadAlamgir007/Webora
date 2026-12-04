-- Additive migration for Webora's multi-source acquisition pipeline and search indexing.
-- Compatible with 20261130000000_init.sql (public.listings.id is bigint).

create extension if not exists pg_trgm;

-- 1. Extend public.listings with verification, scoring, metadata, and search columns
alter table public.listings
  add column if not exists normalized_domain text,
  add column if not exists verification_status text not null default 'discovered'
    check (verification_status in ('discovered', 'verified', 'curated', 'rejected')),
  add column if not exists availability_status text not null default 'unknown'
    check (availability_status in ('unknown', 'available', 'transient_error', 'unavailable', 'rejected_ssrf')),
  add column if not exists editorial_status text not null default 'standard'
    check (editorial_status in ('standard', 'featured', 'hidden')),
  add column if not exists quality_score numeric(5,2),
  add column if not exists popularity_score numeric(5,2),
  add column if not exists last_verified_at timestamptz,
  add column if not exists last_enriched_at timestamptz,
  add column if not exists country_codes text[],
  add column if not exists languages text[],
  add column if not exists platforms text[],
  add column if not exists pricing_model text,
  add column if not exists search_vector tsvector;

update public.listings
  set normalized_domain = lower(regexp_replace(domain, '^www\.', ''))
  where normalized_domain is null;

create index if not exists listings_normalized_domain_idx
  on public.listings (normalized_domain);

create index if not exists listings_search_vector_idx
  on public.listings using gin (search_vector);

create index if not exists listings_name_trgm_idx
  on public.listings using gin (name gin_trgm_ops);

create or replace function public.listings_search_vector_update() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.domain, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(array_to_string(new.activities, ' '), '')), 'B') ||
    setweight(to_tsvector('english', coalesce(array_to_string(new.offers, ' '), '')), 'C') ||
    setweight(to_tsvector('english', coalesce(array_to_string(new.platforms, ' '), '')), 'C');
  return new;
end;
$$;

drop trigger if exists listings_search_vector_trg on public.listings;
create trigger listings_search_vector_trg
  before insert or update on public.listings
  for each row execute function public.listings_search_vector_update();

-- Backfill search_vector for existing rows
update public.listings set updated_at = updated_at;

-- 2. Source provenance table (retains all discovery sources per listing)
create table if not exists public.listing_sources (
  id                     bigint generated always as identity primary key,
  listing_id             bigint not null references public.listings(id) on delete cascade,
  source_name            text not null,
  source_record_id       text not null,
  source_url             text,
  source_license         text,
  attribution            text,
  commercial_use_allowed boolean,
  license_review_status  text not null default 'pending'
                         check (license_review_status in ('pending', 'approved', 'rejected')),
  first_seen_at          timestamptz not null default now(),
  last_seen_at           timestamptz not null default now(),
  raw_record             jsonb,
  unique (listing_id, source_name, source_record_id)
);

create index if not exists listing_sources_source_idx
  on public.listing_sources (source_name);

-- 3. Historical verification & availability checks
create table if not exists public.listing_verifications (
  id               bigint generated always as identity primary key,
  listing_id       bigint not null references public.listings(id) on delete cascade,
  check_type       text not null,
  status           text not null,
  http_status      integer,
  final_url        text,
  checked_at       timestamptz not null default now(),
  response_time_ms integer,
  details          jsonb
);

create index if not exists listing_verifications_listing_idx
  on public.listing_verifications (listing_id, checked_at desc);

-- 4. Ingestion run audit log
create table if not exists public.data_ingestion_runs (
  id                 bigint generated always as identity primary key,
  source_name        text not null,
  status             text not null default 'running'
                     check (status in ('running', 'completed', 'failed')),
  started_at         timestamptz not null default now(),
  completed_at       timestamptz,
  records_fetched    integer not null default 0,
  records_inserted   integer not null default 0,
  records_updated    integer not null default 0,
  records_rejected   integer not null default 0,
  records_duplicated integer not null default 0,
  error_message      text,
  metadata           jsonb
);

-- 5. Candidate queue (separate from public listings until reviewed)
create table if not exists public.listing_candidates (
  id                   bigint generated always as identity primary key,
  domain               text not null unique,
  proposed_name        text,
  proposed_description text,
  candidate_categories text[] not null default '{}',
  candidate_activities text[] not null default '{}',
  candidate_tags       text[] not null default '{}',
  discovery_sources    text[] not null default '{}',
  discovery_score      numeric(5,2),
  review_status        text not null default 'pending'
                       check (review_status in ('pending', 'approved', 'rejected')),
  rejection_reason     text,
  discovered_at        timestamptz not null default now(),
  reviewed_at          timestamptz,
  promoted_listing_id  bigint references public.listings(id) on delete set null,
  metadata             jsonb
);

create index if not exists candidates_review_status_idx
  on public.listing_candidates (review_status);

create index if not exists candidates_score_idx
  on public.listing_candidates (discovery_score desc);

-- 6. RLS lockdown: internal ingestion/candidate tables are service-role only
alter table public.listing_sources enable row level security;
alter table public.listing_verifications enable row level security;
alter table public.data_ingestion_runs enable row level security;
alter table public.listing_candidates enable row level security;

revoke all on public.listing_sources from anon, authenticated;
revoke all on public.listing_verifications from anon, authenticated;
revoke all on public.data_ingestion_runs from anon, authenticated;
revoke all on public.listing_candidates from anon, authenticated;

-- Public provenance attribution is read-only for transparency
grant select on public.listing_sources to anon, authenticated;
create policy "Public provenance is readable" on public.listing_sources
  for select to anon, authenticated
  using (true);
