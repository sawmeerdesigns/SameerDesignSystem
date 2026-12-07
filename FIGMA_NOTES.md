# Figma notes

Where the code and the Figma file (`rzif2bnHjKWQzRlVlqcfVF`, "Sameer CRM") disagree, what was not checked, and what was not built. Moved here from the README.

## Not checked against Figma

Every page was read in the second pass. These parts were still not read in full (Figma MCP rate limit, or flattened layers):

- **Switch:** the Success/Error/Inverse Hover/Pressed and Off+Focus symbols were not read one by one. Code follows the page text (Error deepens through Action/Destructive hover/pressed; Info/Success/Inverse hold their colour; Inverse OFF focus = Focus/Inverse).
- **Slider:** the symbols are flattened vectors, so the handle border (2px) and focus-ring gap (2px) come from the screenshot and the doc text.
- **Sentiment Scale:** Hover/Focus/Active are flattened SVGs; the ring and hover colours were inferred from the set's variables.
- **Card: Chart v2:** Stacked Bar (1732:705) and all Mobile variants were not read. **Expandable Card:** Hover/Focus/Pressed/Disabled were assumed to follow the card family.
- **FileUploadItem** (file row with progress/remove) has no Figma counterpart on the File Upload page.

## Not implemented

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
