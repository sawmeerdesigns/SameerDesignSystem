# Sameer Design System

A warm-neutral, gold-accent design system for your interface, first built for a CRM, built from Figma and shipped as source: Next.js, React Aria and Tailwind CSS v4, light and dark, tabular numbers, Radix-style shadows.

Live gallery: **https://designsystem.sameeracharya.com.np**

Demo video (28 s, narrated): [watch](https://designsystem.sameeracharya.com.np/demo/sameer-design-system-demo.mp4) · [download from the release](https://github.com/sawmeerdesigns/SameerDesignSystem/releases/tag/demo-2026-12-08)

## Why

- **Made for a CRM.** Pipeline board, record header, activity timeline, filter builder, data table and scheduler sit next to the buttons and inputs they are built from.
- **Source, not a package.** `npx shadcn@latest add` copies the files into your project. Change anything.
- **One set of tokens.** Brand ramps, semantic Light/Dark tokens, a composite type scale and radius come straight from the Figma variables. The default Tailwind palette is removed, so off-system colours don't compile.
- **Accessible by default.** React Aria Components underneath: keyboard, focus and screen-reader behaviour come with every control.
- **Numbers line up.** Tabular figures everywhere: tables, prices, timers, dates.
- **Quiet elevation.** Radix Themes' layered shadow recipe, tuned separately for light and dark.
- **An AI layer that fits.** Composer, streamed answers, agent thinking and agent log share the same tokens and one restrained gold accent.
- **RTL ready.** Logical properties and a `DirectionProvider`, so Arabic and Hebrew layouts mirror correctly.

## What's in this repository

- 133 installable items: application blocks, base components, AI components, and foundations (tokens, type scale, direction). The catalogue is below.
- The gallery app: every component in light and dark at `/`, one page per component at `/components/<id>` with its install command and anatomy, before/after screenshots at `/compare`, and the shadow scale at `/shadows`.
- `public/r/`: the shadcn-compatible registry the install commands read. `npm run registry` rebuilds it from `components/`, `utils/` and `styles/`.

## Run it locally

```bash
npm install
npm run dev          # gallery at http://localhost:3000
npx tsc --noEmit     # typecheck
npm run registry     # rebuild public/r/*.json after changing a component
```

## Install into an existing project

Every component installs on its own, as source, into a Next.js (or any React + Tailwind v4) project with the shadcn CLI. Files land at the same paths as in this repository (`components/base/buttons/button.tsx`, `utils/cx.ts`, ...), so the `@/` imports work as long as your `tsconfig.json` maps `@/*` to the project root.

### 1. Point the CLI at this registry

Add a `components.json` at your project root (or add the `registries` entry to the one you have):

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": { "config": "", "css": "app/globals.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": { "components": "@/components", "utils": "@/utils/cx", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" },
  "registries": { "@sameer": "https://designsystem.sameeracharya.com.np/r/{name}.json" }
}
```

### 2. Install the theme once

```bash
npx shadcn@latest add @sameer/theme
```

This adds `styles/theme.css` (tokens), `styles/typography.css` (type scale), `styles/globals.css` (Tailwind entry and base styles) and `utils/cx.ts`, and installs `tailwind-merge`. Import `@/styles/globals.css` in your root layout in place of your own globals file; it already does `@import "tailwindcss"`. The fonts are Manrope and Roboto Mono, read from `--font-manrope` and `--font-roboto-mono`; load them with `next/font/google` and the `variable` option, as in [`app/layout.tsx`](app/layout.tsx). Dark mode is the `.dark` class on `<html>`.

Every component lists the theme as a dependency, so the CLI adds these files with the first component anyway; the layout import and fonts are the parts you do by hand.

### 3. Add components

```bash
npx shadcn@latest add @sameer/button
npx shadcn@latest add @sameer/data-table @sameer/select @sameer/pipeline-board   # several at once
```

Internal dependencies come along (Data Table brings Button, Checkbox, Dropdown, Search Input, Skeleton...), and npm packages it imports (`react-aria-components`, `@remixicon/react`, `@tanstack/react-table`, ...) are installed for you.

Without the `registries` entry, use the full URL. It does the same thing:

```bash
npx shadcn@latest add https://designsystem.sameeracharya.com.np/r/button.json
npx shadcn@latest add https://designsystem.sameeracharya.com.np/r/data-table.json https://designsystem.sameeracharya.com.np/r/select.json
```

The full list of item names is in [`public/r/registry.json`](public/r/registry.json). There is no single "install everything" item; to take the whole catalogue, pass every name from that file.

## RTL

Components use logical properties (`ps`/`pe`, `ms`/`me`, `start`/`end`, `text-start`/`text-end`) and `rtl:` variants where a glyph or motion has to mirror. Wrap the app in `DirectionProvider` so CSS direction, React Aria's keyboard behaviour and portalled menus agree:

```tsx
import { DirectionProvider } from "@/components/foundations/direction/direction";

