"use client";

import { useRef, useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria";
import {
  RiAddLine,
  RiArchiveLine,
  RiArrowLeftLine,
  RiFileTextLine,
  RiFilter3Line,
  RiInformationLine,
  RiMailLine,
  RiRefreshLine,
  RiSearchLine,
  RiSendPlaneLine,
  RiStackLine,
} from "@remixicon/react";
import { UserMessage } from "@/components/ai/user-message";
import { Alert } from "@/components/base/alert/alert";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { BottomSheetContent } from "@/components/base/bottom-sheet/bottom-sheet";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { DrawerContent } from "@/components/base/drawer/drawer";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { Input } from "@/components/base/input/input";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { ModalContent } from "@/components/base/modal/modal";
import { Popover } from "@/components/base/popover/popover";
import { Progress } from "@/components/base/progress/progress";
import { SkeletonRow, SkeletonText } from "@/components/base/skeleton/skeleton";
import { Spinner } from "@/components/base/spinner/spinner";
import { Tab, TabList, Tabs } from "@/components/base/tabs/tabs";
import { Toast } from "@/components/base/toast/toast";
import { Tooltip } from "@/components/base/tooltip/tooltip";
import { PageHeader } from "@/components/application/page-header/page-header";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

const noop = () => {};

type Deal = { name: string; company: string; owner: string; stage: string; color: BadgeColor; value: string };
const DEALS: Deal[] = [
  { name: "Northwind renewal", company: "Northwind Traders", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$48,000" },
  { name: "Acme Corp expansion", company: "Acme Corp", owner: "Jordan Lee", stage: "Negotiation", color: "warning", value: "$126,500" },
  { name: "Globex onboarding", company: "Globex", owner: "Priya Shah", stage: "Qualified", color: "neutral", value: "$32,000" },
  { name: "Initech platform", company: "Initech", owner: "Maya Chen", stage: "Closed won", color: "success", value: "$84,200" },
  { name: "Umbrella pilot", company: "Umbrella Health", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$18,750" },
];

function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("relative flex min-h-75 min-w-fit flex-col overflow-hidden bg-surface-primary", className)}>{children}</div>;
}

/** Overlays that normally portal to <body> render into this frame instead, so they stay inside the screen. */
function InFrame({ children, className, inert }: { children: ReactNode; className?: string; inert?: boolean }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setEl} inert={inert} className={cx("relative min-w-fit overflow-hidden bg-surface-primary", className)}>
      {el && <UNSAFE_PortalProvider getContainer={() => el}>{children}</UNSAFE_PortalProvider>}
    </div>
  );
}

function Scrim() {
  return <div aria-hidden className="absolute inset-0 bg-surface-scrim" />;
}

function DealRow({ deal, trailing }: { deal: Deal; trailing?: ReactNode }) {
  return (
    <div className="flex h-12 items-center gap-3 border-b border-border-subtle px-4 last:border-b-0">
      <Avatar name={deal.company} size="sm" decorative />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-label-2-medium text-text-primary">{deal.name}</span>
        <span className="truncate text-caption-1-medium text-text-tertiary">{deal.company}</span>
      </div>
      <span className="w-32 truncate text-body-3-regular text-text-secondary">{deal.owner}</span>
      <span className="w-28">
        <Badge size="sm" color={deal.color} dot>
          {deal.stage}
        </Badge>
      </span>
      <span className="w-24 text-end text-label-2-medium text-text-primary tabular-nums">{deal.value}</span>
      {trailing}
    </div>
  );
}

function DealTable({ deals = DEALS, className }: { deals?: Deal[]; className?: string }) {
  return (
    <div className={cx("min-w-fit overflow-hidden rounded-large border border-border-subtle bg-surface-raised", className)}>
      {deals.map((d) => (
        <DealRow key={d.name} deal={d} />
      ))}
    </div>
  );
}

function DealsPage({ children, actions }: { children?: ReactNode; actions?: ReactNode }) {
  return (
    <>
      <PageHeader headingLevel={2} heading="Deals" subheading="42 open deals · $1,284,000 in pipeline" actions={actions} className="px-2" />
      <div className="flex flex-col gap-4 px-6 pb-6">
        {children}
        <DealTable deals={DEALS.slice(0, 4)} />
      </div>
    </>
  );
}

