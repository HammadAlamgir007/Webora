# Deploying Webora for free

The site deploys as one Next.js app. Data and suggestions live in Supabase ([setup](SUPABASE_SETUP.md)).

This setup has been built and run locally. It has **not** yet been deployed to a host.

## Choosing a host

| Host | Free plan and money-making sites |
| --- | --- |
| [Netlify](https://netlify.com/blog/introducing-netlify-free-plan) | Its launch post allows commercial projects. 300 credits a month; the site pauses if they run out. |
| [Vercel](https://vercel.com/docs/plans/hobby) | The free plan is for non-commercial use only. Not suitable once you add ads or affiliate links. |

Checked on 30 Nov 2026. Read the current terms before relying on them.

## Netlify steps

1. Commit and push your work to GitHub.
2. Create a Netlify account and choose to import a project from GitHub.
3. Select the `Webora` repository. Build settings come from `netlify.toml`.
4. Add the environment variables `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SITE_URL` (your site's address), then deploy.
5. Open `/api/suggest?q=read%20books` on the live site. A list of websites means the data is loading.

## Any other host

You need Node.js 24:

```
npm ci
npm run build
npm start
```
