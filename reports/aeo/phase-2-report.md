# Phase 2 report: AEO (answer-ready content and structured data)

Date: 2026-12-08 · Local commit on `sameer`, not pushed · Validated with `npm run seo:audit` against a local production build.

## Done

- **2A Answer-first intros.** Component pages already opened with a one-line "what it is" under the H1. Fixed a mismatch: the page showed the description of the *last* registry item it installs (e.g. "Cell renderers for Data Table" on the Data Table page, "Image or initials avatar…" on Status dot), while metadata used the first. Both now come from `componentMeta()` (`app/site/component-meta.ts`), so the visible sentence, the meta description and the JSON-LD description are the same text on all 134 component pages.
- **2B FAQ review.** All seven answers checked against the code and `package.json` (React 19, Tailwind v4, React Aria, TanStack Table, Recharts, Remix Icon, dark mode tokens, RTL via `DirectionProvider`). One change: "Is it free…" now says it is free to install and that no licence file is published yet, so commercial reuse should be checked (rule: no commercial-use claim before a licence). FAQ text moved to `app/site/landing/faq-data.ts` so the page and the FAQPage JSON-LD share one source.
- **2C JSON-LD** (`app/site/structured-data.tsx`, rendered with the escaping from the Next.js JSON-LD guide):
  - Home: `WebSite`, `FAQPage` (the visible FAQ, word for word).
  - Component pages: `BreadcrumbList` (the visible trail) and `SoftwareSourceCode` (name, visible description, URL, GitHub repository, TypeScript/React).
  - `/components`, `/docs/introduction`, `/docs/installation`, `/changelog`: `BreadcrumbList`.
  - Not added: `Person`/`author`, `license`, `Organization`, ratings — nothing on the site states them (decisions log D-Q2, D-Q3).
- **2D Semantic review.** All 142 pages: exactly one `<main>`, every `<nav>` has an accessible name, `<html lang="en-US">`. No changes needed.

## Validation

`npm run seo:audit` (extended: JSON-LD must parse, sitemap must equal the crawl, heading skips warn): 142 pages, sitemap 142, JSON-LD WebSite 1, FAQPage 1, BreadcrumbList 138, SoftwareSourceCode 134, **0 errors**. Warnings: 56 short descriptions, 7 heading-level skips (h2 → h4 inside demo content).

Not validated: Google Rich Results Test / Schema.org validator need a public URL; run them after deploy (steps in the final audit). Note Google shows FAQ rich results only for authoritative government/health sites since 2023, so FAQPage is for answer engines, not a SERP feature.
