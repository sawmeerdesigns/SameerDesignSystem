# Changelog

All changes to the design system, newest first. Each entry says what changed, where (code and/or Figma), and why.
Gallery: `/`. Side-by-side screenshots: `/compare`.

## 2026-12-07 · Shadows, inner shadows, alert card, feature comparison, chart card v1 → v2 patterns

Scope: the normal (non-AI) components. AI components are untouched and keep the previous shadow recipe until the AI pass.

### Shadows (code: `styles/theme.css`)
- **Replaced the shadow system.** The Figma recipe was neumorphic: four layers, two of them `inset` (an inner shadow on every card and overlay). It is now one elevation scale with two outer layers (direct + ambient), tinted warm toward the brand neutrals, and **no inset layer anywhere**.
  - Tier 1 resting cards and controls · 2 menus, popovers, toasts · 3 raised panels · 4 modals and sheets · 5 top-most.
  - Dark mode has its own deeper-alpha values in the `.dark` block, so elevation still reads on dark ground.
  - The colour families (`shadow-brand-*`, `-success-*`, `-warning-*`, `-error-*`, `-info-*`) alias the same scale.
- **Inner shadow removed from** (all through the token change, no per-component overrides): calendar / date picker, menu, command menu, modal, bottom sheet, toast, alert card, pricing card (highlighted off / on / disabled), billing toggle, pricing with toggle, card base tones, variants by tone (alert card), basic card, action card, card with icon, card with image, compact / interactive / expandable cards (default and disabled), popover, tooltip, dropdown, select, input fields.
- **AI frozen:** `shadow-ai-*` and the three AI components that used `shadow-white-*` (action card, chat container scroll button, suggested prompts) now point at `shadow-legacy-*`, the old recipe, so AI looks exactly as before.

### Alert card (code: `components/base/alert/alert.tsx` card variant, `components/application/cards/alert-card.tsx`)
- Card header (icon + title) and body text are one group with **4px** between them.
- The next-step text button (View forecast, View deal, Review, Retry, Update…) sits **12px** below that group (was 4–8px, so it read as part of the body).

### Feature comparison (code: `components/application/pricing/feature-comparison.tsx`)
- Rows can be **grouped**: a new optional `group` on each feature puts it under a group heading row (Workspace, Insights, Security). 24px above each heading, 8px below.
- Plan header: name + price are one group (4px); the CTA sits **16px** below. Header padding 16px sides, 16 top, 20 bottom.
- Feature rows: 12px vertical padding (was 8), 16px start padding (was 12).
- The highlighted plan's side borders now run unbroken through group rows.

### Chart card v1 → v2 patterns (code: `components/application/cards/mini-chart-card.tsx`)
- v1 is rebuilt on the Chart Card v2 patterns: v2 padding (16, 24 from md), Heading-2 value, the v2 **Trend Badge** pill (was plain coloured text), and v2's **"See details →" footer link** when `href` is set (the whole card was the link before).
- `onPress` still makes the whole card pressable. Props are unchanged.

### Figma
- Pending in this pass: update the Before (Figma) components to match the coded After for breadcrumbs, pagination, sidebar, top navigation bar, modal, alert banner, table cells and feature comparison, plus the new shadow styles. Logged here when done.

## 2026-12-07 · High-priority gaps built
- New gallery group **New components (from gaps)**; the Gaps list links each built item to its preview.
- CRM: pipeline board (drag or keyboard "Move to"), activity timeline, record header, inline edit field, filter builder with saved views.
- Base: number field, token input, date range picker field. AI: answer feedback (neutral).
- States: data table (loading, error, empty, column menu, sticky header), select and combobox (groups, loading, multi-select, no results), chart card (loading, empty, error).
- Behaviour change: the combobox now stays open with "No results" when nothing matches.

## 2026-12-07 · AI colour pass
- AI is neutral at rest; gold (`ai-accent`) only for the AI action (Generate) and live states (composer rim, stream caret, live dots). AI focus rings use `focus-ring`. Removed the flat `bg-ai-gradient` / `bg-ai-surface-gradient`. Details in `AI_PATTERNS.md`.
- `/compare` AI items show three columns: Figma, unslop gold, neutral.

## Earlier
- Unslop polish pass: see `UNSLOP.md` and `/compare`.
- Design system coded from the Figma file `rzif2bnHjKWQzRlVlqcfVF`: see `README.md`.
