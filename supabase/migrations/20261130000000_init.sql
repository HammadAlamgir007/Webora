-- Webora database for Supabase (PostgreSQL).
-- Run once, in the SQL editor, before supabase/seed.sql.

-- Websites shown on the site ----------------------------------------------
create table public.listings (
  id            bigint generated always as identity primary key,
  slug          text not null unique,
  source        text not null check (source in ('webora', 'wikidata')),
  name          text not null check (char_length(name) between 1 and 200),
  domain        text not null,
  url           text not null check (url like 'https://%'),
  summary       text not null,
  cost          text check (cost in ('Free', 'Free + paid', 'Paid')),
  downloads     text check (downloads in ('Files', 'In app')),
  offers        text[] not null default '{}',
  activities    text[] not null check (cardinality(activities) > 0),
  countries     text[] not null default '{}',
  rank          integer,
  position      integer not null default 1000000,
  -- published: shown. verified: a person checked it. hidden: not shown.
  status        text not null default 'published'
                check (status in ('published', 'verified', 'hidden')),
  last_verified date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index listings_position_idx on public.listings (position, id);
create index listings_activities_idx on public.listings using gin (activities);
create index listings_countries_idx on public.listings using gin (countries);

-- Websites suggested by visitors -------------------------------------------
create table public.submissions (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 2 and 100),
  url        text not null check (url like 'https://%' and char_length(url) <= 300),
  tagline    text not null check (char_length(tagline) between 5 and 120),
  category   text not null check (char_length(category) <= 60),
  email      text not null check (email ~ '^[^@ ]+@[^@ ]+[.][^@ ]+$' and char_length(email) <= 200),
  details    jsonb not null default '{}' check (pg_column_size(details) <= 4000),
  status     text not null default 'new' check (status in ('new', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- One waiting suggestion per address.
create unique index submissions_waiting_url on public.submissions (lower(url))
  where status = 'new';

-- A ceiling on how fast suggestions can arrive, whoever sends them.
create function public.limit_submissions() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.submissions
      where created_at > now() - interval '1 hour') >= 60 then
    raise exception 'submission_limit';
  end if;
  return new;
end;
$$;

revoke execute on function public.limit_submissions() from public, anon, authenticated;

create trigger submissions_limit before insert on public.submissions
  for each row execute function public.limit_submissions();

-- Access rules -------------------------------------------------------------
-- The site uses the publishable key. It may read visible listings and add
-- suggestions, and nothing else. Edit data in the Supabase dashboard.
alter table public.listings enable row level security;
alter table public.submissions enable row level security;

revoke all on public.listings from anon, authenticated;
revoke all on public.submissions from anon, authenticated;

grant select on public.listings to anon, authenticated;
grant insert (name, url, tagline, category, email, details)
  on public.submissions to anon, authenticated;

create policy "Visible listings are public" on public.listings
  for select to anon, authenticated
  using (status <> 'hidden');

create policy "Anyone can suggest a website" on public.submissions
  for insert to anon, authenticated
  with check (status = 'new');
