# Phase 1 report: technical foundation

Date: 2026-12-08 · Branch `sameer` (local commits, not pushed, not deployed) · Validated against a local production build (`next build` + `next start -p 3200`).

## Result

| Check | Baseline (production) | After Phase 1 (local build) |
| --- | --- | --- |
| Pages crawled | 142 | 142 |
| Distinct titles | 4 (139 share one) | 142 |
| Distinct descriptions | 3 (140 share one) | 142 |
| `rel=canonical` | 0 | 142, all `https://designsystem.sameeracharya.com.np/<path>` |
| Open Graph / Twitter tags | 0 | 142 (title, description, url, image, card) |
| Share images | none | 134 per-component + 1 site image |
| Pages with ≠ 1 H1 | 55 | 0 |
| Pages skipping heading levels | 57 | 7 (h2 → h4 inside demo content; deferred) |
| `/robots.txt`, `/sitemap.xml` | 404 | 200 (sitemap: 142 URLs) |
| `/favicon.ico`, apple icon, manifest | 404 | 200 |
| Broken internal links | 0 | 0 |
| `npm run seo:audit` | — | 0 errors, 56 warnings |

The 56 warnings are descriptions shorter than 70 characters (short registry one-liners, e.g. Scheduler at 35 characters); they are accurate; Phase 2 can lengthen them from the usage notes.

## Groups

- **1A** Root metadata in `app/layout.tsx`: title template `%s · Sameer Design System`, default description, `applicationName`, Open Graph and Twitter defaults. Helper `pageMetadata()` in `app/site/seo.ts` builds a complete set per page, because Next merges metadata shallowly.
- **1B** Static pages: `/`, `/components`, `/docs/introduction`, `/docs/installation`, `/changelog`, `/case-study`, `/compare`, `/shadows` (the four client-component pages get a `layout.tsx` carrying their metadata).
- **1C** Component pages: `generateMetadata` in `app/(docs)/components/[id]/page.tsx`. Descriptions from `scripts/registry-descriptions.json` via `app/gallery/install.json`; 16 colliding pages have their own line in `app/site/component-meta.ts`, each checked against what the page renders. Titles drop parenthetical notes and add "component" except for foundations and state/image galleries.
- **1D** Share images: `app/site/og/og.tsx` (`next/og`, Manrope 500/600 woff vendored in `app/site/og/`, SA mark from `app/icon.svg`), `app/opengraph-image.tsx`, `app/(docs)/components/[id]/opengraph-image.tsx`.
- **1E** `app/sitemap.ts` (from `SECTIONS` plus top-level pages), `app/robots.ts` (allow all; AI crawler policy is D-Q5).
- **1F** `headingLevel` prop on `PageHeader` and `RecordHeader` (default 1, registry regenerated), 24 demo call sites pass 2, anatomy targets updated; one H1 on `/shadows` and `/compare`.
- **1G** `app/favicon.ico` (16/32/48), `app/apple-icon.png` (180, full-bleed), `app/manifest.ts`.
- **1H** `scripts/seo-audit.mjs` (`npm run seo:audit [baseUrl]`), this report, CHANGELOG entry.

## Not done / deferred

- 7 pages skip from h2 to h4 inside demo content (AI Assistant Message "Sources"; usage cards on activity timeline, number field, token input, status dot, time field, tree view).
- Duplicate hosts (ds-psi-six.vercel.app, ds-sawmeeracharya.vercel.app, ds.sameeracharya.com.np) still serve 200; canonicals now point to the main domain, but redirects need the owner's decision (D-Q1).
- No JSON-LD yet (Phase 2/3), no `llms.txt` yet (Phase 3).

## To ship

Nothing is pushed. When approved: `git push origin sameer sameer:dev`, check https://dev.designsystem.sameeracharya.com.np with `npm run seo:audit https://dev...` (needs Vercel login bypass, or run against a local build), then merge to `main`.
