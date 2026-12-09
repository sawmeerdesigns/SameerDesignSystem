# Changelog

All changes to the design system, newest first. Each entry says what changed, where (code and/or Figma), and why.
Site: `/` (landing), `/components` (index), `/components/<id>` (one component), `/docs/*` (guides). Side-by-side screenshots: `/compare`.

## 2026-12-09 · Faster pages, same site

- Component pages load about half the JavaScript (≈ 820 → 410–435 KiB gzip): each page now downloads only its own group's demos. Docs and changelog pages drop from ≈ 730 to ≈ 280 KiB: the sidebar no longer pulls in every gallery.
- Code cleanup with identical output: the unused "gaps" gallery and a few unused files were removed from the build, shared demo data lives in `app/gallery/demo-data.tsx`, unused imports are gone. Scheduler reuses its date formatters; Filter builder works on plain-http hosts.
- Next.js 16.3.3 → 16.5.1 (security fixes). Two demo links that open a new tab now carry `rel="noopener noreferrer"`.
- `npm run test:smoke` checks every page at desktop and mobile size against saved screenshots and SEO output.

## 2026-12-08 · Related components

- Each component page ends with related components: the ones it is built with, the ones that use it, or, when neither, others in its group. The relations come from the code: `npm run registry` writes `app/gallery/registry-deps.json`.

## 2026-12-08 · llms.txt

- `/llms.txt` lists the docs and every component page with its one-line description, for AI assistants and answer engines. It is built from the same data as the sitemap, so it stays current.

## 2026-12-08 · Structured data and matching descriptions

- Component pages now show the same one-line description as their search snippet. Before, pages that install several items showed the last one's description (for example "Cell renderers for Data Table" on the Data Table page).
- JSON-LD from visible content only: WebSite and FAQPage on the home page, BreadcrumbList on docs and component pages, SoftwareSourceCode on component pages. Builders in `app/site/structured-data.tsx`; FAQ text in `app/site/landing/faq-data.ts`.
- FAQ "Is it free…": adds that no licence file is published yet.
- `npm run seo:audit` also checks that JSON-LD parses and that the sitemap matches the pages linked from the site, and warns on skipped heading levels.

## 2026-12-08 · Search and sharing metadata

- Every page has its own title (`<page> · Sameer Design System`) and description, a canonical URL on https://designsystem.sameeracharya.com.np, and Open Graph and Twitter tags. Component pages take their description from the registry (`scripts/registry-descriptions.json`); 16 state, variant and foundations pages have their own line in `app/site/component-meta.ts`. Helper: `pageMetadata` in `app/site/seo.ts`.
- Share images: one per component page (category, name, description) and a site image for the rest, rendered at build time with `next/og` in Manrope.
- `/sitemap.xml` (all 142 pages), `/robots.txt` (allow all, points to the sitemap), `/favicon.ico`, `/apple-icon.png` and `/manifest.webmanifest`.
- One H1 per page. `PageHeader` and `RecordHeader` take `headingLevel` (default 1, unchanged for installs); the demos on this site pass 2. `/shadows` and `/compare` each get one H1.
- `npm run seo:audit` crawls a running build and fails on missing or duplicate titles and descriptions, wrong canonicals, missing social tags, broken internal links or H1 count other than one.

## 2026-12-08 · Custom domain: designsystem.sameeracharya.com.np

- The site is now served at **https://designsystem.sameeracharya.com.np** (Vercel DNS, Let's Encrypt certificate). ds-psi-six.vercel.app keeps working.
- Install commands, the registry (`public/r/*.json` dependencies), the README and the case study use the new address. It comes from one constant, `SITE` in `app/site/nav.ts`, overridable with `NEXT_PUBLIC_SITE_URL`; the registry builder also reads `REGISTRY_URL`.
- The root layout sets `metadataBase`, so Open Graph and other metadata URLs resolve to absolute addresses on the domain.

## 2026-12-08 · Case study: shadows section as a checklist

