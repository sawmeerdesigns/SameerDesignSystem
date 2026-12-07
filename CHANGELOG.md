# Changelog

All changes to the design system, newest first. Each entry says what changed, where (code and/or Figma), and why.
Gallery: `/`. Side-by-side screenshots: `/compare`.

## 2026-12-07 · UI/UX playbook pass (normal components)

Checked the non-AI components against the checkable rules in the UI/UX Skills and Guidelines Playbook. Already compliant, so nothing to change: no `transition: all`; every focusable control has a visible focus ring; `…` instead of `...`; disabled opacity 40–50%; smallest target 24px (Button sm); toasts announced through a polite live region (errors use `role="alert"`); `lang` set; tabular figures on numbers; drag on the pipeline board has a keyboard "Move to" alternative.

Fixed:
- **Read-only fields differ from disabled** (playbook §4): read-only inputs drop the border, use a quiet Surface/Secondary fill and keep full-contrast text, and stay focusable. Disabled stays greyed. Demo: Forms → Text input → "Read-only". (`components/base/input/field.tsx`)
- **Press feedback** (playbook §7): buttons scale to 0.97 while pressed (120ms), with transform added to the transition list and switched off under reduced motion and for link buttons. (`components/base/buttons/button.tsx`)
- **Browser surfaces themed** (pre-delivery checklist): text selection uses the brand-200 tint, the caret uses Border/Focus, scrollbars are thin with the Border/Default thumb. (`styles/globals.css`)
- **Balanced headings** (playbook §2): `text-wrap: balance` on h1–h4.
- **Skip link** (WCAG 2.4.1): "Skip to content" appears on first Tab in the gallery. (`app/page.tsx`)

Not changed, on purpose:
- Body text stays 14px (Body-2). The playbook's 16px minimum is for reading surfaces; this is a dense Operate-mode CRM. Inputs are also 14px, so iOS may zoom them on focus; raise inputs to 16px on mobile if that shows up in testing.
- Easing stays the single `ease-standard` curve from UNSLOP. The playbook prefers a stronger ease-out for enter and exit; adopt it as a token if motion feels soft.
- The gallery section titles "Alert — banner" / "Alert — card" keep the em dash because renaming them changes the `/compare` anchors.
- Base `Button` is shared, so AI components that use it also get the press scale. No AI component file was edited.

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

### Figma (file `rzif2bnHjKWQzRlVlqcfVF`, also logged on the Figma "Change Log" page)
- **Shadow styles:** all 30 non-AI `Shadow/*` effect styles (White, Brand, Success, Warning, Error, Info × 1–5) now use the two-layer outer elevation scale above, with no inner shadow. They were edited in place, so every component using them updated. No unstyled inner shadows were left: Modal and Date & Time Picker were scanned and came back clean.
- **AI kept as is:** new `Shadow/Legacy/1–5` styles hold the old recipe, and the 111 AI-page nodes that used `Shadow/White/*` were moved onto them. `Shadow/AI/*` is unchanged.
- **Before → After component updates.** All were edited in place, so variant names, properties and instances are kept.
  - **Breadcrumbs:**
    - Crumbs are Text/Secondary and the current one is Text/Primary.
    - The separator is a 16px chevron_right in Icon/Tertiary.
    - The home icon is a line icon.
  - **Pagination:** buttons are Neutral Outline (secondary), so only the selected page is gold. "Load more" is now sentence case, and page numbers use Label-1.
  - **Sidebar:**
    - Rows are 36 tall with a centred 2×20 indicator.
    - The selected icon is Icon/Primary, and counts are tertiary text instead of a blue pill.
    - Nav items: Dashboard, Deals, Contacts and Pipelines, then a "Workspace" section with Reports and Settings.
    - The collapsed rail matches.
  - **Top navigation bar:** bell and grid icons, a gold count badge, and the "Search" placeholder.
  - **Modal:** CRM copy and actions per type (Delete Acme Corp renewal? · Pipeline stages changed · Mark deal as lost?).
  - **Alert, banner and card:**
    - The warning icon is a line icon.
    - CRM copy per tone.
    - On the card, header and body are grouped 4px apart, with the link 12px below.
  - **Card: Variants by tone:** the same alert-card grouping, with copy Forecast updated · Deal won · Deal stalled · Sync failed.
  - **Table cells:** the link cell is Text/Primary with a Border/Default underline instead of blue, and the copy is CRM.
  - **Feature comparison:**
    - Plan name and price are grouped 4px apart, with the CTA 16px below.
    - Rows are grouped under Workspace, Insights and Security headings, with 12px row padding.
    - "Recommended" is quiet text, and the highlighted column's borders are continuous.
- **New icon components** on the Icons page: home, notifications, grid_view, dashboard, work, account_box, account_tree, warning_amber.
- **Figma limits:**
  - **Tabular figures:** the plugin API can't set them.
  - **Raw spacing values:** two values have no spacing variable, the sidebar section break (22px) and the rail break (10px).
  - **Mobile feature comparison:** "Pro" and "Recommended" wrap at 130px columns; code scrolls instead.
  - **Sidebar icons:** Reports and Settings are filled while the rest are line icons. They should be swapped to outline.
  - **Variants by tone:** its instances still point at a legacy Alert set (468:795).
  - **Docs pages:** the Top nav and Alert docs pages may still describe the old blue badge or icons.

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
