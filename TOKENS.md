# Tokens cheat sheet

Source: Figma "Sameer's Design System" (variables: Brand → Alias → Mapped Light/Dark → Responsive).
Files: `styles/theme.css` (colour, radius, shadow, motion, grid), `styles/typography.css` (text utilities).
Dark mode: add `.dark` to `<html>` (or any subtree). Never write `dark:` with raw colours.

**Rules:** semantic utilities only. The default Tailwind palette is removed (`text-gray-500`, `bg-red-500` do not exist); raw ramps (`bg-brand-400`, `bg-neutral-900`) exist but are for this file only, never components. No hex/px literals. Merge classes with `cx()` from `@/utils/cx`.

## Colour (prefix with `bg-` / `text-` / `border-` / `ring-` / `fill-` / `stroke-` …)

| Group | Tokens |
|---|---|
| Surface | `surface-primary` (page) `-hover` `-pressed` `-selected` · `surface-secondary` `-hover` `-pressed` `-selected` · `surface-tertiary` `-hover` `-pressed` · `surface-raised` (cards, menus, popovers) `-hover` `-pressed` `-selected` · `surface-icon` (icon tile / icon-button bg) `-hover` `-pressed` `-selected` `-disabled` · `surface-disabled` · `surface-inverse` (tooltip) · `surface-backdrop` · `surface-scrim` (modal overlay) |
| Text | `text-text-primary` `-secondary` `-tertiary` `-disabled` `-inverse` `-brand` `-link` `-destructive` `-success` `-warning` `-info` · on buttons: `text-text-button-primary` (on gold) `-button-neutral` (on action-neutral) `-button-destructive` |
| Icon | `text-icon-primary` `-secondary` `-tertiary` `-placeholder` `-disabled` `-inverse` `-brand` `-destructive` `-success` `-warning` `-info` `-on-destructive` `-on-ai` · `text-icon-button-primary` `-button-neutral` `-button-destructive` |
| Border | `border-border-subtle` (dividers, card edge) `-default` (inputs) `-strong` `-focus` `-selected` `-disabled` `-inverse` `-destructive` `-success` `-warning` `-info` |
| Action (filled controls) | `bg-action-primary` (gold CTA) `-hover` `-pressed` `-focused` `-selected` `-disabled` · `bg-action-neutral` … same states · `bg-action-destructive` … same states · `bg-action-inverse` |
| Focus | `focus-default`, `focus-inverse`, `focus-destructive`; alias `focus-ring` (= focus-default) |
| Status | `status-{success,error,warning,info}-{surface,text,icon,border}` e.g. `bg-status-error-surface text-status-error-text border-status-error-border` |
| Data viz | `data-categorical-1`…`8`, `data-positive`, `data-negative`, `data-neutral`, `data-emphasis` (use `fill-*`/`stroke-*` or `var(--data-categorical-1)` in Recharts) |
| AI | `ai-surface` (flat chip/panel), `ai-text`, `ai-icon`, `ai-border`, `ai-accent-{start,mid,end}`, `ai-surface-{start,mid,end}`; gradients: `bg-ai-gradient` (ONLY Generate CTA / Streaming / Thinking), `bg-ai-surface-gradient` |

Raw CSS vars without the `--color-` prefix are also available (`var(--surface-raised)`, `var(--data-categorical-2)`) for charts/inline styles.

**Focus recipe:** `outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary` (destructive controls: `ring-focus-destructive`). Figma uses an external ring, distinct from hover.

## Typography — `text-<family>-<weight>`

Font: Manrope (`font-sans`), Roboto Mono (`font-mono`), loaded in `app/layout.tsx`. Each utility sets family, size, line-height, tracking, weight.
Weights for every family: `regular` `medium` `semibold` `bold` (titles also `extrabold`). **Bold** = the Figma style.

| Family | Size / line | Figma style | Use |
|---|---|---|---|
| `title-1` | 40/50 → 34/42 (md) → 32/40 (phone) | **Title-1 ExtraBold** | page/display h1 (responsive) |
| `title-2` | 32/40 → 28/36 → 26/32 | **Title-2 Bold** | section h2 (responsive) |
| `title-3` | 28/36 → 24/30 → 22/28 | **Title-3 Bold** | h3 (responsive) |
| `heading-1` | 24/32 | **Semibold** | modal / card large title |
| `heading-2` | 20/28 | **Semibold** | |
| `heading-3` | 18/26 | **Semibold** | |
| `heading-4` | 16/24 | **Semibold** | card title, wordmark |
| `body-1` | 16/24 | **Regular** | long-form body |
| `body-2` | 14/21 | **Regular** | default UI body |
| `body-3` | 13/20 | **Regular** | dense body / helper |
| `label-1` | 14/20 | **Medium** | buttons md/lg, input text, menu rows |
| `label-2` | 12/16 | **Medium** | small buttons, badges, field labels |
| `label-3` | 11/14 | **Medium** | tiny tags |
| `caption-1` | 10/16 | **Medium / Semibold** | metadata, timestamps only |
| `caption-2` | 8/13 | **Medium / Semibold** | micro metadata (avoid for content; a11y floor is 10px) |
| `code-1` | 14/21 mono | **Regular** | code blocks |
| `code-2` | 12/18 mono | **Regular** | inline code |

