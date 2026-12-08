# Final SEO / AEO / GEO audit

Date: 2026-12-08 (unattended run). Branch `sameer`, 8 local commits ahead of `origin/sameer` (the 7 below plus this report). **Nothing pushed, nothing deployed.** Production (https://designsystem.sameeracharya.com.np) still serves the baseline. All numbers below are from a local production build (`next build` + `next start`).

## Scorecard

| Area | Baseline (production) | Now (local build) |
| --- | --- | --- |
| Pages | 142, all 200 | 142, all 200 |
| Unique titles / descriptions | 4 / 3 | 142 / 142 |
| Canonical URLs | 0 | 142 (absolute, main domain) |
| Open Graph + Twitter + share image | 0 | 142 (134 per-component images) |
| One H1 per page | 87 of 142 | 142 of 142 |
| Pages skipping heading levels | 57 | 7 (warning) |
| JSON-LD | 0 | WebSite, FAQPage, 138 BreadcrumbList, 134 SoftwareSourceCode — all from visible text |
| robots.txt / sitemap.xml / llms.txt | 404 / 404 / 404 | 200 / 200 (142 URLs) / 200 |
| favicon.ico / apple icon / manifest | 404 / — / — | 200 / 200 / 200 |
| Contextual internal links | prev/next + sidebar | + Related components on all 134 component pages |
| Broken internal links | 0 | 0 |
| Automated check | none | `npm run seo:audit`: 0 errors, 63 warnings |
| Typecheck / build | pass | pass (287 static routes) |

## Commits (local, `sameer`)

| Commit | What |
| --- | --- |
| `9a9c043` | 1A–1C metadata, canonicals, OG/Twitter, component descriptions, audit script, Phase 0 reports |
| `6f82a16` | 1D–1F share images, sitemap/robots, one H1 per page (`headingLevel` prop) |
| `4f2b157` | 1G–1H icons, manifest, `seo:audit`, Phase 1 report |
| `edf2773` | Phase 2 JSON-LD, one description source, FAQ licence caveat, audit extended |
| `532a9a0` | Phase 3 `/llms.txt`, crawler and content reports |
| `8121558` | Phase 4 related components |
| `a0c8208` | Phases 5–6 governance and monitoring docs |

Reports: `reports/seo/` (baseline, plan, phase 1, internal linking, governance, monitoring, monthly template), `reports/aeo/phase-2-report.md`, `reports/geo/` (phase 3, content opportunities, AI visibility tracker), `reports/decisions-log.md`, `reports/progress.md`.

## Decisions taken without the owner

See `reports/decisions-log.md`. In short: no push, no domain redirects, no licence, no author byline, `/compare` and `/shadows` stay indexed, all crawlers allowed, no analytics. Every one is reversible and none changes production.

## Skipped or deferred, and why

| Item | Why | Next step |
| --- | --- | --- |
| Push to `sameer`/`dev` | Standing rule: explicit approval needed | Owner: `git push origin sameer sameer:dev`, review on the dev URL |
| Redirect duplicate hosts (ds-psi-six.vercel.app, ds-sawmeeracharya.vercel.app, ds.sameeracharya.com.np) | Domain/deployment change needs approval | Vercel → Project → Domains → set each to "Redirect to designsystem.sameeracharya.com.np" (308). Keep the `*.vercel.app` production alias if other tooling uses it. |
| Licence (D-Q2) | No claim without a licence | Add `LICENSE`; update FAQ; optional `license` in SoftwareSourceCode JSON-LD |
| Author byline (D-Q3) | No confirmed details | Visible byline, then `author` in JSON-LD |
| `llms-full.txt` | Usage "use/avoid" data sits in client modules | Move `use`/`avoid` to plain `.ts`, then add the route |
| 7 heading skips (h2 → h4) | Inside demo/component markup (AI Assistant Message "Sources", 6 usage screens) | Change those `h4` to `h3` or pass a level |
| 56 short descriptions | Registry one-liners are accurate but < 70 chars; lengthening is copywriting | Extend in `scripts/registry-descriptions.json` (also improves the shadcn registry) |
| Search Console, Bing, analytics, rich-result tests | Need owner accounts and a deployed site | `reports/seo/monitoring.md` |

## Risks to check on review

- `PageHeader` / `RecordHeader` gained an optional `headingLevel` prop (default 1): installs are unaffected; the registry JSON for both changed.
- Component pages now show the *first* registry item's description; six multi-item pages show different text than before (more accurate; listed in the Phase 2 report).
- FAQ "Is it free…" answer has a new final sentence about the missing licence.
- New "Related components" section and TOC entry on every component page.
- `npm run registry` now also writes `app/gallery/registry-deps.json`.

## After deploy (owner)

1. `npm run seo:audit https://designsystem.sameeracharya.com.np` → expect 0 errors.
2. Rich Results Test + schema.org validator on `/` and one component page.
3. Search Console + Bing: verify, submit sitemap (`reports/seo/monitoring.md`).
4. First AI visibility run (`reports/geo/ai-visibility-tracker.md`) about two to four weeks after deploy.
