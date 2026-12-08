"use client";

import type { ReactNode } from "react";
import {
  RiBarChartLine,
  RiBuildingLine,
  RiCalendarLine,
  RiChat3Line,
  RiFileTextLine,
  RiGroupLine,
  RiMailLine,
  RiShakeHandsLine,
  RiTimeLine,
  RiUserAddLine,
  RiUserLine,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Card, CardBody, CardFooter, CardHeader } from "@/components/base/card/card";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badge/badge";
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
import { PageHeader } from "@/components/application/page-header/page-header";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

const noop = () => {};

/* ---------- shared chrome ---------- */

function Screen({ heading, subheading, actions, className, children }: { heading?: string; subheading?: string; actions?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 p-6">
      {heading && <PageHeader headingLevel={2} heading={heading} subheading={subheading} actions={actions} className="-m-4 w-auto" />}
      <div className={cx("flex flex-col gap-4", className)}>{children}</div>
    </div>
  );
}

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

const DEAL_RECORD = (
  <RecordHeader headingLevel={2}
    name="Acme Corp expansion"
    subtitle="Acme Corp · Enterprise"
    owner="Grace Lin"
    ownerAvatar={AVATAR_IMAGES[0]}
    stage={{ label: "Proposal", color: "info" }}
    value="$48,000"
  />
);

