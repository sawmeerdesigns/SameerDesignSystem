import type { ComponentType } from "react";
import { Badge } from "@/components/base/badge/badge";
import { PREVIEWS as CRM_AI_PREVIEWS } from "./gap-previews/crm-ai";
import { PREVIEWS as BASE_PREVIEWS } from "./gap-previews/base";
import { PREVIEWS as STATE_PREVIEWS } from "./gap-previews/states";

/** Mock previews of open gaps, keyed by gap name: how each would look, to decide whether to build it. */
const PREVIEWS: Record<string, ComponentType> = { ...CRM_AI_PREVIEWS, ...BASE_PREVIEWS, ...STATE_PREVIEWS };

/**
 * Gaps: components and states the design system (Figma + code) does not have yet.
 * Sources: a component-by-component comparison with BoardUI, the CRM's own needs, and the gaps logged while
 * building from Figma (README "Not checked" / "Not implemented"). Built items link to their preview under "New components"; the rest is the backlog, each with a mock preview of how it would look so it can be judged before building.
 */
type Priority = "High" | "Medium" | "Low";
type Source = "CRM need" | "BoardUI has it" | "Figma gap";

interface Gap {
  name: string;
  why: string;
  priority: Priority;
  source: Source;
  /** Section title of its preview under "New components"; set once built. */
  built?: string;
}

