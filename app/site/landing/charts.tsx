"use client";

import type { ReactNode } from "react";
import { BarChart } from "@/components/application/charts/bar-chart";
import { ChartCard } from "@/components/application/cards/chart-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

const noop = () => {};

const MONTHS = [390, 120, 230, 176, 150, 110, 290, 220, 130, 250, 276, 360].map((current, i) => ({
  label: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  current,
  previous: [300, 340, 290, 250, 330, 200, 390, 330, 100, 210, 240, 386][i],
}));

const WEEKS = [42, 38, 51, 47, 60, 58, 66].map((won, i) => ({ label: `W${i + 1}`, won, lost: [18, 22, 20, 26, 19, 24, 21][i] }));

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
  label,
  calls: [100, 136, 130, 120, 210, 56, 40][i],
  emails: [76, 70, 46, 50, 36, 16, 12][i],
  meetings: [46, 26, 30, 30, 50, 6, 4][i],
}));

/** Chart tile: same shell as the component tiles, but live (hover the charts) and not a link. */
function ChartTile({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <li className="flex flex-col rounded-3xl border border-border-subtle bg-surface-raised p-2">
      <div className="rounded-2xl bg-surface-secondary dark:bg-surface-primary p-3">{children}</div>
      <div className="flex flex-col gap-1 px-3 pt-4 pb-3">
        <h3 className="text-heading-4-medium text-text-primary">{title}</h3>
        <p className="text-body-2-regular text-text-secondary">{text}</p>
      </div>
    </li>
  );
}

export function ChartsSection() {
  return (
    <section aria-labelledby="charts-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="charts-title"
          above={
            <span className="inline-flex h-8 items-center rounded-full border border-border-subtle bg-surface-raised px-3 text-label-2-medium text-text-secondary shadow-white-1">
              Recharts, in our tokens
            </span>
          }
          title="Charts for revenue numbers"
          actions={
            <>
              <a href="/components/cards-chart-card-v2" className={linkButton.primary}>
                See chart cards
              </a>
              <a href="/components" className={linkButton.secondary}>
                Browse components
              </a>
            </>
          }
        >
          Bar, line, stacked and donut cards with period switchers, tooltips and loading, empty and error states. One gold accent per chart, tabular
          figures everywhere.
        </SectionIntro>
        <ul className="mt-14 grid gap-4 lg:grid-cols-2">
          <ChartTile title="Bar chart card" text="This year against last, with the current month in gold and two headline metrics.">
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
            />
          </ChartTile>
          <ChartTile title="Line chart card" text="Up to three series: the lead one in gold, the rest in neutral steps.">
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
          </ChartTile>
          <ChartTile title="Stacked bar card" text="Calls, emails and meetings per day, with a legend and a total.">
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
            />
          </ChartTile>
          <ChartTile title="Donut chart card" text="Share of a whole, labelled in the legend, never by colour alone.">
            <ChartCard
              type="donut"
              title="Deals by source"
              value="362"
              unit="deals"
              dateRange="Q4 2026"
              selectLabel="Donut chart"
              onSelectPress={noop}
              onMenuPress={noop}
              data={[
                { label: "Inbound", value: 184 },
                { label: "Outbound", value: 112 },
                { label: "Partners", value: 66 },
              ]}
            />
          </ChartTile>
          <ChartTile title="Mini chart card" text="A compact KPI over six bars, with a link to the full report.">
            <div className="grid gap-3 sm:grid-cols-2">
              <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} />
              <MiniChartCard title="New deals" value="64" trend="6%" compareText="vs last month" href="#" onMenuPress={noop} />
            </div>
          </ChartTile>
          <ChartTile title="Metric cards and sparklines" text="Numbers first; the sparkline and its tone are opt-in.">
            <div className="grid gap-3 sm:grid-cols-2">
              <MetricCard label="Open pipeline" value="$1,284,000" trend="8%" compareText="vs last month" sparkline />
              <MetricCard label="Win rate" value="23.4%" tone="error" trend="2%" compareText="vs last quarter" sparkline />
              <MetricCard label="Meetings booked" value="18" tone="neutral" trend="0%" compareText="vs last week" sparkline />
              <div className="flex flex-col justify-center gap-2 rounded-large border border-border-subtle bg-surface-raised p-4 shadow-white-1">
                <p className="text-label-2-medium text-text-secondary">Deals closed, Jul to Dec</p>
                <BarChart label="Deals closed, Jul to Dec" data={[12, 9, 16, 14, 21, 26]} highlightLast />
              </div>
            </div>
          </ChartTile>
        </ul>
      </div>
    </section>
  );
}