- Removed the Before / After card beside the shadows text. The section is now one column, so "Shadows that read as edges, not halos" sits on one line on desktop.
- The two paragraphs are now four checkmark points, in the same style as the brand-rules list.

## 2026-12-08 · Case study: shadow preview back in a grid

- The six shadow families (white, success, warning, error, info, AI) show in a 3 × 2 grid from 768px up, one column on phones. The grid had collapsed into a list when gallery sections gained their horizontal scroll wrapper; it now targets that wrapper.

## 2026-12-08 · Phone layout pass; menu; device frames that scale

- **No sideways scrolling on phones.** All 134 component pages were checked at 390px wide.
  - The anatomy diagram had a fixed 480px minimum width. It now applies from 640px up, and on phones the diagram scrolls inside its own box.
  - Gallery previews and usage screens scroll horizontally inside their frame instead of being clipped or widening the page. Usage screen roots size to their content (`min-w-fit`).
  - File upload and Toast previews cap their fixed widths at the frame.
- **Menu button** in the top bar below 768px. The phone menu (shared with the docs pages) lists Home, Components, Docs, Changelog and Case study, search, every docs and component page, GitHub and the theme switch. Escape closes it.
- **Desktop / Tablet / Mobile switcher** now changes the screens on any device. The frame renders at the real width (1152, 768 or 392px) and scales down to fit a narrower page; before, all three were capped at the phone's width and looked the same.
- **Prompt Input:** the field sizes to its text, or to the placeholder when empty, in every browser. Safari has no `field-sizing`, so on iPhone a wrapped placeholder overflowed the composer. Also in the registry copy.
- **Composer section:** no shadow on the composer.
- **"Start with one component":** the centre card is now the working composer (Agent Thinking "Searching deals" with the travelling border). Generation Progress moves to the second card and Thinking joins the Streaming Response card.

## 2026-12-08 · Footer: portfolio link and larger links

- **Portfolio** in the footer now points to sawmeeracharya.vercel.app.
- **Footer links** are 14px (Body-2 Regular, up from Body-3). The type scale has no 15px style, so 14px keeps them on a token.

## 2026-12-08 · Accordion: click the open content to collapse; new FAQ questions

- **Accordion:** clicking anywhere in an open item's content now collapses it, not only the header. Clicks on links or controls inside the content, and clicks that end a text selection, are ignored, so links and copying still work. The header stays the keyboard and screen-reader toggle. Also in the registry copy.
- **FAQ questions:** How do I install a component? · Is it free, or do I have to pay? · Does it support dark mode? · What is the design system built on? · Do I own the code? · Is it in Figma? · Are you open to feedback?

## 2026-12-08 · "Start with one component" fan: no shadows, animated

- **No shadows** on the fanned cards. The shadows blurred over the card behind; overlapping cards are now told apart by their borders.
- **Animated:** the cards rise out of a stack and spread into the fan, centre first, when the section is half on screen. Generation Progress in the centre card steps through its four states every 1.4 s. Under reduced motion the fan starts spread and nothing loops.

## 2026-12-08 · Accordion hover covers the whole item

- **Hover and press** now shade the whole Accordion item, header and open content together, instead of only the header button.
- **No gap under a collapsed item.** React Aria keeps a collapsed panel in the DOM (`hidden="until-found"`), so its 16px bottom padding left an empty strip under the header. The padding now sits on a box inside the panel.
- Applies everywhere the Accordion is used (component page, FAQ, usage screens) and to the registry copy.

## 2026-12-08 · Sidebar stays put; Changelog page; larger Accordion