function Metric({ label, value, trailing }: { label: string; value: string; trailing?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-large border border-border-subtle bg-surface-raised p-4">
      <span className="flex items-center gap-1 text-label-2-medium text-text-secondary">
        {label}
        {trailing}
      </span>
      <span className="text-heading-2-semibold text-text-primary tabular-nums">{value}</span>
    </div>
  );
}

function PopoverScreen() {
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    // inert: the open dialog takes focus on mount, which would pull the docs page down on load.
    <InFrame inert>
      <div className="flex flex-col gap-4 p-6">
        <span className="text-heading-4-semibold text-text-primary">Open deals</span>
        <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-raised">
          {DEALS.slice(0, 4).map((d, i) => (
            <DealRow
              key={d.name}
              deal={d}
              trailing={
                <Button ref={i === 0 ? trigger : undefined} variant="ghost" size="sm" leadingIcon={RiFileTextLine}>
                  Notes
                </Button>
              }
            />
          ))}
        </div>
      </div>
      <Popover triggerRef={trigger} isOpen isNonModal placement="bottom end" aria-label="Deal notes">
        <div className="flex flex-col gap-2">
          <span className="text-label-2-medium text-text-primary">Next step</span>
          <span className="text-body-3-regular text-text-secondary">
            Send the revised quote before Friday. Last contacted 3 days ago by Grace Lin.
          </span>
        </div>
      </Popover>
    </InFrame>
  );
}