export const USAGE: UsageRegistry = {
  "cards-card-base-tones": {
    screen: (
      <Screen className="grid grid-cols-[1fr_20rem] items-start gap-4">
        <div className="flex flex-col gap-4">
          {DEAL_RECORD}
          <Card>
            <CardHeader title="Notes" />
            <CardBody>Grace wants the 3-year option priced with 40 seats. Legal review starts after the proposal is signed off</CardBody>
          </Card>
        </div>
        <div className="flex flex-col gap-4">
          <Card tone="warning">
            <CardHeader title="Renewal in 14 days" />
            <CardBody>The current contract ends on Dec 22. No proposal has been sent yet</CardBody>
            <CardFooter>
              <Button variant="secondary" size="sm">
                Draft proposal
              </Button>
            </CardFooter>
          </Card>
          <Card href="#">
            <CardHeader title="Northwind Traders" />
            <CardBody>Related deal · $186,000 · Negotiation</CardBody>
          </Card>
        </div>
      </Screen>
    ),
    caption: "A deal record: neutral cards hold content, a warning-tone card flags the renewal, a pressable card links a related deal",
    use: [
      "A custom block that no specific card covers, built from header, body and footer",
      "Grouping a section of a record or dashboard on a raised surface",
      "A tone when the whole block is about a status: warning, error, success or info",
    ],
    avoid: [
      "A status message with a next step — use alert card",
      "A headline number — use metric card",
      "Inline page feedback that spans the width — use alert",
    ],
  },

  "cards-variants-by-tone-alert-card": {
    screen: (
      <Screen heading="Home" subheading="2 things need you today" className="grid grid-cols-[1fr_18rem] items-start">
        <div className="grid grid-cols-2 gap-4">
          <MetricCard label="Open pipeline" value="$1,284,000" tone="success" trend="12%" compareText="vs last month" />
          <MetricCard label="Win rate" value="23.4%" tone="error" trend="1.8 pts" compareText="vs last quarter" />
          <MetricCard label="Deals closing this month" value="18" tone="neutral" trend="0%" compareText="vs last month" />
          <MetricCard label="Meetings booked" value="84" tone="success" trend="9%" compareText="vs last month" />
        </div>
        <div className="flex flex-col gap-3">
          <AlertCard tone="warning" title="Deal stalled" message="Halden Logistics has had no activity for 14 days" linkLabel="Review" href="#" />
          <AlertCard tone="error" title="Sync failed" message="Gmail sync stopped at 09:42. Reconnect to resume" linkLabel="Retry" onLinkPress={noop} />
        </div>
      </Screen>
    ),
    caption: "The home dashboard: alert cards in the side column, each with one next step",
    use: [
      "An event someone should act on, with one link to do it",
      "A side column of things that need attention on a dashboard",
      "Tone that matches meaning: info, success, warning, error",
    ],
    avoid: [
      "A standing health report such as sync status — use status card",
      "A message about the page or form itself — use alert",
      "A confirmation that needs no response — use toast",
    ],
  },

  "cards-basic-card": {
    screen: (
      <Screen heading="Reports" subheading="Q4 2026 · All teams" className="grid grid-cols-3">
        <BasicCard title="Closed revenue" description="$482,300 closed this quarter, up 12% vs last quarter" onMenuPress={noop} />
        <BasicCard title="Average deal size" description="$31,400 across 46 won deals, flat vs last quarter" onMenuPress={noop} />
        <BasicCard title="Sales cycle" description="38 days from first meeting to signature, 4 days faster vs last quarter" onMenuPress={noop} />
        <BasicCard title="Lost reasons" description="Price was the top reason on 9 of 21 lost deals" onMenuPress={noop} />
        <BasicCard title="Forecast accuracy" description="Commit landed within 6% of actuals in Q3" onMenuPress={noop} />
        <BasicCard title="Activity per rep" description="62 calls, emails and meetings a week on average" onMenuPress={noop} />
      </Screen>
    ),
    caption: "A reports overview: each basic card is a title, a one-line summary and a menu",
    use: [
      "A grid of summaries where each item is a title and one sentence",
      "Saved reports, playbooks or notes listed as cards with a menu",
    ],
    avoid: [
      "A headline number with a trend — use metric card",
      "A card that leads to a next step with buttons — use action card",
      "A row in a dense list — use list card or compact card",
    ],
  },

  "cards-action-card": {
    screen: (
      <Screen heading="Team" subheading="Acme Corp workspace · 1 member" className="grid grid-cols-[1fr_22rem] items-start">
        <Card>
          <CardHeader title="Members" />
          <CardBody>
            <div className="flex items-center justify-between">
              <span className="text-label-1-medium text-text-primary">Grace Lin</span>
              <Badge color="neutral" emphasis="subtle">
                Admin
              </Badge>
            </div>
          </CardBody>
        </Card>
        <ActionCard
          icon={RiUserAddLine}
          title="Invite your sales team"
          description="Share pipelines and assign deals to each rep"
          primaryAction={{ label: "Invite", onPress: noop }}
          secondaryAction={{ label: "Learn more", onPress: noop }}
        />
      </Screen>
    ),
    caption: "The team page of a new workspace: one action card prompts the next setup step",
    use: [
      "Prompting one clear next step, such as a setup task or an upgrade",
      "Onboarding checklists where each card leads to its own task",
    ],
    avoid: [
      "More than one per view — their primary buttons compete; use list card for a checklist",
      "Nothing to start yet — use empty state",
      "A status with a link — use alert card",
    ],
  },

  "cards-card-with-icon": {
    screen: (
      <Screen heading="Insights" subheading="What changed this week" className="grid grid-cols-3">
        <IconCard icon={RiBuildingLine} title="New accounts" description="248 accounts added this week, 12% more vs last week" linkLabel="View accounts" href="#" />
        <IconCard icon={RiShakeHandsLine} title="Deals won" description="14 deals worth $312,000 closed this week" linkLabel="View deals" href="#" />
        <IconCard icon={RiCalendarLine} title="Meetings" description="84 meetings booked, 22 still need an agenda" linkLabel="View meetings" href="#" />
      </Screen>
    ),
    caption: "An insights page: icon cards name a topic, summarise it and link to the detail",
    use: [
      "Entry points to sections or reports, each with an icon, a summary and a link",
      "Feature or topic grids where the icon helps scanning",
    ],
    avoid: [
      "A figure with a trend — use metric card",
      "Decorative icons with no meaning — use basic card",
      "Picking one option — use selection card",
    ],
  },

  "cards-card-with-image": {
    screen: (
      <Screen heading="Resources" subheading="Playbooks and reviews shared with your team" className="grid grid-cols-3">
        <ImageCard title="Q3 pipeline review" description="How deals moved through each stage and where the team won and lost" views="1,248 views" linkLabel="Open report" href="#" />
        <ImageCard title="Enterprise discovery playbook" description="Questions and next steps for the first three calls" views="864 views" linkLabel="Open playbook" href="#" />
        <ImageCard title="Pricing objections" description="Answers to the six objections we hear most" views="530 views" linkLabel="Open guide" href="#" />
      </Screen>
    ),
    caption: "A resources library: image cards preview reports and playbooks",
    use: [
      "Content where a preview image helps recognition: reports, playbooks, templates",
      "Libraries and galleries people browse rather than scan",
    ],
    avoid: [
      "Records such as deals or contacts — use interactive card or compact card",
      "Dense lists of documents — use list card",
      "A stock image added only for decoration — use basic card",
    ],
  },

  "cards-compact-card-default-disabled": {
    screen: (
      <Screen heading="Accounts" subheading="Grace Lin's book · 6 accounts" className="grid grid-cols-3">
        {[
          ["Acme Corp", "Enterprise", "12 members"],
          ["Northwind Traders", "Enterprise", "8 members"],
          ["Halden Logistics", "Mid-market", "5 members"],
          ["Brightline Health", "Enterprise", "14 members"],
          ["Kestrel Studio", "SMB", "2 members"],
          ["Orbit Freight", "Mid-market", "6 members"],
        ].map(([name, segment, members]) => (
          <CompactCard key={name} icon={RiBuildingLine} title={name} meta={[segment, members]} href="#" onMenuPress={noop} />
        ))}
      </Screen>
    ),
    caption: "An accounts grid: compact cards show a name and two facts, open the account and carry a menu",
    use: [
      "Grids of many records where only the name and a fact or two matter",
      "Related records on a record page, such as accounts or workspaces",
    ],
    avoid: [
      "Records that need a description, status and team — use interactive card",
      "Sorting and comparing many fields — use data table",
      "Rows inside one card — use list card",
    ],
  },

  "cards-expandable-card-expanded-collapsed-disabled": {
    screen: (
      <Screen className="grid grid-cols-[1fr_22rem] items-start">
        <div className="flex flex-col gap-4">
          {DEAL_RECORD}
          <Card>
            <CardHeader title="Next step" />
            <CardBody>Send the revised 40-seat proposal to Grace Lin by Friday</CardBody>
          </Card>
        </div>
        <div className="flex flex-col gap-3">
          <ExpandableCard title="Customer details">
            <ExpandableCardContact name="Acme Corp" email="contact@acme.com" phone="+1 (415) 555-0123" />
          </ExpandableCard>
          <ExpandableCard title="Billing contact" defaultExpanded={false}>
            <ExpandableCardContact icon={RiUserLine} name="Dana Reyes" email="billing@acme.com" phone="+1 (415) 555-0188" />
          </ExpandableCard>
        </div>
      </Screen>
    ),
    caption: "A deal side panel: customer details open, billing contact collapsed until needed",
    use: [
      "Secondary detail in a side panel that people open on demand",
      "Stacks of reference blocks where only one or two matter at a time",
    ],
    avoid: [
      "Several collapsible sections in the main column — use accordion",
      "Content everyone needs — show it in a plain card",
      "Switching between views of the same record — use tabs",
    ],
  },

  "cards-interactive-card-default-disabled": {
    screen: (
      <Screen heading="Open deals" subheading="Q4 pipeline · Enterprise" className="grid grid-cols-3">
        <InteractiveCard title="Northwind renewal" description="3-year renewal with seat expansion, legal review in progress" memberCount={4} status={{ label: "Negotiation", color: "blue" }} href="#" />
        <InteractiveCard title="Acme Corp expansion" description="40 more seats for the operations team, $48,000" memberCount={2} status={{ label: "Proposal", color: "neutral" }} href="#" />
        <InteractiveCard title="Brightline Health" description="New logo, contract sent Dec 2, waiting on signature" memberCount={3} status={{ label: "Contract sent", color: "green" }} href="#" />
      </Screen>
    ),
    caption: "A grid of open deals: each interactive card opens its deal and shows stage and team size",
    use: [
      "Records shown as cards that open on click: deals, projects, workspaces",
      "When a short description and a status matter as much as the name",
    ],
    avoid: [
      "Moving records between stages — use the pipeline board",
      "Many records with numbers to compare — use data table",
      "Just a name and a fact — use compact card",
    ],
  },

  "cards-list-card": {
    screen: (
      <Screen heading="Home" subheading="Tuesday, Dec 8" className="grid grid-cols-[1fr_24rem] items-start">
        <div className="grid grid-cols-2 gap-4">
          <MetricCard label="Open pipeline" value="$1,284,000" tone="success" trend="12%" compareText="vs last month" />
          <MetricCard label="Tasks due today" value="7" tone="neutral" trend="0" compareText="vs yesterday" />
        </div>
        <ListCard
          title="Recent activity"
          viewAllHref="#"
          items={[
            { id: "1", title: "New lead assigned", meta: ["Sarah Wilson", "2m ago"], icon: RiUserAddLine, href: "#" },
            { id: "2", title: "Deal moved to Closed won", meta: ["Acme Corp", "12m ago"], icon: RiShakeHandsLine, href: "#" },
            { id: "3", title: "Email replied", meta: ["Grace Lin", "28m ago"], icon: RiMailLine, href: "#" },
            { id: "4", title: "Note added", meta: ["Northwind Traders", "1h ago"], icon: RiChat3Line, href: "#" },
          ]}
        />
      </Screen>
    ),
    caption: "The home dashboard: a list card of recent activity with a View all link",
    use: [
      "A short, recent slice of a longer list with a link to all of it",
      "Activity, tasks or notifications on a dashboard",
    ],
    avoid: [
      "The full list with sorting and selection — use data table",
      "A time-ordered history on a record — use activity timeline",
      "Fewer than three items — use basic card",
    ],
  },

  "cards-metric-card": {
    screen: (
      <Screen heading="Revenue" subheading="Q4 2026 · All teams">
        <div className="grid grid-cols-4 gap-4">
          <MetricCard label="Open pipeline" value="$1,284,000" tone="success" trend="12%" compareText="vs last month" />
          <MetricCard label="Closed revenue" value="$482,300" tone="success" trend="8%" compareText="vs last quarter" />
          <MetricCard label="Win rate" value="23.4%" tone="error" trend="1.8 pts" compareText="vs last quarter" href="#" />
          <MetricCard label="Active deals" value="142" tone="neutral" trend="0%" compareText="vs last month" />
        </div>
      </Screen>
    ),
    caption: "A revenue dashboard: a row of four metric cards, each a number with its comparison",
    use: [
      "Headline numbers at the top of a dashboard, three to five in a row",
      "A figure with its trend and what it compares to",
      "Linking a number to its detailed report",
    ],
    avoid: [
      "A trend over time people need to read — use chart card",
      "A system state such as sync health — use status card",
      "A number inside a table — use a numeric table cell",
    ],
  },

  "cards-selection-card": {
    screen: (
      <Screen heading="New pipeline" subheading="Step 1 of 2 · Choose a template">
        <SelectionCardGroup
          label="Pipeline template"
          defaultValue="b2b"
          options={[
            { value: "b2b", title: "B2B sales", description: "Qualified, proposal, negotiation, closed", icon: RiShakeHandsLine },
            { value: "renewals", title: "Renewals", description: "90-day renewal track with health checks", icon: RiTimeLine },
            { value: "blank", title: "Blank", description: "Start with one stage and build your own", icon: RiFileTextLine },
          ]}
        />
        <div className="flex justify-end gap-2">
          <Button variant="secondary">Cancel</Button>
          <Button>Continue</Button>
        </div>
      </Screen>
    ),
    caption: "Creating a pipeline: selection cards pick one template, each with a description",
    use: [
      "Choosing exactly one of two to four options that need a description",
      "Setup steps where the choice shapes what comes next",
    ],
    avoid: [
      "Short labels with no description — use radio",
      "More than five options — use select or combobox",
      "Switching views of the same content — use segmented control",
    ],
  },

  "cards-status-card": {
    screen: (
      <Screen heading="Integrations" subheading="Connected services for Acme Corp" className="grid grid-cols-3">
        <StatusCard title="All syncs running" tone="success" description="Gmail, Outlook and calendar are up to date" timestamp="Updated 12 min ago" href="#" />
        <StatusCard title="Email sync delayed" tone="warning" description="Messages arrive up to 10 min late" timestamp="Updated 5 min ago" href="#" />
        <StatusCard title="Payments failing" tone="error" description="3 card payments failed since 09:00" timestamp="Updated 2 min ago" href="#" />
      </Screen>
    ),
    caption: "Integrations settings: status cards report the health of each connected service",
    use: [
      "Standing health of a system, sync or service where the status is the subject",
      "A row of statuses with when each was last checked",
    ],
    avoid: [
      "An event that needs a next step — use alert card",
      "A small marker beside a name — use status dot or badge",
      "A transient confirmation — use toast",
    ],
  },

  "cards-chart-card-v1-default-disabled": {
    screen: (
      <Screen heading="Overview" subheading="December 2026" className="grid grid-cols-3">
        <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} />
        <MiniChartCard title="New pipeline" value="$612,000" trend="7%" compareText="vs last month" href="#" onMenuPress={noop} />
        <MiniChartCard title="Average deal size" value="$31,400" trend="4%" trendTone="error" compareText="vs last month" href="#" onMenuPress={noop} />
      </Screen>
    ),
    caption: "The overview dashboard: chart cards pair a figure with a small trend chart and open the report",
    use: [
      "A headline figure that needs its recent shape beside it",
      "Dashboard tiles that link to a full report",
    ],
    avoid: [
      "Just the number — use metric card",
      "Axes, several series or exact values — use chart card v2",
    ],
  },

  "cards-chart-card-v2": {
    screen: (
      <Screen>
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
        />
      </Screen>
    ),
    caption: "The revenue report: a full chart card with this year against last year and the current month in gold",
    use: [
      "A main chart on a report or dashboard with axes, tooltips and a period picker",
      "Comparing this period with the last, or several series such as calls, emails and meetings",
      "Breaking a total into parts with the donut type",
    ],
    avoid: [
      "A small trend beside a figure — use chart card v1 or sparkline",
      "Headline numbers only — use metric card",
      "Exact values per record — use data table",
    ],
  },
};
