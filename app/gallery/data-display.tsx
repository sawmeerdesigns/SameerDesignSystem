"use client";

import type { ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  RiArrowRightSLine,
  RiBuildingLine,
  RiDeleteBinLine,
  RiDownloadLine,
  RiFilterLine,
  RiLeafLine,
  RiMore2Line,
  RiPencilLine,
  RiRefreshLine,
  RiSettings3Line,
  RiShareLine,
  RiVipCrownLine,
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

type Deal = { id: string; name: string; segment: string; stage: string; account: string; health: Health; owners: number[] };

const OWNERS = ["Ava Chen", "Liam Patel", "Noah Okafor", "Mia Rossi", "Zara Khan", "Leo Martin"];

const DEALS: Deal[] = [
  { id: "1", name: "Northwind renewal", segment: "Enterprise · $186K", stage: "Negotiation", account: "northwind.io", health: "At risk", owners: [0, 1, 2, 3, 4, 5] },
  { id: "2", name: "Halden Logistics", segment: "Mid-market · $74K", stage: "Proposal", account: "halden.co", health: "Stalled", owners: [1, 2, 3, 4, 5, 0] },
  { id: "3", name: "Parcel Co. expansion", segment: "Mid-market · $52K", stage: "Discovery", account: "parcel.co", health: "Stalled", owners: [2, 3] },
  { id: "4", name: "Brightline Health", segment: "Enterprise · $240K", stage: "Contract sent", account: "brightline.health", health: "On track", owners: [3, 4, 5, 0] },
  { id: "5", name: "Kestrel Studio", segment: "SMB · $18K", stage: "Qualified", account: "kestrel.studio", health: "On track", owners: [4] },
  { id: "6", name: "Orbit Freight", segment: "Mid-market · $61K", stage: "Proposal", account: "orbitfreight.com", health: "On track", owners: [5, 0, 1, 2, 3] },
  { id: "7", name: "Lumen Retail", segment: "Enterprise · $132K", stage: "Negotiation", account: "lumen.shop", health: "At risk", owners: [0, 2, 4] },
  { id: "8", name: "Fieldnote Apps", segment: "SMB · $12K", stage: "Discovery", account: "fieldnote.app", health: "New", owners: [1, 3, 5, 0, 2, 4] },
];

const people = (ids: number[]) => ids.map((i) => ({ name: OWNERS[i], src: AVATAR_IMAGES[i] }));

const DEAL_COLUMNS: ColumnDef<Deal>[] = [
  {
    accessorKey: "name",
    header: "Deal",
    meta: { className: "min-w-60" },
    cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={row.original.segment} avatarSrc={AVATAR_IMAGES[Number(row.original.id) + 9]} />,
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
          <p className="text-body-3-regular text-text-secondary">{deal.segment}</p>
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
    description: "For individuals and small teams getting started.",
    icon: RiLeafLine,
    price: { monthly: "$9", yearly: "$86" },
    features: ["Up to 3 team members", "Basic analytics", "Email support", "Core features"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing teams and modern businesses.",
    icon: RiVipCrownLine,
    price: { monthly: "$29", yearly: "$278" },
    features: ["Up to 10 team members", "Advanced analytics", "API access", "Priority support"],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organizations with advanced needs.",
    icon: RiBuildingLine,
    price: { monthly: "$79", yearly: "$758" },
    features: ["Unlimited members", "Custom integrations", "Dedicated support", "Advanced security"],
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
      <Section title="Avatar — Content × Size (light / dark)">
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

      <Section title="Avatar Images (Avatar/Image/01–25)">
        <div className="flex max-w-xl flex-wrap gap-4">
          {AVATAR_IMAGES.map((src, i) => (
            <Avatar key={src} name={`Avatar image ${i + 1}`} src={src} size="xl" />
          ))}
          <Avatar name="No avatar light" src="/avatars/no-avatar-light.svg" size="xl" />
          <Avatar name="No avatar dark" src="/avatars/no-avatar-dark.svg" size="xl" />
        </div>
      </Section>

      <Section title="Avatar Group">
        <div className="flex gap-8">
          <AvatarGroup people={people([0, 1, 2, 3, 4, 5])} />
          <AvatarGroup people={people([0, 1])} size="md" />
        </div>
      </Section>

      <Section title="Bar Chart — Highlight Last">
        <div className="flex flex-wrap gap-10">
          <Labelled label="Highlight Last: False">
            <BarChart label="Monthly activity" />
          </Labelled>
          <Labelled label="Highlight Last: True">
            <BarChart label="Monthly activity" highlightLast />
          </Labelled>
          <Labelled label="Data-bound">
            <BarChart label="Sign-ups" data={[120, 90, 160, 140, 210, 260]} highlightLast />
          </Labelled>
        </div>
      </Section>

      <Section title="Sparkline — Tone">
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

      <Section title="Table Cells">
        <div className="flex flex-wrap items-center gap-8">
          <CellText>Cell Content</CellText>
          <CellPrimary title="Cell Content" subtitle="Sub Content" avatarSrc="/avatars/default.png" />
          <Badge color="success" emphasis="subtle">
            Verified
          </Badge>
          <CellLink href="#">Link</CellLink>
          <CellAvatars people={people([0, 1, 2, 3, 4, 5])} />
          <CellActions
            rowLabel="example"
            actions={[
              { icon: RiPencilLine, label: "Edit" },
              { icon: RiDeleteBinLine, label: "Delete" },
              { icon: RiShareLine, label: "Share" },
            ]}
          />
        </div>
      </Section>

      <Section title="Data Table (select rows to see the Selected toolbar; resize below md for the mobile list)">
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

      <Section title="Pricing Card — Highlighted Off / On / Disabled">
        <div className="flex flex-wrap items-start gap-6">
          <PricingCard {...PLANS[1]} highlighted={false} price="$29" />
          <PricingCard {...PLANS[1]} price="$29" />
          <PricingCard {...PLANS[1]} price="$29" isDisabled />
        </div>
      </Section>

      <Section title="Billing Toggle">
        <div className="flex flex-wrap items-center gap-6">
          <BillingToggle value="monthly" onChange={() => {}} />
          <BillingToggle value="yearly" onChange={() => {}} />
          <BillingToggle value="monthly" onChange={() => {}} isDisabled />
          <BillingToggle value="yearly" onChange={() => {}} isDisabled />
        </div>
      </Section>

      <Section title="Pricing with Toggle">
        <PricingWithToggle plans={PLANS} />
      </Section>

      <Section title="Feature Comparison">
        <FeatureComparison
          className="max-w-2xl"
          plans={[
            { id: "basic", name: "Basic", price: "$9" },
            { id: "pro", name: "Pro", price: "$29", highlighted: true },
            { id: "enterprise", name: "Enterprise", price: "$79" },
          ]}
          features={[
            { label: "Team members", values: { basic: "Up to 3", pro: "Up to 10", enterprise: "Unlimited" } },
            { label: "Advanced analytics", values: { basic: false, pro: true, enterprise: true } },
            { label: "API access", values: { basic: false, pro: true, enterprise: true } },
            { label: "Priority support", values: { basic: false, pro: true, enterprise: true } },
          ]}
        />
      </Section>
    </div>
  );
}
