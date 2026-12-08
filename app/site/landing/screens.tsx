"use client";

import {
  RiAddLine,
  RiBarChartLine,
  RiBriefcase4Line,
  RiCalendarLine,
  RiComputerLine,
  RiContactsBook2Line,
  RiDashboardLine,
  RiKanbanView,
  RiListUnordered,
  RiMailLine,
  RiPhoneLine,
  RiSmartphoneLine,
  RiTabletLine,
  RiUserAddLine,
} from "@remixicon/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Key } from "react-aria-components";
import { ActionCard, ActionCardChange } from "@/components/ai/action-card";
import { AssistantMessage } from "@/components/ai/assistant-message";
import { ChatContainer, DateDivider } from "@/components/ai/chat-container";
import { CodeBlock } from "@/components/ai/code-block";
import { FollowUpSuggestions } from "@/components/ai/follow-up-suggestions";
import { PromptInput } from "@/components/ai/prompt-input";
import { Citation, SourceList } from "@/components/ai/source";
import { UserMessage } from "@/components/ai/user-message";
import { ActivityTimeline } from "@/components/application/activity-timeline/activity-timeline";
import { ChartCard } from "@/components/application/cards/chart-card";
import { ListCard } from "@/components/application/cards/list-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { NotificationCenter } from "@/components/application/notification-center/notification-center";
import {
  PipelineBoard,
  type PipelineDeal,
} from "@/components/application/pipeline-board/pipeline-board";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { NavItem, Sidebar } from "@/components/application/sidebar/sidebar";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { cx } from "@/utils/cx";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

const noop = () => {};
const NOW = new Date(2026, 11, 7, 17, 0);

/* ---------- Screens ---------- */

function ScreenHeader({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="text-heading-2-semibold text-text-primary">{title}</h3>
        <p className="text-body-3-regular text-text-secondary tabular-nums">
          {sub}
        </p>
      </div>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}

const DEALS: PipelineDeal[] = [
  {
    id: "1",
    company: "Kestrel Studio",
    name: "Team plan",
    value: 18000,
    owner: "Zara Khan",
    ownerAvatar: AVATAR_IMAGES[4],
    closeDate: "12 Jan",
    stage: "Qualified",
  },
  {
    id: "2",
    company: "Parcel Co.",
    name: "Expansion",
    value: 52000,
    owner: "Noah Okafor",
    ownerAvatar: AVATAR_IMAGES[2],
    closeDate: "30 Jan",
    stage: "Qualified",
  },
  {
    id: "3",
    company: "Halden Logistics",
    name: "Fleet rollout",
    value: 74000,
    owner: "Liam Patel",
    ownerAvatar: AVATAR_IMAGES[1],
    closeDate: "8 Jan",
    stage: "Proposal",
  },
  {
    id: "4",
    company: "Orbit Freight",
    name: "Annual contract",
    value: 61000,
    owner: "Leo Martin",
    ownerAvatar: AVATAR_IMAGES[5],
    closeDate: "19 Dec",
    stage: "Proposal",
  },
  {
    id: "5",
    company: "Northwind",
    name: "Platform renewal",
    value: 186000,
    owner: "Ava Chen",
    ownerAvatar: AVATAR_IMAGES[0],
    closeDate: "18 Dec",
    stage: "Negotiation",
  },
  {
    id: "6",
    company: "Brightline Health",
    name: "Clinic network",
    value: 240000,
    owner: "Mia Rossi",
    ownerAvatar: AVATAR_IMAGES[3],
    closeDate: "9 Jan",
    stage: "Won",
  },
];

function PipelineScreen() {
  const [deals, setDeals] = useState(DEALS);
  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader title="Pipeline" sub="6 open deals · $631,000">
        <SegmentedControl
          aria-label="Pipeline view"
          size="sm"
          defaultSelectedKey="board"
          items={[
            { id: "list", label: "List", icon: RiListUnordered },
            { id: "board", label: "Board", icon: RiKanbanView },
          ]}
        />
        <Button size="sm" leadingIcon={RiAddLine}>
          Add deal
        </Button>
      </ScreenHeader>
      <PipelineBoard
        stages={["Qualified", "Proposal", "Negotiation", "Won"]}
        deals={deals}
        onMove={(id, stage) =>
          setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage } : d)))
        }
      />
    </div>
  );
}

