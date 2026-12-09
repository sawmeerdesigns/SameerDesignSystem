# Refactor plan (Phase B)

Branch `refactor/overnight-2026-12-09` from `855cd69` (all changes uncommitted). Progress is marked here so the run can resume.

## Baseline (Step 1)

- TypeScript code: 29,585 lines in 227 files (cloc, excluding node_modules/build/public/memory). Folders: app 20,155 · components 11,276 · scripts 343 · styles 1,157 (`.refactor-baseline/cloc-*.txt`).
- Client bundle (`.next/static`): JS 3,113 KiB raw / 876 KiB gzip in 24 files; CSS 187 KiB / 27 KiB.
- Uncompressed JS fetched per route: `/` 1,411 KiB · `/components` 1,631 · `/components/forms-button` 1,565 · `/components/ai-assistant-message` 2,008 · `/docs/installation` 2,604 · `/case-study` 1,400.
- Typecheck pass · lint not configured · build pass · `npm run seo:audit` 0 errors · `npm run test:smoke` 284/284.
- `npm audit`: 1 critical (`next` 16.3.3, fixed in 16.5.1, minor upgrade).

## Verification gate for every batch

`npx tsc --noEmit` → `rm -rf .next && npx next build` → `next start -p 3200` → `npm run seo:audit` (0 errors) → `npm run test:smoke` (284/284: screenshots, `<head>`/JSON-LD/heading snapshots, console errors). Plus: server-HTML diff of all 142 routes against the baseline build (worktree, port 3201), ignoring scripts/chunk links/React `useId` values: must be 0. Any failure → revert the batch's files and log it.

## Findings (Step 2), ranked by impact, with decisions

Three read-only reviews (site/docs, gallery/usage/anatomy, components/hooks/utils/styles), checked against the repo's standards (AGENTS.md, UNSLOP.md) and the Fowler smell baseline from the code-review skill. Spec = the owner's brief: no visible, API or SEO change.

| # | Finding | Category | Decision | Status |
| --- | --- | --- | --- | --- |
| B1 | `app/site/nav.ts` imports `app/gallery/groups.ts`, which imports all 9 galleries → every docs page and `/` ship the whole gallery for link labels | performance | Split plain nav data into `app/gallery/nav-data.ts` | ✅ done (gate pass) |
| B2 | Gaps gallery (`app/gallery/gaps.tsx` + `gap-previews/*`, ~2,330 lines) registered in `GROUPS` but no `index.json` group → never rendered, still bundled | dead code | Move to `_to_delete/`, drop the `GROUPS` entry | ✅ done |
| B3 | `case-study.tsx` imports `Installation` from `component-page.tsx` (drags every gallery/usage/anatomy) and whole `USAGE`/`ANATOMY` for one entry; `install.tsx`, `components-index.tsx` import whole `ANATOMY` | performance | Move `Installation` to its own file; import group modules directly where one group is used | ✅ done (case study only; `install.tsx` and the index really use all groups) |
| B4 | `component-page.tsx` bundles all galleries, usage and anatomy for one group | performance | `next/dynamic` per group (SSR on, same HTML); verify TOC + no loading flash | ✅ done: `groups/*.tsx` + client `group-page.tsx`; server HTML identical on 142 pages |
| B5 | Identical demo data copied across files (`DEALS`/`DealRow`/`DealTable`, `Scrim`, `MONTHS`, `DAYS`, `TRANSFORMS`, `FIELDS`, `HEALTH_COLOR`, `isEmail`, `noop`×15) | duplication | One `app/gallery/demo-data.tsx` for byte-identical copies only | ✅ done: `isEmail`, `MONTHS` (cards pair), `DAYS`, `TRANSFORMS`, `HEALTH_COLOR`, `DEALS`/`DealRow`/`DealTable`, `Scrim`. Kept: `FIELDS` (same text but each file's `STAGES` differs), second `MONTHS` pair (different data), `noop` (one line = one import line). Plus all unused imports in `app/` removed (`tsc --noUnusedLocals` clean) |
| B6 | Dead exports: duplicate named+default gallery exports (3), `slug`, `Tile`, `Inset`, `componentTitle`, unused `activeId` prop on `DocsShell` | dead code | Remove | ✅ done |
| B7 | `docs/introduction` and `docs/installation` are `"use client"` without hooks; metadata sits in extra layouts | over-abstraction | Make server pages, fold metadata/JSON-LD in, move layouts to `_to_delete/` | ✅ done |
| B8 | Unneeded `"use client"` on `hero`, `charts`, `faq`, `announcement` | performance | Remove if build passes | ⚠️ partial: `announcement.tsx` only. `hero`, `charts`, `faq` reverted: they import `landing/shared.tsx`, which reads `buttonStyles` from a client module at module load (build error "Cannot read properties of undefined (reading 'lg')") |
| B9 | `chart-card.tsx` repeats the same XAxis/YAxis block 3× | duplication | Hoist constants like `GRID` | ✅ done |
| B10 | `scheduler.tsx` builds `Intl.DateTimeFormat` on every call/render | performance | Memoise per locale | ✅ done (module-level formatter cache) |
| B11 | `filter-builder.tsx:100` `crypto.randomUUID()` throws on non-secure (http) origins | robustness | Counter-based ids (not rendered) | ✅ done |
| B12 | `gallery/forms.tsx:249` `target="_blank"` without `rel` | security | Add `rel="noopener noreferrer"` | ✅ done (the only intended HTML change) |
| B13 | `next` 16.3.3 critical advisories (incl. next/og RCE) | security | Minor upgrade to 16.5.1 as its own batch; revert on any diff | ✅ done: `npm audit` 0 vulnerabilities; only build-generated `next/font` class names changed in HTML |

**Not doing (logged):**
- Near-duplicate demo data, `Screen`/`Row`/`Panel` wrappers: values or class names differ, so merging changes output.
- `styles/typography.css` one-line utilities (~350 lines): formatting churn, not clearer.
- react-aria `useDateFormatter`/`useHover`/`useFocusWithin` in date-picker/toast: adds an npm dependency to shipped registry items; `useHover` changes touch behaviour.
- `agent-log` derived-state reset, `pageRange` rewrite, `useEffectEvent` in toast/command-menu: change render timing or carry off-by-one risk for little gain.
- Unused `utils/scroll-direction.ts`, `utils/use-dismiss-on-outside-press.ts`: public registry items (API contract), kept.
- `source.tsx` link already has `rel="noreferrer"` (implies noopener); left.
- Markdown renderer in changelog: deliberate, no library installed.

## Step 5 review fixes (done)

Standards + Spec reviewers on `.refactor-baseline/phase-b.diff`. Fixed: orphaned `Scrim` comment over `Panel` (usage/new.tsx); duplicate `Deal` type (now exported from demo-data); `app/gallery/groups.ts` and `app/usage/index.ts` became unused → `_to_delete/`; filter-builder keeps `crypto.randomUUID()` when available (fallback only on http); second `target="_blank"` link (`usage/forms.tsx`) got `rel`; blank line restored in anatomy/new.tsx; demo-data imports ordered like neighbours. Not changed (logged): `H2` in installation.tsx vs prose.tsx (classes differ: prose adds `pt-4`); eight near-identical `groups/*.tsx` files (needed for per-group code splitting).

**All items done. Final gate: PASS.**