Titles tracking −0.02em, headings −0.01em, rest 0. Mirror any change in `utils/cx.ts`.

## Radius
`rounded-small` 6 (badges, small controls) · `rounded-default` 8 (buttons, inputs) · `rounded-large` 12 (cards, menus, modals) · `rounded-full` (pills, avatars) · `rounded-none`. Tailwind defaults also equal Figma primitives: `rounded-xs` 2, `rounded-sm` 4, `rounded-md` 6, `rounded-lg` 8, `rounded-xl` 12, `rounded-2xl` 16, `rounded-3xl` 24.

## Spacing
Tailwind 4px scale = Figma spacing scale. Figma names → class number: None 0 · XS 2 = `0.5` · SM 4 = `1` · MD 8 = `2` · LG 12 = `3` · XL 16 = `4` · XL+ 20 = `5` · 2XL 24 = `6` · 3XL 32 = `8` · 4XL 48 = `12` · 5XL 64 = `16` · 6XL 80 = `20` · 7XL 96 = `24` · 8XL 128 = `32` (also 6 = `1.5`, 28 = `7`, 40 = `10`).
Responsive section spacing (phone / md / lg): `*-jumper-64-48` 24/48/64 · `*-jumper-32-24` 28/32/32 · `*-jumper-64-20` 20/40/64 · `*-jumper-96-48` 48/64/96 · `*-jumper-128-12` 12/48/128 (e.g. `py-jumper-96-48`, `gap-jumper-32-24`).

## Shadows — `shadow-<family>-<tier>` (tier 1 resting → 5 blocking)
Neumorphic 4-layer (inner + outer highlight/shadow). Families: `white` (DEFAULT for surfaces on dark ground: card `shadow-white-1`, menu/popover `shadow-white-2`, modal/drawer `shadow-white-3..5`), `success` / `warning` / `error` / `info` (toasts use tier 4), `ai` (Generate CTA, tier 4), `brand` (reserved). Never hand-set a shadow.

## Breakpoints, grid, container
Phone < `md` (768) · Tablet `md` · Intermediate Desktop `lg` (1024) · Desktop `desktop` (1440, same grid as lg). Tailwind defaults `sm` `xl` `2xl` remain.
Grid: 4 cols / 16 gutter / 16 margin → 8 / 20 / 24 (md) → 12 / 24 / 32 (lg). `page-container` (max 1200 content + breakpoint margin, centred) then `page-grid` (responsive columns + gutter). Vars: `--grid-columns`, `--grid-gutter`, `--grid-margin`, `--container-max-width`.

