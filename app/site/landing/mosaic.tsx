"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
  RiArrowDownSLine,
  RiBarChartLine,
  RiBriefcase4Line,
  RiCalendarLine,
  RiContactsBook2Line,
  RiDashboardLine,
  RiKanbanView,
  RiMailLine,
  RiPhoneLine,
  RiSettings3Line,
} from "@remixicon/react";
import { useState } from "react";
import { parseDate } from "@internationalized/date";
import { AgentLog } from "@/components/ai/agent-log";
import { ListCard } from "@/components/application/cards/list-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { StatusCard } from "@/components/application/cards/status-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellPrimary, CellText } from "@/components/application/data-table/table-cells";
import { PipelineBoard, type PipelineDeal } from "@/components/application/pipeline-board/pipeline-board";
import { NavItem, NavSection, Sidebar } from "@/components/application/sidebar/sidebar";
import { Avatar, AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { Button } from "@/components/base/buttons/button";
import { Card } from "@/components/base/card/card";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Calendar } from "@/components/base/date-picker/date-picker";
import { SearchInput } from "@/components/base/input/search-input";
import { Pagination } from "@/components/base/pagination/pagination";
import { Progress } from "@/components/base/progress/progress";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/* ---------- Data ---------- */

type Health = "On track" | "At risk" | "Stalled";
const HEALTH: Record<Health, BadgeColor> = { "On track": "success", "At risk": "error", Stalled: "warning" };
type Deal = { id: string; name: string; owner: number; value: number; stage: string; health: Health; updated: string };

const DEALS: Deal[] = [
  { id: "1", name: "Northwind renewal", owner: 0, value: 186000, stage: "Negotiation", health: "At risk", updated: "Dec 7" },
  { id: "2", name: "Brightline Health", owner: 3, value: 240000, stage: "Contract sent", health: "On track", updated: "Dec 6" },
  { id: "3", name: "Halden Logistics", owner: 1, value: 74000, stage: "Proposal", health: "Stalled", updated: "Dec 4" },
  { id: "4", name: "Orbit Freight", owner: 5, value: 61000, stage: "Proposal", health: "On track", updated: "Dec 3" },
  { id: "5", name: "Lumen Retail", owner: 2, value: 132000, stage: "Negotiation", health: "At risk", updated: "Nov 29" },
];
const OWNERS = ["Ava Chen", "Liam Patel", "Noah Okafor", "Mia Rossi", "Zara Khan", "Leo Martin"];