function DealScreen() {
  return (
    <div className="flex flex-col gap-4">
      {/* RecordHeader renders an h1; keep it out of the page outline */}
      <div inert aria-hidden>
        <RecordHeader headingLevel={2}
          name="Platform renewal"
          subtitle="Northwind Traders"
          owner="Ava Chen"
          ownerAvatar={AVATAR_IMAGES[0]}
          stage={{ label: "Negotiation", color: "brand" }}
          value="$186,000"
          fields={[
            { label: "Close date", value: "18 Dec 2026" },
            { label: "Probability", value: "60%" },
            { label: "Primary contact", value: "Grace Lin" },
            { label: "Source", value: "Renewal" },
          ]}
          actions={
            <>
              <Button variant="secondary" leadingIcon={RiMailLine}>
                Email
              </Button>
              <Button leadingIcon={RiPhoneLine}>Log call</Button>
            </>
          }
        />
      </div>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="rounded-large border border-border-subtle bg-surface-primary p-5">
          <ActivityTimeline
            now={NOW}
            activities={[
              {
                id: "a1",
                type: "call",
                title: "Call with Grace Lin",
                actor: "Ava Chen",
                at: new Date(2026, 11, 7, 11, 5),
                body: "Procurement wants a 3-year term for 8% off",
              },
              {
                id: "a2",
                type: "email",
                title: "Sent revised proposal",
                actor: "Ava Chen",
                at: new Date(2026, 11, 7, 9, 20),
              },
              {
                id: "a3",
                type: "stage",
                title: "Moved to Negotiation",
                actor: "Ava Chen",
                at: new Date(2026, 11, 4, 16, 40),
              },
            ]}
          />
        </div>
        <ActionCard
          type="update-deal"
          onApprove={noop}
          onEdit={noop}
          onDismiss={noop}
        >
          <ActionCardChange label="Close date" from="18 Dec" to="15 Jan" />
        </ActionCard>
      </div>
    </div>
  );
}

function InboxScreen() {
  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader title="Inbox" sub="3 unread" />
      <div className="grid items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <NotificationCenter
          onMarkAllRead={noop}
          className="w-full"
          items={[
            {
              id: "n1",
              type: "mention",
              actor: "Priya Shah",
              avatar: AVATAR_IMAGES[2],
              title: "Priya Shah mentioned you on Northwind renewal",
              body: "Can you confirm the 40-seat price before Thursday?",
              time: "12 min ago",
              unread: true,
              group: "Today",
            },
            {
              id: "n2",
              type: "assigned",
              title: "Deal assigned: Halden Logistics · $74,000",
              time: "1 h ago",
              unread: true,
              group: "Today",
            },
            {
              id: "n3",
              type: "reminder",
              title: "Follow up with Orbit Freight",
              body: "Proposal sent 5 days ago",
              time: "Yesterday",
              unread: false,
              group: "Earlier",
            },
          ]}
        />
        <ListCard
          title="Due today"
          viewAllHref="#"
          items={[
            {
              id: "1",
              title: "Call Grace Lin",
              meta: ["Northwind", "11:00"],
              icon: RiPhoneLine,
            },
            {
              id: "2",
              title: "Send revised proposal",
              meta: ["Lumen Retail", "13:30"],
              icon: RiMailLine,
            },
            {
              id: "3",
              title: "Pricing review",
              meta: ["Brightline Health", "15:00"],
              icon: RiCalendarLine,
            },
            {
              id: "4",
              title: "Intro to new buyer",
              meta: ["Parcel Co.", "16:30"],
              icon: RiUserAddLine,
            },
          ]}
        />
      </div>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader title="Reports" sub="Q4 2026 · all owners" />
      <div className="grid gap-4 @2xl:grid-cols-3">
        <MetricCard
          label="Closed revenue"
          value="$380,150"
          trend="12%"
          compareText="vs Q3"
          sparkline
        />
        <MetricCard
          label="Win rate"
          value="23.4%"
          trend="2%"
          compareText="vs Q3"
          sparkline
        />
        <MetricCard
          label="Sales cycle"
          value="38 days"
          tone="error"
          trend="4 days"
          compareText="vs Q3"
          sparkline
        />
      </div>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <ChartCard
          type="stacked-bar"
          title="Sales activity"
          value="1,198"
          unit="activities"
          dateRange="Dec 1 – Dec 7, 2026"
          series={[
            { key: "calls", label: "Calls" },
            { key: "emails", label: "Emails" },
            { key: "meetings", label: "Meetings" },
          ]}
          data={["Mon", "Tue", "Wed", "Thu", "Fri"].map((label, i) => ({
            label,
            calls: [100, 136, 130, 120, 210][i],
            emails: [76, 70, 46, 50, 36][i],
            meetings: [46, 26, 30, 30, 50][i],
          }))}
        />
        <ChartCard
          type="donut"
          title="Deals by source"
          value="362"
          unit="deals"
          data={[
            { label: "Inbound", value: 184 },
            { label: "Outbound", value: 112 },
            { label: "Partners", value: 66 },
          ]}
        />
      </div>
    </div>
  );
}

