# Content opportunities (plan only, nothing published)

Questions people and answer engines ask that the site could answer from facts it already has. Each item names its source of truth so nothing is invented. Ranked by effort vs. likely value.

1. **"How to add a component from a shadcn registry URL"** — already covered by `/docs/installation`; add a short "Troubleshooting" section (Tailwind v3 projects, missing `@/` alias, re-installing the theme). Source: the install flow and `components.json`.
2. **Per-component "When to use / when not to"** — the Usage section already says this on 100+ pages; making it a plain `.ts` data file (see Phase 3 report) also unlocks `llms-full.txt`.
3. **AI pattern guides** (31 AI components): "How to show sources in an AI answer", "Streaming states for an assistant message", "Context chips in a prompt composer". Source: the AI gallery and usage screens; one docs page per pattern, linking the components.
4. **Comparison page** "Sameer Design System vs. shadcn/ui" — only factual differences (tokens, AI components, CRM blocks, React Aria); needs the owner's review before publishing.
5. **Figma ↔ code mapping** — the case study and `/compare` already show it; a docs page "Using the Figma file with the code" once the Figma file's sharing status is decided.
6. **Accessibility statement** — what React Aria provides, keyboard support per component. Must be verified per component before publishing; do not claim WCAG conformance without an audit.

Not recommended: generic blog posts, AI-written articles, or claims about adoption, users or ratings (no data).
