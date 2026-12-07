"use client";

import type { ReactNode } from "react";
import {
  RiBarChartLine,
  RiBuildingLine,
  RiChat3Line,
  RiFileTextLine,
  RiGroupLine,
  RiMore2Fill,
  RiUserAddLine,
  RiUserFill,
  RiVipCrownLine,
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
  { label: "Calls", value: 7595 },
  { label: "Emails", value: 3486 },
  { label: "Meetings", value: 1369 },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      <div className="flex flex-wrap items-start gap-6">{children}</div>
    </section>
  );
}

const W = "w-full max-w-90";

export default function CardsGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Card (base) · tones">
        {(["neutral", "info", "success", "warning", "error"] as CardTone[]).map((tone) => (
          <Card key={tone} tone={tone} className={W}>
            <CardHeader title={`Tone: ${tone}`} />
            <CardBody>Card shell with header, body and footer slots.</CardBody>
            <CardFooter>
              <Button variant="secondary" size="sm">
                Action
              </Button>
            </CardFooter>
          </Card>
        ))}
        <Card href="#" className={W}>
          <CardHeader title="Pressable card" />
          <CardBody>Hover, focus (Tab) and press states.</CardBody>
        </Card>
        <Card isDisabled className={W}>
          <CardHeader title="Disabled card" />
          <CardBody>50% opacity.</CardBody>
        </Card>
      </Section>

      <Section title="Variants by Tone (Alert card)">
        <AlertCard tone="info" title="Information" message="This is an informational message card." linkLabel="Learn more" href="#" className="w-70" />
        <AlertCard tone="success" title="Success" message="Your changes have been saved successfully." linkLabel="View details" href="#" className="w-70" />
        <AlertCard tone="warning" title="Warning" message="This action can't be undone and may affect other data." linkLabel="Review" href="#" className="w-70" />
        <AlertCard tone="error" title="Error" message="Something went wrong. Please try again." linkLabel="Retry" onLinkPress={noop} className="w-70" />
      </Section>

      <Section title="Basic Card">
        <BasicCard
          title="Total Revenue"
          description="Your platform revenue for the selected period is up by 12% compared to last month."
          onMenuPress={noop}
          className={W}
        />
        <BasicCard title="Title only, no menu" className={W} />
        <BasicCard title="Total Revenue" description="Disabled state." onMenuPress={noop} isDisabled className={W} />
      </Section>

      <Section title="Action Card">
        <ActionCard
          icon={RiUserAddLine}
          title="Invite Team Members"
          description="Collaborate with your team and manage access permissions."
          primaryAction={{ label: "Invite", onPress: noop }}
          secondaryAction={{ label: "Learn more", onPress: noop }}
          className={W}
        />
        <ActionCard
          icon={RiUserAddLine}
          title="Invite Team Members"
          description="Disabled state."
          primaryAction={{ label: "Invite" }}
          secondaryAction={{ label: "Learn more" }}
          isDisabled
          className={W}
        />
      </Section>

      <Section title="Card with Icon">
        <IconCard
          icon={RiBarChartLine}
          title="New Customers"
          description="+248 new signups this week. That's 12% more than last week."
          linkLabel="View details"
          href="#"
          className={W}
        />
        <IconCard
          icon={RiBarChartLine}
          title="New Customers"
          description="With a menu: the link row becomes its own link."
          linkLabel="View details"
          href="#"
          menu={
            <button type="button" aria-label="More options" className="flex size-6 items-center justify-center rounded-small text-icon-secondary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
              <RiMore2Fill aria-hidden className="size-5" />
            </button>
          }
          className={W}
        />
        <IconCard icon={RiBarChartLine} title="New Customers" description="Disabled state." linkLabel="View details" href="#" isDisabled className={W} />
      </Section>

      <Section title="Card with Image">
        <ImageCard
          title="Q3 Pipeline Review"
          description="See how deals moved through each stage this quarter, and where the team won and lost."
          views="1.2k views"
          linkLabel="Open report"
          href="#"
          className={W}
        />
        <ImageCard title="Q3 Pipeline Review" description="Disabled state." views="1.2k views" linkLabel="Open report" href="#" isDisabled className={W} />
      </Section>

      <Section title="Compact Card · Default / Disabled">
        <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise", "12 members"]} href="#" onMenuPress={noop} className="w-full max-w-80" />
        <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise", "12 members"]} href="#" onMenuPress={noop} isDisabled className="w-full max-w-80" />
      </Section>

      <Section title="Expandable Card · Expanded / Collapsed / Disabled">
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

      <Section title="Interactive Card · Default / Disabled">
        <InteractiveCard
          title="Project Phoenix"
          description="Product design and development for the next generation platform."
          memberCount={4}
          status={{ label: "In progress", color: "blue" }}
          href="#"
          className="w-full max-w-90"
        />
        <InteractiveCard
          title="Project Phoenix"
          description="Product design and development for the next generation platform."
          memberCount={4}
          status={{ label: "In progress", color: "blue" }}
          href="#"
          isDisabled
          className="w-full max-w-90"
        />
      </Section>

      <Section title="List Card">
        <ListCard
          title="Recent Activity"
          viewAllHref="#"
          className={W}
          items={[
            { id: "1", title: "New lead assigned", meta: ["Sarah Wilson", "2m ago"], icon: RiUserAddLine, tone: "success", href: "#" },
            { id: "2", title: "Deal moved to Closed Won", meta: ["Acme Corp", "12m ago"], icon: RiChat3Line, tone: "info", href: "#" },
            { id: "3", title: "New user registered", meta: ["john.doe@company.com", "28m ago"], icon: RiUserFill, tone: "info", href: "#", isDisabled: true },
          ]}
        />
      </Section>

      <Section title="Metric Card">
        <MetricCard label="Active Users" value="12,548" icon={RiGroupLine} tone="success" trend="12%" compareText="vs. last 7 days" sparkline className={W} />
        <MetricCard label="Churn Rate" value="3.4%" icon={RiGroupLine} tone="error" trend="0.8%" compareText="vs. last 7 days" sparkline href="#" className={W} />
        <MetricCard label="Active Users" value="12,548" icon={RiGroupLine} tone="neutral" trend="0%" compareText="vs. last 7 days" sparkline isDisabled className={W} />
      </Section>

      <Section title="Selection Card">
        <SelectionCardGroup
          label="Plan"
          defaultValue="pro"
          className="w-full max-w-180"
          options={[
            { value: "starter", title: "Starter", description: "For individuals getting started." },
            { value: "pro", title: "Pro", description: "For growing teams.", icon: RiVipCrownLine },
            { value: "enterprise", title: "Enterprise", description: "Contact sales.", isDisabled: true },
          ]}
        />
      </Section>

      <Section title="Status Card">
        <StatusCard title="All Systems Operational" tone="success" description="Everything is running smoothly." timestamp="Updated 12 min ago" href="#" className={W} />
        <StatusCard title="Payments Failing" tone="error" description="Card payments are failing." timestamp="Updated 2 min ago" href="#" className={W} />
        <StatusCard title="Email Sync Degraded" tone="warning" description="Some messages are delayed." timestamp="Updated 5 min ago" href="#" className={W} />
        <StatusCard title="Maintenance Scheduled" tone="info" description="Sunday 02:00–04:00 UTC." timestamp="Updated 1 h ago" className={W} />
        <StatusCard title="Backups Paused" tone="neutral" description="Resume from settings." timestamp="Updated yesterday" isDisabled className={W} />
      </Section>

      <Section title="Chart Card v1 · Default / Disabled">
        <MiniChartCard title="Monthly Performance" value="$24,780" trend="18%" compareText="vs. last month" href="#" onMenuPress={noop} className="w-full max-w-95" />
        <MiniChartCard title="Monthly Performance" value="$24,780" trend="18%" compareText="vs. last month" href="#" onMenuPress={noop} isDisabled className="w-full max-w-95" />
      </Section>

      <Section title="Chart Card v2">
        <ChartCard
          type="bar"
          title="Sales Activity"
          info="Current period vs previous period"
          selectLabel="This Month"
          onSelectPress={noop}
          metrics={[
            { value: "+$380,152", label: "Sales", trend: "12%", tone: "success" },
            { value: "+0.90%", label: "Conv. Rate", trend: "2%", tone: "success" },
          ]}
          data={MONTHS}
          detailsHref="#"
          className="w-full max-w-147"
        />
        {(["stacked-bar", "line"] as const).map((type) => (
          <ChartCard
            key={type}
            type={type}
            title="Sales Activity"
            value="12,450"
            unit="activities"
            dateRange="Sep 21, 2026 → Sep 27, 2026"
            selectLabel={type === "line" ? "Line Chart" : "Bar Chart"}
            onSelectPress={noop}
            onMenuPress={noop}
            series={SERIES}
            data={DAYS}
            className="w-full max-w-147"
          />
        ))}
        <ChartCard
          type="donut"
          title="Sales Activity"
          value="12,450"
          unit="Activities"
          dateRange="Sep 21, 2026 → Sep 27, 2026"
          selectLabel="Donut Chart"
          onSelectPress={noop}
          onMenuPress={noop}
          data={DONUT}
          className="w-full max-w-147"
        />
      </Section>
    </div>
  );
}
