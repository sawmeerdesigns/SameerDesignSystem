# Phase 3 report: GEO (generative engine visibility)

Date: 2026-12-08 · Local commit on `sameer`, not pushed.

## 3A llms.txt — done

- `/llms.txt` (static route `app/llms.txt/route.ts`, builder `app/site/llms.ts`): site summary, install pattern, repository, the four docs pages, then every component page grouped as in the sidebar with its one-line description (138 links). Built from the same data as the sitemap and the meta descriptions, so it cannot drift; the build throws if a sidebar guide is missing from the docs list.
- `llms-full.txt`: **not added.** The useful extra content (each component's "use it for / avoid it for" lists) lives in `app/usage/*`, which are client modules mixed with JSX screens; a server route only receives client references from them. Splitting the data out is a larger refactor than its value justifies now. Logged as a follow-up (move `use`/`avoid` into a plain `.ts` file, then add the route).

## 3B Author identity — skipped (decision D-Q3)

No visible byline exists and no owner-confirmed author details were given. Nothing was added to pages or JSON-LD. To do when approved: a visible "Designed and built by …" line (footer or `/case-study`), then `author`/`creator` (`Person` with `url` to the portfolio) in the WebSite and SoftwareSourceCode JSON-LD.

## 3C Crawler policy — no change (decision D-Q5)

`robots.txt` allows every crawler. Known AI user agents (verify against each vendor's current docs before adding rules):

| Vendor | Search / answer (cites and links) | User-initiated fetch | Model training |
| --- | --- | --- | --- |
| OpenAI | OAI-SearchBot | ChatGPT-User | GPTBot |
| Anthropic | Claude-SearchBot | Claude-User | ClaudeBot |
| Perplexity | PerplexityBot | Perplexity-User | — |
| Google | Googlebot (AI Overviews use the normal index) | — | Google-Extended (token, not a crawler) |
| Apple | Applebot | — | Applebot-Extended (token) |
| Common Crawl | — | — | CCBot |

Recommendation for the owner: keep search and user-fetch agents allowed (they drive citations, the goal of GEO). Blocking training agents is a values choice, not an SEO one; for a public, copy-the-source design system there is little to protect. Example rule if wanted: `{ userAgent: ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended", "Applebot-Extended"], disallow: "/" }` added to `app/robots.ts`.

## 3D Content opportunities — plan only

See `reports/geo/content-opportunities.md`. Nothing was published.
