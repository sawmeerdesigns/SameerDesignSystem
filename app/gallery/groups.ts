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
  { id: "new", title: "New components (from gaps)", Gallery: NewGallery },
  { id: "gaps", title: "Gaps: missing components and states", Gallery: GapsGallery },
];

/** Every component section, by group, generated from the gallery (`{group}-{slug(title)}` ids). */
export type NavEntry = { id: string; title: string; items: { id: string; title: string }[] };
export const NAV: NavEntry[] = index as NavEntry[];
export const ALL_ITEMS = NAV.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id, groupTitle: g.title })));
