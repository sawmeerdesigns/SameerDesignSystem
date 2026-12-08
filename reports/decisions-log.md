# Decisions log (unattended run, 2026-12-08)

The owner asked for an unattended run with no questions. Each open decision got the most conservative reasonable default below. The standing rules (no push, no deploy, no DNS/domain changes, no licence claims without explicit approval) still apply and were not overridden.

| ID | Question | Decision taken | Why | Reversible by |
| --- | --- | --- | --- | --- |
| D-Q1 | Redirect duplicate hosts? | **Skipped.** No Vercel domain changes. Canonical tags already point to the main domain. | Rule: never redirect a domain or change deployment settings without explicit approval. | Owner runs the Vercel redirect (steps in final audit). |
| D-Q2 | Licence | **Skipped.** No licence file, no "free for commercial use" wording, no `license` in structured data. | Rule: no licence claims until established. | Add `LICENSE`, then FAQ + JSON-LD. |
| D-Q3 | Author byline | **No new byline.** Structured data names no person; the existing footer "Portfolio" link stays as is. | No owner-confirmed author details; JSON-LD must match visible content. | Add visible byline, then `author` in JSON-LD. |
| D-Q4 | Index `/compare`, `/shadows` | **Keep indexed** (no change). | Current behaviour; pages are real, unique content. | `robots: { index: false }` in their layouts. |
| D-Q5 | AI crawlers | **Allow all** (no change). | Current behaviour; the goal is AI visibility (GEO); blocking is a policy call for the owner. | Add rules in `app/robots.ts`. |
| D-Q6 | Analytics | **None added.** Options documented in Phase 6. | Adds a third party and possibly a cookie notice; owner's call. | Follow `reports/seo/monitoring.md`. |
| D-Q7 | Push to sameer/dev | **Not pushed.** Commits stay local on `sameer`. | Rule: never push without explicit approval; "don't wait for approval" is not that approval. | `git push origin sameer sameer:dev`. |
