"use client";

import type { ReactNode } from "react";
import {
  RiBarChartLine,
  RiBuildingLine,
  RiChat3Line,
  RiGroupLine,
  RiMore2Fill,
  RiUserAddLine,
  RiUserLine,
} from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Card, CardBody, CardFooter, CardHeader, type CardTone } from "@/components/base/card/card";
import { ActionCard } from "@/components/application/cards/action-card";
import { AlertCard } from "@/components/application/cards/alert-card";
import { BasicCard } from "@/components/application/cards/basic-card";
import { ChartCard } from "@/components/application/cards/chart-card";
import { CompactCard } from "@/components/application/cards/compact-card";
import { ExpandableCard, ExpandableCardContact } from "@/components/application/cards/expandable-card";
import { IconCard } from "@/components/application/cards/icon-card";
import { ImageCard } from "@/components/application/cards/image-card";
import { InteractiveCard } from "@/components/application/cards/interactive-card";
import { ListCard } from "@/components/application/cards/list-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { SelectionCardGroup } from "@/components/application/cards/selection-card";
import { StatusCard } from "@/components/application/cards/status-card";
import { Section } from "./section";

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

const DAYS = [
  { label: "21", calls: 100, emails: 76, meetings: 96 },
  { label: "22", calls: 136, emails: 70, meetings: 26 },
  { label: "23", calls: 130, emails: 46, meetings: 30 },
  { label: "24", calls: 120, emails: 50, meetings: 30 },
  { label: "25", calls: 210, emails: 36, meetings: 50 },
  { label: "26", calls: 156, emails: 76, meetings: 26 },
  { label: "27", calls: 170, emails: 36, meetings: 26 },
];

const SERIES = [
  { key: "calls", label: "Calls" },
  { key: "emails", label: "Emails" },
  { key: "meetings", label: "Meetings" },
];

const DONUT = [
  { label: "Calls", value: 1022 },
  { label: "Emails", value: 390 },
  { label: "Meetings", value: 284 },
];


const W = "w-full max-w-90";

