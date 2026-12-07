-- Add local downloaded icon URL support to public.listings
alter table public.listings add column if not exists icon_url text;
