# Connecting Webora to Supabase

The site reads listings from Supabase and saves visitor suggestions there. Until the two settings below are filled in, it reads the files in this repository and does not save suggestions.

## 1. Create the project

In your Supabase organization, create a new project.

- **Name:** `webora`
- **Database password:** generate a strong one and keep it in a password manager. The site never uses it.
- **Region:** the one closest to most visitors.

## 2. Create the tables

Open **SQL Editor** and run, in this order:

1. `supabase/migrations/20261130000000_init.sql` (once)
2. `supabase/seed.sql` (loads 577 listings; safe to run again)

## 3. Link the site

Copy `.env.example` to `.env.local` and fill in:

| Setting | Where to find it |
| --- | --- |
| `SUPABASE_URL` | Project Settings, Data API: Project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Project Settings, API Keys: the key starting `sb_publishable_` |

Never copy a secret or `service_role` key into this project.

Restart `npm run dev`. On your host, add the same two settings as environment variables and redeploy.

## 4. Check it works

- `/api/suggest?q=read%20books` returns a list of websites.
- Submit a website at `/submit`, then find it in **Table Editor, submissions**.

## Everyday tasks

| Task | In Supabase Table Editor |
| --- | --- |
| Hide a listing | Set its `status` to `hidden` |
| Mark a listing as checked | Set `status` to `verified` and fill `last_verified` |
| Review a suggestion | Set its `status` to `approved` or `rejected`, then add approved sites to `listings` |

The site picks up changes within about an hour.

To upload newer data, run `npm run supabase:seed` and run `supabase/seed.sql` again. It keeps your `status` choices.

## Access rules

| Table | Visitors can |
| --- | --- |
| `listings` | Read rows that are not hidden |
| `submissions` | Add a row. They cannot read, change, or delete any |

At most 60 suggestions are accepted per hour.

## Before launch

- Publish a privacy notice: suggestions store the sender's email address.
- Free Supabase projects [pause after a week of low activity](https://supabase.com/docs/guides/platform/free-project-pausing).
