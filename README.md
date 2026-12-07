# Design System (coded from Figma)

> **AI live layer:** streamed text, agent thinking, agent log, composer busy rim and an interactive chat demo, modelled on BoardUI. See [AI_PATTERNS.md](AI_PATTERNS.md).

> **Unslop pass:** the components were polished with the unslop skill. See [UNSLOP.md](UNSLOP.md) for the direction, the changes and every deviation from Figma, and open `/compare` for side-by-side before/after screenshots.

This is a React component library built from the Figma file `rzif2bnHjKWQzRlVlqcfVF` ("Sameer CRM" design system). It uses Next.js 16, React 19, Tailwind CSS v4, react-aria-components and @remixicon/react.

## Run

```bash
npm install
npm run dev          # gallery at http://localhost:3000
npx tsc --noEmit     # typecheck
npx next build       # production build
```

`app/page.tsx` is the component gallery. It has a sticky side nav with anchor links for each group and each component, and a light/dark toggle that switches `.dark` on `<html>`. It renders every file in `app/gallery/*.tsx`.

## Folder structure

```
app/
  layout.tsx            fonts (Manrope, Roboto Mono), body tokens, DirectionProvider
  page.tsx              gallery shell (nav + theme toggle)
  gallery/*.tsx         one gallery per group: foundations, forms, navigation,
                        overlays-feedback, data-display, cards, ai
components/
  foundations/          logo, direction (RTL) provider, chevron helpers
  base/                 primitives: buttons, input, select, badge, modal, tooltip, ...
  application/          composites: sidebar, top-nav, page-header, data-table, charts, pricing, cards
  ai/                   AI assistant components (prompt input, messages, streaming, ...)
styles/
  theme.css             tokens: brand primitives, Mapped Light/Dark semantics, radius, shadows, motion
  typography.css        composite text utilities (text-body-2-regular, text-heading-3-semibold, ...)
utils/cx.ts             clsx + tailwind-merge configured for the custom tokens
TOKENS.md               token -> utility cheat sheet and icon map (Material Symbols -> Remix)
public/avatars/         Avatar images exported from Figma
```

Rules: use only semantic token utilities (the default Tailwind palette is removed, so a class like `bg-gray-100` will not compile). Use composite text utilities, `cx()` for classes, react-aria for interactive parts, Remix icons passed as component refs, logical (RTL-safe) classes, and `focus-visible` rings.

## Component inventory

