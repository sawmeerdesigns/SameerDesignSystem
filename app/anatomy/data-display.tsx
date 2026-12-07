"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { RiDeleteBinLine, RiFilterLine, RiPencilLine, RiShareLine, RiTeamLine } from "@remixicon/react";
import { BarChart } from "@/components/application/charts/bar-chart";
import { Sparkline } from "@/components/application/charts/sparkline";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellActions, CellAvatars, CellLink, CellPrimary, CellText } from "@/components/application/data-table/table-cells";
import { BillingToggle } from "@/components/application/pricing/billing-toggle";
import { FeatureComparison } from "@/components/application/pricing/feature-comparison";
import { PricingCard } from "@/components/application/pricing/pricing-card";
import { PricingWithToggle } from "@/components/application/pricing/pricing-with-toggle";
import { AVATAR_IMAGES, Avatar } from "@/components/base/avatar/avatar";
import { AvatarGroup } from "@/components/base/avatar/avatar-group";
import { Badge } from "@/components/base/badge/badge";
import { IconButton } from "@/components/base/buttons/icon-button";
import type { AnatomyRegistry } from "./types";

const noop = () => {};

const PEOPLE = ["Grace Lin", "Ava Chen", "Liam Patel", "Noah Okafor", "Mia Rossi"].map((name, i) => ({ name, src: AVATAR_IMAGES[i] }));

type Deal = { id: string; name: string; segment: string; value: number; health: "On track" | "At risk" };

const DEALS: Deal[] = [
  { id: "1", name: "Acme Corp renewal", segment: "Enterprise", value: 48000, health: "On track" },
  { id: "2", name: "Northwind Traders", segment: "Mid-market", value: 186000, health: "At risk" },
];

const DEAL_COLUMNS: ColumnDef<Deal>[] = [
  {
    accessorKey: "name",
    header: "Deal",
    meta: { className: "min-w-48" },
    cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={row.original.segment} />,
  },
  {
    accessorKey: "value",
    header: "Value",
    meta: { align: "end", className: "min-w-24" },
    cell: ({ getValue }) => <CellText numeric>{`$${getValue<number>().toLocaleString("en-US")}`}</CellText>,
  },
  {
    accessorKey: "health",
    header: "Health",
    meta: { filtered: true, className: "min-w-28" },
    cell: ({ getValue }) => (
      <Badge color={getValue<string>() === "At risk" ? "error" : "success"} emphasis="subtle">
        {getValue<string>()}
      </Badge>
    ),
  },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    description: "For a small team working one pipeline",
    price: { monthly: "$9", yearly: "$86" },
    features: ["Up to 3 seats", "1 pipeline", "Email sync"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For sales teams running several pipelines",
    price: { monthly: "$29", yearly: "$278" },
    features: ["Up to 10 seats", "Unlimited pipelines", "Revenue forecasts"],
    highlighted: true,
  },
];

