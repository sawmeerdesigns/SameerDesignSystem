# SEO baseline audit

- **Audit date:** 2026-12-08
- **Source:** production `https://designsystem.sameeracharya.com.np` (deployment of `main` @ `900d720`); code inspected on branch `sameer` @ `81f8934`, which has no code changes from `main` (one empty commit).
- **Method:** HTTP crawl of every route (Python, urllib), HTML parsing of `<head>`, headings, links and images; code inspection of `app/`. Per-page data: [`baseline-pages.csv`](baseline-pages.csv).
- **Not tested:** Google/Bing tooling (no Search Console access), Core Web Vitals, real-device rendering.

The earlier audit (same day) was re-verified: every figure below matches it.

## 1. Routes

| Route | Source | Type | Pages |
|---|---|---|---|
| `/` | `app/page.tsx` | static | 1 |
| `/components` | `app/(docs)/components/page.tsx` | static | 1 |
| `/components/[id]` | `app/(docs)/components/[id]/page.tsx` (`generateStaticParams` from `ALL_ITEMS` in `app/gallery/groups.ts`, data `app/gallery/index.json`) | SSG | 134 |
| `/docs/introduction`, `/docs/installation` | `app/(docs)/docs/*/page.tsx` | static | 2 |
| `/changelog` | `app/(docs)/changelog/page.tsx` (reads `CHANGELOG.md`) | static | 1 |
| `/case-study` | `app/case-study/page.tsx` | static | 1 |
| `/compare` | `app/compare/page.tsx` | static | 1 |
| `/shadows` | `app/shadows/page.tsx` | static | 1 |
| **Total HTML pages** | | | **142** |

All 142 return HTTP 200 and are prerendered (`x-vercel-cache: HIT/PRERENDER`); full text is in the HTML.

Other public files (not HTML pages, not for the sitemap): `/r/*.json` (134 registry items, 984 KB), `/demo/*.mp4` (8.5 MB), `/case/*`, `/compare/*`, `/avatars/*` images, `/icon.svg`.

**Indexable:** all 142 (no `noindex`, no robots.txt).
**Intentionally non-indexable:** none configured. The `dev` branch domain is behind Vercel Authentication (302 to login), so it can't be crawled.
**Duplicate hosts serving the same build (HTTP 200):** `ds-psi-six.vercel.app`, `ds-sawmeeracharya.vercel.app`, `ds.sameeracharya.com.np`. No redirects and no canonical tags, so all four hosts are indexable copies.
**Dynamic routes:** one (`/components/[id]`). Unknown ids return 404 via `notFound()`.

## 2. Metadata

| Check | Result |
|---|---|
| Metadata exports | `app/layout.tsx` (title, description, `metadataBase`), `app/(docs)/components/page.tsx` (title), `app/(docs)/changelog/page.tsx`, `app/case-study/page.tsx` |
| Unique titles | 4 distinct values across 142 pages; **139 pages share "Sameer Design System"** |
| Unique descriptions | 3 distinct values; **140 pages share the site description** |
| Missing descriptions | 0 (all inherit the default) |
| Title template | none |
| Canonical | **0 of 142** |
| Open Graph / Twitter | **0 of 142**; no share image |
| `metadataBase` | set to `SITE` (`app/site/nav.ts`) |
| robots meta | none (default index, follow) |
| `lang` | `en-US`, `dir="ltr"` |

## 3. Headings

| Check | Result |
|---|---|
| Exactly one H1 | 87 pages |
| More than one H1 | **54 pages** |
| No H1 | **1 page** (`/compare`) |
| Level skips (e.g. H2 → H4) | **57 pages** |

Extra H1s come from library components rendered inside demos:
- `RecordHeader` (`components/application/record-header/record-header.tsx:65`, "Acme Corp — Enterprise"): 22+ pages
- `PageHeader` (`components/application/page-header/page-header.tsx:24`, "Deals", "Pipeline", "Home", "Reports"…): 20+ pages
- `/shadows` uses three H1s for its three columns

Both components are installable registry items, so a fix must keep their public API backwards compatible.

## 4. Internal links

- Internal link targets found in HTML: all resolve to the 142 pages; **0 broken**.
- **0 orphan pages** (every page has at least one inbound link, via the sidebar).
- Internal links are relative paths, so they follow whichever host serves the page.
- Breadcrumbs exist on docs pages as plain markup (no BreadcrumbList).
- Related-component links between pages: none beyond the sidebar.

## 5. Structured data, robots, sitemap, icons

| Item | Status |
|---|---|
| JSON-LD | none |
| `/robots.txt` | 404 |
| `/sitemap.xml` | 404 |
| `/llms.txt` | 404 |
| `/favicon.ico` | 404 (only `app/icon.svg`) |
| Apple touch icon, web manifest | none |
| Analytics | none installed |

## 6. Content and identity

- Image alt text: present on every `<img>` (0 missing).
- Median HTML text: 599 words per page; longest `/changelog` (6,286).
- Description sources that exist: `scripts/registry-descriptions.json` (hand-written line per registry item), `app/gallery/install.json` (page → registry items), `app/usage/*` (caption, use, avoid), `app/anatomy/*` (parts).
  - Using the first registry item's description gives **119 unique descriptions for 134 component pages**. The 15 collisions are the 5 foundations pages (all map to `theme`) and state/variant pages sharing an item (Select / Select and combobox states, Toast / Toast states, Alert banner / card / Announcement bar, etc.).
- FAQ: 7 questions in `app/site/landing/faq.tsx`, visible on `/` and `/case-study`.
- Author: **not stated visibly anywhere**. The footer links to the portfolio (sawmeeracharya.vercel.app) and GitHub; "Sameer Acharya" appears only as demo avatar data.
- Licence: **no LICENSE file**; the FAQ says it is free.

## 7. Other technical notes

- No ESLint config, no test suite, no CI workflow (`.github/` absent). Checks available: `npx tsc --noEmit`, `next build`.
- Local `next build` needs `rm -rf .next/dev/types .next/types` first (stale generated types after the route-group move). Vercel is unaffected.

## 8. Recommendations (priority order)

1. Title template + unique titles and descriptions for all 142 pages, from existing data.
2. Absolute canonical on every page; redirect the three duplicate hosts to the canonical domain (needs approval).
3. Open Graph/Twitter defaults and generated share images (`next/og`, built into Next; no new dependency).
4. `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`.
5. One H1 per page: heading-level prop on `PageHeader`/`RecordHeader` for demos; fix `/shadows` and `/compare`.
6. JSON-LD (WebSite, BreadcrumbList, SoftwareSourceCode, Person once authorship is visible, FAQPage).
7. Visible author byline and licence (owner decisions).
8. Automated audit script to keep these from regressing.
