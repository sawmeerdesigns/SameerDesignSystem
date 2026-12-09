# Overnight report

## Phase A — SEO / AEO / GEO (complete)

All phases of the plan in `reports/seo/implementation-plan.md` are done. Phases 0–7 were committed earlier on `sameer` (`9a9c043` … `855cd69`, 8 commits, not pushed); the close-out below is **uncommitted** (owner rule for this run: no commits).

| Phase | Status | Evidence |
| --- | --- | --- |
| 0 Baseline audit + plan | ✅ | `reports/seo/baseline-audit.md`, `implementation-plan.md` |
| 1 Technical foundation (titles, descriptions, canonical, OG/Twitter, share images, sitemap, robots, icons, manifest, one H1) | ✅ | `reports/seo/phase-1-report.md` |
| 2 AEO (JSON-LD from visible content, FAQ review, semantic review) | ✅ | `reports/aeo/phase-2-report.md` |
| 3 GEO (`/llms.txt`, crawler policy, content plan) | ✅ (author byline skipped, D-Q3) | `reports/geo/phase-3-report.md` |
| 4 Internal linking (related components) | ✅ | `reports/seo/internal-linking-audit.md` |
| 5 Governance (`npm run seo:audit`) | ✅ | `reports/seo/governance-report.md` |
| 6 Monitoring docs | ✅ (accounts needed to set up) | `reports/seo/monitoring.md` |
| 7 Final audit | ✅ | `reports/final-seo-aeo-geo-audit.md` |

**Close-out this run**
- Fixed the last 7 heading-level skips (h2 → h4): `app/usage/new.tsx` card titles and `components/ai/source.tsx` "Sources" are now `h3` (same classes, no visual change); registry regenerated (`public/r/source.json`).
- `scripts/seo-audit.mjs` now also fails on heading skips, JSON-LD without schema.org `@context`/`@type`, a malformed `sitemap.xml` (not a sitemaps.org urlset, duplicate entries), unexpected `robots.txt` lines or a missing Sitemap line, and a malformed `llms.txt` (one H1, `>` summary, every link line well-formed and pointing to a crawled page).
- New Playwright smoke suite (`npm run test:smoke`, `playwright.config.ts`, `tests/smoke.spec.ts`): every sitemap route at 1280 px and 390 px; fails on non-200, console errors, failed requests, screenshot diff or a changed `<head>`/JSON-LD/heading outline. Baselines in `.refactor-baseline/` (git-excluded).
- Bug found by the suite: none introduced by the SEO work. The only failed request is `/avatars/does-not-exist.png`, a deliberate broken image in the Avatar demo (pre-existing, shows the initials fallback); allow-listed in the test.
- Added dev dependency `@playwright/test@1.63.0` (matches the Chromium build already on this machine, so no browser download).

**Checks (local production build)**
| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | pass |
| Lint | not configured (no ESLint config, no `lint` script; pre-existing) |
| Production build | pass (286 static routes) |
| `npm run seo:audit` | 142 pages, 0 errors, 56 warnings (descriptions < 70 chars) |
| `npm run test:smoke` | 284/284 pass, run twice (stable) |

**Unfinished in Phase A, by rule:** push, duplicate-host redirects, licence, author byline (see `reports/decisions-log.md`). Not done by choice: lengthening the 56 short descriptions (copywriting; they are accurate) and `llms-full.txt` (usage data is client-only).

**Patch files:** `.refactor-baseline/phase-a-seo-committed.patch` (the 8 commits) and `.refactor-baseline/phase-a-seo.patch` (uncommitted close-out).

---

## Phase B — Refactor (complete)

**Start:** commit `855cd69` + the Phase A patch (uncommitted), branch `refactor/overnight-2026-12-09` (local, created from `sameer`). **Nothing committed, pushed or deleted.** Full diff of Phase B alone: `.refactor-baseline/phase-b.diff` (regenerate the same way before review; paths carry a stray `a`/`b` prefix).

### Results

| Measure | Before | After |
| --- | --- | --- |
| TypeScript lines (cloc, code only) | 29,585 | 27,388 (−2,197, −7.4%) |
| `app/` | 20,155 | 17,961 |
| `components/` | 11,276 | 11,272 |
| Git diff (Phase B + Phase A close-out) | — | 60 files, +501 / −2,948 |
| First-load JS, `/components/<id>` (gzip) | 824 KiB | 410–435 KiB (−48%) |
| First-load JS, `/docs/*`, `/changelog` (gzip) | 726–729 KiB | 282–283 KiB (−61%) |
| First-load JS, `/` and `/components` (gzip) | 777 / 770 KiB | 726 / 720 KiB (−7%) |
| First-load JS, `/case-study` (gzip) | 835 KiB | 660 KiB (−21%) |
| All client JS in `.next/static` (gzip) | 876 KiB in 24 files | 1,102 KiB in 72 files* |
| `npm audit` | 1 critical (next) | 0 |

\* Total grows because each group's demos are now separate chunks (some shared code is duplicated across them); what a visitor downloads per page is the first-load figure, which fell on every page measured. Measured by summing the scripts each page's server HTML references (`.refactor-baseline/firstload-before.txt`; method in the scratch script `firstload.mjs`).

### Changes by folder

