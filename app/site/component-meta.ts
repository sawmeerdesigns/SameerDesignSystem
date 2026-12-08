import { ALL_ITEMS } from "@/app/gallery/groups";
import install from "@/app/gallery/install.json";
import registry from "@/scripts/registry-descriptions.json";
import registryDeps from "@/app/gallery/registry-deps.json";

/**
 * Descriptions for pages that share a registry item with another page (state and variant pages) or install only the
 * theme (foundations). Every other component page uses its registry item's one-line description, so there is one
 * source of truth. Each line states only what the page shows.
 */
const OWN: Record<string, string> = {
  "foundations-colour-semantic-tokens":
    "Every colour token in light and dark: brand, gold, neutral and hue scales, and semantic tokens for surface, text, icon, border, action, status, data and AI.",
  "foundations-type-scale": "The type scale as text utilities: titles, headings, body, labels, captions and code, each with its size, weight and line height.",
  "foundations-radius": "The corner radius scale (none, small 6px, default 8px, large 12px, full) with each Tailwind CSS class.",
  "foundations-icons": "How icons work: the Remix Icon match for each Figma Material Symbol, passed as a component, sized size-5 (size-4 in small controls) and coloured by icon tokens.",
  "foundations-shadows": "The elevation scale in five tiers, adopted from Radix Themes, with tinted versions for success, warning, error, info and AI surfaces.",
  "overlays-feedback-alert-card": "Alert as an elevated status card in info, success, warning and error tones.",
  "data-display-avatar-images-avatar-image-01-25": "The 25 avatar portrait images shipped with the system, plus the no-avatar fallbacks in light and dark.",
  "ai-ai-actions-configurations": "Every preset AI action (such as Ask AI, Summarize and Rewrite) rendered as an outline AI Action Button.",
  "new-data-table-states": "Data Table in its loading, empty and error states, with header sorting (ascending, descending, unsorted) and the menu to sort or hide a column.",
  "new-select-and-combobox-states": "Select and Combobox states: loading options, no results, multiple selection, with hints, on CRM fields such as account, stage and owners.",
  "new-chart-card-states": "Chart Card in its loading, empty and error states.",
  "new-time-field-and-time-select": "Time Field for typing a time and Time Select for picking from a list, on fields such as call start, reminder and meeting time.",
  "new-announcement-bar": "Alert as a full-width announcement bar in brand, info and warning tones.",
  "new-toast-action-stacking-auto-dismiss": "Toast with an action button, several toasts stacking, and the auto-dismiss timer bar.",
  "new-empty-state-error-and-no-access": "Empty State for a failed load with a retry action, and for a page the person has no access to.",
  "new-file-upload-item-states": "File upload rows while uploading (with cancel), complete (with remove) and failed (with retry).",
};

const INSTALL = install as Record<string, string[]>;
const DESCRIPTIONS = registry as Record<string, string>;

/** Title shown in search results: the sidebar title without its parenthetical note. */
export const componentTitle = (title: string) => title.replace(/\s*\([^)]*\)/g, "").trim();

export function componentMeta(id: string) {
  const item = ALL_ITEMS.find((i) => i.id === id);
  if (!item) return null;
  const name = (INSTALL[id] ?? []).find((n) => n !== "theme");
  const description = OWN[id] ?? (name && DESCRIPTIONS[name]) ?? `${componentTitle(item.title)} in the Sameer Design System.`;
  return { title: componentTitle(item.title), description, group: item.groupTitle };
}

// Registry name -> the page that installs it as its main item (first non-theme name).
const PAGE_OF = new Map<string, string>();
for (const [page, names] of Object.entries(INSTALL)) {
  const main = names.find((n) => n !== "theme");
  if (main && !PAGE_OF.has(main)) PAGE_OF.set(main, page);
}

/**
 * Related pages from real code relations: components this one imports ("Built with") and components that import it
 * ("Used in", at most 6). Pages with neither get up to 4 neighbours from their own group.
 */
export function relatedComponents(id: string) {
  const deps = registryDeps as Record<string, string[]>;
  const main = (INSTALL[id] ?? []).find((n) => n !== "theme");
  const toItems = (pages: (string | undefined)[]) =>
    [...new Set(pages)].filter((p): p is string => !!p && p !== id).flatMap((p) => ALL_ITEMS.filter((i) => i.id === p));
  const builtWith = main ? toItems((deps[main] ?? []).map((n) => PAGE_OF.get(n))) : [];
  const usedIn = main ? toItems(Object.entries(deps).filter(([, d]) => d.includes(main)).map(([n]) => PAGE_OF.get(n))).slice(0, 6) : [];
  const item = ALL_ITEMS.find((i) => i.id === id)!;
  const group = builtWith.length || usedIn.length ? [] : ALL_ITEMS.filter((i) => i.group === item.group && i.id !== id).slice(0, 4);
  return { builtWith, usedIn, group, groupTitle: item.groupTitle };
}