export const USAGE: UsageRegistry = {
  "overlays-feedback-modal": {
    screen: (
      <Screen className="h-110">
        <DealsPage actions={<Button leadingIcon={RiAddLine}>New deal</Button>} />
        <Scrim />
        <div className="absolute inset-0 flex items-center justify-center">
          <ModalContent
            type="confirmation"
            icon
            title="Delete Acme Corp expansion?"
            cancelLabel="Cancel"
            confirmLabel="Delete"
            confirmVariant="destructive"
          >
            The deal and its 6 activities will be removed. This can&apos;t be undone.
          </ModalContent>
        </div>
      </Screen>
    ),
    caption: "Deleting a deal stops everything until the person confirms or cancels",
    use: [
      "Confirming a destructive or irreversible action, like deleting a deal",
      "A decision the person must make before continuing",
      "Short forms of 1–3 fields that block the flow, like naming a new pipeline",
    ],
    avoid: [
      "Editing a record while the page stays useful — use a drawer",
      "Confirming that something worked — use a toast",
      "Extra detail on hover or click that needs no answer — use a popover",
    ],
  },

  "overlays-feedback-drawer": {
    screen: (
      <Screen className="h-120">
        <DealsPage />
        <Scrim />
        <div className="absolute inset-y-0 end-0 shadow-white-4">
          <DrawerContent
            title="Edit contact"
            footer={
              <>
                <Button variant="secondary">Cancel</Button>
                <Button>Save</Button>
              </>
            }
          >
            <Input label="Name" defaultValue="Grace Lin" />
            <Input label="Email" defaultValue="grace.lin@northwind.com" leadingIcon={RiMailLine} />
            <Input label="Company" defaultValue="Northwind Traders" />
          </DrawerContent>
        </div>
      </Screen>
    ),
    caption: "Editing a contact from the deals list; the list stays in view behind the scrim",
    use: [
      "Editing or creating a record without leaving the list",
      "Previewing a row's details while keeping your place",
      "Filter panels with many fields",
    ],
    avoid: [
      "A yes/no decision — use a modal",
      "Short anchored detail — use a popover",
      "The same task on phones — use a bottom sheet",
    ],
  },

  "overlays-feedback-bottom-sheet": {
    screen: (
      <Screen className="h-120 items-center justify-center bg-surface-secondary">
        <div className="relative flex h-110 w-[375px] flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
          <div className="flex items-center gap-2 border-b border-border-subtle px-3 py-3">
            <IconButton icon={RiArrowLeftLine} label="Back" />
            <span className="text-label-1-medium text-text-primary">Acme Corp expansion</span>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <span className="text-heading-2-semibold text-text-primary tabular-nums">$126,500</span>
            <Badge size="sm" color="warning" dot>
              Negotiation
            </Badge>
            <span className="text-body-2-regular text-text-secondary">Owner Jordan Lee · closes Dec 18</span>
          </div>
          <Scrim />
          <div className="absolute inset-x-0 bottom-0">
            <BottomSheetContent
              title="Move deal"
              description="Choose the next stage for Acme Corp expansion"
              actions={
                <>
                  <Button size="lg">Closed won</Button>
                  <Button size="lg" variant="secondary">
                    Closed lost
                  </Button>
                  <Button size="lg" variant="ghost">
                    Cancel
                  </Button>
                </>
              }
            />
          </div>
        </div>
      </Screen>
    ),
    caption: "On a phone, choices rise from the bottom edge within thumb reach",
    use: [
      "Phone versions of modal and drawer tasks",
      "Choosing one of up to three actions on mobile, like moving a deal",
      "Quick logging on the go: a call, a note",
    ],
    avoid: [
      "Desktop and tablet layouts — use a modal or drawer",
      "Long forms that need scrolling — use a full-screen page",
      "Brief confirmation of a finished action — use a toast",
    ],
  },

  "overlays-feedback-popover": {
    screen: <PopoverScreen />,
    caption: "Deal notes open next to their row and close on any outside click",
    use: [
      "Short, anchored detail the person asked for: notes, a contact card, a quick filter",
      "Light content with a link or button inside, unlike a tooltip",
      "Keeping the page fully usable while it's open",
    ],
    avoid: [
      "A list of actions — use a menu",
      "One line of help on hover — use a tooltip",
      "Anything that needs a decision before continuing — use a modal",
    ],
  },

  "overlays-feedback-tooltip": {
    screen: (
      <InFrame>
        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <span className="text-heading-4-semibold text-text-primary">Q4 pipeline</span>
            <div className="flex gap-1">
              <IconButton icon={RiFilter3Line} label="Filter" />
              <IconButton icon={RiRefreshLine} label="Refresh" />
              <IconButton icon={RiArchiveLine} label="Archive" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Metric label="Open pipeline" value="$1,284,000" />
            <Metric
              label="Weighted forecast"
              value="$612,400"
              trailing={
                <Tooltip isOpen placement="top" content="Deals in Proposal and later, multiplied by their stage probability">
                  <IconButton icon={RiInformationLine} label="About weighted forecast" size="sm" />
                </Tooltip>
              }
            />
            <Metric label="Won this quarter" value="$412,000" />
          </div>
          <DealTable deals={DEALS.slice(0, 2)} />
        </div>
      </InFrame>
    ),
    caption: "A one-line definition on hover or focus; the figure itself never hides inside it",
    use: [
      "Naming icon-only buttons on hover and focus",
      "A short definition of a metric or field",
      "Showing the full text of a truncated label",
    ],
    avoid: [
      "Anything the person must read or act on — put it on the page",
      "Content with links or buttons — use a popover",
      "Validation errors — use helper text",
    ],
  },

  "overlays-feedback-toast": {
    screen: (
      <Screen className="h-110">
        <DealsPage actions={<Button leadingIcon={RiAddLine}>New deal</Button>} />
        <Toast
          type="success"
          title="Deal saved"
          message="Acme Corp expansion moved to Negotiation"
          action={{ label: "Undo", onPress: noop }}
          onClose={noop}
          className="absolute end-6 bottom-6"
        />
      </Screen>
    ),
    caption: "Confirmation of a finished action at the bottom-end corner, with a way to undo",
    use: [
      "Confirming a finished action: saved, moved, sent",
      "Offering a short undo after a reversible change",
      "Background jobs that finished while the person did something else",
    ],
    avoid: [
      "Problems that persist and need fixing — use an alert banner",
      "Anything the person must answer — use a modal",
      "Errors on one field — use helper text",
    ],
  },

  "overlays-feedback-alert-banner": {
    screen: (
      <Screen>
        <DealsPage actions={<Button leadingIcon={RiAddLine}>New deal</Button>}>
          <Alert tone="warning" title="Deals going stale" onClose={noop}>
            8 deals in Proposal have had no activity for 14 days
          </Alert>
        </DealsPage>
      </Screen>
    ),
    caption: "A persistent warning about this list, placed above the content it describes",
    use: [
      "A condition that stays true until fixed: failed payment, stale deals, sync paused",
      "Context for the content right below it",
      "Read-only notices, like a closed deal that can't be edited",
    ],
    avoid: [
      "A one-off confirmation — use a toast",
      "A status that needs a next step and stands alone on a dashboard — use an alert card",
      "Product news across the whole app — use the announcement variant",
    ],
  },

  "overlays-feedback-alert-card": {
    screen: (
      <Screen className="gap-4 p-6">
        <span className="text-heading-4-semibold text-text-primary">Dashboard</span>
        <div className="grid grid-cols-[1fr_1fr_340px] gap-4">
          <Metric label="Open pipeline" value="$1,284,000" />
          <Metric label="Won this quarter" value="$412,000" />
          <Alert variant="card" tone="warning" title="Quota at risk" link={{ label: "Review deals", href: "#" }} className="row-span-2 w-auto">
            Jordan Lee is at 46% of quota with 3 weeks left in Q4
          </Alert>
          <Metric label="Deals closing this month" value="18" />
          <Metric label="Average deal size" value="$30,600" />
        </div>
      </Screen>
    ),
    caption: "A dashboard status with its next step, set apart from the metrics around it",
    use: [
      "A status worth acting on, shown with its next step",
      "Dashboards and overview pages, next to the metrics it explains",
      "Grouping several independent statuses in a column",
    ],
    avoid: [
      "Context for one list or form — use an alert banner",
      "A record whose main point is its status — use a status card",
      "Confirming an action just taken — use a toast",
    ],
  },

  "overlays-feedback-progress": {
    screen: (
      <Screen className="items-center justify-center bg-surface-secondary p-6">
        <div className="flex w-120 flex-col gap-5 rounded-large border border-border-subtle bg-surface-raised p-5">
          <div className="flex flex-col gap-1">
            <span className="text-heading-4-semibold text-text-primary">Importing contacts</span>
            <span className="text-body-3-regular text-text-secondary tabular-nums">1,248 of 2,400 rows from contacts.csv</span>
          </div>
          <Progress value={52} aria-label="Importing contacts.csv" />
          <div className="flex flex-col gap-1 text-body-3-regular text-text-secondary tabular-nums">
            <span>1,231 contacts created · 17 merged with existing</span>
            <span>About 2 minutes left. You can leave this page; we&apos;ll notify you when it&apos;s done</span>
          </div>
          <Button variant="secondary" className="w-fit">
            Run in background
          </Button>
        </div>
      </Screen>
    ),
    caption: "An import with a known row count shows how far along it is",
    use: [
      "Imports, exports and uploads with a measurable size",
      "Multi-step jobs where the count of steps is known",
      "Long tasks where people decide whether to wait",
    ],
    avoid: [
      "Waits of unknown length — use a spinner",
      "Loading a page whose layout is known — use skeletons",
      "Quota or goal attainment — use a metric with a chart, not a loading bar",
    ],
  },

  "overlays-feedback-spinner": {
    screen: (
      <Screen className="gap-4 p-6">
        <div className="flex items-center justify-between">
          <span className="text-heading-4-semibold text-text-primary">Inbox sync</span>
          <span className="flex items-center gap-2 text-body-3-regular text-text-secondary">
            <Spinner label={null} />
            Syncing Gmail
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex h-50 flex-col items-center justify-center gap-3 rounded-large border border-border-subtle bg-surface-raised">
            <Spinner size="md" label="Loading forecast" />
            <span className="text-body-3-regular text-text-secondary">Calculating Q4 forecast</span>
          </div>
          <div className="flex h-50 flex-col justify-between rounded-large border border-border-subtle bg-surface-raised p-4">
            <span className="text-label-2-medium text-text-secondary">Emails logged this week</span>
            <span className="text-heading-1-semibold text-text-primary tabular-nums">1,284</span>
            <Button variant="secondary" isLoading className="w-fit">
              Refresh
            </Button>
          </div>
        </div>
      </Screen>
    ),
    caption: "Work of unknown length: a sync in the header, a forecast card and a busy button",
    use: [
      "Waits of unknown length, like syncing or calculating",
      "A busy button after it's pressed",
      "A small region refreshing while the rest of the page works",
    ],
    avoid: [
      "A job with a known size — use progress",
      "First load of a page with a known layout — use skeletons",
      "The assistant composing a reply — use loading dots",
    ],
  },

  "overlays-feedback-loading-dots": {
    screen: (
      <Screen className="items-center bg-surface-secondary p-6">
        <div className="flex h-full w-150 flex-col gap-4 rounded-large border border-border-subtle bg-surface-raised p-5">
          <span className="text-label-1-medium text-text-primary">Assistant</span>
          <UserMessage>Which Q4 deals over $40,000 have had no activity this month?</UserMessage>
          <div className="flex w-fit items-center rounded-large bg-surface-secondary px-4 py-3">
            <LoadingDots label="Assistant is typing" />
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-2 rounded-default border border-border-default bg-surface-primary px-3 py-2">
            <span className="flex-1 text-body-2-regular text-text-tertiary">Ask about your deals</span>
            <IconButton icon={RiSendPlaneLine} label="Send" size="sm" isDisabled />
          </div>
        </div>
      </Screen>
    ),
    caption: "The assistant is composing a reply; the dots sit where the answer will appear",
    use: [
      "A chat reply that is being written",
      "Someone typing in a shared comment thread",
      "A tiny inline wait where a spinner would feel heavy",
    ],
    avoid: [
      "Loading a page or a card — use a skeleton or spinner",
      "A busy button — use the button's loading state",
      "Reasoning steps of the assistant — use the thinking or reasoning status",
    ],
  },

  "overlays-feedback-skeleton": {
    screen: (
      <Screen className="flex-row gap-6 p-6">
        <div className="flex w-75 flex-col gap-4">
          <span className="text-heading-4-semibold text-text-primary">Contacts</span>
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonRow key={i} avatarSize="md" label="Loading contacts" />
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <RecordHeader headingLevel={2} name="" owner="" isLoading />
          <SkeletonText lines={3} label="Loading activity" />
        </div>
      </Screen>
    ),
    caption: "The contact list and record header hold their final shape while data loads",
    use: [
      "First load of lists, records and dashboards whose layout is known",
      "Keeping the layout still so nothing jumps when data arrives",
      "Rows in a list or timeline that load in together",
    ],
    avoid: [
      "Waits of unknown shape or length — use a spinner",
      "Jobs with a known size — use progress",
      "Refreshing data already on screen — keep the old data and show a small spinner",
    ],
  },

  "overlays-feedback-empty-state": {
    screen: (
      <Screen className="h-100">
        <PageHeader headingLevel={2}
          heading="Deals"
          subheading="Enterprise pipeline"
          actions={
            <Button variant="secondary" leadingIcon={RiSearchLine}>
              Search
            </Button>
          }
          className="px-2"
        />
        <div className="flex flex-1 flex-col gap-4 px-6 pb-6">
          <Tabs defaultSelectedKey="negotiation">
            <TabList aria-label="Stages" className="border-b border-border-subtle">
              <Tab id="qualified">Qualified</Tab>
              <Tab id="proposal">Proposal</Tab>
              <Tab id="negotiation">Negotiation</Tab>
              <Tab id="won">Closed won</Tab>
            </TabList>
          </Tabs>
          <div className="flex flex-1 items-center justify-center rounded-large border border-border-subtle bg-surface-raised">
            <EmptyState
              icon={RiStackLine}
              title="No deals in Negotiation"
              description="Move a deal here from Proposal, or create one"
              action={<Button leadingIcon={RiAddLine}>Create deal</Button>}
            />
          </div>
        </div>
      </Screen>
    ),
    caption: "An empty stage says why it's empty and offers the next step in place of the list",
    use: [
      "A list or board column with nothing in it yet, plus the action that fills it",
      "Search and filters that match nothing, with a hint to widen them",
      "Load failures and missing access, using the error and no-access variants",
    ],
    avoid: [
      "Content that is still loading — use skeletons",
      "A temporary problem with data on screen — use an alert banner",
      "Decorating a section that has data — just show the data",
    ],
  },
};
