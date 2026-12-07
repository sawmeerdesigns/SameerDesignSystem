"use client";

import type { ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  RiArrowRightSLine,
  RiDeleteBinLine,
  RiDownloadLine,
  RiFilterLine,
  RiMore2Line,
  RiPencilLine,
  RiRefreshLine,
  RiSettings3Line,
  RiShareLine,
} from "@remixicon/react";
import { BarChart } from "@/components/application/charts/bar-chart";
import { Sparkline } from "@/components/application/charts/sparkline";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellActions, CellAvatars, CellLink, CellPrimary, CellText } from "@/components/application/data-table/table-cells";
import { FeatureComparison } from "@/components/application/pricing/feature-comparison";
import { PricingCard } from "@/components/application/pricing/pricing-card";
import { PricingWithToggle, type PricingPlan } from "@/components/application/pricing/pricing-with-toggle";
import { BillingToggle } from "@/components/application/pricing/billing-toggle";
import { AVATAR_IMAGES, Avatar, type AvatarSize } from "@/components/base/avatar/avatar";
import { AvatarGroup } from "@/components/base/avatar/avatar-group";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="text-label-3-medium text-text-secondary">{label}</span>
      {children}
    </div>
  );
}

/* ---------- Demo data (Figma: Demo · CRM Application → Data Table, 1711:486) ---------- */

type Health = "At risk" | "Stalled" | "On track" | "New";
const HEALTH_COLOR: Record<Health, BadgeColor> = { "At risk": "error", Stalled: "warning", "On track": "success", New: "info" };

type Deal = { id: string; name: string; segment: string; value: number; stage: string; account: string; health: Health; owners: number[] };

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const OWNERS = ["Ava Chen", "Liam Patel", "Noah Okafor", "Mia Rossi", "Zara Khan", "Leo Martin"];

const DEALS: Deal[] = [
  { id: "1", name: "Northwind renewal", segment: "Enterprise", value: 186000, stage: "Negotiation", account: "northwind.io", health: "At risk", owners: [0, 1, 2, 3, 4, 5] },
  { id: "2", name: "Halden Logistics", segment: "Mid-market", value: 74000, stage: "Proposal", account: "halden.co", health: "Stalled", owners: [1, 2, 3, 4, 5, 0] },
  { id: "3", name: "Parcel Co. expansion", segment: "Mid-market", value: 52000, stage: "Discovery", account: "parcel.co", health: "Stalled", owners: [2, 3] },
  { id: "4", name: "Brightline Health", segment: "Enterprise", value: 240000, stage: "Contract sent", account: "brightline.health", health: "On track", owners: [3, 4, 5, 0] },
  { id: "5", name: "Kestrel Studio", segment: "SMB", value: 18000, stage: "Qualified", account: "kestrel.studio", health: "On track", owners: [4] },
  { id: "6", name: "Orbit Freight", segment: "Mid-market", value: 61000, stage: "Proposal", account: "orbitfreight.com", health: "On track", owners: [5, 0, 1, 2, 3] },
  { id: "7", name: "Lumen Retail", segment: "Enterprise", value: 132000, stage: "Negotiation", account: "lumen.shop", health: "At risk", owners: [0, 2, 4] },
  { id: "8", name: "Fieldnote Apps", segment: "SMB", value: 12000, stage: "Discovery", account: "fieldnote.app", health: "New", owners: [1, 3, 5, 0, 2, 4] },
];

const people = (ids: number[]) => ids.map((i) => ({ name: OWNERS[i], src: AVATAR_IMAGES[i] }));