<html lang="ar" dir="rtl">
  <body>
    <DirectionProvider locale="ar">{children}</DirectionProvider>
  </body>
</html>
```

Install it with `npx shadcn@latest add @sameer/direction`. Use `he` for Hebrew; nest providers for regions in another language.

## Components

### Application blocks

CRM screens and panels: pipeline, record header, tables, cards, charts, pricing, navigation.

| Component | What it is | Install |
| --- | --- | --- |
| [Activity Timeline](https://designsystem.sameeracharya.com.np/components/new-activity-timeline) | Calls, emails, notes, meetings and stage changes on a record, grouped by day. | `npx shadcn@latest add @sameer/activity-timeline` |
| [Alert Card](https://designsystem.sameeracharya.com.np/components/cards-variants-by-tone-alert-card) | Elevated status card (info, success, warning, error) with a next-step link. | `npx shadcn@latest add @sameer/alert-card` |
| [Bar Chart](https://designsystem.sameeracharya.com.np/components/data-display-bar-chart-highlight-last) | Recharts bar chart in the system's colours with the last bar highlighted. | `npx shadcn@latest add @sameer/bar-chart` |
| [Basic Card](https://designsystem.sameeracharya.com.np/components/cards-basic-card) | Card with title, optional description and overflow menu. | `npx shadcn@latest add @sameer/basic-card` |
| [Billing Toggle](https://designsystem.sameeracharya.com.np/components/data-display-billing-toggle) | Monthly / yearly switch for pricing. | `npx shadcn@latest add @sameer/billing-toggle` |
| [Cards Action Card](https://designsystem.sameeracharya.com.np/components/cards-action-card) | Card for one decision: icon tile, title, description, primary and secondary action. | `npx shadcn@latest add @sameer/cards-action-card` |
| [Chart Card](https://designsystem.sameeracharya.com.np/components/cards-chart-card-v2) | Full-size dashboard chart card with headline number, trend and bar chart; loading, empty and error states. | `npx shadcn@latest add @sameer/chart-card` |
| [Compact Card](https://designsystem.sameeracharya.com.np/components/cards-compact-card-default-disabled) | Dense one-row card: icon tile, title and meta line, overflow menu. | `npx shadcn@latest add @sameer/compact-card` |
| [Data Table](https://designsystem.sameeracharya.com.np/components/data-display-data-table-select-rows-for-the-bulk-toolbar-below-md-it-becomes-a-list) | TanStack table with sorting, row selection, bulk toolbar and pagination; becomes a list on small screens. | `npx shadcn@latest add @sameer/data-table` |
| [Expandable Card](https://designsystem.sameeracharya.com.np/components/cards-expandable-card-expanded-collapsed-disabled) | Card whose content block shows and hides from its header. | `npx shadcn@latest add @sameer/expandable-card` |
| [Feature Comparison](https://designsystem.sameeracharya.com.np/components/data-display-feature-comparison) | Plan-by-feature comparison table with a highlighted plan. | `npx shadcn@latest add @sameer/feature-comparison` |
| [Filter Builder](https://designsystem.sameeracharya.com.np/components/new-filter-builder-and-saved-views) | Field / operator / value filter rows joined by And or Or, plus saved views. | `npx shadcn@latest add @sameer/filter-builder` |
| [Icon Card](https://designsystem.sameeracharya.com.np/components/cards-card-with-icon) | Card with a 40px icon tile, title, description and an optional "View details" link. | `npx shadcn@latest add @sameer/icon-card` |
| [Icon Tile](components/application/cards/icon-tile.tsx) | Square neutral icon tile used across the card family. | `npx shadcn@latest add @sameer/icon-tile` |
| [Image Card](https://designsystem.sameeracharya.com.np/components/cards-card-with-image) | Card with media on top, then title, description and a footer link. | `npx shadcn@latest add @sameer/image-card` |
| [Interactive Card](https://designsystem.sameeracharya.com.np/components/cards-interactive-card-default-disabled) | Whole-card press target: icon tile, title and chevron. | `npx shadcn@latest add @sameer/interactive-card` |
| [List Card](https://designsystem.sameeracharya.com.np/components/cards-list-card) | Card holding a list of rows with tone icons, plus a loading skeleton row. | `npx shadcn@latest add @sameer/list-card` |
| [Metric Card](https://designsystem.sameeracharya.com.np/components/cards-metric-card) | KPI card: label, tabular number, trend badge and optional sparkline. | `npx shadcn@latest add @sameer/metric-card` |
| [Mini Chart Card](https://designsystem.sameeracharya.com.np/components/cards-chart-card-v1-default-disabled) | Compact KPI card with a headline number over a small bar chart. | `npx shadcn@latest add @sameer/mini-chart-card` |
| [Nav Item](components/application/sidebar/nav-item.tsx) | Sidebar nav row and section, icon-only when the rail is collapsed. | `npx shadcn@latest add @sameer/nav-item` |
| [Notification Center](https://designsystem.sameeracharya.com.np/components/new-notification-center) | Tabbed notification inbox grouped by day, with unread dots and inline actions. | `npx shadcn@latest add @sameer/notification-center` |
| [Page Header](https://designsystem.sameeracharya.com.np/components/navigation-page-header) | Page title, subheading and actions; stacks on mobile. | `npx shadcn@latest add @sameer/page-header` |
| [Pipeline Board](https://designsystem.sameeracharya.com.np/components/new-pipeline-board) | Kanban of deal cards in stage columns with counts and totals; drag or keyboard "Move to". | `npx shadcn@latest add @sameer/pipeline-board` |
| [Pricing Card](https://designsystem.sameeracharya.com.np/components/data-display-pricing-card-highlighted-off-on-disabled) | Plan card: name, price, feature list and call to action, with a popular tag. | `npx shadcn@latest add @sameer/pricing-card` |
| [Pricing With Toggle](https://designsystem.sameeracharya.com.np/components/data-display-pricing-with-toggle) | Pricing cards side by side with a monthly / yearly toggle. | `npx shadcn@latest add @sameer/pricing-with-toggle` |
| [Record Header](https://designsystem.sameeracharya.com.np/components/new-record-header) | Deal or contact header: logo or avatar, name, owner, stage, value, key fields and actions. | `npx shadcn@latest add @sameer/record-header` |
| [Scheduler](https://designsystem.sameeracharya.com.np/components/new-scheduler) | Week or day time grid for meetings. | `npx shadcn@latest add @sameer/scheduler` |
| [Selection Card](https://designsystem.sameeracharya.com.np/components/cards-selection-card) | Selectable card (Radio Card's selection variant) with a check when chosen. | `npx shadcn@latest add @sameer/selection-card` |
| [Sidebar](https://designsystem.sameeracharya.com.np/components/navigation-sidebar) | App sidebar: brand row, nav sections, counts and user footer; collapses to a rail. | `npx shadcn@latest add @sameer/sidebar` |
| [Sparkline](https://designsystem.sameeracharya.com.np/components/data-display-sparkline-tone) | Tiny trend line toned positive, negative or neutral. | `npx shadcn@latest add @sameer/sparkline` |
| [Status Card](https://designsystem.sameeracharya.com.np/components/cards-status-card) | Standing status report card whose subject is the status itself. | `npx shadcn@latest add @sameer/status-card` |
| [Table Cells](https://designsystem.sameeracharya.com.np/components/data-display-table-cells) | Cell renderers for Data Table: text, primary with avatar, link, avatar stack, badges. | `npx shadcn@latest add @sameer/table-cells` |
| [Top Nav](https://designsystem.sameeracharya.com.np/components/navigation-top-navigation-bar) | Top bar: logo, search, notifications and account menu. | `npx shadcn@latest add @sameer/top-nav` |
| [Trend Badge](components/application/cards/trend-badge.tsx) | Up / down / flat trend chip toned by what the change means. | `npx shadcn@latest add @sameer/trend-badge` |

### Base components

The everyday building blocks.

| Component | What it is | Install |
| --- | --- | --- |
| [Accordion](https://designsystem.sameeracharya.com.np/components/navigation-accordion) | Sections that expand in place, built on React Aria Disclosure. | `npx shadcn@latest add @sameer/accordion` |
| [Alert](https://designsystem.sameeracharya.com.np/components/overlays-feedback-alert-banner) | Inline persistent status banner in info, success, warning and error tones. | `npx shadcn@latest add @sameer/alert` |
| [Avatar](https://designsystem.sameeracharya.com.np/components/data-display-avatar-content-size-light-dark) | Image or initials avatar in five sizes, with an optional presence dot. | `npx shadcn@latest add @sameer/avatar` |
| [Avatar Group](https://designsystem.sameeracharya.com.np/components/data-display-avatar-group) | Overlapping avatar stack with a "+N" overflow count. | `npx shadcn@latest add @sameer/avatar-group` |
| [Badge](https://designsystem.sameeracharya.com.np/components/forms-badge-status-badge) | Status badge in neutral, info, success, warning, error and brand. | `npx shadcn@latest add @sameer/badge` |
| [Bottom Sheet](https://designsystem.sameeracharya.com.np/components/overlays-feedback-bottom-sheet) | Phone presentation of a modal: sheet from the bottom with grabber and stacked actions. | `npx shadcn@latest add @sameer/bottom-sheet` |
| [Breadcrumb](https://designsystem.sameeracharya.com.np/components/navigation-breadcrumbs) | Breadcrumb trail with optional icons; the last crumb is the current page. | `npx shadcn@latest add @sameer/breadcrumb` |
| [Button](https://designsystem.sameeracharya.com.np/components/forms-button) | Primary, secondary, tertiary, neutral, ghost, destructive and link buttons in three sizes, with icons and loading. | `npx shadcn@latest add @sameer/button` |
| [Button Group](https://designsystem.sameeracharya.com.np/components/forms-button-group) | Row of buttons fused into one bordered control. | `npx shadcn@latest add @sameer/button-group` |
| [Card](https://designsystem.sameeracharya.com.np/components/cards-card-base-tones) | Card shell: raised surface, border and shadow, optional tone, link or press target. | `npx shadcn@latest add @sameer/card` |
| [Checkbox](https://designsystem.sameeracharya.com.np/components/forms-checkbox) | React Aria checkbox with indeterminate, disabled and error states. | `npx shadcn@latest add @sameer/checkbox` |
| [Chip](https://designsystem.sameeracharya.com.np/components/forms-chip) | Assist, filter and input chips. | `npx shadcn@latest add @sameer/chip` |
| [Combobox](https://designsystem.sameeracharya.com.np/components/forms-combobox) | Text field that filters a list as you type, with loading and empty states. | `npx shadcn@latest add @sameer/combobox` |
| [Command Menu](https://designsystem.sameeracharya.com.np/components/navigation-command-menu) | Command palette panel: search field, grouped commands, icons and shortcuts. | `npx shadcn@latest add @sameer/command-menu` |
| [Context Menu](https://designsystem.sameeracharya.com.np/components/new-context-menu) | Menu opened at the pointer on right-click, or by Shift+F10. | `npx shadcn@latest add @sameer/context-menu` |
| [Count Badge](https://designsystem.sameeracharya.com.np/components/forms-count-badge) | Numeric or dot counter ("99+" overflow) in three sizes. | `npx shadcn@latest add @sameer/count-badge` |
| [Date Picker](https://designsystem.sameeracharya.com.np/components/forms-date-time-picker) | Date field with a calendar popover, plus TimeField and TimeSelect, built on React Aria. | `npx shadcn@latest add @sameer/date-picker` |
| [Date Range Picker](https://designsystem.sameeracharya.com.np/components/new-date-range-picker-field) | Start-end date field with a range calendar and optional presets. | `npx shadcn@latest add @sameer/date-range-picker` |
| [Divider](https://designsystem.sameeracharya.com.np/components/navigation-divider) | Horizontal or vertical 1px rule. | `npx shadcn@latest add @sameer/divider` |
| [Drawer](https://designsystem.sameeracharya.com.np/components/overlays-feedback-drawer) | Edge panel over a scrim with header, scrolling body and footer actions. | `npx shadcn@latest add @sameer/drawer` |
| [Dropdown](https://designsystem.sameeracharya.com.np/components/forms-dropdown) | Select-like trigger that opens a menu of options. | `npx shadcn@latest add @sameer/dropdown` |
| [Empty State](https://designsystem.sameeracharya.com.np/components/overlays-feedback-empty-state) | Why nothing is here and the next action: icon, title, description, CTA. | `npx shadcn@latest add @sameer/empty-state` |
| [Field](https://designsystem.sameeracharya.com.np/components/forms-helper-text) | Shared field pattern: label, field styles and help / error message. | `npx shadcn@latest add @sameer/field` |
| [File Upload](https://designsystem.sameeracharya.com.np/components/forms-file-upload-dropzone) | Drag-and-drop dropzone plus file rows with progress, error, cancel and retry. | `npx shadcn@latest add @sameer/file-upload` |
| [Icon Button](https://designsystem.sameeracharya.com.np/components/forms-icon-button) | Square icon-only button with the same variants and sizes as Button. | `npx shadcn@latest add @sameer/icon-button` |
| [Inline Edit](https://designsystem.sameeracharya.com.np/components/new-inline-edit-field) | Edit a value in place with save / cancel, saving and error states. | `npx shadcn@latest add @sameer/inline-edit` |
| [Input](https://designsystem.sameeracharya.com.np/components/forms-text-input) | Text input with label, hint, icons, addons, password toggle and error / success states. | `npx shadcn@latest add @sameer/input` |
| [Link](https://designsystem.sameeracharya.com.np/components/forms-link) | Inline text link with optional trailing icon. | `npx shadcn@latest add @sameer/link` |
| [Loading Dots](https://designsystem.sameeracharya.com.np/components/overlays-feedback-loading-dots) | Three pulsing dots for short inline waits. | `npx shadcn@latest add @sameer/loading-dots` |
| [Menu](https://designsystem.sameeracharya.com.np/components/navigation-menu) | Menu panel with optional header and footer; items with icons, shortcuts, checkboxes and drag handles. | `npx shadcn@latest add @sameer/menu` |
| [Modal](https://designsystem.sameeracharya.com.np/components/overlays-feedback-modal) | Dialog that blocks the page until the person responds, with header, body and actions. | `npx shadcn@latest add @sameer/modal` |
| [Number Field](https://designsystem.sameeracharya.com.np/components/new-number-field) | Currency and quantity input with steppers, limits and locale formatting. | `npx shadcn@latest add @sameer/number-field` |
| [Pagination](https://designsystem.sameeracharya.com.np/components/navigation-pagination) | Numbered pagination with previous / next and ellipsis. | `npx shadcn@latest add @sameer/pagination` |
| [Phone Input](https://designsystem.sameeracharya.com.np/components/forms-country-code-phone) | Country code select joined to a phone number field. | `npx shadcn@latest add @sameer/phone-input` |
| [Popover](https://designsystem.sameeracharya.com.np/components/overlays-feedback-popover) | Lightest anchored overlay: free content, dismissed on outside press or Escape. | `npx shadcn@latest add @sameer/popover` |
| [Progress](https://designsystem.sameeracharya.com.np/components/overlays-feedback-progress) | Determinate progress bar with optional percentage. | `npx shadcn@latest add @sameer/progress` |
| [Radio](https://designsystem.sameeracharya.com.np/components/forms-radio) | React Aria radio group and radio. | `npx shadcn@latest add @sameer/radio` |
| [Radio Card](https://designsystem.sameeracharya.com.np/components/forms-radio-card) | Bordered selectable card driven by a radio, in several layouts. | `npx shadcn@latest add @sameer/radio-card` |
| [Search Input](https://designsystem.sameeracharya.com.np/components/forms-search) | Search field with a leading icon and clear button. | `npx shadcn@latest add @sameer/search-input` |
| [Segmented Control](https://designsystem.sameeracharya.com.np/components/new-segmented-control) | Pick one of two to five views or modes. | `npx shadcn@latest add @sameer/segmented-control` |
| [Select](https://designsystem.sameeracharya.com.np/components/forms-select) | React Aria select with label, hint, icons and states. | `npx shadcn@latest add @sameer/select` |
| [Sentiment Scale](https://designsystem.sameeracharya.com.np/components/forms-sentiment-scale) | Five-face satisfaction scale as a radio group. | `npx shadcn@latest add @sameer/sentiment-scale` |
| [Skeleton](https://designsystem.sameeracharya.com.np/components/overlays-feedback-skeleton) | Content-shaped loading placeholders with a sweep; static under reduced motion. | `npx shadcn@latest add @sameer/skeleton` |
| [Slider](https://designsystem.sameeracharya.com.np/components/forms-slider) | Slider with keyboard control. | `npx shadcn@latest add @sameer/slider` |
| [Spinner](https://designsystem.sameeracharya.com.np/components/overlays-feedback-spinner) | Indeterminate loading spinner in three sizes. | `npx shadcn@latest add @sameer/spinner` |
| [Status Dot](https://designsystem.sameeracharya.com.np/components/new-status-dot-and-presence) | Presence (online, away, busy, offline) or tone dot with optional label. | `npx shadcn@latest add @sameer/status-dot` |
| [Stepper](https://designsystem.sameeracharya.com.np/components/new-stepper-and-wizard) | Numbered progress through a fixed sequence of steps. | `npx shadcn@latest add @sameer/stepper` |
| [Switch](https://designsystem.sameeracharya.com.np/components/forms-switch) | Toggle switch that takes effect immediately. | `npx shadcn@latest add @sameer/switch` |
| [Tabs](https://designsystem.sameeracharya.com.np/components/navigation-tabs) | Text tabs with an underline indicator, built on React Aria. | `npx shadcn@latest add @sameer/tabs` |
| [Tag](https://designsystem.sameeracharya.com.np/components/forms-tag) | Subtle or outline tag in three sizes with optional icon and remove. | `npx shadcn@latest add @sameer/tag` |
| [Textarea](https://designsystem.sameeracharya.com.np/components/forms-textarea) | Multiline text field with label, hint, character count and states. | `npx shadcn@latest add @sameer/textarea` |
| [Toast](https://designsystem.sameeracharya.com.np/components/overlays-feedback-toast) | Transient confirmation cards with actions, stacking and auto-dismiss. | `npx shadcn@latest add @sameer/toast` |
| [Token Input](https://designsystem.sameeracharya.com.np/components/new-token-input) | Several values in one field (recipients, tags) with suggestions and validation. | `npx shadcn@latest add @sameer/token-input` |
| [Tooltip](https://designsystem.sameeracharya.com.np/components/overlays-feedback-tooltip) | Short explanation on hover and keyboard focus. | `npx shadcn@latest add @sameer/tooltip` |
| [Tree](https://designsystem.sameeracharya.com.np/components/new-tree-view) | Nested, expandable rows (territories, folders, account hierarchies) on React Aria Tree. | `npx shadcn@latest add @sameer/tree` |

### AI

The assistant layer: composer, messages, streaming, thinking and AI actions.

| Component | What it is | Install |
| --- | --- | --- |
| [Agent Log](https://designsystem.sameeracharya.com.np/components/ai-agent-log) | The assistant's work steps drawn down the page one at a time, with a guide line and blur-in. | `npx shadcn@latest add @sameer/agent-log` |
| [Agent Thinking](https://designsystem.sameeracharya.com.np/components/ai-agent-thinking) | Live "working on it" line with a dot-grid glyph, shimmering label and elapsed timer. | `npx shadcn@latest add @sameer/agent-thinking` |
| [AI Action Button](https://designsystem.sameeracharya.com.np/components/ai-ai-action-button) | Quick AI shortcut button (Ask AI, Summarize, Rewrite) in filled, outline and ghost styles. | `npx shadcn@latest add @sameer/ai-action-button` |
| [AI Action Card](https://designsystem.sameeracharya.com.np/components/ai-action-card) | Proposed CRM change inside an answer (create task, update stage) with confirm and dismiss. | `npx shadcn@latest add @sameer/ai-action-card` |
| [AI Assisted Input](https://designsystem.sameeracharya.com.np/components/ai-ai-assisted-input) | Text field with an inline sparkle trigger that drafts or improves the value. | `npx shadcn@latest add @sameer/ai-assisted-input` |
| [AI Chat Demo](https://designsystem.sameeracharya.com.np/components/ai-ai-chat-interactive) | The whole AI layer working together: a scripted chat that runs without a model. | `npx shadcn@latest add @sameer/ai-chat-demo` |
| [Answer Feedback](https://designsystem.sameeracharya.com.np/components/new-answer-feedback) | Thumbs up / down on an answer, with reason chips, an optional note and undo. | `npx shadcn@latest add @sameer/answer-feedback` |
| [Answer Table](https://designsystem.sameeracharya.com.np/components/ai-assistant-message) | Compact data table rendered inside an assistant answer, with caption and column alignment. | `npx shadcn@latest add @sameer/answer-table` |
| [Assistant Message](https://designsystem.sameeracharya.com.np/components/ai-assistant-message) | The assistant's answer: no bubble, full reading column, streaming, error and stopped states. | `npx shadcn@latest add @sameer/assistant-message` |
| [Attachment](https://designsystem.sameeracharya.com.np/components/ai-context-chip-attachment) | File or image tile in the composer with uploading, failed and too-large states. | `npx shadcn@latest add @sameer/attachment` |
| [Autofill](https://designsystem.sameeracharya.com.np/components/ai-autofill) | Form-level control that fills several AI-assisted inputs at once from CRM context. | `npx shadcn@latest add @sameer/autofill` |
| [Chat Container](https://designsystem.sameeracharya.com.np/components/ai-chat-container) | The assistant surface: header, scrolling message log and docked composer, as page, side panel or mobile. | `npx shadcn@latest add @sameer/chat-container` |
| [Code Block](https://designsystem.sameeracharya.com.np/components/ai-assistant-message) | Monospace code block with language label and copy button, for answers. | `npx shadcn@latest add @sameer/code-block` |
| [Composer Rim](components/ai/composer-rim.tsx) | Busy state for the composer: a light band travelling round its border while the assistant answers. | `npx shadcn@latest add @sameer/composer-rim` |
| [Context Chip](https://designsystem.sameeracharya.com.np/components/ai-context-chip-attachment) | Removable chip for a deal, contact, company, task, email or meeting attached to a prompt. | `npx shadcn@latest add @sameer/context-chip` |
| [Conversation History](https://designsystem.sameeracharya.com.np/components/ai-conversation-history) | Pinned and recent conversations list with active, hover and inline-rename rows. | `npx shadcn@latest add @sameer/conversation-history` |
| [Follow Up Suggestions](https://designsystem.sameeracharya.com.np/components/ai-follow-up-suggestions) | Two or three dismissible next questions under the latest answer. | `npx shadcn@latest add @sameer/follow-up-suggestions` |
| [Generate Button](https://designsystem.sameeracharya.com.np/components/ai-generate) | The one gradient AI button: the hero call to action when generation is the main action. | `npx shadcn@latest add @sameer/generate-button` |
| [Generation Progress](https://designsystem.sameeracharya.com.np/components/ai-generation-progress) | Named stages of a longer generation: done, active and pending. | `npx shadcn@latest add @sameer/generation-progress` |
| [Message Actions](https://designsystem.sameeracharya.com.np/components/ai-message-actions) | Row under a message: copy, regenerate, share, read aloud, version switcher and timestamp. | `npx shadcn@latest add @sameer/message-actions` |
| [Prompt Input](https://designsystem.sameeracharya.com.np/components/ai-prompt-input) | The chat composer: auto-growing text, context chips, attachments, drag-and-drop, voice and stop. | `npx shadcn@latest add @sameer/prompt-input` |
| [Reasoning Status](https://designsystem.sameeracharya.com.np/components/ai-reasoning-status-indicator) | Inline or chip status line for what the assistant is doing ("Searching deals"). | `npx shadcn@latest add @sameer/reasoning-status` |
| [Regenerate](https://designsystem.sameeracharya.com.np/components/ai-regenerate-response) | Regenerate button and version switcher for an answer. | `npx shadcn@latest add @sameer/regenerate` |
| [Response Completion](https://designsystem.sameeracharya.com.np/components/ai-response-completion) | Settles a finished answer: shows message actions and the AI disclaimer. | `npx shadcn@latest add @sameer/response-completion` |
| [Response Error](https://designsystem.sameeracharya.com.np/components/ai-response-error) | Inline error for a failed answer (offline, rate-limited, filtered, too long) with retry. | `npx shadcn@latest add @sameer/response-error` |
| [Response Interruption](https://designsystem.sameeracharya.com.np/components/ai-response-interruption) | Marks an answer that was stopped part-way, with continue and regenerate. | `npx shadcn@latest add @sameer/response-interruption` |
| [Retry Button](https://designsystem.sameeracharya.com.np/components/ai-retry-response) | Retry button with a busy state, used by response errors. | `npx shadcn@latest add @sameer/retry-button` |
| [Source](https://designsystem.sameeracharya.com.np/components/ai-assistant-message) | Source list (email, deal, call, document) and inline numbered citations for answers. | `npx shadcn@latest add @sameer/source` |
| [Stop Generation](https://designsystem.sameeracharya.com.np/components/ai-stop-generation) | Stop button shown in the composer while an answer streams; icon-only or labelled. | `npx shadcn@latest add @sameer/stop-generation` |
| [Streamed Text](https://designsystem.sameeracharya.com.np/components/ai-streamed-text) | An answer arriving over the wire: words blur in as they stream. | `npx shadcn@latest add @sameer/streamed-text` |
| [Streaming Response](https://designsystem.sameeracharya.com.np/components/ai-streaming-response-partial-response) | Partial answer with a status line and optional cursor while text streams in. | `npx shadcn@latest add @sameer/streaming-response` |
| [Suggested Prompts](https://designsystem.sameeracharya.com.np/components/ai-suggested-prompts) | Starter prompts for an empty chat, as cards or a list. | `npx shadcn@latest add @sameer/suggested-prompts` |
| [Thinking](https://designsystem.sameeracharya.com.np/components/ai-thinking-processing) | Thinking block above an answer: live while processing, then collapses to "Thought for N seconds". | `npx shadcn@latest add @sameer/thinking` |
| [Thread](https://designsystem.sameeracharya.com.np/components/ai-thread) | Groups the alternate versions of a regenerated answer with a version switcher. | `npx shadcn@latest add @sameer/thread` |
| [Transform Menu](https://designsystem.sameeracharya.com.np/components/ai-transform) | AI menu for rewriting text: change tone, translate, shorter, longer, simplify. | `npx shadcn@latest add @sameer/transform-menu` |
| [User Message](https://designsystem.sameeracharya.com.np/components/ai-user-message) | The person's turn as an end-aligned bubble with context chips, attachments, show more and copy. | `npx shadcn@latest add @sameer/user-message` |
| [Voice Indicator](components/ai/voice-indicator.tsx) | Recording / transcribing indicator for voice input with elapsed time. | `npx shadcn@latest add @sameer/voice-indicator` |

### Foundations

Tokens, type, direction and the small helpers components share.

| Component | What it is | Install |
| --- | --- | --- |
| [Theme](https://designsystem.sameeracharya.com.np/components/foundations-colour-semantic-tokens) | Tokens (light/dark), type scale, Radix-style shadows, global base styles and the cx() class helper. Install first; every component depends on it. | `npx shadcn@latest add @sameer/theme` |
| [Chevrons](components/foundations/icons/chevrons.tsx) | Small custom chevron glyphs used by selects, menus and tables. | `npx shadcn@latest add @sameer/chevrons` |
| [Direction](components/foundations/direction/direction.tsx) | DirectionProvider and useDirection(): sets dir, lang and React Aria locale for RTL. | `npx shadcn@latest add @sameer/direction` |
| [Directional Icon](utils/directional-icon.ts) | Mirrors navigation icons in RTL; leaves logos and media icons alone. | `npx shadcn@latest add @sameer/directional-icon` |
| [Logo](https://designsystem.sameeracharya.com.np/components/foundations-logo) | Sameer CRM logo: wordmark or compact initials badge. | `npx shadcn@latest add @sameer/logo` |
| [Scroll Direction](utils/scroll-direction.ts) | Helpers that normalise horizontal scroll offsets across LTR and RTL. | `npx shadcn@latest add @sameer/scroll-direction` |
| [Use Dismiss On Outside Press](utils/use-dismiss-on-outside-press.ts) | Hooks that close a non-modal popover on outside press and toggle it from its trigger. | `npx shadcn@latest add @sameer/use-dismiss-on-outside-press` |

## Docs

- [Live gallery](https://designsystem.sameeracharya.com.np): every component, light and dark
- [Before / after](https://designsystem.sameeracharya.com.np/compare): screenshots from the polish pass
- [Shadows](https://designsystem.sameeracharya.com.np/shadows): the elevation scale
- [CHANGELOG.md](CHANGELOG.md): what changed and when
- [UNSLOP.md](UNSLOP.md): the polish pass, its direction and every deviation from Figma
- [AI_PATTERNS.md](AI_PATTERNS.md): the AI live layer (streamed text, agent thinking, agent log, composer rim)
- [TOKENS.md](TOKENS.md): token-to-utility cheat sheet and the Material Symbols to Remix icon map
- [FIGMA_NOTES.md](FIGMA_NOTES.md): where the code and the Figma file disagree, and what is not built