/** Anatomy specs for the "data-display" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "data-display-avatar-content-size-light-dark": {
    example: (
      <div className="flex items-center gap-6">
        <span data-anatomy="picture">
          <Avatar name="Grace Lin" src={AVATAR_IMAGES[0]} size="xl" presence="online" />
        </span>
        <span data-anatomy="initials">
          <Avatar name="Grace Lin" size="xl" />
        </span>
        <span data-anatomy="icon">
          <Avatar name="" size="xl" />
        </span>
      </div>
    ),
    parts: [
      {
        name: "Container",
        description: "Circle sized xs 20 to xl 48; square shape only for company logos",
        token: "rounded-full bg-surface-secondary · size-5…size-12",
        target: "[role=img]",
      },
      { name: "Picture", description: "Covers the container; shimmers until loaded, falls back to initials on error", token: "object-cover", target: "[data-anatomy=picture] img" },
      {
        name: "Presence dot",
        description: "Bottom-end, ringed in the page surface; its status is added to the accessible name",
        token: "ring-2 ring-surface-primary · bg-status-success-icon",
        target: "[data-anatomy=picture] > span > span + span",
      },
      { name: "Initials", description: "First letters of up to two words when there is no picture", token: "text-label-1-medium text-text-primary", target: "[data-anatomy=initials] span[aria-hidden]" },
      { name: "Icon fallback", description: "Person glyph when there is no picture and no name", token: "text-text-primary", target: "[data-anatomy=icon] svg" },
    ],
    note: "Content resolves picture, then initials, then icon. Pass decorative when the name is printed next to it",
  },

  "data-display-avatar-group": {
    example: <AvatarGroup people={PEOPLE} size="md" />,
    parts: [
      { name: "Group", description: "One image whose accessible name lists every person", token: "flex items-center gap-1", target: "[role=img]" },
      { name: "Stack", description: "Shows up to max (3) avatars, overlapping by 8px", token: "-space-x-2", target: "[role=img] > div" },
      { name: "Avatar", description: "Decorative avatar; the group carries the names", token: "Avatar · size sm by default", target: "[role=img] > div > span:first-child" },
      { name: "Overflow count", description: "+N for people beyond max", token: "text-body-3-regular text-text-secondary tabular-nums", target: "[role=img] > span" },
    ],
  },

  "data-display-bar-chart-highlight-last": {
    example: <BarChart label="Deals closed, Jul to Dec" data={[12, 9, 16, 14, 21, 26]} highlightLast />,
    parts: [
      { name: "Plot", description: "Bottom-aligned bars, 58px tall, scaled to the largest value; one image with the values as its label", token: "h-14.5 items-end gap-1", target: "[role=img]" },
      { name: "History bar", description: "Earlier periods, muted to 45% when the last bar is highlighted", token: "w-4 rounded-sm bg-border-strong opacity-45", target: "[role=img] > span:first-child" },
      { name: "Highlighted bar", description: "Current period, the only accent", token: "bg-action-primary", target: "[role=img] > span:last-child" },
    ],
  },

  "data-display-sparkline-tone": {
    example: (
      <div className="flex items-center gap-8">
        <span data-anatomy="positive">
          <Sparkline tone="positive" label="Revenue trending up" />
        </span>
        <span data-anatomy="negative">
          <Sparkline tone="negative" label="Win rate trending down" />
        </span>
        <span data-anatomy="neutral">
          <Sparkline tone="neutral" label="Pipeline flat" />
        </span>
      </div>
    ),
    parts: [
      { name: "Frame", description: "100 × 32 inline box; an image when labelled, hidden when decorative", token: "width 100 · height 32", target: "[role=img]" },
      { name: "Positive line", description: "Good movement. Pick the tone from what the metric means, not its direction", token: "stroke var(--status-success-icon) · 1.5px", target: "[data-anatomy=positive] path" },
      { name: "Negative line", description: "Bad movement, such as a falling win rate or a rising cost", token: "stroke var(--status-error-icon)", target: "[data-anatomy=negative] path" },
      { name: "Neutral line", description: "Flat or no judgement", token: "stroke var(--icon-tertiary)", target: "[data-anatomy=neutral] path" },
    ],
  },

  "data-display-table-cells": {
    example: (
      <div className="flex items-center gap-5">
        <div data-anatomy="primary">
          <CellPrimary title="Grace Lin" subtitle="Acme Corp" avatarSrc={AVATAR_IMAGES[0]} />
        </div>
        <div data-anatomy="text">
          <CellText numeric>$48,000</CellText>
        </div>
        <div data-anatomy="status">
          <Badge color="success" emphasis="subtle">
            On track
          </Badge>
        </div>
        <div data-anatomy="link">
          <CellLink href="#">acme.com</CellLink>
        </div>
        <div data-anatomy="avatars">
          <CellAvatars people={PEOPLE} />
        </div>
        <div data-anatomy="actions">
          <CellActions
            rowLabel="Acme Corp"
            actions={[
              { icon: RiPencilLine, label: "Edit" },
              { icon: RiDeleteBinLine, label: "Delete" },
            ]}
          />
        </div>
      </div>
    ),
    parts: [
      { name: "Primary", description: "Key column: 24px avatar, title over a secondary sub-line", token: "text-label-2-medium · text-body-3-regular text-text-secondary", target: "[data-anatomy=primary]" },
      { name: "Text", description: "Plain value; pass numeric for money and counts", token: "text-body-2-regular text-text-primary tabular-nums", target: "[data-anatomy=text]" },
      { name: "Status", description: "Use Badge, subtle emphasis", token: "Badge emphasis=subtle", target: "[data-anatomy=status]" },
      { name: "Link", description: "Underline darkens on hover", token: "text-body-2-regular underline decoration-border-default", target: "[data-anatomy=link] a" },
      { name: "Avatars", description: "Overlapping 24px stack with +N", token: "AvatarGroup size sm", target: "[data-anatomy=avatars]" },
      { name: "Actions", description: "Row of ghost icon buttons; labels include the row name", token: "IconButton variant=ghost size=sm", target: "[data-anatomy=actions] button" },
    ],
    note: "Cells render content only; the 60px cell shell lives in DataTable",
  },

  "data-display-data-table-select-rows-for-the-bulk-toolbar-below-md-it-becomes-a-list": {
    example: (
      <DataTable
        label="Deals"
        data={DEALS}
        columns={DEAL_COLUMNS}
        getRowId={(d) => d.id}
        getRowLabel={(d) => d.name}
        onAdd={noop}
        toolbarActions={<IconButton icon={RiFilterLine} label="Filter" size="sm" />}
        className="w-150"
      />
    ),
    parts: [
      { name: "Container", description: "Clips the toolbar and table", token: "bg-surface-primary · border-border-subtle · rounded-large", target: ":scope > div > :first-child" },
      { name: "Toolbar", description: "Search, actions and Add; becomes N selected with bulk actions when rows are selected", token: "min-h-14 bg-surface-raised border-b border-border-subtle", target: ":scope > div > :first-child > div:first-child" },
      { name: "Search", description: "Filters every column", token: "SearchInput md:w-75", target: "input" },
      { name: "Add", description: "The toolbar's only primary button", token: "Button variant=primary", target: ":scope > div > :first-child > div:first-child > div > button:last-child" },
      { name: "Header cell", description: "Sorts on press; shows lock and filter glyphs when set", token: "h-12 bg-surface-raised text-label-2-medium text-text-primary", target: "thead th:nth-child(2)" },
      { name: "Body cell", description: "60px row, px 8; numeric columns right-align. Selected rows get a 2px focus bar", token: "h-15 px-2 border-b border-border-subtle · bg-surface-primary-selected", target: "tbody td:nth-child(2)" },
      { name: "Select checkbox", description: "Per-row select; the header checkbox selects all", token: "Checkbox · w-12 column", target: "tbody td:first-child" },
    ],
    note: "Below md, pass renderMobileRow to swap the table for a stacked record list",
  },

  "data-display-pricing-card-highlighted-off-on-disabled": {
    example: (
      <PricingCard
        name="Pro"
        description="For sales teams running several pipelines"
        price="$29"
        features={["Up to 10 seats", "Unlimited pipelines", "Revenue forecasts"]}
        icon={RiTeamLine}
        highlighted
      />
    ),
    parts: [
      { name: "Container", description: "Highlighted: 2px focus border. Off: 1px subtle border, secondary CTA", token: "bg-surface-raised · rounded-large · border-2 border-border-focus · shadow-white-2", target: "article" },
      { name: "Icon tile", description: "Optional plan glyph, off by default", token: "size-10 rounded-default bg-surface-icon text-icon-secondary", target: "article > span:first-child" },
      { name: "Plan name", description: "Description sits 4px below in Body-2 secondary", token: "text-heading-3-semibold text-text-primary", target: "h3" },
      { name: "Recommended label", description: "Quiet text on the highlighted plan only, never a coloured tag", token: "text-label-2-medium text-text-tertiary", target: "h3 + span" },
      { name: "Price", description: "Amount with a tertiary period suffix", token: "text-heading-1-semibold tabular-nums · text-body-2-regular text-text-tertiary", target: "article > p" },
      { name: "Features", description: "Muted check per line", token: "text-body-2-regular text-text-secondary · text-icon-secondary", target: "ul" },
      { name: "Call to action", description: "Full width; primary only on the highlighted plan", token: "Button variant=primary w-full", target: "button" },
    ],
  },

  "data-display-billing-toggle": {
    example: <BillingToggle value="monthly" onChange={noop} />,
    parts: [
      { name: "Track", description: "Radio group; arrow keys move between periods", token: "rounded-full border-border-subtle bg-surface-secondary p-0.5 shadow-white-1", target: "[role=radiogroup]" },
      { name: "Selected segment", description: "The active period", token: "bg-action-primary text-text-button-primary · text-label-2-medium", target: "[role=radiogroup] > label:first-child" },
      { name: "Unselected segment", description: "Hover fills with the icon surface", token: "text-text-secondary · hover bg-surface-icon", target: "[role=radiogroup] > label:last-child" },
      { name: "Save note", description: "On Yearly; empty saveText hides it", token: "text-caption-1-medium text-status-success-text", target: "[role=radiogroup] > label:last-child > span:last-child" },
    ],
  },

  "data-display-pricing-with-toggle": {
    example: <PricingWithToggle plans={PLANS} />,
    parts: [
      { name: "Section", description: "Toggle centred above the plans, 24px apart", token: "flex flex-col items-center gap-6", target: "section" },
      { name: "Billing toggle", description: "Switches every card's price and period suffix", token: "BillingToggle", target: "[role=radiogroup]" },
      { name: "Plan row", description: "Side by side from lg, stacked full width below", token: "gap-3 lg:flex-row", target: "section > div" },
      { name: "Highlighted plan", description: "At most one recommended plan", token: "PricingCard highlighted", target: "section > div > article:nth-child(2)" },
    ],
  },

  "data-display-feature-comparison": {
    example: (
      <FeatureComparison
        plans={[
          { id: "starter", name: "Starter", price: "$9" },
          { id: "pro", name: "Pro", price: "$29", highlighted: true },
        ]}
        features={[
          { group: "Workspace", label: "Seats", values: { starter: "Up to 3", pro: "Up to 10" } },
          { group: "Workspace", label: "Revenue forecasts", values: { starter: false, pro: true } },
        ]}
      />
    ),
    parts: [
      { name: "Container", description: "Scrolls horizontally on narrow screens instead of squashing columns", token: "bg-surface-raised · border-border-subtle · rounded-large", target: ":scope > div > :first-child" },
      { name: "Plan header", description: "Name and price as one group, CTA 16px below", token: "text-label-1-medium · text-heading-3-semibold tabular-nums", target: "thead th" },
      { name: "Highlighted column", description: "Icon surface header and 2px focus-colour sides", token: "bg-surface-icon · border-x-2 border-x-border-focus", target: "thead th:last-child" },
      { name: "Call to action", description: "Full width; primary on the highlighted plan", token: "Button variant=secondary | primary", target: "thead button" },
      { name: "Group heading", description: "Row that starts a feature group, 24px above", token: "text-label-2-medium text-text-primary", target: "th[scope=rowgroup]" },
      { name: "Feature label", description: "180px column", token: "text-body-2-regular text-text-secondary", target: "th[scope=row]" },
      { name: "Value", description: "Text, a success check when included, a tertiary dash when not", token: "text-label-2-medium · text-icon-success · text-icon-tertiary", target: "th[scope=row] + td" },
    ],
  },
};