const DEAL_COLUMNS: ColumnDef<Deal>[] = [
  {
    accessorKey: "name",
    header: "Deal",
    meta: { className: "min-w-60" },
    cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={row.original.segment} />,
  },
  {
    accessorKey: "value",
    header: "Value",
    meta: { align: "end", className: "min-w-28" },
    cell: ({ getValue }) => <CellText numeric>{usd(getValue<number>())}</CellText>,
  },
  { accessorKey: "stage", header: "Stage", meta: { className: "min-w-40" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  {
    accessorKey: "account",
    header: "Account",
    meta: { className: "min-w-40" },
    enableSorting: false,
    cell: ({ getValue }) => <CellLink href={`https://${getValue<string>()}`}>{getValue<string>()}</CellLink>,
  },
  {
    accessorKey: "health",
    header: "Health",
    meta: { filtered: true, className: "min-w-32" },
    cell: ({ getValue }) => {
      const h = getValue<Health>();
      return (
        <Badge color={HEALTH_COLOR[h]} emphasis="subtle">
          {h}
        </Badge>
      );
    },
  },
  {
    id: "owners",
    header: "Owners",
    enableSorting: false,
    meta: { className: "min-w-32" },
    cell: ({ row }) => <CellAvatars people={people(row.original.owners)} />,
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableSorting: false,
    meta: { className: "w-28" },
    cell: ({ row }) => (
      <CellActions
        rowLabel={row.original.name}
        actions={[
          { icon: RiPencilLine, label: "Edit" },
          { icon: RiDeleteBinLine, label: "Delete" },
          { icon: RiShareLine, label: "Share" },
        ]}
      />
    ),
  },
];

function DealMobileRow({ deal }: { deal: Deal }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <div>
          <p className="text-label-1-medium text-text-primary">{deal.name}</p>
          <p className="text-body-3-regular text-text-secondary tabular-nums">
            {deal.segment} · {usd(deal.value)}
          </p>
        </div>
        <p className="text-body-2-regular text-text-primary">{deal.stage}</p>
        <div className="flex items-center gap-2">
          <AvatarGroup people={people(deal.owners)} />
          <a
            href={`https://${deal.account}`}
            className="inline-flex items-center gap-0.5 rounded-sm text-label-2-medium text-text-brand outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            {deal.account}
            <RiArrowRightSLine aria-hidden className="size-4 rtl:rotate-180" />
          </a>
        </div>
      </div>
      <Badge color={HEALTH_COLOR[deal.health]} emphasis="subtle" dot>
        {deal.health}
      </Badge>
    </div>
  );
}

const PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For a small team working one pipeline",
    price: { monthly: "$9", yearly: "$86" },
    features: ["Up to 3 seats", "1 pipeline", "Email sync", "Standard reports"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For sales teams running several pipelines",
    price: { monthly: "$29", yearly: "$278" },
    features: ["Up to 10 seats", "Unlimited pipelines", "Revenue forecasts", "Deal assistant with sources"],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For revenue teams with custom stages and SSO",
    price: { monthly: "$79", yearly: "$758" },
    features: ["Unlimited seats", "Custom deal stages", "SSO and audit log", "Dedicated support"],
  },
];

const SIZES: AvatarSize[] = ["xs", "sm", "md", "lg", "xl"];

