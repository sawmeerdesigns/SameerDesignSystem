"use client";

import { RiBarChartLine, RiBuildingLine, RiChat3Line, RiGroupLine, RiMore2Line, RiRocketLine, RiUserAddLine } from "@remixicon/react";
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
import { MetricCard } from "@/components/application/cards/metric-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { SelectionCardGroup } from "@/components/application/cards/selection-card";
import { StatusCard } from "@/components/application/cards/status-card";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Card, CardBody, CardFooter, CardHeader } from "@/components/base/card/card";
import type { AnatomyRegistry } from "./types";

const noop = () => {};

const DAYS = [
  { label: "21", calls: 100, emails: 76, meetings: 96 },
  { label: "22", calls: 136, emails: 70, meetings: 26 },
  { label: "23", calls: 130, emails: 46, meetings: 30 },
  { label: "24", calls: 120, emails: 50, meetings: 30 },
  { label: "25", calls: 210, emails: 36, meetings: 50 },
  { label: "26", calls: 156, emails: 76, meetings: 26 },
  { label: "27", calls: 170, emails: 36, meetings: 26 },
];

const ROOT = ":scope > div > :first-child";
const CARD_SHELL = "bg-surface-raised · border-border-subtle · rounded-large · shadow-white-1";

/** Anatomy specs for the "cards" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "cards-card-base-tones": {
    example: (
      <Card className="w-90">
        <CardHeader title="Northwind renewal" action={<IconButton icon={RiMore2Line} label="More actions for Northwind renewal" variant="ghost" size="sm" />} />
        <CardBody>$186,000 in negotiation, legal review due Friday</CardBody>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Open deal
          </Button>
        </CardFooter>
      </Card>
    ),
    parts: [
      { name: "Container", description: "16px padding. Tone swaps surface, border and shadow for the status family", token: `${CARD_SHELL} · p-4`, target: ROOT },
      { name: "Header", description: "Title row with an optional trailing slot", token: "flex items-start gap-1", target: `${ROOT} > div:first-child` },
      { name: "Title", description: "One line naming the record", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Header action", description: "Menu, toggle or chevron at the end", token: "IconButton variant=ghost size=sm", target: "button" },
      { name: "Body", description: "Supporting text", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:nth-child(2)` },
      { name: "Footer", description: "Actions, wrapping when narrow", token: "flex flex-wrap gap-2", target: `${ROOT} > div:nth-child(3)` },
    ],
    note: "Pass href or onPress to make the whole card one link: hover steps the border, focus shows the ring",
  },

  "cards-variants-by-tone-alert-card": {
    example: (
      <AlertCard tone="warning" title="Deal stalled" message="Northwind Traders has had no activity for 14 days" linkLabel="Review" href="#" className="w-80" />
    ),
    parts: [
      { name: "Container", description: "Status surface, border and shadow; error tone uses role alert", token: "bg-status-warning-surface · border-status-warning-border · shadow-warning-1 · p-3", target: "[role=status]" },
      { name: "Icon", description: "Tone glyph, 20px", token: "size-5 text-status-warning-text", target: "svg" },
      { name: "Title", description: "Names what happened", token: "text-label-1-medium text-status-warning-text", target: "[role=status] > div > div > p" },
      { name: "Message", description: "One sentence, 4px under the title", token: "text-body-2-regular text-text-secondary", target: "[role=status] > div > p" },
      { name: "Link", description: "Optional next step, 12px apart", token: "text-label-2-medium · tone text colour", target: "a" },
    ],
  },

  "cards-basic-card": {
    example: <BasicCard title="Closed revenue" description="$482,300 closed this quarter, up 12% vs last quarter" onMenuPress={noop} className="w-90" />,
    parts: [
      { name: "Container", description: "Base card shell", token: CARD_SHELL, target: ROOT },
      { name: "Title", description: "Always present", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Menu", description: "Shown when onMenuPress is set", token: "IconButton variant=ghost size=sm", target: "button" },
      { name: "Description", description: "Optional", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:last-child` },
    ],
  },

  "cards-action-card": {
    example: (
      <ActionCard
        icon={RiUserAddLine}
        title="Invite your sales team"
        description="Share pipelines and assign deals to each rep"
        primaryAction={{ label: "Invite", onPress: noop }}
        secondaryAction={{ label: "Learn more", onPress: noop }}
        className="w-90"
      />
    ),
    parts: [
      { name: "Container", description: "One decision per card; groups 16px apart", token: `${CARD_SHELL} · gap-4`, target: ROOT },
      { name: "Icon tile", description: "40px neutral tile", token: "size-10 rounded-default bg-surface-icon text-icon-secondary", target: `${ROOT} > div:first-child > div > span:first-child` },
      { name: "Title", description: "States the action", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Description", description: "Why it matters, 4px under the title", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:first-child > p` },
      { name: "Primary action", description: "The one thing to do", token: "Button variant=primary size=md", target: "button" },
      { name: "Secondary action", description: "Optional", token: "Button variant=secondary size=md", target: `${ROOT} > div:last-child > button:last-child` },
    ],
  },

  "cards-card-with-icon": {
    example: (
      <IconCard
        icon={RiBarChartLine}
        title="New accounts"
        description="248 accounts added this week, 12% more than last week"
        linkLabel="View details"
        href="#"
        menu={<IconButton icon={RiMore2Line} label="More actions for New accounts" variant="ghost" size="sm" />}
        className="w-90"
      />
    ),
    parts: [
      { name: "Container", description: "Whole card is the link unless there is a menu", token: `${CARD_SHELL} · gap-4`, target: ROOT },
      { name: "Icon tile", description: "40px neutral tile", token: "size-10 rounded-default bg-surface-icon text-icon-secondary", target: `${ROOT} > div:first-child > div > span:first-child` },
      { name: "Title", description: "Short label", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Menu", description: "Optional; with it, the link row becomes its own link", token: "IconButton variant=ghost size=sm", target: "button" },
      { name: "Description", description: "Supporting text", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:first-child > p` },
      { name: "Link", description: "Label with a trailing arrow", token: "text-label-2-medium text-text-link", target: "a" },
    ],
  },

  "cards-card-with-image": {
    example: (
      <ImageCard
        title="Q3 pipeline review"
        description="How deals moved through each stage this quarter"
        views="1,248 views"
        linkLabel="Open report"
        href="#"
        className="w-80"
      />
    ),
    parts: [
      { name: "Container", description: "Whole card is the link; no padding so the media bleeds", token: `${CARD_SHELL} · p-0 overflow-hidden`, target: ROOT },
      { name: "Media", description: "160px; image glyph placeholder without src, pulses while loading", token: "h-40 bg-surface-secondary", target: `${ROOT} > div:first-child` },
      { name: "Title", description: "Content name", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Description", description: "Optional", token: "text-body-2-regular text-text-secondary", target: `${ROOT} p` },
      { name: "Views", description: "Optional meta", token: "text-label-3-medium text-text-tertiary", target: `${ROOT} > div:last-child > div:last-child > span:first-child` },
      { name: "Link cue", description: "Visual cue only; the card is the link", token: "text-label-2-medium text-text-link", target: `${ROOT} > div:last-child > div:last-child > span:last-child` },
    ],
  },

  "cards-compact-card-default-disabled": {
    example: <CompactCard icon={RiBuildingLine} title="Acme Corp" meta={["Enterprise", "12 members"]} href="#" onMenuPress={noop} className="w-80" />,
    parts: [
      { name: "Container", description: "One dense row; the menu sits outside the link", token: "rounded-default p-2 gap-2 · border-border-subtle", target: `${ROOT} > a` },
      { name: "Icon tile", description: "32px neutral tile", token: "size-8 rounded-small bg-surface-icon", target: "a > span:first-child" },
      { name: "Title", description: "Truncates", token: "text-label-2-medium text-text-primary", target: "h3" },
      { name: "Meta", description: "Up to two short values that never wrap", token: "text-label-3-medium text-text-tertiary", target: "a p" },
      { name: "Separator", description: "3px dot between meta values", token: "size-0.75 rounded-full bg-icon-tertiary", target: "a p > span[aria-hidden]" },
      { name: "Menu", description: "Shown when onMenuPress is set", token: "IconButton variant=ghost size=sm", target: "button" },
    ],
  },

  "cards-expandable-card-expanded-collapsed-disabled": {
    example: (
      <ExpandableCard title="Customer details" className="w-95">
        <ExpandableCardContact name="Acme Corp" email="contact@acme.com" phone="+1 (415) 555-0123" />
      </ExpandableCard>
    ),
    parts: [
      { name: "Container", description: "Whole card shows hover and focus states", token: `${CARD_SHELL} · p-4`, target: ROOT },
      { name: "Header", description: "Disclosure trigger; its hit area covers the card header", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Toggle icon", description: "Rotates 180° when expanded", token: "size-6 text-icon-tertiary", target: "h3 svg" },
      { name: "Panel", description: "Shows and hides, 12px under the header", token: "text-body-2-regular text-text-secondary · pt-3", target: "h3 + div" },
      { name: "Contact rows", description: "16px tertiary glyph per row, labelled for screen readers", token: "text-body-2-regular text-text-secondary · text-icon-tertiary", target: "dl" },
    ],
  },

  "cards-interactive-card-default-disabled": {
    example: (
      <InteractiveCard
        title="Northwind renewal"
        description="3-year renewal with seat expansion, legal review in progress"
        memberCount={4}
        status={{ label: "Negotiation", color: "blue" }}
        href="#"
        className="w-90"
      />
    ),
    parts: [
      { name: "Container", description: "Whole card is one link; nest no other controls", token: `${CARD_SHELL} · hover border-border-strong`, target: ROOT },
      { name: "Icon tile", description: "40px neutral tile", token: "size-10 rounded-default bg-surface-icon", target: `${ROOT} > div:first-child > div > span:first-child` },
      { name: "Title", description: "Record name", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Chevron", description: "Signals the card opens a record", token: "size-5 text-icon-tertiary", target: "h3 + svg" },
      { name: "Description", description: "One or two lines", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:first-child > p` },
      { name: "Members", description: "Optional count", token: "text-label-3-medium text-text-tertiary", target: `${ROOT} > div:last-child > span:first-child` },
      { name: "Status tag", description: "Optional, at the end", token: "Tag", target: `${ROOT} > div:last-child > span:last-child` },
    ],
  },

  "cards-list-card": {
    example: (
      <ListCard
        title="Recent activity"
        viewAllHref="#"
        className="w-90"
        items={[
          { id: "1", title: "New lead assigned", meta: ["Grace Lin", "2m ago"], icon: RiUserAddLine, href: "#" },
          { id: "2", title: "Deal moved to Closed won", meta: ["Acme Corp", "12m ago"], icon: RiChat3Line, href: "#" },
        ]}
      />
    ),
    parts: [
      { name: "Container", description: "Header over a stack of rows, 8px apart", token: `${CARD_SHELL} · gap-2`, target: ROOT },
      { name: "Title", description: "Names the list", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "View all", description: "Shown when viewAllHref or onViewAll is set", token: "text-label-2-medium text-text-link", target: "h3 + a" },
      { name: "Row", description: "Interactive when it has href or onPress", token: "rounded-default · hover bg-surface-secondary", target: "li:first-child > a" },
      { name: "Icon circle", description: "36px, neutral unless the row reports a status", token: "size-9 rounded-full bg-surface-icon text-icon-secondary", target: "li:first-child > a > span:first-child" },
      { name: "Meta", description: "Who and when, joined by dots", token: "text-label-3-medium text-text-tertiary", target: "li:first-child > a > span:nth-child(2) > span:last-child" },
      { name: "Chevron", description: "Only on interactive rows", token: "size-4.5 text-icon-tertiary", target: "li:first-child > a > svg" },
    ],
  },

  "cards-metric-card": {
    example: (
      <MetricCard label="Active contacts" value="12,548" icon={RiGroupLine} tone="success" trend="12%" compareText="vs last 7 days" sparkline className="w-80" />
    ),
    parts: [
      { name: "Container", description: "A number; pass href to link to the report", token: `${CARD_SHELL} · gap-3`, target: ROOT },
      { name: "Label", description: "What is measured", token: "text-label-2-medium text-text-secondary", target: `${ROOT} > div:first-child > div > p` },
      { name: "Icon tile", description: "Opt-in, stays neutral", token: "size-9 rounded-full bg-surface-icon text-icon-secondary", target: `${ROOT} > div:first-child > div > span` },
      { name: "Value", description: "The figure", token: "text-heading-2-semibold text-text-primary", target: `${ROOT} > div:first-child > p` },
      { name: "Trend", description: "Arrow plus value; tone from what the change means, not its direction", token: "text-label-2-medium text-status-success-text", target: `${ROOT} > div:last-child > div > svg` },
      { name: "Comparison", description: "Always says what it compares to", token: "text-label-3-medium text-text-tertiary", target: `${ROOT} > div:last-child > div > span:last-child` },
      { name: "Sparkline", description: "Opt-in, 72 × 24, follows the tone", token: "Sparkline", target: `${ROOT} > div:last-child > div:last-child` },
    ],
  },

  "cards-selection-card": {
    example: (
      <SelectionCardGroup
        label="Plan"
        defaultValue="pro"
        options={[
          { value: "starter", title: "Starter", description: "Up to 3 seats, 1 pipeline", icon: RiUserAddLine },
          { value: "pro", title: "Pro", description: "Up to 10 seats, unlimited pipelines", icon: RiRocketLine },
        ]}
      />
    ),
    parts: [
      { name: "Group label", description: "Names the choice", token: "text-label-2-medium text-text-primary", target: "[role=radiogroup] > :first-child" },
      { name: "Selected card", description: "Whole card is the radio", token: "rounded-large border-border-selected ring-1 bg-surface-primary", target: "[role=radiogroup] label[data-selected]" },
      { name: "Icon", description: "Optional, top-start", token: "size-6 text-icon-primary", target: "label[data-selected] > div:nth-of-type(1) > svg" },
      { name: "Check", description: "Appears only when selected", token: "size-6 text-icon-brand", target: "label[data-selected] > div:nth-of-type(1) > div > svg" },
      { name: "Title", description: "Option name", token: "text-heading-4-semibold text-text-primary", target: "label[data-selected] > div:last-child span:first-child" },
      { name: "Description", description: "Optional detail", token: "text-body-3-regular text-text-secondary", target: "label[data-selected] > div:last-child span:last-child" },
      { name: "Unselected card", description: "Hover steps the border to strong", token: "border-border-default", target: "[role=radiogroup] > div > label:not([data-selected])" },
    ],
    note: "Radio Card with variant=selection; one card selected per group",
  },

  "cards-status-card": {
    example: (
      <StatusCard title="All syncs running" tone="success" description="Gmail, Outlook and calendar are up to date" timestamp="Updated 12 min ago" href="#" className="w-90" />
    ),
    parts: [
      { name: "Container", description: "Tone tints surface, border and shadow together", token: "bg-status-success-surface · border-status-success-border · shadow-success-1", target: ROOT },
      { name: "Status icon", description: "Tone glyph", token: "size-5 text-status-success-icon", target: `${ROOT} > div:first-child > div > span:first-child` },
      { name: "Title", description: "Always names the status, so it is never colour-only", token: "text-label-1-medium text-status-success-text", target: "h3" },
      { name: "Description", description: "Optional detail", token: "text-body-2-regular text-text-secondary", target: `${ROOT} > div:first-child > p` },
      { name: "Timestamp", description: "When it was last checked", token: "text-label-3-medium text-text-tertiary", target: `${ROOT} > div:last-child > span` },
      { name: "Arrow", description: "Only when the card links to details", token: "size-4 text-icon-tertiary", target: `${ROOT} > div:last-child > svg` },
    ],
  },

  "cards-chart-card-v1-default-disabled": {
    example: <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} className="w-80" />,
    parts: [
      { name: "Container", description: "No padding; the body is 16px, 24px from md", token: `${CARD_SHELL} · p-0`, target: `${ROOT} > div` },
      { name: "Title", description: "What is charted", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Menu", description: "Outside the card's press target", token: "IconButton variant=ghost size=sm", target: "button" },
      { name: "Value", description: "Headline number; the comparison sits below in Label-3 tertiary", token: "text-heading-2-semibold tabular-nums", target: "h3 + p > span:first-child" },
      { name: "Trend badge", description: "Pill with an arrow", token: "rounded-full bg-status-success-surface text-status-success-text", target: "h3 + p > span:last-child" },
      { name: "Bar chart", description: "Six bars, last one highlighted", token: "BarChart highlightLast", target: "[role=img]" },
      { name: "Details link", description: "Footer when href is set", token: "border-t border-border-default · text-body-2-regular text-text-brand", target: "a" },
    ],
  },

  "cards-chart-card-v2": {
    example: (
      <ChartCard
        type="stacked-bar"
        title="Sales activity"
        value="1,696"
        unit="activities"
        dateRange="Sep 21 – Sep 27, 2026"
        selectLabel="Bar chart"
        onSelectPress={noop}
        onMenuPress={noop}
        series={[
          { key: "calls", label: "Calls" },
          { key: "emails", label: "Emails" },
          { key: "meetings", label: "Meetings" },
        ]}
        data={DAYS}
        className="w-147"
      />
    ),
    parts: [
      { name: "Container", description: "No states of its own; nested controls own theirs", token: `${CARD_SHELL} · p-4 md:p-6`, target: ROOT },
      { name: "Title", description: "Secondary, above the value", token: "text-label-2-medium text-text-secondary", target: "h3" },
      { name: "Value", description: "Summary with unit; the date range sits below with a calendar glyph", token: "text-heading-3-semibold tabular-nums · text-label-2-medium text-text-tertiary", target: "h3 + p" },
      { name: "Chart type", description: "Period or chart-type picker", token: "Button variant=secondary size=sm", target: "button" },
      { name: "Menu", description: "More options", token: "IconButton variant=secondary size=sm", target: "button[aria-label^='More options']" },
      { name: "Legend", description: "Up to three series: lead in gold, the rest neutral", token: "text-label-2-medium text-text-secondary · size-2 swatch", target: "ul[aria-label=Legend]" },
      { name: "Plot", description: "Muted horizontal grid, tertiary tabular axis labels; state swaps it for a same-height message", token: "var(--data-categorical-1) · var(--border-subtle) grid", target: "figure" },
    ],
  },
};