- **`app/gallery/`**: plain nav data split into `nav-data.ts` (no component imports) — the cause of every docs page shipping the whole gallery. Byte-identical demo data shared through `demo-data.tsx`. Duplicate named+default exports removed in `new-*-2.tsx`. `slug` un-exported.
- **`app/(docs)/components/[id]/`**: page split per group: `groups/<group>.tsx` (gallery + usage + anatomy of one group) loaded through `group-page.tsx` with `next/dynamic` (server-rendered, identical HTML). `ComponentPage` → `ComponentView` taking the group's data as props. `Installation` moved to `app/site/installation.tsx`.
- **`app/(docs)/docs/introduction|installation`**: server components again; metadata and breadcrumb JSON-LD folded into `page.tsx` (same output); the two metadata-only layouts parked.
- **`app/case-study/`**: imports one usage group and one anatomy group instead of all of them.
- **`app/site/`**: unused `activeId` prop removed from `DocsShell`; `announcement.tsx` is a server component; unused exports un-exported.
- **`app/usage/`, `app/anatomy/`**: duplicates moved to `demo-data.tsx`; unused imports removed (`tsc --noUnusedLocals` is clean for `app/`, `components/`, `scripts/`).
- **`components/`** (shipped via the registry, public API unchanged; `public/r` regenerated, only file contents of these items changed): `chart-card` axes hoisted to constants (3 copies → 1); `scheduler` reuses `Intl.DateTimeFormat` instances via a small cache; `filter-builder` falls back to a counter id where `crypto.randomUUID()` is unavailable (plain http; it used to throw); `segmented-control` unused import.
- **Tooling**: `tsconfig.json` excludes `_to_delete`; `playwright.config.ts` gets `retries: 1` (the streamed-text demo runs on a timer).

### Libraries

- Added (dev): `@playwright/test@1.63.0` — smoke/visual/SEO regression suite; matches the locally installed Chromium, no browser download.
- Upgraded: `next` 16.3.3 → 16.5.1 (minor, exact pin) — fixes the critical advisories incl. RCE in `next/og` `ImageResponse`, which the SEO share images use.
- Removed: none. No runtime library replaced hand-written code: reviewers found no case that clearly saves code without adding a dependency to shipped registry items (react-aria `useDateFormatter`/`useHover`) or changing the DOM (token input → ComboBox).

### Files moved to `_to_delete/` (git-excluded locally; 2,500+ lines)

- `app/gallery/gaps.tsx`, `app/gallery/gap-previews/{base,crm-ai,states}.tsx` — registered in the gallery list but no route ever rendered them; still bundled.
- `app/gallery/groups.ts` — replaced by `nav-data.ts` + per-group modules; no importers left.
- `app/usage/index.ts` — barrel with no importers left.
- `app/(docs)/docs/introduction/layout.tsx`, `app/(docs)/docs/installation/layout.tsx` — metadata now lives in the pages.

### Security

- Fixed: `next` advisories (upgrade); `rel="noopener noreferrer"` on the two demo links with `target="_blank"` (`app/gallery/forms.tsx`, `app/usage/forms.tsx`).
- Checked, no action: `dangerouslySetInnerHTML` only for the constant theme script and escaped JSON-LD; no `eval`/`new Function`; no hard-coded secrets in source (`.env*` files not opened); `components/ai/source.tsx` already uses `rel="noreferrer"`.
- Recommended, not applied (headers/CSP are out of scope): add security headers in `next.config.ts` (`Content-Security-Policy` allowing the inline theme script by hash, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`).

### Skipped or reverted, and why

- `"use client"` removal from `hero`, `charts`, `faq`: build error — they import `landing/shared.tsx`, which reads `buttonStyles` from a client module at load time. Reverted; `announcement.tsx` kept as server.
- `FIELDS` dedupe: same text, but each file's `STAGES` differs → reverted.
- Second `MONTHS` pair (different data), `noop` (one line = one import line), near-duplicate `Screen`/`Row`/`Panel` wrappers (different class names): left.
- `typography.css` one-line reformat (~350 lines): churn, not clarity.
- react-aria hooks in `date-picker`/`toast`, `agent-log` reset, `pageRange` rewrite, `useEffectEvent`: new dependency for installers, timing/visual change, or off-by-one risk.
- Unused `utils/scroll-direction.ts`, `utils/use-dismiss-on-outside-press.ts`: public registry items, kept.
- `install.tsx` (home) and the components index still import all anatomy: they render tiles from all seven groups.
- `H2` in `app/site/installation.tsx` vs `app/site/prose.tsx`: classes differ (`pt-4`), so not merged.

### Final checks (local production build)

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` (+ `--noUnusedLocals` for app/components/scripts) | pass / clean |
| Lint | not configured (pre-existing) |
| `next build` | pass (286 static routes) |
| `npm run seo:audit` | 142 pages, 0 errors (56 short-description warnings, pre-existing) |
| `npm run test:smoke` | 284/284 — full-page screenshots desktop + mobile, `<head>`/JSON-LD/heading snapshots, no console errors or failed requests |
| Server-HTML diff vs. baseline build, all 142 routes | 0 differences after ignoring script/chunk tags, React `useId` values, `next/font` class names (build output) and the two added `rel` attributes |

### Check in the morning

1. Review `git diff` on `refactor/overnight-2026-12-09` (or `.refactor-baseline/phase-b.diff`); the Phase A close-out is in `.refactor-baseline/phase-a-seo.patch`.
2. Click through a few component pages in a browser (`npm run dev`): Preview/Code tabs, Usage, Anatomy, Related, previous/next — the demos now load per group.
3. Scheduler and Filter builder pages: add a rule, switch weeks.
4. Decide on `_to_delete/` (delete, or restore the gaps backlog elsewhere).
5. Next 16.5.1: skim its release notes; Vercel will build with it once pushed.
6. Housekeeping: a temporary baseline worktree is registered at `/private/tmp/claude-501/s/835665955601/scratchpad/base`; run `git worktree prune` after the scratch folder is cleared.
7. Nothing is committed. When happy: commit on the branch, merge into `sameer`, push `sameer` and `dev` (your call).