- **Docs sidebar no longer reloads.** Component and docs pages now share one layout (`app/(docs)/layout.tsx`) that renders the sidebar once. Sidebar links navigate client-side, so choosing a component swaps only the centre content; the sidebar keeps its scroll position. URLs are unchanged.
- **Changelog page** at `/changelog`, rendered from this file and listed under Getting started. The site nav's "Before and after" item is now "Changelog", and the home page no longer links to the before-and-after page. `/compare` itself still exists for the case study.
- **Accordion is larger:** header and content text go from 12px to 16px (Body-1 Medium and Body-1 Regular), with 16px padding. This applies to every Accordion, including the FAQ, and to the registry copy.
- **Button preview:** each variant's label sits in a fixed column, so wrapped buttons (Saving, Open) start under the first button instead of under the label.
- **"Start with one component"** now fans out the Combobox, AI thinking (Agent Thinking and Thinking), Generation Progress, Streaming Response and Phone Input.

## 2026-12-08 · FAQ and closing section use the library as is

- **FAQ** is the stock Accordion: no rounded-card, shadow or padding overrides. "Still have a question?" is an Icon Card with its own link row to GitHub issues.
- **"Start with one component"** fans out five components the home page doesn't show elsewhere: Alert Card (renewal at risk), List Card (today's tasks), the AI Action Card (stage change, centre), Icon Card (Q4 forecast) and Follow-up Suggestions. Previously it repeated the metric card, agent log, calendar, pipeline board and chart card from the wall above.
- Both sections appear on the home page and the case study.

## 2026-12-08 · Case study: FAQ and closing section; portfolio link

- **Case study:** the changelog timeline ("The final build, in sixteen changelog entries") is removed. The 134 figure reads "documented pages" on one line.
- **Case study ending:** the page now closes with the same FAQ and fanned-cards "Start with one component" section as the home page. The buttons under "What comes next" are gone, since that section has its own.
- **Footer:** a Portfolio link (sameeracharya.com.np) in the Project column, on every page.

## 2026-12-08 · Dark mode is the default

- The docs site opens in **dark mode**. The `dark` class ships in the page markup, so there is no light flash. Choosing light with the toggle is remembered and applied before first paint.
- The before-and-after page starts on its Dark screenshots.

## 2026-12-08 · New logo in the demo video and screenshots

- **Demo video re-recorded** from the current site and re-rendered: the SA mark and "The design system for your interface" in every scene. The opening and closing titles use the SA mark instead of the gold "SC" tile. The cover image is new too.
- **Case study screenshots retaken:** before and after, component tiles, screens, AI composer, dark wall and both phone shots.
- **Before and after page:** the "Current" shots of Logo, Sidebar and Top navigation bar now show the SA mark. The "First version · Figma" column keeps the original SC tile, because that is what the first Figma file had.

## 2026-12-08 · Case study video plays on scroll

- The demo video on `/case-study` starts playing, muted, once half of it is on screen, and pauses when it scrolls away; scrolling back resumes it. Sound is one click on the controls. With reduced motion on, it stays still until played.

## 2026-12-08 · "The design system for your interface"

- **Positioning:** the home page headline, site description, footer, introduction page, README and case study now present this as a design system for any product interface, not only CRM interfaces. The demos still use CRM data. The home page screenshots in the case study were retaken.
- **Case study separators removed** from the numbers row, both tick lists and the "What comes next" grid.

## 2026-12-08 · Case study page matches the Figma frame

- **Spacing and placement** of `/case-study` now follow the Figma frame "Website CaseStudy Detail Page" (Portfolio file, 39:274). That means a 1112 content width with 64 gutters, 89.6 section padding, 5fr / 7fr columns with a 51.2 gap, and the frame's type sizes (56/59 title, 36/40 headings, 18/28.8 lede, 16/25.6 body, 15/24 lists). Measured at 1440, blocks land within 1–2px of the frame.
- **Full-bleed wall** 730 tall; the demo video in the frame's 1112 × 640 slot; numbers row, ledger, tick lists, Before/After box and "What comes next" grid as in the frame.
- **Docs section as in Figma:** anatomy beside the text, usage and button side by side. The real components are shown at their natural width and scaled to fit, and they stay interactive.
- **Install:** the frame's command box with a Copy button is back, beside the real Installation block (now exported from the component page).

## 2026-12-08 · Case study page

