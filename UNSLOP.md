# Unslop pass

Polish pass with the [unslop](https://heydamir.design/unslop) skill by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

See every component before and after, side by side, in light and dark: **`/compare`** (also linked from the gallery sidebar).

## Mode and direction

The system came from a designed Figma file, so this was **polish mode**. The gold brand, warm neutrals, Manrope, radius and shadow tokens stay. Only the signs the audit found were fixed.

- **Product:** the component library for Sameer CRM: deals, contacts, pipelines and revenue, plus an AI assistant that answers questions about deals with sources.
- **Character:** steady, exact, a little warm.
- **World:** a sales desk ledger: paper, ink, brass. Neutrals are warm grey and the accent is gold.
- **Moments:** the revenue and pipeline charts, and the assistant's answer with its sources.
- **Signature:** money and counts are set in tabular figures in one format everywhere (`$48,000`, `12,548`).

## What changed, by area

- **Tokens:** the AI colour family (`ai-*`, `bg-ai-gradient`) moved from violet → magenta → teal to the gold brand ramp. The "gradient" is now a solid gold. `icon-on-ai` is dark text on gold, which has enough contrast.
- **Type:**
  - No 700/800 weights in the UI: titles, the logo and `<strong>` are semibold.
  - No uppercase tracked labels.
  - `tabular-nums` on every figure.
- **Copy:** every demo uses plausible CRM data. Other copy rules:
  - No trailing periods on labels and statuses.
  - No exclamation marks or greeting headlines.
  - Comparisons say what they compare to ("vs last month").
- **Colour in the chrome:**
  - Icons take their text-role colour; gold and blue icon tiles are gone.
  - Each chart has one accent: the current period or lead series is gold, the rest are neutral steps.
- **Navigation:**
  - Sidebar rows are 36 tall with section labels.
  - Command and menu shortcuts are keycaps.
  - Pagination and breadcrumbs keep the accent only on the selected item.
- **Cards and data:**
  - Metric cards are numbers only; the sparkline and icon are opt-in.
  - Card hover is a border step, with no lift.
  - The data table has a right-aligned Value column, row dividers, and distinct selected and focus states.
  - "Most popular" is now quiet "Recommended" text.
- **AI:**
  - The sparkle appears only on AI actions.
  - Sources are a quiet numbered list and citations are superscript numbers.
  - The Generate button has no glow.
  - There is one live indicator per status.
- **Motion:**
  - One easing curve (`ease-standard`).
  - Loops are `motion-safe` only.
  - No `width` animations: progress bars use transforms.
  - Popovers fade and rise from their anchor.

## Deviations from Figma (update the Figma file to match)

| Component | Figma | Code now | Why |
|---|---|---|---|
| AI tokens / Generate | violet→magenta→teal gradient, Shadow/AI/4, white text | solid gold, no shadow, Icon/On AI (dark) | no hue gradients or glows |
| Title/heading styles, Logo mark | ExtraBold 800 / Bold 700 | Semibold 600 | weights 400–600 only |
| Radio Card eyebrow, Date Picker weekdays/months | UPPERCASE (weekdays Caption-2 8px) | sentence case, Caption-1 | no uppercase labels; 8px is below the 10px a11y floor |
| Avatar fallback | Surface/Raised | Surface/Secondary | initials vanished on raised panels |
| Alert, Toast, Status/Alert cards (warning) | filled alert icon | line icon | one icon stroke |
| Drawer footer | 24 side padding | 16 | aligns with header and close icon |
| Popover / Tooltip enter | scale 95% / fade | fade + 4px / 2px rise from anchor | open from where they're anchored |
| Modal, Drawer, Bottom sheet | Ease/Enter, Ease/Emphasized | Ease/Standard | one easing curve |
| Progress, File upload, Attachment | width animates | transform animates | no layout animation |
| Nav Item | 44 tall, gap 4, gold selected icon, blue count badge | 36 tall, gap 8, neutral icon (gold indicator only), quiet count | nav density, one accent |
| Sidebar | no section labels | `NavSection` label, 24 above / 8 below | grouping by space |
| Top Nav | mail/file icons, blue badge over icon | bell/grid icons, small gold count pill | icons match meaning |
| Command / Menu shortcuts | plain text | keycaps | keycap rule |
| Menu Item with checkbox | selected fill and checkbox | checkbox only | one selection signal |
| Pagination | all controls primary gold, "Load More" | secondary controls, "Load more" | accent only on current page |
| Breadcrumbs | gold links, 24px icons | secondary links, 16px icons | quiet chrome |
| Tabs | hover = selected | hover = primary text + grey bar | hover must not look current |
| Accordion chevron, Context chip, Transform menu, Icon tiles, Pricing tile | Icon/Primary or Icon/Brand | Icon/Secondary | icons take their text role |
| Chart Card v2 | near-black bars, teal second series, dashed 2-axis grid | one gold accent, neutral steps, horizontal hairline grid | one accent per chart |
| Metric Card | tinted icon bubble + sparkline | opt-in, off by default | stat cards are numbers |
| List Row / Status Card | info/success tint per row, tone arrow | neutral default, tertiary arrow | tint only when it means status |
| Card (pressable) hover | Border/Strong + Shadow/White/2 | border step, no shadow change | no lift on hover |
| Pricing | "Most popular" warning tag, green checks | "Recommended" quiet text, neutral checks | no hype badge |
| Data Table | blue filter icon, no dividers, money in subtitle | neutral icon, dividers, right-aligned Value column, selected bar | rows read apart |
| Table cell link | Status/Info blue | Text/Primary with underline | no second hue |
| Reasoning Status, Generation Progress | gradient pulsing dot + dots | dots only / static dot | one live marker |
| Voice indicator, Thread | gradient bars, tinted AI panel | solid bars, 2px connector, no fill | no tinted chrome |
| Sources, Citations, Inline code | bordered cards, gold `[n]`, gold code | quiet numbered list, superscript n, neutral code | the answer leads |
| Chat header / rail, Suggested prompts, Follow-ups | sparkles and gold icon tiles | title only, muted icons | sparkle only on AI actions |
| Prompt Input | tools collapse at viewport md | collapse at 448px container | side panel was cramped |

## Open suggestions (not done)

- **Caption-1 (10px)** carries meta text. Consider 11px.
- **`surface-icon`** resolves to gold. Add a neutral icon-tile token.
- **Shadow families:** the brand, success, warning, error, info and AI shadows are identical neutral recipes. Fold them into one family.
- **Shadow/White/4** on the command menu looks heavy in light mode.