function ChatScreen() {
  return (
    <ChatContainer
      context="full-page"
      title="Assistant"
      onNewChat={noop}
      className="h-full"
      composer={
        <PromptInput
          value=""
          onChange={noop}
          onSubmit={noop}
          onAttach={noop}
          hint={null}
        />
      }
    >
      <DateDivider label="Today" />
      <UserMessage timestamp="10:41">Why is Northwind at risk?</UserMessage>
      <AssistantMessage
        actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}
      >
        <p>
          Northwind has had no reply in 9 days after the revised proposal
          <Citation index={1} />, and procurement asked for a 3-year term at 8%
          off
          <Citation index={2} />. Last renewal closed 2 weeks late.
        </p>
        <SourceList
          sources={[
            {
              title: "Revised proposal",
              meta: "Email · Nov 28",
              type: "email",
              href: "#",
            },
            {
              title: "Call with Grace Lin",
              meta: "Call · Dec 7",
              type: "call",
              href: "#",
            },
          ]}
        />
      </AssistantMessage>
      <FollowUpSuggestions
        onSelect={noop}
        suggestions={[
          { id: "a", question: "Draft a reply to Grace" },
          { id: "b", question: "What did we offer last year?" },
        ]}
      />
    </ChatContainer>
  );
}

/** [export, path under components/, registry item] per screen, shown in the Code panel. */
type Import = [string, string, string];
const SCREENS: {
  id: string;
  label: string;
  Screen: () => ReactNode;
  imports: Import[];
}[] = [
  {
    id: "pipeline",
    label: "Pipeline",
    Screen: PipelineScreen,
    imports: [
      [
        "PipelineBoard",
        "application/pipeline-board/pipeline-board",
        "pipeline-board",
      ],
      [
        "SegmentedControl",
        "base/segmented-control/segmented-control",
        "segmented-control",
      ],
      ["Button", "base/buttons/button", "button"],
    ],
  },
  {
    id: "deal",
    label: "Deal record",
    Screen: DealScreen,
    imports: [
      [
        "RecordHeader",
        "application/record-header/record-header",
        "record-header",
      ],
      [
        "ActivityTimeline",
        "application/activity-timeline/activity-timeline",
        "activity-timeline",
      ],
      ["ActionCard", "ai/action-card", "ai-action-card"],
    ],
  },
  {
    id: "inbox",
    label: "Inbox",
    Screen: InboxScreen,
    imports: [
      [
        "NotificationCenter",
        "application/notification-center/notification-center",
        "notification-center",
      ],
      ["ListCard", "application/cards/list-card", "list-card"],
    ],
  },
  {
    id: "reports",
    label: "Reports",
    Screen: ReportsScreen,
    imports: [
      ["MetricCard", "application/cards/metric-card", "metric-card"],
      ["ChartCard", "application/cards/chart-card", "chart-card"],
    ],
  },
  {
    id: "chat",
    label: "AI chat",
    Screen: ChatScreen,
    imports: [
      ["ChatContainer", "ai/chat-container", "chat-container"],
      ["AssistantMessage", "ai/assistant-message", "assistant-message"],
      ["SourceList", "ai/source", "source"],
      ["PromptInput", "ai/prompt-input", "prompt-input"],
    ],
  },
];

function snippet(imports: Import[]) {
  return (
    "// npx shadcn@latest add " +
    imports.map(([, , item]) => `@sameer/${item}`).join(" ") +
    "\n\n" +
    imports
      .map(
        ([name, path]) => `import { ${name} }\n  from "@/components/${path}";`,
      )
      .join("\n")
  );
}

const WIDTHS: Record<string, number> = {
  desktop: 1152,
  tablet: 768,
  mobile: 392,
};

/**
 * Renders the frame at the chosen device's real width and scales it down when the page is narrower, so the three
 * widths still differ on a phone (the screens respond to the frame through container queries). Desktop fills a
 * wider page.
 */