- **New page** `/case-study` (`app/case-study/`): how the Figma CRM library became this system. It covers the 5-month timeline, the final build's changelog, polish, shadows, documentation, install, the website, checks and what comes next.
- **Real components wherever one is shown:** the home page's dashboard wall, the shadow scale (from the Shadows page, two families per row), the metric card anatomy, the data table usage screen and the button set, plus the install command with package-manager tabs. Screenshots stay only for whole pages (before and after, the home page, tiles, screens, phones). The narrated demo plays under the title.
- **Navigation:** "Case study" added to the top nav bar and to the footer's Project column.
- Images in `public/case/`.

## 2026-12-08 · New logo: the SA monogram

- **Logo** (`components/foundations/brand/logo.tsx`): the gold "SC" badge is replaced by the SA monogram from the Figma Logo file (`Ro7ynAL7S0MWWxh5sVlLib`, "Sameer Logo"). It is one colour, drawn in Text/Primary, so it reads as ink on light and near-white on dark, like the Figma light and dark favicons. 20px tall; new `LogoMark` export for the mark alone.
- Every place the logo appears updates through the component: docs header and sidebar, sidebar and top nav components, the logo page and its tile.
- **Favicon** (`app/icon.svg`): the monogram on #F9F8F6, switching to #131211 with a light mark when the browser is in dark mode.

## 2026-12-08 · Demo video

- A 28-second narrated demo of the system: real recordings of the docs site (home page, AI assistant answering, anatomy, dark mode) and an end card with the install command. Saved at `public/demo/sameer-design-system-demo.mp4` (served at `/demo/sameer-design-system-demo.mp4`) and attached to the `demo-2026-12-08` GitHub release. Made with HyperFrames; voice is Kokoro, run locally.

## 2026-12-08 · Dark mode: search and inset panels visible again

- In dark mode `surface-secondary` and `surface-raised` are the same colour (neutral-900), so anything secondary on a raised surface vanished.
- **Quick search** now uses `surface-tertiary` in dark (hover `surface-tertiary-hover`), so it shows on the sidebar and the header.
- **Inset panels** inside raised cards (component tiles, chart tiles, screens frame, AI window, dashboard stat tiles, `/components` previews) sink to `surface-primary` in dark.

## 2026-12-08 · Site follows BoardUI's layout

- **Landing page,** section by section like boardui.com, with every visual built from our components and CRM data:
  - announcement bar and hero;
  - a wall of live dashboard cards (table, sidebar, calendar, controls, agent log, pipeline);
  - the install command and 16 component tiles;
  - a three-pane AI window;
  - a composer spotlight with Idle / Typed / Working / Listening;
  - a screens viewer with Desktop / Tablet / Mobile and five composed CRM screens plus their code;
  - six chart tiles, the FAQ as separate cards, and a fanned-cards call to action.
- **`/components` tiles:** BoardUI's card style, an inset preview panel that scales each example to fit, and real pictures for the foundation pages.

## 2026-12-08 · New docs site

- **Landing page** (`/`): hero, a strip of live components with CRM data, an install section with 12 component tiles, an AI showcase with the working chat, charts and a data table, FAQ and footer. It replaces the long single-page gallery.
- **Docs layout:** a floating sidebar (guides plus every component), ⌘K search over everything, breadcrumbs, GitHub and theme buttons, and an "On this page" list. The theme choice is remembered without a flash on load.
- **Component pages:** a description, Preview / Code tabs (Code shows the real source from the registry), Usage, Anatomy, and Installation with CLI (npm, pnpm, yarn, bun) and Manual tabs, then previous and next cards.
- **`/components`:** every component as a tile with a live preview and one-line description, grouped.
- **Guides:** `/docs/introduction` and `/docs/installation`.
- **Names:** working titles became docs names (for example "Data table" rather than "Data table (select rows for the bulk toolbar…)"). "New components (from gaps)" is now "CRM blocks". URLs are unchanged.
- **Pipeline board:** now `relative`, so its screen-reader-only label can't escape a clipped parent and cause sideways scroll.