const COLUMNS: ColumnDef<Deal>[] = [
  {
    accessorKey: "name",
    header: "Deal",
    meta: { className: "min-w-52" },
    cell: ({ row }) => <CellPrimary title={row.original.name} subtitle={OWNERS[row.original.owner]} avatarSrc={AVATAR_IMAGES[row.original.owner]} />,
  },
  { accessorKey: "stage", header: "Stage", meta: { className: "min-w-32" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  {
    accessorKey: "health",
    header: "Health",
    meta: { className: "min-w-28" },
    cell: ({ getValue }) => (
      <Badge color={HEALTH[getValue<Health>()]} emphasis="subtle">
        {getValue<Health>()}
      </Badge>
    ),
  },
  { accessorKey: "value", header: "Value", meta: { align: "end", className: "min-w-28" }, cell: ({ getValue }) => <CellText numeric>{usd(getValue<number>())}</CellText> },
];

const PIPELINE: PipelineDeal[] = [
  { id: "d1", company: "Northwind", name: "Platform renewal", value: 186000, owner: "Ava Chen", ownerAvatar: AVATAR_IMAGES[0], closeDate: "18 Dec", stage: "Negotiation" },
  { id: "d2", company: "Lumen Retail", name: "Store rollout", value: 132000, owner: "Liam Patel", ownerAvatar: AVATAR_IMAGES[1], closeDate: "22 Dec", stage: "Negotiation" },
];

/* Calls logged per weekday over 26 weeks: a deterministic pattern, so server and client agree */
const HEAT = Array.from({ length: 7 * 26 }, (_, i) => (i * 37 + (i % 7) * 11 + Math.floor(i / 7) * 5) % 5);
const HEAT_FILL = ["bg-surface-tertiary", "bg-data-categorical-1/25", "bg-data-categorical-1/50", "bg-data-categorical-1/75", "bg-data-categorical-1"];

/* ---------- Composed cards ---------- */

function ContactCard() {
  return (
    <Card className="gap-4">
      <div className="flex items-center gap-3">
        <Avatar name="Grace Lin" src={AVATAR_IMAGES[4]} size="lg" />
        <div className="min-w-0">
          <p className="truncate text-heading-4-semibold text-text-primary">Grace Lin</p>
          <p className="truncate text-body-3-regular text-text-secondary">Head of procurement, Northwind</p>
        </div>
      </div>
      <dl className="flex flex-col gap-2">
        {[
          ["Email", "grace@northwind.io"],
          ["Phone", "+1 415 555 0132"],
          ["Owner", "Ava Chen"],
          ["Open deals", "2 · $318,000"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3 rounded-default bg-surface-secondary dark:bg-surface-primary px-3 py-2">
            <dt className="text-label-3-medium text-text-tertiary">{k}</dt>
            <dd className="truncate text-label-2-medium text-text-primary tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

function QuotaCard() {
  return (
    <Card className="gap-4">
      <div>
        <p className="text-label-2-medium text-text-secondary">Quota attainment</p>
        <p className="text-heading-2-semibold text-text-primary tabular-nums">71%</p>
        <p className="text-label-3-medium text-text-tertiary">Q4 · 24 days left</p>
      </div>
      {[
        ["Ava Chen", 92],
        ["Liam Patel", 74],
        ["Mia Rossi", 58],
        ["Noah Okafor", 41],
      ].map(([name, v]) => (
        <div key={name} className="flex flex-col gap-1">
          <span className="text-label-2-medium text-text-primary">{name}</span>
          <Progress value={v as number} aria-label={`${name} attainment`} />
        </div>
      ))}
    </Card>
  );
}

function ActivityHeatmap() {
  return (
    <Card className="gap-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-label-2-medium text-text-secondary">Calls logged this half</p>
          <p className="flex items-center gap-2 text-heading-2-semibold text-text-primary tabular-nums">
            2,418 <Badge color="success" emphasis="subtle" size="sm">+14.8%</Badge>
          </p>
        </div>
        <SegmentedControl aria-label="Heatmap range" size="sm" defaultSelectedKey="weekly" items={[{ id: "weekly", label: "Weekly" }, { id: "monthly", label: "Monthly" }]} />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {[
          ["412", "Connected"],
          ["38m", "Avg talk time"],
          ["9", "Meetings booked"],
          ["21 days", "Best streak"],
        ].map(([v, k]) => (
          <div key={k} className="rounded-default bg-surface-secondary dark:bg-surface-primary px-3 py-2">
            <p className="text-label-1-medium text-text-primary tabular-nums">{v}</p>
            <p className="text-label-3-medium text-text-tertiary">{k}</p>
          </div>
        ))}
      </div>
      <div aria-hidden className="grid grid-flow-col grid-rows-7 gap-1">
        {HEAT.map((v, i) => (
          <span key={i} className={cx("size-3.5 rounded-xs", HEAT_FILL[v])} />
        ))}
      </div>
    </Card>
  );
}

function DealsTableCard() {
  const [page, setPage] = useState(1);
  return (
    <div className="flex flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-raised shadow-white-1">
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <div>
          <p className="text-label-2-medium text-text-secondary">Open deals</p>
          <p className="text-label-1-medium text-text-primary tabular-nums">42 deals · $1,284,000</p>
        </div>
        <div className="flex gap-2">
          {["All stages", "All owners", "This quarter"].map((l) => (
            <Button key={l} size="sm" variant="secondary" trailingIcon={RiArrowDownSLine}>
              {l}
            </Button>
          ))}
        </div>
      </div>
      <DataTable label="Open deals" data={DEALS} columns={COLUMNS} getRowId={(d) => d.id} getRowLabel={(d) => d.name} className="border-0 shadow-none" />
      <div className="border-t border-border-subtle px-4 py-3">
        <Pagination page={page} totalPages={9} onChange={setPage} />
      </div>
    </div>
  );
}

function ControlsCard() {
  return (
    <Card className="gap-5">
      <RadioGroup label="Forecast category" defaultValue="commit">
        <Radio value="pipeline">Pipeline</Radio>
        <Radio value="best">Best case</Radio>
        <Radio value="commit">Commit</Radio>
        <Radio value="closed">Closed</Radio>
      </RadioGroup>
      <Slider
        label="Deal size"
        minValue={0}
        maxValue={250_000}
        step={5_000}
        defaultValue={[40_000, 180_000]}
        formatOptions={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />
      <SegmentedControl
        aria-label="Calendar view"
        defaultSelectedKey="week"
        items={[
          { id: "day", label: "Day" },
          { id: "week", label: "Week" },
          { id: "month", label: "Month" },
          { id: "year", label: "Year" },
        ]}
      />
      <div className="flex flex-col gap-3">
        <Checkbox defaultSelected>Notify owner on stage change</Checkbox>
        <Switch defaultSelected>Sync calendar</Switch>
      </div>
    </Card>
  );
}

/* ---------- The wall ---------- */

/**
 * Bento wall of live components, wider than the page: columns of stacked cards, clipped and faded at both sides and the bottom.
 * Purely decorative pieces (sidebar, table, pipeline) are inert; the controls, calendar and heatmap toggle stay live.
 */
export function Mosaic() {
  const [deals, setDeals] = useState(PIPELINE);
  return (
    <div className="mt-16 lg:mt-20">
      <h2 className="sr-only">Components in use</h2>
      <div className="relative flex h-272 justify-center overflow-hidden [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent),linear-gradient(to_bottom,black_80%,transparent)]">
        <div className="flex shrink-0 items-start gap-4 py-4">
          <div className="flex w-92 flex-col gap-4">
            <ContactCard />
            <Card className="p-4">
              <Calendar aria-label="Follow-up date" defaultValue={parseDate("2026-12-14")} />
              <Button className="mt-3 w-full">Schedule follow-up</Button>
            </Card>
          </div>

          <div className="flex w-160 flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" />
              <div className="flex flex-col gap-4">
                <MetricCard label="Open pipeline" value="$1,284,000" trend="8%" compareText="vs last month" sparkline className="flex-1" />
                <MetricCard label="Win rate" value="23.4%" tone="error" trend="2%" compareText="vs last quarter" sparkline className="flex-1" />
              </div>
            </div>
            <div inert>
              <DealsTableCard />
            </div>
            <ActivityHeatmap />
          </div>

          <div className="flex w-68 flex-col gap-4">
            <QuotaCard />
            <div inert aria-hidden>
              <Sidebar workspace="Northwind sales" plan="Enterprise" user={{ name: "Ava Chen", role: "Account executive", avatarSrc: AVATAR_IMAGES[0] }} className="h-auto w-full rounded-large shadow-white-1">
                <SearchInput aria-label="Search" placeholder="Search" className="mb-2" />
                <NavItem label="Dashboard" icon={RiDashboardLine} isSelected />
                <NavItem label="Deals" icon={RiBriefcase4Line} badge={12} />
                <NavItem label="Pipeline" icon={RiKanbanView} />
                <NavItem label="Contacts" icon={RiContactsBook2Line} />
                <NavItem label="Inbox" icon={RiMailLine} badge={3} />
                <NavSection label="Workspace">
                  <NavItem label="Calendar" icon={RiCalendarLine} />
                  <NavItem label="Reports" icon={RiBarChartLine} />
                  <NavItem label="Settings" icon={RiSettings3Line} />
                </NavSection>
              </Sidebar>
            </div>
          </div>

          <div className="flex w-76 flex-col gap-4">
            <Card className="gap-3">
              <AgentLog
                title="Preparing the Northwind brief"
                steps={[
                  { id: "1", label: "Read the last 12 emails", detail: "Grace Lin", status: "done" },
                  { id: "2", label: "Checked open tasks", detail: "3 overdue", status: "done" },
                  { id: "3", label: "Compared with won renewals", status: "running" },
                  { id: "4", label: "Draft the call plan", status: "pending" },
                ]}
              />
            </Card>
            <ControlsCard />
            <StatusCard title="All syncs running" tone="success" description="Gmail, Outlook and calendar are up to date" timestamp="Updated 12 min ago" />
          </div>

          <div className="flex w-68 flex-col gap-4">
            <div inert>
              <PipelineBoard
                stages={["Negotiation"]}
                deals={deals}
                onMove={(id, stage) => setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage } : d)))}
                className="overflow-visible pb-0 [&_section]:w-full"
              />
            </div>
            <MetricCard label="Meetings this week" value="18" tone="neutral" trend="0%" compareText="vs last week" sparkline />
            <ListCard
              title="Due today"
              items={[
                { id: "1", title: "Call Grace Lin", meta: ["Northwind", "11:00"], icon: RiPhoneLine },
                { id: "2", title: "Send revised proposal", meta: ["Lumen Retail", "13:30"], icon: RiMailLine },
                { id: "3", title: "Pricing review", meta: ["Brightline", "15:00"], icon: RiCalendarLine },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
