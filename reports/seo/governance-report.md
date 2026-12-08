# Governance report (Phase 5)

Date: 2026-12-08.

## The check: `npm run seo:audit [baseUrl]`

`scripts/seo-audit.mjs`, no dependencies (Node 18+ `fetch`). Crawls from `/` through internal links on a running site; default base `http://localhost:3200`.

| Fails the run (exit 1) | Warns |
| --- | --- |
| Missing or duplicate `<title>` / meta description | Title > 60 characters |
| Canonical not `https://designsystem.sameeracharya.com.np<path>` | Description < 70 or > 170 characters |
| Missing `og:title`, `og:url`, `og:image`, `twitter:card` | Heading levels that skip (h2 → h4) |
| Not exactly one `<h1>` | |
| Broken internal link (non-200) | |
| JSON-LD that does not parse | |
| A crawled page missing from `/sitemap.xml`, or a sitemap URL no page links to | |

Current result (local production build): 142 pages, 0 errors, 63 warnings (56 short descriptions, 7 heading skips).

## How to run

```sh
rm -rf .next/dev/types .next/types && NEXT_DIST_DIR=.next-build npx next build
NEXT_DIST_DIR=.next-build npx next start -p 3200 &
npm run seo:audit
```

Against production after a deploy: `npm run seo:audit https://designsystem.sameeracharya.com.np`. The dev URL is behind Vercel login, so audit it locally or with a Vercel protection-bypass token.

## Rules that keep it passing (for anyone adding pages)

- New static page: `export const metadata = pageMetadata({ title, description, path })` from `app/site/seo.ts`. If the page is `"use client"`, put that in a sibling `layout.tsx`.
- New component page: comes from `app/gallery/index.json` + `install.json`; its description is the registry description. If two pages would share one, add a line to `OWN` in `app/site/component-meta.ts`.
- Demos never render `<h1>`: pass `headingLevel={2}` to `PageHeader` / `RecordHeader`.
- Structured data only through `app/site/structured-data.tsx`, only with text the page shows.
- After component changes: `npm run registry` (also refreshes related-component links).

## CI (not added — no CI exists and nothing is pushed)

To add when wanted, `.github/workflows/seo.yml`:

```yaml
name: seo
on: [pull_request]
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx next build
      - run: npx next start -p 3200 & npx wait-on http://localhost:3200 && npm run seo:audit
```

(`wait-on` runs through npx; or replace it with a small curl loop.)