## 2026-12-08 · Anatomy: clean callouts, default state only

- **Callout routing rebuilt:** every callout is now one straight line from the part's edge out to its marker, on the top, bottom, start or end side of the example.
  - **What a route must clear:** a side is used only if its line passes no visible text, icon, image or control other than the part itself, crosses no other callout, and keeps its marker 26px from the others on that side.
  - **Order:** smallest parts are placed first; containers take what's left.
  - **Fallback:** when no straight route is clear, the line leaves the component straight and bends 90° only outside it.
  - **Ignored:** screen-reader-only text and hidden inputs.
  - **Charts and icons:** callouts land on the drawn shape, not the SVG's empty box.
  - **Verified:** all 127 anatomies pass with no crossings.
- **Default state only:** every anatomy shows the component at rest: enabled, not loading, generating or regenerating, no error, collapsed, nothing selected or checked. Each note says which other states exist and that Examples shows them. Changed:
  - **AI:** action button, assisted input, autofill, thinking, retry, regenerate, thread.
  - **Navigation:** tabs, menu, command menu, accordion.
  - **Forms:** switch, helper text, checkbox, radio, radio card, sentiment scale, file upload.
  - **New components:** data table, select and combobox, chart card, tree, empty state, file upload item, inline edit, answer feedback, token input.
  - **Cards:** selection card.
- **Tokens:** the anatomy highlight used `border-brand`, which isn't a token. It now uses `border-focus` and `icon-brand`. Everything else uses existing tokens.

## 2026-12-08 · Usage screens, orthogonal anatomy, four states everywhere, no inner shadows

- **Component detail pages, in this order:**
  - **Usage:** a real CRM screen using the component in context, a caption, and "Use it for" / "Avoid it for" lists. Each avoid item names the better component. 133 screens.
  - **Install**
  - **Anatomy:** numbered callouts now sit in side gutters and connect to each part with straight lines that only run horizontally and vertically, with 90° elbows and no curves or slants. The frame hugs the example. A callout that would share a row with another switches sides.
  - **Examples**
- **Interactive states:** every clickable component now has default, hover, keyboard focus and disabled states. Pressed is added where a token exists.
  - Added `isDisabled` to pagination, breadcrumbs, inline edit, notification rows, scheduler events and slots, AI suggestions and chips, regenerate, autofill, the alert card link and others.
  - Disabled now uses the disabled tokens instead of 40% opacity.
  - Disabled examples were added inside the existing gallery sections.
