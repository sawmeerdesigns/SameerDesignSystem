# Monitoring (Phase 6)

Date: 2026-12-08. Nothing here has been set up: each step needs the owner's accounts. Do these after the SEO work is deployed to production.

## 1. Google Search Console

1. https://search.google.com/search-console → Add property → **Domain** `sameeracharya.com.np` (covers the subdomain) or **URL prefix** `https://designsystem.sameeracharya.com.np/`.
2. Verify: Domain property → add the TXT record in Vercel DNS (`vercel dns add sameeracharya.com.np @ TXT "google-site-verification=…"`). URL-prefix property → alternatively `verification: { google: "…" }` in `app/layout.tsx` metadata.
3. Sitemaps → submit `https://designsystem.sameeracharya.com.np/sitemap.xml`.
4. URL Inspection on `/`, `/components`, one component page → Request indexing.
5. Watch weekly for the first month: Pages (indexed vs. "Duplicate, Google chose different canonical" — that flags the duplicate hosts, decision D-Q1), Enhancements (breadcrumbs), Performance (queries).

## 2. Bing Webmaster Tools (also feeds ChatGPT search and Copilot)

https://www.bing.com/webmasters → Import from Search Console (fastest) or add the site and verify by DNS. Submit the sitemap. Optional: IndexNow for faster recrawls.

## 3. Structured data checks (need a public URL)

- https://search.google.com/test/rich-results on `/` and one component page.
- https://validator.schema.org on the same URLs.

## 4. Analytics (decision D-Q6 — none added)

| Option | Cookies / banner | Effort | Notes |
| --- | --- | --- | --- |
| None | — | — | Search Console + Bing give search data. |
| Vercel Web Analytics | No cookies | Enable in the Vercel project, add `@vercel/analytics` `<Analytics />` | Simplest; paid tiers above the free event limit. |
| Plausible / Umami | No cookies | Script tag | Third-party or self-hosted. |
| GA4 | Cookies → consent banner in many regions | Script + consent | Most detail, most overhead. |

## 5. Monthly report template

`reports/seo/monthly-template.md`.

## 6. AI visibility

`reports/geo/ai-visibility-tracker.md`.