function AvatarMatrix() {
  return (
    <div className="grid grid-cols-[auto_repeat(5,3.5rem)] items-center gap-3">
      <span />
      {SIZES.map((s) => (
        <span key={s} className="text-center text-label-3-medium text-text-secondary">
          {s.toUpperCase()}
        </span>
      ))}
      {[
        { label: "Picture", props: { name: "Sameer Acharya", src: "/avatars/default.png" } },
        { label: "Initials", props: { name: "Sameer Acharya" } },
        { label: "Icon", props: { name: "" } },
      ].map((row) => (
        <div key={row.label} className="contents">
          <span className="text-label-3-medium text-text-secondary">{row.label}</span>
          {SIZES.map((s) => (
            <div key={s} className="flex justify-center">
              <Avatar {...row.props} size={s} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function DataDisplayGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Avatar · content × size (light / dark)">
        <div className="flex flex-wrap gap-6">
          {["", "dark"].map((mode) => (
            <div key={mode || "light"} className={cx(mode, "max-w-full overflow-x-auto rounded-large border border-border-subtle bg-surface-primary p-6")}>
              <AvatarMatrix />
            </div>
          ))}
        </div>
        <Labelled label="Broken image falls back to initials">
          <Avatar name="Missing Photo" src="/avatars/does-not-exist.png" size="lg" />
        </Labelled>
      </Section>

      <Section title="Avatar images (Avatar/Image/01–25)">
        <div className="flex max-w-xl flex-wrap gap-4">
          {AVATAR_IMAGES.map((src, i) => (
            <Avatar key={src} name={`Avatar image ${i + 1}`} src={src} size="xl" />
          ))}
          <Avatar name="No avatar light" src="/avatars/no-avatar-light.svg" size="xl" />
          <Avatar name="No avatar dark" src="/avatars/no-avatar-dark.svg" size="xl" />
        </div>
      </Section>

      <Section title="Avatar group">
        <div className="flex gap-8">
          <AvatarGroup people={people([0, 1, 2, 3, 4, 5])} />
          <AvatarGroup people={people([0, 1])} size="md" />
        </div>
      </Section>

      <Section title="Bar chart · highlight last">
        <div className="flex flex-wrap gap-10">
          <Labelled label="Highlight last: off">
            <BarChart label="Deals closed per month" />
          </Labelled>
          <Labelled label="Highlight last: on">
            <BarChart label="Deals closed per month" highlightLast />
          </Labelled>
          <Labelled label="Data-bound">
            <BarChart label="Deals closed, Jul to Dec" data={[12, 9, 16, 14, 21, 26]} highlightLast />
          </Labelled>
        </div>
      </Section>

      <Section title="Sparkline · tone">
        <div className="flex flex-wrap gap-10">
          <Labelled label="Positive">
            <Sparkline tone="positive" label="Revenue trending up" />
          </Labelled>
          <Labelled label="Negative">
            <Sparkline tone="negative" label="Win rate trending down" />
          </Labelled>
          <Labelled label="Neutral">
            <Sparkline tone="neutral" label="Pipeline flat" />
          </Labelled>
        </div>
      </Section>

      <Section title="Table cells">
        <div className="flex flex-wrap items-center gap-8">
          <CellText>Negotiation</CellText>
          <CellText numeric>$186,000</CellText>
          <CellPrimary title="Ava Chen" subtitle="Account executive" avatarSrc={AVATAR_IMAGES[0]} />
          <Badge color="success" emphasis="subtle">
            On track
          </Badge>
          <CellLink href="#">northwind.io</CellLink>
          <CellAvatars people={people([0, 1, 2, 3, 4, 5])} />
          <CellActions
            rowLabel="Northwind renewal"
            actions={[
              { icon: RiPencilLine, label: "Edit" },
              { icon: RiDeleteBinLine, label: "Delete" },
              { icon: RiShareLine, label: "Share" },
            ]}
          />
        </div>
      </Section>

      <Section title="Data table (select rows for the bulk toolbar; below md it becomes a list)">
        <DataTable
          label="Deals"
          data={DEALS}
          columns={DEAL_COLUMNS}
          getRowId={(d) => d.id}
          getRowLabel={(d) => d.name}
          isRowDisabled={(d) => d.id === "8"}
          onAdd={() => {}}
          toolbarActions={
            <>
              <IconButton icon={RiFilterLine} label="Filter" size="sm" />
              <IconButton icon={RiRefreshLine} label="Refresh" size="sm" />
              <IconButton icon={RiSettings3Line} label="Table settings" size="sm" />
              <IconButton icon={RiMore2Line} label="More" size="sm" />
            </>
          }
          bulkActions={() => (
            <>
              <IconButton icon={RiDownloadLine} label="Download selected" size="sm" />
              <IconButton icon={RiShareLine} label="Share selected" size="sm" />
              <IconButton icon={RiDeleteBinLine} label="Delete selected" size="sm" />
            </>
          )}
          renderMobileRow={(deal) => <DealMobileRow deal={deal} />}
        />
      </Section>

      <Section title="Pricing card · highlighted off / on / disabled">
        <div className="flex flex-wrap items-start gap-6">
          <PricingCard {...PLANS[1]} highlighted={false} price="$29" />
          <PricingCard {...PLANS[1]} price="$29" />
          <PricingCard {...PLANS[1]} price="$29" isDisabled />
        </div>
      </Section>

      <Section title="Billing toggle">
        <div className="flex flex-wrap items-center gap-6">
          <BillingToggle value="monthly" onChange={() => {}} />
          <BillingToggle value="yearly" onChange={() => {}} />
          <BillingToggle value="monthly" onChange={() => {}} isDisabled />
          <BillingToggle value="yearly" onChange={() => {}} isDisabled />
        </div>
      </Section>

      <Section title="Pricing with toggle">
        <PricingWithToggle plans={PLANS} />
      </Section>

      <Section title="Feature comparison">
        <FeatureComparison
          className="max-w-3xl"
          plans={[
            { id: "basic", name: "Starter", price: "$9" },
            { id: "pro", name: "Pro", price: "$29", highlighted: true },
            { id: "enterprise", name: "Enterprise", price: "$79" },
          ]}
          features={[
            { group: "Workspace", label: "Seats", values: { basic: "Up to 3", pro: "Up to 10", enterprise: "Unlimited" } },
            { group: "Workspace", label: "Pipelines", values: { basic: "1", pro: "Unlimited", enterprise: "Unlimited" } },
            { group: "Insights", label: "Revenue forecasts", values: { basic: false, pro: true, enterprise: true } },
            { group: "Insights", label: "Deal assistant", values: { basic: false, pro: true, enterprise: true } },
            { group: "Security", label: "SSO and audit log", values: { basic: false, pro: false, enterprise: true } },
            { group: "Security", label: "Data residency", values: { basic: false, pro: false, enterprise: "EU or US" } },
          ]}
        />
      </Section>
    </div>
  );
}