| Component | File | Figma page |
|---|---|---|
| Logo | components/foundations/brand/logo.tsx | Logo (1663:2) |
| Tokens / type | styles/theme.css, styles/typography.css | Tokens (5:2), Shadows, Responsive Type, Grid & Container |
| Button, ButtonGroup, Link | components/base/buttons/{button,button-group,link}.tsx | Buttons (110:38) |
| IconButton | components/base/buttons/icon-button.tsx | Buttons (110:38) |
| Input, Textarea, SearchInput, Combobox, PhoneInput, field primitives | components/base/input/*.tsx | Inputs and Fields (130:51) |
| Badge, CountBadge | components/base/badge/*.tsx | Label System (262:8) |
| Tag, Chip | components/base/label/{tag,chip}.tsx | Label System (262:8) |
| Checkbox | components/base/checkbox/checkbox.tsx | Checkbox (262:2) |
| Radio | components/base/radio/radio.tsx | Radio (262:4) |
| RadioCard (incl. Selection variant) | components/base/radio-card/radio-card.tsx | Radio Card (1236:2) |
| Switch | components/base/switch/switch.tsx | Switch (262:6) |
| Select | components/base/select/select.tsx | Select (263:200) |
| Dropdown, DropdownTrigger | components/base/dropdown/dropdown.tsx | Dropdown (418:33) |
| DatePicker, TimeField, Calendar, RangeCalendar, TimeSelector | components/base/date-picker/date-picker.tsx | Date & Time Picker (966:2) |
| Slider | components/base/slider/slider.tsx | Slider (795:2) |
| FileUpload | components/base/file-upload/file-upload.tsx | File Upload Dropzone (797:2) |
| SentimentScale | components/base/sentiment-scale/sentiment-scale.tsx | Sentiment Scale (798:2) |
| BillingToggle | components/application/pricing/billing-toggle.tsx | Billing Toggle (1545:212) / Pricing (1556:212) |
| Breadcrumbs | components/base/breadcrumb/breadcrumb.tsx | Breadcrumbs (386:8) |
| Tabs | components/base/tabs/tabs.tsx | Tabs (306:6) |
| Pagination | components/base/pagination/pagination.tsx | Pagination (503:2) |
| Menu | components/base/menu/menu.tsx | Menu (932:2) |
| CommandMenu | components/base/command-menu/command-menu.tsx | Command Menu (487:2) |
| Divider | components/base/divider/divider.tsx | Divider (363:2) |
| Accordion | components/base/accordion/accordion.tsx | Accordion (378:2) |
| NavItem, Sidebar | components/application/sidebar/*.tsx | Sidebar (589:2) |
| TopNav | components/application/top-nav/top-nav.tsx | Top Navigation Bar (1658:2) |
| PageHeader | components/application/page-header/page-header.tsx | Page Header (597:2) |
| Modal | components/base/modal/modal.tsx | Modal (286:2) |
| Drawer | components/base/drawer/drawer.tsx | Drawer (657:2) |
| BottomSheet | components/base/bottom-sheet/bottom-sheet.tsx | Bottom Sheet (719:2) |
| Popover | components/base/popover/popover.tsx | Popover (661:2) |
| Tooltip | components/base/tooltip/tooltip.tsx | Tooltip (280:2) |
| Toast, Toaster | components/base/toast/toast.tsx | Toast (665:2) |
| Alert | components/base/alert/alert.tsx | Alert (468:34) |
| Progress | components/base/progress/progress.tsx | Progress (680:2) |
| Spinner | components/base/spinner/spinner.tsx | Spinner (550:2) |
| LoadingDots | components/base/loading-dots/loading-dots.tsx | Loading Dots (564:2) |
| Skeleton | components/base/skeleton/skeleton.tsx | Skeleton (515:2) |
| EmptyState | components/base/empty-state/empty-state.tsx | Empty State (396:41) |
| Avatar, AvatarGroup | components/base/avatar/*.tsx | Avatar (266:15), Avatar Images (366:2) |
| DataTable, table cells | components/application/data-table/*.tsx | Data Table (920:2) |
| BarChart, Sparkline | components/application/charts/*.tsx | Bar Chart (1504:29475), Sparkline (1502:219) |
| PricingCard, PricingWithToggle, FeatureComparison | components/application/pricing/*.tsx | Pricing (1556:212) |
| Card, CardHeader, CardBody, CardFooter | components/base/card/card.tsx | Card: Variants by Tone (1595:38050), Card: Basic (1593:3) |
| AlertCard | components/application/cards/alert-card.tsx | Card: Variants by Tone (1595:38050) |
| BasicCard | components/application/cards/basic-card.tsx | Card: Basic (1593:3) |
| ActionCard | components/application/cards/action-card.tsx | Card: Action (1593:2) |
| ChartCard (v2) | components/application/cards/chart-card.tsx | Card: Chart (1593:4) |
| MiniChartCard (v1) | components/application/cards/mini-chart-card.tsx | Card: Chart v1 (1518:3701) |
| CompactCard | components/application/cards/compact-card.tsx | Card: Compact (1593:5) |
| ExpandableCard | components/application/cards/expandable-card.tsx | Card: Expandable (1593:6) |
| InteractiveCard | components/application/cards/interactive-card.tsx | Card: Interactive (1593:7) |
| ListCard | components/application/cards/list-card.tsx | Card: List (1593:8) |
| MetricCard, TrendBadge | components/application/cards/{metric-card,trend-badge}.tsx | Card: Metric (1593:9) |
| SelectionCardGroup (wraps RadioCard "selection") | components/application/cards/selection-card.tsx | Card: Selection (1593:10) |
| StatusCard | components/application/cards/status-card.tsx | Card: Status (1593:11) |
| IconCard, IconTile | components/application/cards/{icon-card,icon-tile}.tsx | Card: With Icon (1593:13) |
| ImageCard | components/application/cards/image-card.tsx | Card: With Image (1593:14) |
| AiActionButton (+ aiActions presets) | components/ai/ai-action-button.tsx | AI Action Button (1372:2), AI Actions (1408:2) |
| TransformMenu | components/ai/transform-menu.tsx | Transform (1411:2) |
| GenerateButton | components/ai/generate-button.tsx | Generate (1380:2) |
| AiAssistedInput | components/ai/ai-assisted-input.tsx | AI-assisted Input (1377:2) |
| Autofill | components/ai/autofill.tsx | Autofill (1412:2) |
| ReasoningStatus | components/ai/reasoning-status.tsx | Reasoning Status Indicator (1398:5) |
| Thinking | components/ai/thinking.tsx | Thinking Processing (1357:2) |
| GenerationProgress | components/ai/generation-progress.tsx | Generation Progress (1400:2) |
| StreamingResponse | components/ai/streaming-response.tsx | Streaming Response (1354:2), Partial Response (1402:2) |
| StopGenerationButton | components/ai/stop-generation.tsx | Stop Generation (1365:24484) |
| ResponseError | components/ai/response-error.tsx | Response Error (1358:23871) |
| RetryButton | components/ai/retry-button.tsx | Retry Response (1363:2) |
| RegenerateButton, VersionSwitcher | components/ai/regenerate.tsx | Regenerate Response (1367:2) |
| ResponseInterruption | components/ai/response-interruption.tsx | Response Interruption (1403:76) |
| ResponseCompletion | components/ai/response-completion.tsx | Response Completion (1403:2) |
| MessageActions | components/ai/message-actions.tsx | Message Actions (1289:2) |
| PromptInput, ContextChip, Attachment, VoiceIndicator | components/ai/{prompt-input,context-chip,attachment,voice-indicator}.tsx | Prompt Input (1275:3) |
| UserMessage | components/ai/user-message.tsx | User Message (1282:2) |
| AssistantMessage, CodeBlock, AnswerTable, SourceList, AI ActionCard | components/ai/{assistant-message,code-block,answer-table,source,action-card}.tsx | Assistant Message (1296:2) |
| Thread | components/ai/thread.tsx | Thread (1387:2) |
| FollowUpSuggestions | components/ai/follow-up-suggestions.tsx | Follow-up Suggestions (1345:2) |
| SuggestedPrompts | components/ai/suggested-prompts.tsx | Suggested Prompts (1340:2) |
| ConversationHistory | components/ai/conversation-history.tsx | Conversation History (1348:2) |
| ChatContainer | components/ai/chat-container.tsx | Chat Container (1319:2) |

### Not checked against Figma

Every page was read in the second pass. These parts were still not read in full (Figma MCP rate limit, or flattened layers):

- **Switch:** the Success/Error/Inverse Hover/Pressed and Off+Focus symbols were not read one by one. Code follows the page text (Error deepens through Action/Destructive hover/pressed; Info/Success/Inverse hold their colour; Inverse OFF focus = Focus/Inverse).
- **Slider:** the symbols are flattened vectors, so the handle border (2px) and focus-ring gap (2px) come from the screenshot and the doc text.
- **Sentiment Scale:** Hover/Focus/Active are flattened SVGs; the ring and hover colours were inferred from the set's variables.
- **Card: Chart v2:** Stacked Bar (1732:705) and all Mobile variants were not read. **Expandable Card:** Hover/Focus/Pressed/Disabled were assumed to follow the card family.
- **FileUploadItem** (file row with progress/remove) has no Figma counterpart on the File Upload page.

### Not implemented

- **DateRangePicker field.** Figma has Range day-cell states but no range-picker organism; only `RangeCalendar` is coded.
- **Data Table extras:** the header-cell column menu (`more_vert`), which has no defined menu, and the dedicated Text Field / Dropdown cell wrappers. Use the form components directly inside a column's `cell`.
- **Tag category colours** Purple, Cyan, Indigo and Magenta. Figma binds these variants to Surface/Icon + Text/Brand, the same as Brand, and the file has no category variables. See the Figma file issues below.
- **Skeleton shimmer.** Figma describes a Surface/Primary/Hover sweep but defines no keyframe (and also says "static in V0.1"); code uses `animate-pulse`.

## Figma file issues

### Tokens and foundations

- Title and Heading letter spacing is stored as -0.02% / -0.01%, which renders as almost 0. The code uses -0.02em / -0.01em.
- The Shadow/Brand, Success, Warning, Error, Info and AI effect styles all have the same untinted values. The Shadows page says they are tinted; the Change Log says the tint was dropped.
- The Shadows page says White is the default shadow because "every surface renders on a dark background", but Light mode ships too.
- AI/Gradient Accent has an empty value. The code assumes a 90° start→mid→end gradient.
- Icon/On-AI (dark) resolves to Neutral/975, which is not in the Neutral ramp.
- In light mode, Icon/Tertiary and Icon/Placeholder both equal Icon/Secondary.
- Text/Button/Primary is Neutral/950 in both modes, so it does not flip (this is intentional).
- Caption-2 is 8px, below the Accessibility Checklist's 10px floor.
- Icons are Material Symbols. Code uses Remix equivalents (map in TOKENS.md).
- Breakpoint thresholds are not defined. Code uses 768 / 1024 / 1440.
- The Logo badge uses an unbound 12px Bold text. Code uses Label-2 Bold.
- The Label System says category colours (Purple, Cyan, Indigo, Magenta) were "added across Brand, Alias and Mapped", but no Mapped category variables exist. The Purple/Cyan/Indigo/Magenta Tag variants are bound to Surface/Icon + Text/Brand.
- The Text/Secondary and Action/Primary swatch hex values differ between doc sheets (#514b44 vs #756e66; #e4b64e vs #9a7628), so some sheets are stale.

### Forms

- Buttons: the anatomy says the label is 12/14/16 by size, but Large uses 14/20. The Focus variant draws an inside border while the docs say outside ring. Code uses an outside ring.
- Inputs and Select: the anatomy says the field radius is Radius/Small and the height 37. Every field symbol binds Radius/Default, and the error/success borders are Status/*/Border. Code follows the symbols (rounded-default, h-9).
- Count Badge (30) and Status Badge (28/29/32) sizes are off the 4px grid. Tag M (33) is taller than Tag L (32).
- Label and Helper text are 11px.
- Switch: Disabled is dimmed twice (root 40% and Control 45%, about 18%); code applies 40% once. The Neutral ON focus ring uses Border/Inverse though the anatomy says Border/Focus. The anatomy calls the label 11px (Label-3).
- Select and Dropdown: the anatomy says Radius/Small and "row height 35", but every symbol binds Radius/Default. Option text renders Text/Secondary while the colour tables say Text/Primary (code uses Text/Primary). Dropdown text is a raw font (Manrope Regular 14), not Body-2. The Select open demo uses obsolete variables (Surface/Default, Border/Default #3f3c43, font-family/text).
- Dropdown (418:33) is a single-choice select (Closed/Open) that overlaps Select (263:200). Code keeps Dropdown as a menu and adds `DropdownTrigger` for the Figma closed/open look.
- Slider: symbols are flattened to vectors. The page's section is named "Sidebar".
- File Upload: heading/subheading are raw Inter 16/14 (code uses Manrope Body-1/Body-2). The stroke is 1.5px dashed while the doc says 1px (code: 1px). The Error state has only a red border and no message slot (code keeps a message so the error is not colour-only).
- Date & Time Picker: the docs say "Today = soft ring" and "Muted = Text/Secondary", but the bound values are a Surface/Primary/Selected circle and Text/Tertiary (code follows the bound values). The prev/next chevrons are 24px with a 16px gap, under the 40px tap-target rule (code uses 32px hit areas). Day cells are 48px wide; code narrows them to 40px below `sm` so the calendar fits a 375px screen.
- Sentiment Item: Hover/Focus/Active are flattened SVGs, not token-bound layers.
- Billing Toggle: Focus switches to a 2px border and grows the control to 185x32 (code: 1px border + 1px ring). Hover changes both segments at once (code applies it to the hovered segment).

### Navigation

- Pagination uses Inter instead of Manrope. Its usage text contradicts the variants, and stray Page Number instances overlap the set.
- Tabs: the legend colours disagree with the symbol. The documented track line is missing, and the Disabled tab shows the gold indicator.
- Menu: Hover and Selected look identical. The footer has two primary buttons.
- Command Menu: every item carries the panel's shadow, text styles are unbound, and the placeholder size disagrees with the docs.
- Nav Item: Selected+Hover uses the same surface as the sidebar. The Focus border grows the row by 4px.
- Sidebar: the collapsed-mobile rail has a 100px spacer inside a 72px rail.
- Top Nav: the Apps launcher uses a document icon. The count badge text overflows its 16px circle.
- Breadcrumbs: the current item uses an unbound text style.
- Accordion: the anatomy shows a full border but the symbol has only a bottom border. The Divider docs list swapped light/dark hex values.

### Overlays and feedback

- Generate: the anatomy says "spinner" for Generating but the variant draws Loading Dots (code uses dots). Hover looks the same as Default (code: slight brightness lift). The gradient is raw hex, not variables.
- Progress: the track is fixed at 320px in Figma; code keeps it fluid.
- Regenerate / Version Switcher bind Icon/Secondary on ghost icon buttons, while the Button ghost variant uses Text/Secondary (#756e66 vs #514b44 in light). TOKENS.md maps `refresh` to RiArrowGoForwardLine, but the Figma glyph is a circular arrow (code uses RiRefreshLine).
- Toast: the anatomy says Radius/Large, but the component binds Radius/Default.
- Alert: the radii are raw values. A message override uses error text colour.
- Modal: the usage text and the anatomy disagree on icon colour. Every variant uses a gold confirm button, even the "destructive" ones. All variants share the same copy.
- Modal: the close button's Surface/Raised circle sits under the card's inner shadow overlay in Figma, so it is invisible there. Code renders it transparent at rest.
- Tooltip: Figma uses Surface/Raised, while TOKENS.md lists surface-inverse.
- Skeleton: "static in V0.1" contradicts the shimmer described in the anatomy. The docs say Radius/Small, but the blocks bind Radius/Default (code uses Radius/Default).
- Drawer has no shadow, though TOKENS.md expects one.
- The dark Shadow/{Type}/4 has a strong white glow.
- The Tooltip and Popover colour tables show "—" instead of values.
- The Progress track (Surface/Raised) disappears on raised cards.

### Data display

- Avatar Images: the page says there are no external photos, but images 01–10 are photographs.
- Table toolbar: Add and Clear both use the arrow icon. The toolbar padding is asymmetric and its radius differs from the table's.
- The Link cell uses Status/Info/Text with an unbound font. Mobile draws the link in gold.
- Header Cell: the Hover state shows a column menu that is not defined. Sort=On has no direction.
- Feature Comparison: cell heights are fixed at 16px, so content overflows.
- Bar Chart uses primitive radii.
- The table's Status Badge sizes do not match the Label System Badge.
- Pricing Card: Pressed and Focus look the same as Default.

### Cards

- Hover differs across the card family. Pressed looks the same as Default.
- The Focus inside border grows the card by 2px.
- Action Card Disabled is dimmed twice.
- Chart Card: the legend uses an ambiguous composite spacing token. The bars use Icon/Primary instead of a Data token.
- Hover per card: Compact = Border/Strong + Shadow/White/1; Interactive, With Icon, With Image = Border/Strong + Shadow/White/2; Chart v1, Metric and Status = no change. The base Card always lifts on hover, which on tinted Status cards swaps the status border for a neutral one.
- Chart Card v1: Desktop Default lacks justify-between in the header, unlike every other state (code always pins the menu to the end). Mini bars use Border/Strong and Action/Primary instead of Data tokens.
- Compact Card and Chart v1 put a more_vert menu inside a pressable card (nested interactive elements); code renders the menu as a sibling overlay. The Compact Card more_vert is a bare 24px icon with no tap target.
- Interactive Card status Tag is Body-2 Regular at about 33px (Tag M); the coded Tag md is Label-2 at h-8.
- Metric/Status colour tables disagree with the bound fills (trend value listed as Status/*/Icon, bound to Status/*/Text; code uses Text). Mobile card variants differ only in width and List Row padding.
- The Usage guide says Selection Card and Variants by Tone are not separate components, yet both have their own pages. Code makes SelectionCardGroup a wrapper over RadioCard.

### AI

- The Patterns page reserves the AI gradient for active generation, but the Generate page shows the gradient on the idle CTA. Code follows the Generate page.
- The Patterns page counts 26 AI components, but there are 27 pages (AI Actions is a preset catalogue).

## Token gaps (not added)

- No Mapped category-colour variables exist in Figma (see above), so none were added.
- **Switch track:** Figma binds the Info/Success/Inverse ON tracks to Icon/Info, Icon/Success and Icon/Inverse (there is no Action/Info, Action/Success or toggle-track token). Code uses the same icon tokens. The OFF track is Surface/Disabled.
- **Disabled opacity:** Switch, Slider, File Upload and cards use raw layer opacity (40% / 50%) in Figma; there is no opacity token.
- **Skeleton and Loading Dots:** use `animate-pulse`, because Figma defines no keyframes.
- **Overlays:** use `z-100` and `z-130`, because there is no z-index scale.
