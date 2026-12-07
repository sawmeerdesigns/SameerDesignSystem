"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChartCard } from "@/components/application/cards/chart-card";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellPrimary, CellText } from "@/components/application/data-table/table-cells";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

const noop = () => {};

const MONTHS = [
  { label: "Jan", current: 390, previous: 300 },
  { label: "Feb", current: 120, previous: 340 },
  { label: "Mar", current: 230, previous: 290 },
  { label: "Apr", current: 176, previous: 250 },
  { label: "May", current: 150, previous: 330 },
  { label: "Jun", current: 110, previous: 200 },
  { label: "Jul", current: 290, previous: 390 },
  { label: "Aug", current: 220, previous: 330 },
  { label: "Sep", current: 130, previous: 100 },
  { label: "Oct", current: 250, previous: 210 },
  { label: "Nov", current: 276, previous: 240 },
  { label: "Dec", current: 360, previous: 386 },
];

const WEEKS = [
  { label: "W1", won: 42, lost: 18 },
  { label: "W2", won: 38, lost: 22 },
  { label: "W3", won: 51, lost: 20 },
  { label: "W4", won: 47, lost: 26 },
  { label: "W5", won: 60, lost: 19 },
  { label: "W6", won: 58, lost: 24 },
  { label: "W7", won: 66, lost: 21 },
];

type Health = "At risk" | "Stalled" | "On track";
const HEALTH_COLOR: Record<Health, BadgeColor> = { "At risk": "error", Stalled: "warning", "On track": "success" };
type Deal = { id: string; name: string; segment: string; value: number; stage: string; health: Health };

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const DEALS: Deal[] = [
  { id: "1", name: "Brightline Health", segment: "Enterprise", value: 240000, stage: "Contract sent", health: "On track" },
  { id: "2", name: "Northwind renewal", segment: "Enterprise", value: 186000, stage: "Negotiation", health: "At risk" },
  { id: "3", name: "Lumen Retail", segment: "Enterprise", value: 132000, stage: "Negotiation", health: "At risk" },
  { id: "4", name: "Halden Logistics", segment: "Mid-market", value: 74000, stage: "Proposal", health: "Stalled" },
  { id: "5", name: "Orbit Freight", segment: "Mid-market", value: 61000, stage: "Proposal", health: "On track" },
];

const COLUMNS: ColumnDef<Deal>[] = [
  { accessorKey: "name", header: "Deal", meta: { className: "min-w-56" }, cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={row.original.segment} /> },
  { accessorKey: "value", header: "Value", meta: { align: "end", className: "min-w-28" }, cell: ({ getValue }) => <CellText numeric>{usd(getValue<number>())}</CellText> },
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
];

function MobileRow({ deal }: { deal: Deal }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-label-1-medium text-text-primary">{deal.name}</p>
        <p className="text-body-3-regular text-text-secondary tabular-nums">
          {deal.stage} · {usd(deal.value)}
        </p>
      </div>
      <Badge color={HEALTH_COLOR[deal.health]} emphasis="subtle" dot>
        {deal.health}
      </Badge>
    </div>
  );
}

export function DataSection() {
  return (
    <section aria-labelledby="data-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="data-title"
          title="Charts and tables for revenue numbers"
          actions={
            <a href="/components/cards-chart-card-v2" className={linkButton.primary}>
              See chart cards
            </a>
          }
        >
          Recharts and TanStack Table in the system&apos;s colours. One gold accent per chart, tabular figures everywhere, and a table that turns
          into a list on phones.
        </SectionIntro>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <ChartCard
            type="bar"
            title="Closed revenue"
            info="Bars: this year · ghost bars: last year · gold: current month"
            selectLabel="This year"
            onSelectPress={noop}
            metrics={[
              { value: "$380,150", label: "Revenue", trend: "12%", tone: "success" },
              { value: "23.4%", label: "Win rate", trend: "2%", tone: "success" },
            ]}
            data={MONTHS}
            detailsHref="/components/cards-chart-card-v2"
          />
          <ChartCard
            type="line"
            title="Deals won and lost"
            value="362"
            unit="deals closed"
            dateRange="Oct 19 – Dec 6, 2026"
            selectLabel="Line chart"
            onSelectPress={noop}
            onMenuPress={noop}
            series={[
              { key: "won", label: "Won" },
              { key: "lost", label: "Lost" },
            ]}
            data={WEEKS}
          />
          <DataTable
            label="Open deals"
            data={DEALS}
            columns={COLUMNS}
            getRowId={(d) => d.id}
            getRowLabel={(d) => d.name}
            onAdd={noop}
            addLabel="Add deal"
            renderMobileRow={(deal) => <MobileRow deal={deal} />}
            className="lg:col-span-2"
          />
        </div>
      </div>
    </section>
  );
}