const anchor = (title: string) => `new-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

const PRIORITY_COLOR = { High: "error", Medium: "warning", Low: "neutral" } as const;

const CRM: Gap[] = [
  { name: "Pipeline board (kanban)", built: "Pipeline board", why: "Deal cards in stage columns, drag between stages, stage totals and counts. The main deal view; nothing in the file covers it", priority: "High", source: "CRM need" },
  { name: "Activity timeline", built: "Activity timeline", why: "Calls, emails, notes, meetings and stage changes on a deal or contact, newest first, grouped by day", priority: "High", source: "CRM need" },
  { name: "Record header", built: "Record header", why: "Deal or contact header: logo or avatar, name, owner, stage, value, key fields and actions. Page header is too generic", priority: "High", source: "CRM need" },
  { name: "Inline edit field", built: "Inline edit field", why: "Click to edit a field value in place, with read, editing, saving and error states", priority: "High", source: "CRM need" },
  { name: "Filter builder and saved views", built: "Filter builder and saved views", why: "Field, operator and value rows, AND/OR, save as a view. Tables only have search today", priority: "High", source: "CRM need" },
  { name: "Email composer", why: "Recipients, subject, rich text, templates and attachments for follow-ups sent from the CRM", priority: "Medium", source: "CRM need" },
  { name: "Calendar / scheduler", why: "Meetings by day and week, book a slot. The date picker only picks a date", priority: "Medium", source: "CRM need", built: "Scheduler" },
  { name: "Stepper / wizard", why: "Multi-step flows like CSV import, deal creation and onboarding", priority: "Medium", source: "CRM need", built: "Stepper and wizard" },
  { name: "Notification center", why: "Panel of mentions, assignments and reminders with unread and read states", priority: "Medium", source: "BoardUI has it", built: "Notification center" },
];

const BASE: Gap[] = [
  { name: "Number field", built: "Number field", why: "Currency and quantity input with steppers, min and max, and locale formatting ($48,000)", priority: "High", source: "BoardUI has it" },
  { name: "Token input", built: "Token input", why: "Several values in one field: email recipients, tags, owners", priority: "High", source: "BoardUI has it" },
  { name: "Date range picker field", built: "Date range picker field", why: "The range calendar exists, but not the input that opens it (Figma has range cells only)", priority: "High", source: "Figma gap" },
  { name: "Segmented control", why: "Compact view switch (List / Board / Calendar), lighter than tabs", priority: "Medium", source: "BoardUI has it", built: "Segmented control" },
  { name: "Context menu", why: "Right-click actions on table rows and deal cards", priority: "Medium", source: "BoardUI has it", built: "Context menu" },
  { name: "Meter", why: "Quota attainment and capacity, a value against a target (not task progress)", priority: "Medium", source: "BoardUI has it" },
  { name: "Status dot / presence", why: "Online, away and busy on avatars; stage colour dots in lists", priority: "Medium", source: "BoardUI has it", built: "Status dot and presence" },
  { name: "Time field", why: "Standalone time input. Today the time selector only lives inside the date picker", priority: "Medium", source: "BoardUI has it", built: "Time field and time select" },
  { name: "Kbd (keycap)", why: "Standalone keycap for shortcut hints. Today keycaps only exist inside menus", priority: "Low", source: "BoardUI has it" },
  { name: "Input OTP", why: "Two-factor and email code entry at sign-in", priority: "Low", source: "BoardUI has it" },
  { name: "Tree view", why: "Territories, account hierarchies, folder structures", priority: "Low", source: "BoardUI has it", built: "Tree view" },
  { name: "Announcement bar", why: "Product-wide notice above the app shell", priority: "Low", source: "BoardUI has it", built: "Announcement bar" },
  { name: "App shell, settings layout, sign-in", why: "Page-level layouts that tie sidebar, top nav and content together", priority: "Low", source: "BoardUI has it" },
  { name: "Scroll fade", why: "Soft top edge on scrolling panels (chat, menus, side panels) instead of a hard clip", priority: "Low", source: "BoardUI has it" },
  { name: "Color picker", why: "Custom stage and tag colours", priority: "Low", source: "BoardUI has it" },
];

const AI: Gap[] = [
  { name: "Answer feedback", built: "Answer feedback", why: "Thumbs up or down plus an optional reason, and a thank-you state", priority: "High", source: "CRM need" },
  { name: "Edit and resend", why: "Edit a sent prompt, which regenerates the answer and keeps the old version in the switcher", priority: "Medium", source: "CRM need" },
  { name: "Source preview", why: "Hover or focus a citation to preview the email, deal or call without leaving the answer", priority: "Medium", source: "CRM need" },
  { name: "Mode or model picker", why: "Choose quick or thorough answers, or pick a model, in the composer", priority: "Low", source: "BoardUI has it" },
  { name: "Live model wiring", why: "The chat demo is scripted. Hook it to a streaming endpoint (AI SDK useChat) and map tool calls to agent log steps", priority: "Medium", source: "BoardUI has it" },
];

const STATES: Gap[] = [
  { name: "Data table: loading, error, sort and column menu", built: "Data table states", why: "Skeleton rows while loading, an error row with retry, sorted-column header state, the header column menu (more_vert, undefined in Figma), sticky header", priority: "High", source: "Figma gap" },
  { name: "Select and combobox: multi-select, loading, no results, groups", built: "Select and combobox states", why: "Only single choice exists; no async loading, empty-result or option-group states", priority: "High", source: "Figma gap" },
  { name: "Chart cards: loading, empty and error", built: "Chart card states", why: "No state for 'no data in this period' or a failed load. Chart v2 mobile and stacked-bar mobile were never read from Figma", priority: "High", source: "Figma gap" },
  { name: "Input: read-only, character count, async validation", why: "Read-only display (needed for record pages), counter for limited fields, checking state", priority: "Medium", source: "Figma gap" },
  { name: "Toast: action, stacking, auto-dismiss", why: "Undo action, several toasts stacked, a visible dismiss timer", priority: "Medium", source: "Figma gap", built: "Toast: action, stacking, auto-dismiss" },
  { name: "Avatar: presence and square logo", why: "Presence dot and a square shape for company logos", priority: "Medium", source: "Figma gap" },
  { name: "Modal: long content and mobile full screen", why: "Scrolling body with a fixed footer, full-screen sheet on phones, form errors", priority: "Medium", source: "Figma gap" },
  { name: "Tabs: overflow, counts, disabled", why: "Scroll or overflow menu when tabs don't fit, a count per tab, a disabled tab", priority: "Medium", source: "Figma gap" },
  { name: "Empty state: error and no access", why: "Only 'nothing here yet'. Needs 'couldn't load' and 'you don't have access'", priority: "Medium", source: "Figma gap", built: "Empty state: error and no access" },
  { name: "Tooltip: rich and with shortcut", why: "Title plus body, and a keycap shortcut hint", priority: "Low", source: "Figma gap" },
  { name: "Switch: success, error and inverse hover/pressed", why: "Not drawn in Figma; code assumes they hold colour", priority: "Low", source: "Figma gap" },
  { name: "Expandable card: hover, focus, pressed, disabled", why: "Only Default exists in Figma; code follows the card family", priority: "Low", source: "Figma gap" },
  { name: "File upload item", why: "The uploaded-file row (progress, remove, failed) has no Figma design", priority: "Low", source: "Figma gap", built: "File upload item states" },
  { name: "Skeleton shimmer, disabled opacity, tag colours", why: "No shimmer keyframe, no disabled-opacity token (raw 40%), Tag purple, cyan, indigo and magenta have no colour variables", priority: "Low", source: "Figma gap" },
  { name: "RTL and reduced-motion frames", why: "Code supports both; Figma shows neither, so mirrored layouts and static fallbacks are unreviewed", priority: "Low", source: "Figma gap" },
];

function Preview({ name, Component }: { name: string; Component: ComponentType }) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-caption-1-medium text-text-tertiary">Preview · not built yet</figcaption>
      <div role="group" aria-label={`${name} preview`} className="overflow-x-auto rounded-default border border-dashed border-border-default bg-surface-primary p-4">
        <Component />
      </div>
    </figure>
  );
}

function GapList({ title, intro, gaps }: { title: string; intro: string; gaps: Gap[] }) {
  const count = (p: Priority) => gaps.filter((g) => g.priority === p && !g.built).length;
  const built = gaps.filter((g) => g.built).length;
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      <p className="max-w-180 text-body-2-regular text-text-secondary">
        {intro} <span className="tabular-nums text-text-tertiary">{built ? `${built} built · ` : ""}{count("High")} high · {count("Medium")} medium · {count("Low")} low still open</span>
      </p>
      <ul className="flex flex-col rounded-large border border-border-subtle bg-surface-raised">
        {gaps.map((g) => (
          <li key={g.name} className="flex flex-col gap-3 border-b border-border-subtle px-4 py-3 last:border-b-0">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
              <h3 className="shrink-0 text-label-1-medium text-text-primary md:w-72">{g.name}</h3>
              <p className="min-w-0 flex-1 text-body-2-regular text-text-secondary">{g.why}</p>
              <span className="flex shrink-0 items-center gap-2">
                <span className="text-caption-1-medium text-text-tertiary">{g.source}</span>
                {g.built ? (
                  <a href={`#${anchor(g.built)}`} className="rounded-small text-label-2-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring">
                    Built · see preview
                  </a>
                ) : (
                  <Badge color={PRIORITY_COLOR[g.priority]} size="sm">
                    {g.priority}
                  </Badge>
                )}
              </span>
            </div>
            {!g.built && PREVIEWS[g.name] && <Preview name={g.name} Component={PREVIEWS[g.name]} />}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function GapsGallery() {
  return (
    <div className="flex flex-col gap-12 p-8">
      <GapList title="Missing CRM components" intro="Views a sales CRM needs that neither the Figma file nor the code has." gaps={CRM} />
      <GapList title="Missing base components" intro="General components found in BoardUI or needed by the CRM, with no Figma design yet." gaps={BASE} />
      <GapList title="Missing AI pieces" intro="Gaps left after the BoardUI-style live layer." gaps={AI} />
      <GapList title="Missing states" intro="Components that exist but lack states real screens will hit." gaps={STATES} />
    </div>
  );
}