- **Inner shadows:** removed from the whole system. The last ones were in the old AI/legacy recipe. Code has no inset shadow left, apart from the 1px table hairline and focus rings.
- **Coloured shadows:**
  - The tier-1 tinted layer on alert cards and tone cards is stronger (`0 4px 12px -2px` at 28% of the component's hue), so the colour reads like the component.
- **Time selector:** in the date picker it now matches the day cells: 40px tall, Label-1, 40px-wide segments and a 32px AM/PM toggle.
- **Grid & container removed:** the tokens (`--grid-*`, `--container-max-width`), the `page-container` / `page-grid` utilities and the foundations section are gone.
- **Icons:** a new foundations section lists the prebuilt icons. Figma uses Material Symbols Outlined and code uses the matching Remix Icon. It shows all 92 pairs from the TOKENS.md map.
- **Small fixes:**
  - A near-flat sparkline no longer draws as a full-height zigzag.
  - The AI-assisted input uses the same text sizes as `Input`.
  - Usage screens no longer steal focus on load.

## 2026-12-08 · Anatomy, npx install, README

- **Anatomy:**
  - Every component page shows its anatomy: the real component with numbered parts, and a list naming each part, its rule and its token. It covers 127 components.
  - Markers that would overlap slide apart, and markers sit above open popovers and tooltips.
- **npx install:**
  - `scripts/build-registry.mjs` (`npm run registry`) writes a shadcn-compatible registry to `public/r/` with 133 items.
  - Install a component with `npx shadcn@latest add https://ds-psi-six.vercel.app/r/<name>.json`, or `@sameer/<name>` with the `registries` entry in `components.json`.
  - The `theme` item brings the tokens, type and globals; every item depends on it.
  - Each component page shows its install command.
- **README:** rewritten in BoardUI's structure, with a catalogue table generated from the registry. The old Figma notes moved to `FIGMA_NOTES.md`.
- **Dependencies:** `react-aria` is now declared in `package.json`. The popover example imports it directly.

## 2026-12-08 · Component pages, docs chrome, coloured shadows

- **Every component has its own page at `/components/[id]`.** Each page shows the group, title, examples (only that component's section), and previous and next links. The sidebar links to these pages, and search jumps to the first match.
  - Every gallery now uses one shared `Section` (`app/gallery/section.tsx`).
  - `app/gallery/index.json` lists all sections.
- **Docs chrome:**
  - The top bar is 64px tall in the sidebar, the mobile bar, `/compare` and `/shadows`.
  - The brand reads "Sameer Design System" and links home.
- **Shadows:**
  - Removed `shadow-brand-*`. It was an alias of `shadow-white-*` and looked identical. The highlighted pricing card uses `shadow-white-2`.
  - `shadow-success/warning/error/info-*` now match their component:
    - A 1px ring in the component's border colour.
    - A soft layer in its hue.
    - The neutral elevation underneath for depth.
    - They follow light and dark through the tokens.
  - `shadow-ai-*` no longer uses the neumorphic inset recipe. It is the neutral elevation with the AI border as the ring and a faint AI-accent layer. The three AI components that used `shadow-legacy-*` now use `shadow-ai-*`, and `shadow-legacy-*` is removed.

## 2026-12-08 · Gallery search; before/after is now first version vs current

- **Search:** the gallery sidebar has a search box that filters components as you type. A matching group title keeps all its items, and Enter jumps to the first match.
- **`/compare` shows one comparison only: the first version (Figma screenshots) next to the current coded gallery.**
  - All 110 sections, each re-shot from the current code in light and dark.
  - The intermediate snapshots are removed: the unslop "after", the AI "after new" and the hierarchy-pass before/after. The commit history still has them.

## 2026-12-08 · Figma: 12 gap components added (file `rzif2bnHjKWQzRlVlqcfVF`, also on the Figma Change Log page)

- **Extended existing sets:**
  - **Toast (667:28):** Show Action and Action Label (Undo), Show Progress (timer bar). New Toast Stack (1784:117) built from 3 Toast instances.
  - **Empty State:** now a set (1784:273) with Type Default / Error / No access.
  - **Avatar (266:306):** Presence boolean with a nested Status Dot, and Shape Circle / Square.
  - **Menu Item (920:27):** State Destructive, plus Show Shortcut and Shortcut. New Context Menu (1785:11596) built from Menu Item instances.
  - **Alert (1622:38046):** Style Announcement (1786:195).
  - **Date & Time Picker page:** new Time Field set (1787:621) and Time Select (1787:626).
- **New pages and sets:**
  - Status Dot (1783:26)
  - Segmented Control (1788:2)
  - Tree View (1789:2)
  - Stepper / wizard (1790:2)
  - Notification Center (1792:2)
  - Scheduler and Slot Picker (1793:2)
  - File Upload Item set (1785:131): Uploading / Complete / Failed
- **Limits:**
  - Figma text defaults are shared across variants, so the Error and No access empty states show generic copy; the example instances carry the real copy.
  - There are no bell or folder icons in the file.
  - Tree View has no indent guides.
  - The Radix shadows and the 2026-12-08 hierarchy pass are code only; the Figma effect styles are not updated yet.

## 2026-12-08 · Visual hierarchy, proximity, optical alignment, skeletons (normal components)

Rules adopted from Material 3, Atlassian, Polaris, Carbon, Geist and Refactoring UI:
- **Spacing:** 4px inside a group (label→value, title→description), 12–16px between groups, 16–20px before a footer or CTA.
- **Hierarchy:** labels small and muted, values stronger. Each view has one primary button.
- **Optical alignment:** the side of a button or badge that holds an icon gets one step less padding. Small icons are sized to the text beside them. Digits sit at cap-height centre.
- **Numbers:** tabular everywhere (global).
- **Skeletons:** shaped like the content, 1.5s shimmer that stays still under reduced motion, `aria-busy`.

Changes:
- **Skeleton:** blocks were invisible inside cards (same colour). They now use Surface/Secondary with a shimmer. New `SkeletonText` and `SkeletonRow`.
- **`isLoading` added to:**
  - Cards: metric, mini chart, list, compact, status, image (the image area also pulses until the picture loads).
  - CRM components: record header, activity timeline, pipeline board, notification center, scheduler, slot picker.
  - Base: tree.
  - Avatar shimmers while its image loads.
- **Proximity:**
  - New `CardText` (title and description 4px apart), used in the icon, action, interactive, status, image and pricing cards. The footer or CTA sits 16px below.
  - The metric card groups label and value.
  - Empty state, file upload, activity timeline (day groups 32px apart, entries 16px), notification center (sections separate more than rows), pipeline card (company, name and value grouped), slot picker.
  - Form fields: label 6px above the input, helper 4px below. The select's extra gap was removed.
- **Hierarchy:**
  - The slider's label and value were inverted; the label is now small and muted.
  - The sentiment scale uses the shared field label.
  - Record header values are stronger than their labels, and empty-state titles are stronger.
  - The data table's bulk "Clear" is now a ghost button, so only one primary remains.
- **Optical alignment:**
  - Less padding on the icon side of buttons, badges, tags and chips.
  - The accordion chevron sits closer to the edge.
  - Small icons in cards and pipeline cards are 12–14px.
  - Count pills: text up from 8px to 10px, digits trimmed to cap height.
  - The progress value is a fixed width, so it no longer jitters.
  - Menu and dropdown shortcuts show one keycap per key ("Esc" stays one cap).
- Known: the record header's editable close date reads larger than the other values.

## 2026-12-08 · Shadows replicate Radix Themes; toast stack replicates Sonner

- **Research** (values pulled verbatim from the npm packages): Tailwind v4, Radix Themes 3.3, Polaris tokens 9.4, Atlassian tokens 20.15, Primer primitives 11.10, Sonner 2.0.8.
  - The mature systems share three traits:
    - A 1px ring (`0 0 0 1px`) for the edge.
    - A wide, faint ambient layer.
    - A tight layer with negative spread under the bottom edge.
  - Dark mode uses a light translucent ring and 3–6× darker black layers.
- **Adopted Radix Themes' recipe with its warm sand grey, values unchanged** (`styles/theme.css`, `--elevation-1…5`, light and dark).
  - Tier 1 = Radix shadow-2 (cards, controls).
  - Tier 2 = shadow-4 (tooltips, hover cards).
  - Tier 3 = shadow-5 (menus, popovers, selects, date picker, toasts).
  - Tier 4 = shadow-6 (modals, sheets, command menu).
  - Tier 5 is one step past shadow-6.
  - Menus, dropdowns, popovers and selects moved from tier 2 to tier 3, and toasts from 4 to 3, to match how Radix uses them.
  - Removed `scripts/shadows.mjs`, the generator from yesterday.
- **Toast stack = Sonner's** (`Toaster`):
  - Each toast behind the front lifts 14px and shrinks 5%, takes the front toast's height and hides its content.
  - The stack expands on hover with a 14px gap.
  - 400ms transitions.
- `/shadows` compares Before (Figma), Previous (generated) and After (Radix) in light and dark.
- **Tabular numbers by default:** `body { font-variant-numeric: tabular-nums }`, so every number in every component lines up.

## 2026-12-08 · 12 gap components built (code)

Existing components were extended (optional props, backwards compatible) wherever the gap was a state of something that already existed; the rest are new. The Gaps list links each to its gallery section under New components.

- **Extended:**
  - **Toast:** `action` (Undo), `duration` auto-dismiss that pauses on hover and focus, `showProgress` timer bar. `Toaster` stacks the newest on top, collapses older ones, expands on hover. `toast()` defaults to 5s and errors stay until closed.
  - **Empty state:** `variant` `error` / `no-access`.
  - **File upload item:** `status` uploading / complete / failed, with `onCancel` and `onRetry`.
  - **Avatar:** `presence` and `shape="square"`.
  - **Menu item:** `shortcut` and `isDestructive`.
  - **Alert:** `variant="announcement"` and a `brand` tone.
  - **Date picker:** `TimeSelect` (interval list) next to the existing `TimeField`.
- **New:**
  - `Scheduler` (week and day view, current-time line, overlaps side by side) and `SlotPicker`.
  - `Stepper` and `Wizard`.
  - `NotificationCenter` and `NotificationTrigger`.
  - `SegmentedControl`, `ContextMenu` (right-click and Shift+F10), `StatusDot`, `Tree`.
- Not done: the context menu's "Move to stage" doesn't open a submenu yet.

## 2026-12-07 · Shadow system v2 (layered elevation) and gap previews

### Shadows (code: `styles/theme.css`, `scripts/shadows.mjs`; compare: `/shadows`)
- **How others do it.**
  - Material 3: five levels at 1, 3, 6, 8 and 12dp. Blur grows with height and opacity follows a curve.
  - Josh Comeau and Tobias Ahlin: stack layers that each double in offset and blur, use one consistent light source, and tint the shadow toward the background instead of using flat black.
  - Atlassian: pair each elevation with a surface. In dark mode surfaces lighten with height, because shadows barely read there.
- **What we now do.** `scripts/shadows.mjs` generates the scale from those rules, and the rules are written at the top of that file.
  - Light comes from straight above (x = 0, so nothing to mirror in RTL).
  - Heights follow Material's scale, 1/3/6/8/12px.
  - Layers run y = h, h/2, h/4 … 0.5px with blur = 2y. Layers of 4px and up get a negative spread of y/4, so the shadow falls down rather than sideways.
  - Each layer carries the level's alpha: 0.05, 0.08, 0.11, 0.12, 0.14.
  - Light mode is tinted `hsl(30 30% 18%)`. Dark mode uses black at 2.5× alpha.
- **Theme-aware tokens.** Values live in `--elevation-1…5` in `:root` and `.dark`. `shadow-white-*` and every colour family read them, so a theme switch (or a scoped override) changes every shadow. Before, Tailwind inlined the light values into each utility.
- **`/shadows` page.** The same real components (cards, alert card, chart card, menu, toast, calendar, modal and the 1–5 scale) under Before (Figma neumorphic), v1 (two-layer fix) and After, in light and dark.
- AI components still use `shadow-legacy-*` and are unchanged.
- Figma effect styles are not updated yet; they still hold v1.

### Gap previews (code: `app/gallery/gaps.tsx`, `app/gallery/gap-previews/*`)
- Every open gap (32) now shows a mock preview under its row, labelled "Preview · not built yet", so it can be judged before building.
  - CRM: email composer, calendar / scheduler, stepper (CSV import), notification center.
  - AI (neutral): edit and resend, source preview, mode picker, live model wiring.
  - Base: segmented control, context menu, meter, presence and stage dots, time field, keycap, OTP, tree view, announcement bar, app shell / settings / sign-in, scroll fade, colour picker.
  - States: input counter and async check, toast action / stack / timer, avatar presence and logos, long and mobile modal, tabs overflow and counts, error and no-access empty states, rich tooltip, switch tones, expandable card states, file upload rows, skeleton shimmer and tag colours, RTL and reduced-motion frames.
- Found while building: a standalone `TimeField` already exists in `components/base/date-picker`, so that gap is mostly covered.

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
