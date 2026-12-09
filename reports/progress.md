# SEO, AEO and GEO progress log

Newest last. Times are local (Asia/Kathmandu not verified; machine time).

- 2026-12-08 · Phase 0 started. `memory.md` and `reports/` did not exist; started from scratch.
- 2026-12-08 · Phase 0: crawled all 142 production pages (metadata, headings, links), inspected routes and data sources. Baseline matches the earlier audit; 0 broken internal links, 0 orphans; 57 pages skip heading levels; extra H1s come from `PageHeader` and `RecordHeader` in demos.
- 2026-12-08 · Phase 0 done: `reports/seo/baseline-audit.md`, `reports/seo/baseline-pages.csv`, `reports/seo/implementation-plan.md`, `memory.md` (local, git-excluded).
- 2026-12-08 · Phase 1 1A–1C committed (`9a9c043`): title template, `pageMetadata()` helper, metadata on all static pages, `generateMetadata` for component pages, 16 hand-checked descriptions, `scripts/seo-audit.mjs`.
- 2026-12-08 · Phase 1 1D–1F committed (`6f82a16`): share images via `next/og`, sitemap (142 URLs) and robots, one H1 per page (`headingLevel` on PageHeader/RecordHeader, registry regenerated).
- 2026-12-08 · Phase 1 1G–1H: favicon.ico, apple-icon.png, manifest; `npm run seo:audit`; CHANGELOG entry; `reports/seo/phase-1-report.md`. Local build audit: 142 pages, 0 errors, 56 short-description warnings. Heading-level skips 57 → 7 (deferred). Nothing pushed.
- 2026-12-08 · Unattended run started: defaults for D-Q1…D-Q7 in `reports/decisions-log.md` (no push, no domain changes, no licence claims).
- 2026-12-08 · Phase 2 done: visible description = meta = JSON-LD on component pages; FAQ data module + licence caveat; WebSite/FAQPage/BreadcrumbList/SoftwareSourceCode JSON-LD; audit extended (JSON-LD parse, sitemap coverage, heading skips). Audit 0 errors. Report `reports/aeo/phase-2-report.md`.
- 2026-12-08 · Phase 3: /llms.txt (static route from the same data as the sitemap); llms-full.txt dropped (usage data is client-only); author skipped (D-Q3); crawler policy unchanged with research table (D-Q5); content opportunities plan. Report `reports/geo/phase-3-report.md`.
- 2026-12-08 · Phase 4: Related components (Built with / Used in / More in group) from registry imports; registry build writes `app/gallery/registry-deps.json`. Audit 0 errors. Report `reports/seo/internal-linking-audit.md`.
- 2026-12-08 · Phase 5: governance report (audit rules, page rules, CI recipe documented, not added).
- 2026-12-08 · Phase 6: monitoring docs (Search Console, Bing, schema validators, analytics options), monthly template, AI visibility tracker. Nothing set up (needs owner accounts).
- 2026-12-08 · Phase 7: final audit `reports/final-seo-aeo-geo-audit.md`. All phases complete locally; 8 local commits, nothing pushed.
- 2026-12-09 · Phase A close-out (uncommitted, owner's new rule: no commits): last 7 heading skips fixed (`h4` → `h3` in `app/usage/new.tsx` and `components/ai/source.tsx`, registry regenerated); audit now fails on heading skips and validates sitemap.xml, robots.txt, llms.txt and JSON-LD @context/@type; Playwright smoke suite (`npm run test:smoke`) 284/284.
- 2026-12-09 · Phase B refactor done (uncommitted, branch `refactor/overnight-2026-12-09`): see `REFACTOR_REPORT.md`.
