import type { ComponentType } from "react";
import FoundationsGallery from "./foundations";
import FormsGallery from "./forms";
import NavigationGallery from "./navigation";
import OverlaysFeedbackGallery from "./overlays-feedback";
import DataDisplayGallery from "./data-display";
import CardsGallery from "./cards";
import AiGallery from "./ai";
import GapsGallery from "./gaps";
import NewGallery from "./new";
import index from "./index.json";

export const GROUPS: { id: string; title: string; Gallery: ComponentType }[] = [
  { id: "foundations", title: "Foundations", Gallery: FoundationsGallery },
  { id: "forms", title: "Forms & inputs", Gallery: FormsGallery },
  { id: "navigation", title: "Navigation", Gallery: NavigationGallery },
  { id: "overlays-feedback", title: "Overlays & feedback", Gallery: OverlaysFeedbackGallery },
  { id: "data-display", title: "Data display", Gallery: DataDisplayGallery },
  { id: "cards", title: "Cards", Gallery: CardsGallery },
  { id: "ai", title: "AI", Gallery: AiGallery },
  { id: "new", title: "CRM blocks", Gallery: NewGallery },
  { id: "gaps", title: "Gaps: missing components and states", Gallery: GapsGallery },
];

/** Every component section, by group, generated from the gallery (`{group}-{slug(title)}` ids). */
export type NavEntry = { id: string; title: string; items: { id: string; title: string }[] };
/** Docs names for sections whose gallery heading is a working title. Ids (and URLs) stay the same. */
const NAMES: Record<string, string> = {
  "foundations-colour-semantic-tokens": "Colour",
  "foundations-type-scale": "Typography",
  "forms-country-code-phone": "Phone input",
  "forms-badge-status-badge": "Badge",
  "overlays-feedback-alert-banner": "Alert banner",
  "overlays-feedback-alert-card": "Alert",
  "data-display-avatar-content-size-light-dark": "Avatar",
  "data-display-avatar-images-avatar-image-01-25": "Avatar images",
  "data-display-bar-chart-highlight-last": "Bar chart",
  "data-display-sparkline-tone": "Sparkline",
  "data-display-data-table-select-rows-for-the-bulk-toolbar-below-md-it-becomes-a-list": "Data table",
  "data-display-pricing-card-highlighted-off-on-disabled": "Pricing card",
  "cards-card-base-tones": "Card",
  "cards-variants-by-tone-alert-card": "Alert card",
  "cards-compact-card-default-disabled": "Compact card",
  "cards-expandable-card-expanded-collapsed-disabled": "Expandable card",
  "cards-interactive-card-default-disabled": "Interactive card",
  "cards-chart-card-v1-default-disabled": "Chart card",
  "cards-chart-card-v2": "Chart card with range",
  "ai-ai-chat-interactive": "AI chat",
  "ai-ai-actions-configurations": "AI actions",
  "ai-ai-action-button": "AI action button",
  "ai-ai-assisted-input": "AI-assisted input",
  "ai-reasoning-status-indicator": "Reasoning status",
  "ai-thinking-processing": "Thinking",
  "ai-streaming-response-partial-response": "Streaming response",
  "ai-context-chip-attachment": "Context chip and attachment",
  "new-filter-builder-and-saved-views": "Filter builder",
  "new-date-range-picker-field": "Date range picker",
  "new-select-and-combobox-states": "Select and combobox states",
  "new-status-dot-and-presence": "Status dot",
  "new-time-field-and-time-select": "Time field",
  "new-toast-action-stacking-auto-dismiss": "Toast stack",
  "new-empty-state-error-and-no-access": "Empty state variants",
  "new-file-upload-item-states": "File upload item",
};
const GROUP_NAMES: Record<string, string> = { new: "CRM blocks" };

export const NAV: NavEntry[] = (index as NavEntry[]).map((g) => ({
  ...g,
  title: GROUP_NAMES[g.id] ?? g.title,
  items: g.items.map((i) => ({ ...i, title: NAMES[i.id] ?? i.title })),
}));
export const ALL_ITEMS = NAV.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id, groupTitle: g.title })));