export default function CardsGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Card (base) · tones">
        {(["neutral", "info", "success", "warning", "error"] as CardTone[]).map((tone) => (
          <Card key={tone} tone={tone} className={W}>
            <CardHeader title={`Tone: ${tone}`} />
            <CardBody>Card shell with header, body and footer slots</CardBody>
            <CardFooter>
              <Button variant="secondary" size="sm">
                Open deal
              </Button>
            </CardFooter>
          </Card>
        ))}
        <Card href="#" className={W}>
          <CardHeader title="Pressable card" />
          <CardBody>Hover, focus (Tab) and press states</CardBody>
        </Card>
        <Card isDisabled className={W}>
          <CardHeader title="Disabled card" />
          <CardBody>50% opacity</CardBody>
        </Card>
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Variants by tone (alert card)">
        <AlertCard tone="info" title="Forecast updated" message="Q4 forecast now includes 6 new deals" linkLabel="View forecast" href="#" className="w-70" />
        <AlertCard tone="success" title="Deal won" message="Brightline Health signed for $240,000" linkLabel="View deal" href="#" className="w-70" />
        <AlertCard tone="warning" title="Deal stalled" message="Halden Logistics has had no activity for 14 days" linkLabel="Review" href="#" className="w-70" />
        <AlertCard tone="error" title="Sync failed" message="Gmail sync stopped at 09:42. Reconnect to resume." linkLabel="Retry" onLinkPress={noop} className="w-70" />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Basic card">
        <BasicCard
          title="Closed revenue"
          description="$482,300 closed this quarter, up 12% vs last quarter"
          onMenuPress={noop}
          className={W}
        />
        <BasicCard title="Title only, no menu" className={W} />
        <BasicCard title="Closed revenue" description="Disabled state" onMenuPress={noop} isDisabled className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Action card">
        <ActionCard
          icon={RiUserAddLine}
          title="Invite your sales team"
          description="Share pipelines and assign deals to each rep"
          primaryAction={{ label: "Invite", onPress: noop }}
          secondaryAction={{ label: "Learn more", onPress: noop }}
          className={W}
        />
        <ActionCard
          icon={RiUserAddLine}
          title="Invite your sales team"
          description="Disabled state"
          primaryAction={{ label: "Invite" }}
          secondaryAction={{ label: "Learn more" }}
          isDisabled
          className={W}
        />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Card with icon">
        <IconCard
          icon={RiBarChartLine}
          title="New accounts"
          description="248 accounts added this week, 12% more than last week"
          linkLabel="View details"
          href="#"
          className={W}
        />
        <IconCard
          icon={RiBarChartLine}
          title="New accounts"
          description="With a menu, the link row becomes its own link"
          linkLabel="View details"
          href="#"
          menu={
            <button type="button" aria-label="More options" className="flex size-6 items-center justify-center rounded-small text-icon-secondary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
              <RiMore2Fill aria-hidden className="size-5" />
            </button>
          }
          className={W}
        />
        <IconCard icon={RiBarChartLine} title="New accounts" description="Disabled state" linkLabel="View details" href="#" isDisabled className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Card with image">
        <ImageCard
          title="Q3 Pipeline Review"
          description="How deals moved through each stage this quarter, and where the team won and lost"
          views="1,248 views"
          linkLabel="Open report"
          href="#"
          className={W}
        />
        <ImageCard title="Q3 Pipeline Review" description="Disabled state" views="1,248 views" linkLabel="Open report" href="#" isDisabled className={W} />
        <ImageCard title="Q3 Pipeline Review" isLoading className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Compact card · default / disabled">
        <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise", "12 members"]} href="#" onMenuPress={noop} className="w-full max-w-80" />
        <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise", "12 members"]} href="#" onMenuPress={noop} isDisabled className="w-full max-w-80" />
        <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise"]} isLoading className="w-full max-w-80" />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Expandable card · expanded / collapsed / disabled">
        <ExpandableCard title="Customer Details" className="w-full max-w-95">
          <ExpandableCardContact name="Acme Corp" email="contact@acme.com" phone="+1 (415) 555-0123" />
        </ExpandableCard>
        <ExpandableCard title="Customer Details" defaultExpanded={false} className="w-full max-w-95">
          <ExpandableCardContact name="Acme Corp" email="contact@acme.com" phone="+1 (415) 555-0123" />
        </ExpandableCard>
        <ExpandableCard title="Customer Details" isDisabled className="w-full max-w-95">
          <ExpandableCardContact name="Acme Corp" email="contact@acme.com" phone="+1 (415) 555-0123" />
        </ExpandableCard>
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Interactive card · default / disabled">
        <InteractiveCard
          title="Northwind renewal"
          description="3-year renewal with seat expansion, legal review in progress"
          memberCount={4}
          status={{ label: "Negotiation", color: "blue" }}
          href="#"
          className="w-full max-w-90"
        />
        <InteractiveCard
          title="Northwind renewal"
          description="3-year renewal with seat expansion, legal review in progress"
          memberCount={4}
          status={{ label: "Negotiation", color: "blue" }}
          href="#"
          isDisabled
          className="w-full max-w-90"
        />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="List card">
        <ListCard
          title="Recent activity"
          viewAllHref="#"
          className={W}
          items={[
            { id: "1", title: "New lead assigned", meta: ["Sarah Wilson", "2m ago"], icon: RiUserAddLine, href: "#" },
            { id: "2", title: "Deal moved to Closed won", meta: ["Acme Corp", "12m ago"], icon: RiChat3Line, href: "#" },
            { id: "3", title: "Contact added", meta: ["dana.reyes@halden.co", "28m ago"], icon: RiUserLine, href: "#", isDisabled: true },
          ]}
        />
        <ListCard title="Recent activity" viewAllHref="#" items={[]} isLoading className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Metric card">
        <MetricCard label="Open pipeline" value="$1,284,000" tone="success" trend="12%" compareText="vs last month" className={W} />
        <MetricCard label="Win rate" value="23.4%" tone="error" trend="1.8 pts" compareText="vs last quarter" href="#" className={W} />
        <MetricCard label="Active deals" value="142" tone="neutral" trend="0%" compareText="vs last month" href="#" isDisabled className={W} />
        <MetricCard label="Active contacts" value="12,548" icon={RiGroupLine} tone="success" trend="12%" compareText="vs last 7 days" sparkline className={W} />
        <MetricCard label="Open pipeline" value="" isLoading className={W} />
        <MetricCard label="Active contacts" value="" icon={RiGroupLine} sparkline isLoading className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Selection card">
        <SelectionCardGroup
          label="Plan"
          defaultValue="pro"
          className="w-full max-w-180"
          options={[
            { value: "starter", title: "Starter", description: "Up to 3 seats, 1 pipeline" },
            { value: "pro", title: "Pro", description: "Up to 10 seats, unlimited pipelines" },
            { value: "enterprise", title: "Enterprise", description: "Contact sales", isDisabled: true },
          ]}
        />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Status card">
        <StatusCard title="All syncs running" tone="success" description="Gmail, Outlook and calendar are up to date" timestamp="Updated 12 min ago" href="#" className={W} />
        <StatusCard title="Payments failing" tone="error" description="3 card payments failed since 09:00" timestamp="Updated 2 min ago" href="#" className={W} />
        <StatusCard title="Email sync delayed" tone="warning" description="Messages arrive up to 10 min late" timestamp="Updated 5 min ago" href="#" className={W} />
        <StatusCard title="Maintenance scheduled" tone="info" description="Sunday 02:00–04:00 UTC" timestamp="Updated 1 h ago" className={W} />
        <StatusCard title="Backups paused" tone="neutral" description="Resume from settings" timestamp="Updated yesterday" href="#" isDisabled className={W} />
        <StatusCard title="" isLoading className={W} />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Chart card v1 · default / disabled">
        <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} className="w-full max-w-95" />
        <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} isDisabled className="w-full max-w-95" />
        <MiniChartCard title="Closed revenue" value="" compareText="vs last month" isLoading className="w-full max-w-95" />
      </Section>

      <Section bodyClassName="flex flex-wrap items-start gap-6" title="Chart card v2">
        <ChartCard
          type="bar"
          title="Closed revenue"
          info="Bars: this year · ghost bars: last year · gold: current month · trends vs last year"
          selectLabel="This year"
          onSelectPress={noop}
          metrics={[
            { value: "$380,150", label: "Revenue", trend: "12%", tone: "success" },
            { value: "23.4%", label: "Win rate", trend: "2%", tone: "success" },
          ]}
          data={MONTHS}
          detailsHref="#"
          className="w-full max-w-147"
        />
        {(["stacked-bar", "line"] as const).map((type) => (
          <ChartCard
            key={type}
            type={type}
            title="Sales activity"
            value="1,696"
            unit="activities"
            dateRange="Sep 21 – Sep 27, 2026"
            selectLabel={type === "line" ? "Line chart" : "Bar chart"}
            onSelectPress={noop}
            onMenuPress={noop}
            series={SERIES}
            data={DAYS}
            className="w-full max-w-147"
          />
        ))}
        <ChartCard
          type="donut"
          title="Sales activity"
          value="1,696"
          unit="activities"
          dateRange="Sep 21 – Sep 27, 2026"
          selectLabel="Donut chart"
          onSelectPress={noop}
          onMenuPress={noop}
          data={DONUT}
          className="w-full max-w-147"
        />
      </Section>
    </div>
  );
}
