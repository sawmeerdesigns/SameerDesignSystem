"use client";

import type { ReactNode } from "react";
import { RiBuildingLine, RiFileTextLine, RiLeafLine, RiUserAddLine, RiVipCrownLine } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Card, CardBody, CardFooter, CardHeader, type CardTone } from "@/components/base/card/card";
import { ActionCard } from "@/components/application/cards/action-card";
import { AlertCard } from "@/components/application/cards/alert-card";
import { BasicCard } from "@/components/application/cards/basic-card";
import { ChartCard } from "@/components/application/cards/chart-card";
import { CompactCard } from "@/components/application/cards/compact-card";
import { ExpandableCard } from "@/components/application/cards/expandable-card";
import { IconCard } from "@/components/application/cards/icon-card";
import { ImageCard } from "@/components/application/cards/image-card";
import { InteractiveCard } from "@/components/application/cards/interactive-card";
import { ListCard } from "@/components/application/cards/list-card";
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
        <IconCard icon={RiLeafLine} title="Sustainability" description="Track the footprint of every account." className={W} />
        <IconCard icon={RiVipCrownLine} title="Premium support" className={W} />
      </Section>

      <Section title="Card with Image">
        <ImageCard
          src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'><rect width='16' height='9' fill='%23756e66'/></svg>"
          alt="Placeholder image"
          title="Q3 product launch"
          description="Highlights from the launch event and the next milestones."
          footer={
            <Button variant="secondary" size="sm">
              Read more
            </Button>
          }
          className={W}
        />
      </Section>

      <Section title="Compact Card">
        <CompactCard icon={RiBuildingLine} title="Acme Corporation" meta={["Enterprise", "24 contacts"]} onMenuPress={noop} className={W} />
        <CompactCard icon={RiFileTextLine} title="Contract.pdf" meta={["2.4 MB"]} isDisabled className={W} />
      </Section>

      <Section title="Expandable Card">
        <ExpandableCard title="Contact information" className={W}>
          jane.doe@acme.com · +1 555 0100 · San Francisco, CA
        </ExpandableCard>
        <ExpandableCard title="Collapsed by default" defaultExpanded={false} className={W}>
          Hidden detail.
        </ExpandableCard>
        <ExpandableCard title="Disabled" isDisabled className={W}>
          Disabled content.
        </ExpandableCard>
      </Section>

      <Section title="Interactive Card">
        <InteractiveCard
          title="Website Redesign"
          description="Refresh the marketing site with the new brand system."
          memberCount={8}
          status={{ label: "In progress", color: "info" }}
          href="#"
          className={W}
        />
        <InteractiveCard
          title="Enterprise Deal"
          description="Disabled state."
          memberCount={1}
          status={{ label: "Won", color: "success" }}
          href="#"
          isDisabled
          className={W}
        />
      </Section>

      <Section title="List Card">
        <ListCard
          title="Recent activity"
          viewAllHref="#"
          className={W}
          items={[
            { id: "1", title: "Jane Cooper", description: "Closed the Acme deal", meta: "2m ago", avatar: { name: "Jane Cooper" } },
            { id: "2", title: "Proposal.pdf", description: "Uploaded to Website Redesign", meta: "1h ago", icon: RiFileTextLine },
            { id: "3", title: "Wade Warren", description: "Scheduled a meeting", meta: "Yesterday", avatar: { name: "Wade Warren" } },
          ]}
        />
      </Section>

      <Section title="Metric Card">
        <MetricCard label="Total revenue" value="$48,250" trend="12%" tone="success" caption="vs last month" className="w-60" />
        <MetricCard label="Churn rate" value="3.4%" trend="0.8%" tone="error" caption="vs last month" className="w-60" />
        <MetricCard label="Active users" value="1,204" trend="0%" tone="neutral" caption="vs last month" className="w-60" />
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
        <StatusCard title="API" status="Operational" tone="success" description="All systems running normally." updatedAt="Updated 5 min ago" className="w-70" />
        <StatusCard title="Email sync" status="Degraded" tone="warning" description="Some messages are delayed." className="w-70" />
        <StatusCard title="Payments" status="Outage" tone="error" description="Card payments are failing." className="w-70" />
        <StatusCard title="Import" status="Scheduled" tone="info" className="w-70" />
        <StatusCard title="Backups" status="Paused" tone="neutral" className="w-70" />
      </Section>

      <Section title="Chart Card">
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
