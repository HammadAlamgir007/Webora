# Siftly — Search Console, Bing & Analytics Setup

All verification tags and analytics scripts are **environment-driven** and strictly opt-in—no hardcoded tokens or active third-party trackers ship by default.

## 1. Environment Variables

Add these to Vercel Project Settings → Environment Variables (or `.env.local` for local verification):

```env
# Canonical origin (set once custom domain is active)
NEXT_PUBLIC_SITE_URL=https://webora-tau-red.vercel.app

# Search engine verification tokens
GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=

# Optional privacy-respecting analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_CLARITY_ID=
```

## 2. How to Obtain Each Token

### Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL-prefix** or **Domain** property for your live site URL.
2. Under **Other verification methods → HTML tag**, copy only the `content="..."` token (not the full `<meta>` tag).
3. Set `GOOGLE_SITE_VERIFICATION=<token>` and redeploy. `src/app/layout.tsx` emits `<meta name="google-site-verification" ... />` automatically.
4. Once verified, submit `https://<your-domain>/sitemap.xml` under **Sitemaps**.

### Bing Webmaster Tools
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) (you can import directly from Google Search Console or verify manually).
2. Choose **HTML Meta Tag** verification and copy the `content="..."` value.
3. Set `BING_SITE_VERIFICATION=<token>` and redeploy. `src/app/layout.tsx` emits `<meta name="msvalidate.01" ... />`.

### Google Analytics 4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`)
1. Create a GA4 Web Stream in Google Analytics and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`. `src/components/AnalyticsScripts.tsx` loads `gtag.js` with `anonymize_ip: true` via `next/script` (`afterInteractive`).

### Microsoft Clarity (`NEXT_PUBLIC_CLARITY_ID`)
1. Create a project in [Microsoft Clarity](https://clarity.microsoft.com) and copy the alphanumeric Project ID.
2. Set `NEXT_PUBLIC_CLARITY_ID=<id>`. Update your Privacy Notice / cookie disclosures when enabling analytics in regions requiring consent.