function useDeviceFrame(device: string) {
  const outer = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ avail: 0, h: 0 });
  useEffect(() => {
    const ro = new ResizeObserver(() =>
      setBox({
        avail: outer.current?.clientWidth ?? 0,
        h: frame.current?.offsetHeight ?? 0,
      }),
    );
    if (outer.current) ro.observe(outer.current);
    if (frame.current) ro.observe(frame.current);
    return () => ro.disconnect();
  }, []);
  const native = WIDTHS[device];
  const width = device === "desktop" ? Math.max(box.avail, native) : native;
  const scale = box.avail ? Math.min(1, box.avail / width) : 1;
  return {
    outer,
    frame,
    outerStyle: box.avail ? { height: box.h * scale } : undefined,
    frameStyle: box.avail
      ? {
          width,
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: "top left",
          marginInlineStart: (box.avail - width * scale) / 2,
        }
      : undefined,
  };
}

/** Full CRM screens composed from the components, in a frame you can switch between desktop, tablet and phone widths. */
export function ScreensSection() {
  const [device, setDevice] = useState<Key>("desktop");
  const [tab, setTab] = useState<Key>("pipeline");
  const current = SCREENS.find((s) => s.id === tab) ?? SCREENS[0];
  const fit = useDeviceFrame(String(device));

  return (
    <section aria-labelledby="screens-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="screens-title"
          above={
            <span className="inline-flex h-8 items-center rounded-full border border-border-subtle bg-surface-raised px-3 text-label-2-medium text-text-secondary shadow-white-1">
              Composed screens
            </span>
          }
          title="Screens built from these components"
          actions={
            <a href="/components" className={linkButton.primary}>
              Browse components
            </a>
          }
        >
          A pipeline, a deal record, an inbox, reports and the assistant.
          Nothing here is a mock-up: every part is a component you can install.
        </SectionIntro>
        <div className="mt-10 flex justify-center">
          <SegmentedControl
            aria-label="Frame width"
            selectedKey={device}
            onSelectionChange={setDevice}
            items={[
              { id: "desktop", label: "Desktop", icon: RiComputerLine },
              { id: "tablet", label: "Tablet", icon: RiTabletLine },
              { id: "mobile", label: "Mobile", icon: RiSmartphoneLine },
            ]}
          />
        </div>

        <div ref={fit.outer} style={fit.outerStyle} className="mt-6">
          <div
            ref={fit.frame}
            style={fit.frameStyle}
            className="rounded-3xl border border-border-subtle bg-surface-raised p-2 shadow-white-1"
          >
            <Tabs
              selectedKey={tab}
              onSelectionChange={setTab}
              className="gap-2"
            >
              <div className="overflow-x-auto px-2 pt-1">
                <TabList aria-label="Screens">
                  {SCREENS.map((s) => (
                    <Tab key={s.id} id={s.id}>
                      {s.label}
                    </Tab>
                  ))}
                </TabList>
              </div>
              <div className="@container flex h-150 gap-2 overflow-hidden rounded-2xl bg-surface-secondary dark:bg-surface-primary p-2">
                <div inert aria-hidden className="hidden @3xl:block">
                  <Sidebar collapsed className="h-full rounded-large">
                    <NavItem
                      label="Dashboard"
                      icon={RiDashboardLine}
                      isSelected={tab === "reports"}
                    />
                    <NavItem
                      label="Pipeline"
                      icon={RiKanbanView}
                      isSelected={tab === "pipeline"}
                    />
                    <NavItem
                      label="Deals"
                      icon={RiBriefcase4Line}
                      isSelected={tab === "deal"}
                    />
                    <NavItem label="Contacts" icon={RiContactsBook2Line} />
                    <NavItem
                      label="Inbox"
                      icon={RiMailLine}
                      isSelected={tab === "inbox"}
                    />
                    <NavItem label="Reports" icon={RiBarChartLine} />
                  </Sidebar>
                </div>
                {SCREENS.map(({ id, Screen }) => (
                  <TabPanel
                    key={id}
                    id={id}
                    className="min-w-0 flex-1 overflow-auto rounded-large bg-surface-primary p-4 @3xl:p-6"
                  >
                    <Screen />
                  </TabPanel>
                ))}
                <aside
                  aria-label="Code"
                  className="hidden w-80 shrink-0 flex-col gap-2 overflow-auto rounded-large bg-surface-primary p-3 @5xl:flex"
                >
                  <p className="px-1 text-label-2-medium text-text-secondary">
                    Code
                  </p>
                  <CodeBlock
                    language="tsx"
                    code={snippet(current.imports)}
                    className="[&_pre]:text-code-2-regular [&_pre]:break-all [&_pre]:whitespace-pre-wrap"
                  />
                </aside>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
