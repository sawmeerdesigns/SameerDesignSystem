"use client";

import { RiArrowRightSLine, RiCalendarLine, RiMailLine, RiPhoneLine, RiShakeHandsLine } from "@remixicon/react";
import { useState } from "react";
import { parseDate } from "@internationalized/date";
import { ChartCard } from "@/components/application/cards/chart-card";
import { ListCard } from "@/components/application/cards/list-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { PipelineBoard, type PipelineDeal } from "@/components/application/pipeline-board/pipeline-board";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Card } from "@/components/base/card/card";
import { Calendar } from "@/components/base/date-picker/date-picker";
import { COMPONENT_COUNT } from "@/app/site/nav";
import { container, linkButton } from "./shared";

const STACK = [
  ["React", "19"],
  ["Tailwind CSS", "v4"],
  ["React Aria", "1.17"],
  ["TanStack Table", "8.21"],
  ["Recharts", "3.9"],
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-20 lg:pt-28">
      <div className={`${container} flex flex-col items-center text-center`}>
        <a
          href="/components"
          className="group inline-flex h-8 items-center gap-1 rounded-full border border-border-subtle bg-surface-raised ps-3 pe-2 text-label-2-medium text-text-secondary shadow-white-1 outline-none transition-colors duration-120 ease-standard hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none"
        >
          <span className="tabular-nums">{COMPONENT_COUNT} components, 31 of them for AI</span>
          <RiArrowRightSLine aria-hidden className="size-4 text-icon-tertiary rtl:rotate-180" />
        </a>
        <h1
          id="hero-title"
          className="mt-6 max-w-200 text-balance font-sans text-[2.75rem] leading-[1.05] font-semibold tracking-[-0.035em] text-text-primary md:text-[3.5rem] lg:text-[4rem]"
        >
          The design system for CRM interfaces
        </h1>
        <p className="mt-5 max-w-140 text-pretty text-body-1-regular text-text-secondary md:text-heading-3-regular">
          Deals, pipelines, revenue charts and an AI assistant that cites its sources. React components built from Figma, in light, dark and RTL.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/docs/installation" className={linkButton.primary}>
            Get started
          </a>
          <a href="/components" className={linkButton.secondary}>
            Browse components
          </a>
        </div>
        <ul aria-label="Built on" className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {STACK.map(([name, version]) => (
            <li key={name} className="flex items-baseline gap-1.5">
              <span className="text-label-1-medium text-text-secondary">{name}</span>
              <span className="text-label-3-medium text-text-tertiary tabular-nums">{version}</span>
            </li>
          ))}
        </ul>
      </div>
      <LiveStrip />
    </section>
  );
}

/* ---------- Live strip: real components with CRM data, wider than the page and faded at the edges ---------- */

const DAYS = [
  { label: "Mon", calls: 100, emails: 76, meetings: 46 },
  { label: "Tue", calls: 136, emails: 70, meetings: 26 },
  { label: "Wed", calls: 130, emails: 46, meetings: 30 },
  { label: "Thu", calls: 120, emails: 50, meetings: 30 },
  { label: "Fri", calls: 210, emails: 36, meetings: 50 },
  { label: "Sat", calls: 56, emails: 16, meetings: 6 },
  { label: "Sun", calls: 40, emails: 12, meetings: 4 },
];

const INITIAL_DEALS: PipelineDeal[] = [
  { id: "d1", company: "Northwind", name: "Platform renewal", value: 186000, owner: "Ava Chen", ownerAvatar: AVATAR_IMAGES[0], closeDate: "18 Dec", stage: "Negotiation" },
  { id: "d2", company: "Lumen Retail", name: "Store rollout", value: 132000, owner: "Liam Patel", ownerAvatar: AVATAR_IMAGES[1], closeDate: "22 Dec", stage: "Negotiation" },
  { id: "d3", company: "Brightline Health", name: "Clinic network", value: 240000, owner: "Mia Rossi", ownerAvatar: AVATAR_IMAGES[3], closeDate: "9 Jan", stage: "Negotiation" },
];

const noop = () => {};

function LiveStrip() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  return (
    <div className="mt-16 lg:mt-20">
      <h2 className="sr-only">Components in use</h2>
      <div className="relative flex justify-start overflow-x-auto px-6 py-4 md:justify-center md:overflow-hidden md:px-0 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex shrink-0 items-stretch gap-4">
          <ListCard
            title="Today"
            viewAllHref="/components/cards-list-card"
            className="w-72 shrink-0"
            items={[
              { id: "1", title: "Call Grace Lin", meta: ["Northwind", "11:00"], icon: RiPhoneLine },
              { id: "2", title: "Send revised proposal", meta: ["Lumen Retail", "13:30"], icon: RiMailLine },
              { id: "3", title: "Pricing review", meta: ["Brightline Health", "15:00"], icon: RiCalendarLine },
              { id: "4", title: "Contract signed", meta: ["Kestrel Studio", "Yesterday"], icon: RiShakeHandsLine },
            ]}
          />
          <div className="flex w-64 shrink-0 flex-col gap-4">
            <MetricCard label="Open pipeline" value="$1,284,000" trend="8%" compareText="vs last month" sparkline className="flex-1" />
            <MetricCard label="Win rate" value="23.4%" tone="error" trend="2%" compareText="vs last quarter" sparkline className="flex-1" />
          </div>
          <ChartCard
            type="stacked-bar"
            title="Sales activity"
            value="1,198"
            unit="activities"
            dateRange="Dec 1 – Dec 7, 2026"
            selectLabel="Bar chart"
            onSelectPress={noop}
            onMenuPress={noop}
            series={[
              { key: "calls", label: "Calls" },
              { key: "emails", label: "Emails" },
              { key: "meetings", label: "Meetings" },
            ]}
            data={DAYS}
            className="w-130 shrink-0"
          />
          <PipelineBoard
            stages={["Negotiation"]}
            deals={deals}
            onMove={(id, stage) => setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage } : d)))}
            className="shrink-0 overflow-visible pb-0"
          />
          <Card className="shrink-0 p-4">
            <Calendar aria-label="Close date" defaultValue={parseDate("2026-12-18")} />
          </Card>
        </div>
      </div>
    </div>
  );
}
