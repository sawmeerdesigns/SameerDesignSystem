"use client";

import { useState, type ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { RiDeleteBinLine, RiDownloadLine, RiFilterLine, RiMailLine, RiPencilLine, RiPhoneLine, RiShareLine } from "@remixicon/react";
import { BarChart } from "@/components/application/charts/bar-chart";
import { Sparkline } from "@/components/application/charts/sparkline";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellActions, CellAvatars, CellLink, CellPrimary, CellText } from "@/components/application/data-table/table-cells";
import { FeatureComparison } from "@/components/application/pricing/feature-comparison";
import { PricingCard } from "@/components/application/pricing/pricing-card";
import { PricingWithToggle, type PricingPlan } from "@/components/application/pricing/pricing-with-toggle";
import { BillingToggle, type BillingPeriod } from "@/components/application/pricing/billing-toggle";
import { PageHeader } from "@/components/application/page-header/page-header";
import { AVATAR_IMAGES, Avatar } from "@/components/base/avatar/avatar";
import { AvatarGroup } from "@/components/base/avatar/avatar-group";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

/* ---------- shared chrome ---------- */

function Screen({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("flex flex-col gap-5 p-6", className)}>{children}</div>;
}

function Panel({ title, meta, className, children }: { title: string; meta?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cx("flex flex-col gap-4 rounded-large border border-border-subtle bg-surface-raised p-5 shadow-white-1", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-heading-4-semibold text-text-primary">{title}</h3>
        {meta && <span className="text-body-3-regular text-text-tertiary">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const OWNERS = ["Grace Lin", "Liam Patel", "Noah Okafor", "Mia Rossi", "Zara Khan", "Leo Martin"];
const people = (ids: number[]) => ids.map((i) => ({ name: OWNERS[i], src: AVATAR_IMAGES[i] }));

/* ---------- data table ---------- */

type Health = "At risk" | "Stalled" | "On track" | "New";
const HEALTH_COLOR: Record<Health, BadgeColor> = { "At risk": "error", Stalled: "warning", "On track": "success", New: "info" };
type Deal = { id: string; name: string; segment: string; value: number; stage: string; account: string; health: Health; owners: number[] };

const DEALS: Deal[] = [
  { id: "1", name: "Northwind renewal", segment: "Enterprise", value: 186000, stage: "Negotiation", account: "northwind.io", health: "At risk", owners: [0, 1, 2] },
  { id: "2", name: "Acme Corp expansion", segment: "Enterprise", value: 48000, stage: "Proposal", account: "acme.com", health: "On track", owners: [1, 3] },
  { id: "3", name: "Halden Logistics", segment: "Mid-market", value: 74000, stage: "Proposal", account: "halden.co", health: "Stalled", owners: [2, 3, 4, 5] },
  { id: "4", name: "Brightline Health", segment: "Enterprise", value: 240000, stage: "Contract sent", account: "brightline.health", health: "On track", owners: [3] },
  { id: "5", name: "Kestrel Studio", segment: "SMB", value: 18000, stage: "Qualified", account: "kestrel.studio", health: "New", owners: [4, 0] },
];

const ROW_ACTIONS = [
  { icon: RiPencilLine, label: "Edit" },
  { icon: RiShareLine, label: "Share" },
];

const DEAL_COLUMNS: ColumnDef<Deal>[] = [
  {
    accessorKey: "name",
    header: "Deal",
    meta: { className: "min-w-56" },
    cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={row.original.segment} />,
  },
  {
    accessorKey: "value",
    header: "Value",
    meta: { align: "end", className: "min-w-28" },
    cell: ({ getValue }) => <CellText numeric>{usd(getValue<number>())}</CellText>,
  },
  { accessorKey: "stage", header: "Stage", meta: { className: "min-w-36" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  {
    accessorKey: "health",
    header: "Health",
    meta: { className: "min-w-28" },
    cell: ({ getValue }) => (
      <Badge color={HEALTH_COLOR[getValue<Health>()]} emphasis="subtle">
        {getValue<Health>()}
      </Badge>
    ),
  },
  { id: "owners", header: "Owners", enableSorting: false, cell: ({ row }) => <CellAvatars people={people(row.original.owners)} /> },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableSorting: false,
    meta: { className: "w-20" },
    cell: ({ row }) => <CellActions rowLabel={row.original.name} actions={ROW_ACTIONS} />,
  },
];

/* ---------- pricing ---------- */

const PLANS: PricingPlan[] = [
  { id: "starter", name: "Starter", description: "For a small team working one pipeline", price: { monthly: "$9", yearly: "$86" }, features: ["Up to 3 seats", "1 pipeline", "Email sync"] },
  {
    id: "pro",
    name: "Pro",
    description: "For sales teams running several pipelines",
    price: { monthly: "$29", yearly: "$278" },
    features: ["Up to 10 seats", "Unlimited pipelines", "Revenue forecasts"],
    highlighted: true,
  },
  { id: "enterprise", name: "Enterprise", description: "For revenue teams with custom stages and SSO", price: { monthly: "$79", yearly: "$758" }, features: ["Unlimited seats", "Custom deal stages", "SSO and audit log"] },
];

function BillingSettings() {
  const [period, setPeriod] = useState<BillingPeriod>("yearly");
  const yearly = period === "yearly";
  return (
    <Screen>
      <PageHeader headingLevel={2} heading="Billing" subheading="Sameer CRM · Pro plan · 8 seats" className="-m-4 w-auto" />
      <Panel title="Billing period">
        <div className="flex items-center justify-between gap-6">
          <p className="max-w-md text-body-2-regular text-text-secondary">Pay yearly and the change applies at your next renewal on Jan 14, 2027. Seats stay the same</p>
          <BillingToggle value={period} onChange={setPeriod} />
        </div>
        <dl className="grid grid-cols-3 gap-6 border-t border-border-subtle pt-4">
          {[
            ["Price per seat", yearly ? "$278 / year" : "$29 / month"],
            ["Seats", "8"],
            ["Next invoice", yearly ? "$2,224 on Jan 14, 2027" : "$232 on Jan 14, 2027"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <dt className="text-label-3-medium text-text-tertiary">{label}</dt>
              <dd className="text-label-1-medium text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <div className="flex justify-end gap-2">
        <Button variant="secondary">Cancel</Button>
        <Button>Save billing period</Button>
      </div>
    </Screen>
  );
}

/* ---------- registry ---------- */

const CONTACTS = [
  { name: "Grace Lin", role: "VP Sales · Decision maker", src: AVATAR_IMAGES[0], presence: "online" as const },
  { name: "Dana Reyes", role: "Head of Operations · Champion" },
  { name: "Tom Becker", role: "Procurement lead", src: AVATAR_IMAGES[6] },
  { name: "", role: "Billing inbox · billing@acme.com" },
];

export const USAGE: UsageRegistry = {
  "data-display-avatar-content-size-light-dark": {
    screen: (
      <Screen className="flex-row items-start gap-6">
        <div className="flex w-72 flex-col items-center gap-3 rounded-large border border-border-subtle bg-surface-raised p-6 text-center shadow-white-1">
          <Avatar name="Grace Lin" src={AVATAR_IMAGES[0]} size="xl" presence="online" />
          <div>
            <p className="text-heading-3-semibold text-text-primary">Grace Lin</p>
            <p className="text-body-3-regular text-text-secondary">VP Sales at Acme Corp</p>
          </div>
          <div className="flex gap-2">
            <IconButton icon={RiMailLine} label="Email Grace Lin" />
            <IconButton icon={RiPhoneLine} label="Call Grace Lin" />
          </div>
        </div>
        <Panel title="People at Acme Corp" meta="4 contacts" className="flex-1">
          <ul className="flex flex-col divide-y divide-border-subtle">
            {CONTACTS.map((c) => (
              <li key={c.role} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <Avatar name={c.name} src={c.src} presence={c.presence} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-label-1-medium text-text-primary">{c.name || "Unnamed contact"}</p>
                  <p className="text-body-3-regular text-text-secondary">{c.role}</p>
                </div>
                <span className="flex items-center gap-1.5 text-body-3-regular text-text-tertiary">
                  Owner <Avatar name="Liam Patel" src={AVATAR_IMAGES[1]} size="xs" />
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </Screen>
    ),
    caption: "A contact card and the people list on Acme Corp: photo, initials when there is no photo, the icon when there is no name",
    use: [
      "Identifying a contact or teammate next to their name in lists, record headers and comments",
      "Showing who owns a deal or task with an xs or sm avatar beside the owner field",
      "Presence on teammates you can message right now",
    ],
    avoid: [
      "Company or account logos in a grid — use a square avatar or the compact card icon",
      "More than one person in a single slot — use avatar group",
      "Decoration without a name nearby or an accessible label — leave it out",
    ],
  },

  "data-display-avatar-group": {
    screen: (
      <Screen>
        <Panel title="My deals closing this month" meta="5 deals · $566,000">
          <ul className="flex flex-col divide-y divide-border-subtle">
            {DEALS.map((d) => (
              <li key={d.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <p className="text-label-1-medium text-text-primary">{d.name}</p>
                  <p className="text-body-3-regular text-text-secondary">
                    {d.stage} · {usd(d.value)}
                  </p>
                </div>
                <AvatarGroup people={people(d.owners)} />
              </li>
            ))}
          </ul>
        </Panel>
      </Screen>
    ),
    caption: "The deal team on each row of a deals list, collapsing to +N past three people",
    use: [
      "The people on a deal, account team or meeting in a list row or card",
      "Showing who has access to a shared pipeline or report",
      "Tight horizontal space where names would not fit",
    ],
    avoid: [
      "A single owner — use avatar with the name beside it",
      "When the reader must see every name — list them with avatars and names",
      "Table cells in the data table — use the table's avatar cell",
    ],
  },

  "data-display-bar-chart-highlight-last": {
    screen: (
      <Screen>
        <PageHeader headingLevel={2} heading="Team performance" subheading="Jul to Dec 2026 · Grace Lin's team" className="-m-4 w-auto" />
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "Deals closed", value: "26", note: "in December", data: [12, 9, 16, 14, 21, 26] },
            { title: "Meetings booked", value: "84", note: "in December", data: [52, 61, 58, 70, 66, 84] },
            { title: "New accounts", value: "11", note: "in December", data: [6, 8, 7, 5, 9, 11] },
          ].map((m) => (
            <Panel key={m.title} title={m.title} meta="Last 6 months">
              <div className="flex items-end justify-between gap-4">
                <p className="flex flex-col">
                  <span className="text-heading-1-semibold text-text-primary">{m.value}</span>
                  <span className="text-body-3-regular text-text-secondary">{m.note}</span>
                </p>
                <BarChart label={`${m.title}, Jul to Dec`} data={m.data} highlightLast />
              </div>
            </Panel>
          ))}
        </div>
      </Screen>
    ),
    caption: "Small monthly bar charts beside each figure, with the current month highlighted",
    use: [
      "A compact trend of a few periods beside a headline figure",
      "Pointing at the current period with highlight last",
      "Summary panels where axes and tooltips would be noise",
    ],
    avoid: [
      "Reading exact values or comparing series — use chart card v2",
      "A continuous trend inline with text or in a table — use sparkline",
      "A full report page chart — use chart card v2 with its legend and axes",
    ],
  },

  "data-display-sparkline-tone": {
    screen: (
      <Screen>
        <Panel title="Pipeline by rep" meta="Last 9 weeks vs the 9 before">
          <ul className="flex flex-col divide-y divide-border-subtle">
            {[
              { i: 0, value: "$412,000", change: "Up 18%", tone: "positive" as const },
              { i: 1, value: "$268,500", change: "Down 9%", tone: "negative" as const },
              { i: 2, value: "$190,000", change: "No change", tone: "neutral" as const },
              { i: 3, value: "$154,200", change: "Up 6%", tone: "positive" as const },
            ].map((r) => (
              <li key={r.i} className="grid grid-cols-[1fr_8rem_8rem_6.25rem] items-center gap-6 py-3 first:pt-0 last:pb-0">
                <span className="flex items-center gap-3">
                  <Avatar name={OWNERS[r.i]} src={AVATAR_IMAGES[r.i]} size="sm" />
                  <span className="text-label-1-medium text-text-primary">{OWNERS[r.i]}</span>
                </span>
                <span className="text-end text-label-1-medium text-text-primary">{r.value}</span>
                <span className="text-body-3-regular text-text-secondary">{r.change}</span>
                <Sparkline tone={r.tone} label={`${OWNERS[r.i]} pipeline, ${r.change.toLowerCase()}`} />
              </li>
            ))}
          </ul>
        </Panel>
      </Screen>
    ),
    caption: "A sparkline per rep in a pipeline list; the tone follows what the change means",
    use: [
      "The shape of a trend next to a figure in a row, list or metric card",
      "Many small trends to scan side by side",
      "Tone that matches meaning: positive, negative or flat",
    ],
    avoid: [
      "Values someone must read off — use chart card v2",
      "Discrete periods such as months — use bar chart",
      "A trend with no figure or label beside it — add the number or drop the line",
    ],
  },

  "data-display-table-cells": {
    screen: (
      <Screen>
        <Panel title="Top accounts" meta="By open pipeline">
          <table className="w-full text-start">
            <thead>
              <tr className="border-b border-border-subtle text-label-2-medium text-text-secondary">
                <th className="pb-2 text-start font-medium">Account</th>
                <th className="pb-2 text-end font-medium">Open pipeline</th>
                <th className="pb-2 ps-6 text-start font-medium">Stage</th>
                <th className="pb-2 text-start font-medium">Website</th>
                <th className="pb-2 text-start font-medium">Team</th>
                <th className="pb-2">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {[
                { name: "Acme Corp", owner: "Grace Lin", value: 48000, stage: "Proposal", site: "acme.com", team: [0, 1, 3] },
                { name: "Northwind Traders", owner: "Liam Patel", value: 186000, stage: "Negotiation", site: "northwind.io", team: [1, 2, 4, 5] },
                { name: "Brightline Health", owner: "Noah Okafor", value: 240000, stage: "Contract sent", site: "brightline.health", team: [2] },
              ].map((a) => (
                <tr key={a.name}>
                  <td className="py-3">
                    <CellPrimary title={a.name} subtitle={a.owner} />
                  </td>
                  <td className="py-3 text-end">
                    <CellText numeric>{usd(a.value)}</CellText>
                  </td>
                  <td className="py-3 ps-6">
                    <CellText>{a.stage}</CellText>
                  </td>
                  <td className="py-3">
                    <CellLink href="#">{a.site}</CellLink>
                  </td>
                  <td className="py-3">
                    <CellAvatars people={people(a.team)} />
                  </td>
                  <td className="py-3">
                    <CellActions rowLabel={a.name} actions={ROW_ACTIONS} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Screen>
    ),
    caption: "The cell building blocks in a top accounts table: primary, numeric, text, link, avatars and row actions",
    use: [
      "Column content inside the data table so every table reads the same",
      "A small read-only table on a dashboard or record page",
      "Right-aligned money and counts with the numeric text cell",
    ],
    avoid: [
      "A full sortable, selectable list — use data table, which already uses these cells",
      "Stacked content on narrow screens — use a list or list card",
      "Status inside a cell — use badge, not coloured text",
    ],
  },

  "data-display-data-table-select-rows-for-the-bulk-toolbar-below-md-it-becomes-a-list": {
    screen: (
      <Screen className="gap-2">
        <PageHeader headingLevel={2} heading="Deals" subheading="Q4 pipeline · 5 open deals · $566,000" className="-m-4 mb-0 w-auto" />
        <DataTable
          label="Deals"
          data={DEALS}
          columns={DEAL_COLUMNS}
          getRowId={(d) => d.id}
          getRowLabel={(d) => d.name}
          addLabel="New deal"
          onAdd={() => {}}
          toolbarActions={<IconButton icon={RiFilterLine} label="Filter" size="sm" />}
          bulkActions={() => (
            <>
              <IconButton icon={RiDownloadLine} label="Download selected" size="sm" />
              <IconButton icon={RiDeleteBinLine} label="Delete selected" size="sm" />
            </>
          )}
        />
      </Screen>
    ),
    caption: "The Q4 deals list: sortable columns, row selection for bulk actions and one New deal button",
    use: [
      "Lists of records people sort, filter, select and act on in bulk",
      "Comparing many records across the same fields, with money right-aligned",
      "Main list pages: deals, contacts, accounts",
    ],
    avoid: [
      "Five or fewer items on a dashboard — use list card",
      "Moving deals between stages — use the pipeline board",
      "A record's own fields — use the record header or a description list",
    ],
  },

  "data-display-pricing-card-highlighted-off-on-disabled": {
    screen: (
      <Screen className="flex-row items-center gap-10 px-10">
        <div className="flex max-w-sm flex-col gap-3">
          <p className="text-label-2-medium text-text-warning">3 of 3 seats used</p>
          <h2 className="text-heading-2-semibold text-text-primary">Your team has outgrown Starter</h2>
          <p className="text-body-2-regular text-text-secondary">
            Pro adds up to 10 seats, unlimited pipelines and revenue forecasts. You keep every deal, contact and report
          </p>
          <p className="text-body-3-regular text-text-tertiary">Billed monthly · cancel any time</p>
        </div>
        <PricingCard {...PLANS[1]} price="$29" ctaLabel="Upgrade to Pro" />
      </Screen>
    ),
    caption: "An in-app upgrade prompt: one highlighted plan card when the team hits a seat limit",
    use: [
      "Offering one plan at the moment a limit is reached",
      "Plan pickers where each plan gets its own card side by side",
      "Highlighting the plan you recommend, once per set",
    ],
    avoid: [
      "Switching monthly and yearly prices — use pricing with toggle",
      "Line-by-line differences between plans — use feature comparison",
      "Picking an option inside a form — use selection card",
    ],
  },

  "data-display-billing-toggle": {
    screen: <BillingSettings />,
    caption: "Billing settings: the toggle switches the billing period and the summary follows",
    use: [
      "Switching every price on a page between monthly and yearly",
      "Billing settings where the period is the only choice",
      "Showing the yearly saving next to the option",
    ],
    avoid: [
      "Other two-option view switches — use segmented control",
      "A setting that takes effect immediately — use switch",
      "More than two periods — use select or segmented control",
    ],
  },

  "data-display-pricing-with-toggle": {
    screen: (
      <Screen className="items-center gap-6">
        <div className="text-center">
          <h2 className="text-heading-2-semibold text-text-primary">Choose a plan for Acme Corp</h2>
          <p className="text-body-2-regular text-text-secondary">You can change plans or seats at any time</p>
        </div>
        <PricingWithToggle plans={PLANS} />
      </Screen>
    ),
    caption: "The plan picker on the upgrade page: one billing toggle drives all three cards",
    use: [
      "The upgrade or plans page with two or more plans and both billing periods",
      "Onboarding when a new workspace picks its plan",
    ],
    avoid: [
      "A single upgrade offer — use pricing card",
      "Detailed differences between plans — use feature comparison below it",
      "Choosing an add-on inside a form — use selection card",
    ],
  },

  "data-display-feature-comparison": {
    screen: (
      <Screen className="items-center">
        <h2 className="self-start text-heading-3-semibold text-text-primary">Compare plans</h2>
        <FeatureComparison
          className="w-full"
          plans={[
            { id: "basic", name: "Starter", price: "$9" },
            { id: "pro", name: "Pro", price: "$29", highlighted: true },
            { id: "enterprise", name: "Enterprise", price: "$79" },
          ]}
          features={[
            { group: "Workspace", label: "Seats", values: { basic: "Up to 3", pro: "Up to 10", enterprise: "Unlimited" } },
            { group: "Workspace", label: "Pipelines", values: { basic: "1", pro: "Unlimited", enterprise: "Unlimited" } },
            { group: "Insights", label: "Revenue forecasts", values: { basic: false, pro: true, enterprise: true } },
            { group: "Security", label: "SSO and audit log", values: { basic: false, pro: false, enterprise: true } },
          ]}
        />
      </Screen>
    ),
    caption: "The compare plans table under the plan picker, grouped by area",
    use: [
      "Side-by-side differences between plans, feature by feature",
      "Below the plan cards on a plans page for people who need the detail",
      "Grouping many features by area such as workspace or security",
    ],
    avoid: [
      "A short headline pitch — use pricing card",
      "Comparing records or deals — use data table",
      "Fewer than four features — list them on the pricing cards",
    ],
  },
};