## Motion
Durations (Figma Duration/*): Instant 0, Fast `duration-120`, Normal `duration-200`, Slow `duration-320`, Deliberate `duration-480`. Easing: `ease-standard`, `ease-enter`, `ease-exit`, `ease-emphasized`, `ease-linear`. Respect `motion-reduce:`; no indefinite loops without a visible stop.

## Icons
Figma uses **Material Symbols Outlined** (weight 400, 20px glyph in 24px frame, colour from `icon-*` tokens). Code uses `@remixicon/react`, passed as component refs (`leadingIcon={RiAddLine}`), sized `size-5` (20) in a 24 box / `size-4` (16) for small controls. Mapping:

| Material | Remix | Material | Remix |
|---|---|---|---|
| add | RiAddLine | remove | RiSubtractLine |
| close | RiCloseLine | check | RiCheckLine |
| check_circle / task_alt | RiCheckboxCircleLine | search | RiSearchLine |
| expand_more / expand_less | RiArrowDownSLine / RiArrowUpSLine | chevron_left / chevron_right | RiArrowLeftSLine / RiArrowRightSLine (mirror in RTL) |
| unfold_more | RiExpandUpDownLine | arrow_forward / arrow_back | RiArrowRightLine / RiArrowLeftLine |
| arrow_upward / arrow_downward | RiArrowUpLine / RiArrowDownLine | swap_vert | RiArrowUpDownLine |
| person / person_add / group | RiUserLine / RiUserAddLine / RiGroupLine | delete | RiDeleteBinLine |
| warning | RiErrorWarningLine | error | RiErrorWarningFill / RiCloseCircleLine |
| info | RiInformationLine | send | RiSendPlaneLine |
| progress_activity | RiLoader4Line | alternate_email | RiAtLine |
| attach_file | RiAttachment2 | auto_awesome | RiSparklingLine (AI) |
| description | RiFileTextLine | dock_to_left / left_panel_open / left_panel_close | RiSideBarLine / RiLayoutLeftLine |
| domain | RiBuildingLine | edit / edit_square | RiPencilLine / RiEditBoxLine |
| event / schedule | RiCalendarLine / RiTimeLine | graphic_eq | RiSoundModuleLine |
| handshake | RiShakeHandsLine | history | RiHistoryLine |
| image / photo_camera | RiImageLine / RiCameraLine | link / open_in_new | RiLinkM / RiExternalLinkLine |
| mail | RiMailLine | menu | RiMenuLine |
| mic / volume_up | RiMicLine / RiVolumeUpLine | psychology | RiBrainLine |
| push_pin | RiPushpinLine | redo / refresh | RiArrowGoForwardLine / RiRefreshLine |
| stop | RiStopFill (Stop Generation) | filter_alt / filter_list / tune | RiFilter3Line / RiFilterLine / RiEqualizerLine |
| sentiment_* (5) | RiEmotionUnhappyLine, RiEmotionSadLine, RiEmotionNormalLine, RiEmotionHappyLine, RiEmotionLaughLine | upload / download | RiUploadLine / RiDownloadLine |
| more_vert / more_horiz | RiMore2Line / RiMoreLine | drag_indicator | RiDraggable |
| content_copy | RiFileCopyLine | settings | RiSettings3Line |
| lock / shield | RiLockLine / RiShieldLine | visibility (Show / Hide) | RiEyeLine / RiEyeOffLine |
| share / open_in_full | RiShareLine / RiFullscreenLine | chat / chat_bubble | RiChat3Line / RiChat1Line |
| trending_up / down / flat | RiArrowRightUpLine / RiArrowRightDownLine / RiArrowRightLine | bar_chart | RiBarChartLine |
| wifi_off | RiWifiOffLine | call / call_split | RiPhoneLine / RiGitBranchLine |
| summarize / short_text / notes | RiFileList3Line / RiText / RiStickyNoteLine | transform / translate / compress | RiMagicLine / RiTranslate2 / RiContractLeftRightLine |
| workspace_premium | RiVipCrownLine | eco | RiLeafLine |
| horizontal_rule | RiSubtractLine | | |

Password field eye: show `RiEyeLine` while hidden; `RiEyeOffLine` once revealed. Flags (country selector) are the one place raw colours are allowed.

## Brand
`<Logo />` (initials "SC" badge) and `<Logo type="wordmark" />` from `@/components/foundations/brand/logo`.

## Usage rules (Figma Usage & Consumption Guide)
- Every colour/spacing/radius traces to a token; a raw hex or px is a bug.
- Prefer an existing variant prop over a one-off restyle. Nested content (Metric/Status card content, Alert) is configured via its own props (`tone`), not restyled from the shell.
- Toast = transient confirmation (no response). Alert banner = inline, persistent; Alert card = elevated + next step. Status Card = the status *is* the subject. Empty State = why nothing is here + next action.
- Modal = blocking, needs full attention. Drawer = focused task, page still visible. Bottom Sheet = mobile Drawer/Modal. Popover = lightest, anchored, dismiss on outside click.
- Radio = exactly one of few; Checkbox = zero..many or a form-committed toggle; Switch = takes effect immediately; Radio Card = option needs weight/description; Combobox = type + filter long lists.
- Sidebar = main sections; Tabs = views of same page; Breadcrumbs = nested location; Command Menu = additive keyboard shortcut.
- AI gradient only on Generate CTA / Streaming / Thinking; elsewhere use flat `ai-*` tokens.

## Accessibility checklist (Figma)
- Text ≥ 4.5:1 (large 3:1); non-text and focus ring ≥ 3:1, verified light + dark. Status never colour-only: pair with icon or label.
- Every interactive component: visible focus ring (`focus-visible`), distinct from hover; never removed. Keyboard reachable; logical tab order.
- Modal / Drawer / Bottom Sheet / Popover: trap focus, Escape closes, focus returns to trigger (use react-aria overlays).
- Tap targets ≥ 40×40 on mobile even when the glyph is smaller (icon buttons, close icons, dense table rows).
- No text below 10px for content; captions only for metadata. Body defaults to `text-text-primary`/`-secondary`, not tertiary.
- Icon-only controls require an accessible name (`aria-label`), not just a tooltip. Labels programmatically associated with fields; errors announced (not colour-only).
- Toast/Alert announced without stealing focus (live region); toast timing long enough to read. Streaming AI text: `aria-live="polite"`, Stop Generation always reachable.
- Respect `prefers-reduced-motion`; motion communicates state, not decoration.
- Data tables: header cells associated, sort state announced, row actions keyboard-reachable. Tabs/accordion/pagination expose current/expanded state.
