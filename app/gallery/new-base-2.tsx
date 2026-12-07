"use client";

import { useState, type ReactNode } from "react";
import { Time } from "@internationalized/date";
import {
  RiArrowRightSLine,
  RiCalendarLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
  RiFolder3Line,
  RiKanbanView,
  RiLinksLine,
  RiListUnordered,
  RiMapPin2Line,
  RiPencilLine,
  RiTableLine,
  RiUserAddLine,
} from "@remixicon/react";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { MenuItem } from "@/components/base/menu/menu";
import { ContextMenu } from "@/components/base/menu/context-menu";
import { DropdownSeparator } from "@/components/base/dropdown/dropdown";
import { StatusDot } from "@/components/base/status-dot/status-dot";
import { Avatar } from "@/components/base/avatar/avatar";
import { TimeField, TimeSelect } from "@/components/base/date-picker/date-picker";
import { Tree, type TreeNode } from "@/components/base/tree/tree";
import { Alert } from "@/components/base/alert/alert";
import { cx } from "@/utils/cx";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Demo({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <span className="text-label-3-medium text-text-secondary">{label}</span>
      {children}
    </div>
  );
}

const VIEWS = [
  { id: "list", label: "List", icon: RiListUnordered },
  { id: "board", label: "Board", icon: RiKanbanView },
  { id: "calendar", label: "Calendar", icon: RiCalendarLine },
];

const ROWS = [
  { name: "Northwind renewal", company: "Northwind Traders", stage: "Proposal", value: "$48,000" },
  { name: "Acme platform expansion", company: "Acme Corp", stage: "Negotiation", value: "$126,500" },
  { name: "Globex pilot", company: "Globex", stage: "Qualified", value: "$18,200" },
  { name: "Initech annual", company: "Initech", stage: "Lead", value: "$9,600" },
];

const PEOPLE = [
  { name: "Priya Shah", presence: "online" },
  { name: "Marcus Lee", presence: "away" },
  { name: "Elena Ruiz", presence: "busy" },
  { name: "Tom Becker", presence: "offline" },
] as const;

const STAGES = [
  { label: "Lead", tone: "neutral", count: 42 },
  { label: "Qualified", tone: "info", count: 28 },
  { label: "Negotiation", tone: "warning", count: 9 },
  { label: "Won", tone: "success", count: 23 },
  { label: "Lost", tone: "error", count: 6 },
] as const;

const TERRITORIES: TreeNode[] = [
  {
    id: "emea",
    label: "EMEA",
    icon: RiFolder3Line,
    count: 412,
    children: [
      {
        id: "uki",
        label: "UK & Ireland",
        icon: RiFolder3Line,
        count: 138,
        children: [
          { id: "london", label: "London accounts", icon: RiMapPin2Line, count: 64 },
          { id: "manchester", label: "Manchester accounts", icon: RiMapPin2Line, count: 31 },
          { id: "dublin", label: "Dublin accounts", icon: RiMapPin2Line, count: 43 },
        ],
      },
      { id: "dach", label: "DACH", icon: RiFolder3Line, count: 121, children: [{ id: "berlin", label: "Berlin accounts", icon: RiMapPin2Line, count: 52 }] },
      { id: "nordics", label: "Nordics", icon: RiMapPin2Line, count: 74, isDisabled: true },
    ],
  },
  { id: "na", label: "North America", icon: RiFolder3Line, count: 1586, children: [{ id: "east", label: "US East", icon: RiMapPin2Line, count: 1240 }] },
  { id: "apac", label: "APAC", icon: RiFolder3Line, count: 197, children: [{ id: "anz", label: "ANZ", icon: RiMapPin2Line, count: 88 }] },
];

const PIPELINES: TreeNode[] = [
  { id: "new", label: "New business", children: [{ id: "smb", label: "SMB" }, { id: "mid", label: "Mid-market" }] },
  { id: "renewals", label: "Renewals" },
];

function ContextMenuDemo() {
  const [active, setActive] = useState<string | null>(null);
  const [last, setLast] = useState<string>();
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-2">
      <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
        <div className="grid grid-cols-[1fr_140px_110px] border-b border-border-subtle px-4 py-2 text-label-3-medium text-text-secondary">
          <span>Deal</span>
          <span>Stage</span>
          <span className="text-end">Value</span>
        </div>
        {ROWS.map((r, i) => (
          <ContextMenu
            key={r.name}
            aria-label={`Actions for ${r.name}`}
            onOpenChange={(open) => setActive(open ? r.name : null)}
            onAction={(key) => setLast(`${String(key)} · ${r.name}`)}
            menu={
              <>
                <MenuItem id="open" leadingIcon={RiExternalLinkLine} shortcut="↵">Open deal</MenuItem>
                <MenuItem id="edit" leadingIcon={RiPencilLine} shortcut="E">Edit</MenuItem>
                <MenuItem id="move" leadingIcon={RiKanbanView} trailingIcon={RiArrowRightSLine}>Move to stage</MenuItem>
                <MenuItem id="assign" leadingIcon={RiUserAddLine} shortcut="A">Assign owner</MenuItem>
                <MenuItem id="copy" leadingIcon={RiLinksLine} shortcut="⌘L">Copy link</MenuItem>
                <DropdownSeparator />
                <MenuItem id="delete" leadingIcon={RiDeleteBinLine} shortcut="⌫" isDestructive>Delete</MenuItem>
              </>
            }
          >
            <div
              tabIndex={0}
              className={cx(
                "grid grid-cols-[1fr_140px_110px] items-center px-4 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
                i < ROWS.length - 1 && "border-b border-border-subtle",
                active === r.name ? "bg-surface-primary-selected" : "hover:bg-surface-primary-hover",
              )}
            >
              <span className="flex flex-col">
                <span className="text-body-2-medium text-text-primary">{r.name}</span>
                <span className="text-body-3-regular text-text-secondary">{r.company}</span>
              </span>
              <span className="text-body-2-regular text-text-secondary">{r.stage}</span>
              <span className="text-end text-body-2-medium text-text-primary tabular-nums">{r.value}</span>
            </div>
          </ContextMenu>
        ))}
      </div>
      <p className="text-body-3-regular text-text-secondary">
        Right-click a row, or focus it and press Shift+F10. {last && <span className="text-text-primary">Last action: {last}</span>}
      </p>
    </div>
  );
}

function AnnouncementDemo() {
  const [shown, setShown] = useState(true);
  return (
    <div className="flex w-full max-w-[720px] flex-col gap-4">
      <div className="overflow-hidden rounded-large border border-border-subtle">
        {shown ? (
          <Alert variant="announcement" tone="brand" link={{ label: "See what's new", href: "#" }} onClose={() => setShown(false)}>
            Pipeline reports are now in Reports
          </Alert>
        ) : (
          <button type="button" onClick={() => setShown(true)} className="w-full cursor-pointer py-2 text-caption-1-medium text-text-tertiary">
            Dismissed. Show again
          </button>
        )}
        <div className="h-12 border-b border-border-subtle bg-surface-primary" />
        <div className="h-10 bg-surface-secondary" />
      </div>
      <Alert variant="announcement" tone="info" link={{ label: "Read the notes", href: "#" }} onClose={() => {}}>
        Scheduled maintenance on Sunday, 02:00 to 03:00 UTC
      </Alert>
      <Alert variant="announcement" tone="warning" link={{ label: "Reconnect", onPress: () => {} }} onClose={() => {}}>
        Gmail sync paused
      </Alert>
      <Alert variant="announcement" tone="warning" title="Trial ends in 3 days">
        Add a payment method to keep your pipeline data
      </Alert>
    </div>
  );
}

export function NewBase2Gallery() {
  const [view, setView] = useState<string>("board");
  return (
    <div className="flex flex-col gap-12">
      <Section title="Segmented control">
        <div className="flex flex-wrap items-end gap-8">
          <Demo label="Small">
            <SegmentedControl aria-label="Deal view" size="sm" items={VIEWS} selectedKey={view} onSelectionChange={(k) => setView(String(k))} />
          </Demo>
          <Demo label="Default">
            <SegmentedControl aria-label="Deal view" items={VIEWS} selectedKey={view} onSelectionChange={(k) => setView(String(k))} />
          </Demo>
          <Demo label="Text only">
            <SegmentedControl aria-label="Period" defaultSelectedKey="month" items={[{ id: "week", label: "Week" }, { id: "month", label: "Month" }, { id: "quarter", label: "Quarter" }]} />
          </Demo>
          <Demo label="Icon only">
            <SegmentedControl
              aria-label="Layout"
              defaultSelectedKey="table"
              items={[
                { id: "table", label: "Table", icon: RiTableLine, iconOnly: true },
                { id: "board", label: "Board", icon: RiKanbanView, iconOnly: true },
                { id: "calendar", label: "Calendar", icon: RiCalendarLine, iconOnly: true, isDisabled: true },
              ]}
            />
          </Demo>
          <Demo label="Disabled">
            <SegmentedControl aria-label="Deal view" items={VIEWS} defaultSelectedKey="list" isDisabled />
          </Demo>
        </div>
        <div className="flex w-full max-w-[420px] items-center justify-between rounded-large border border-border-subtle bg-surface-primary px-4 py-3">
          <span className="text-body-1-semibold text-text-primary">Open deals</span>
          <SegmentedControl aria-label="Deal view" size="sm" items={VIEWS} selectedKey={view} onSelectionChange={(k) => setView(String(k))} />
        </div>
      </Section>

      <Section title="Context menu">
        <ContextMenuDemo />
      </Section>

      <Section title="Status dot and presence">
        <div className="flex flex-wrap items-start gap-10">
          <Demo label="Presence on avatars">
            <div className="flex items-end gap-5">
              {PEOPLE.map((p) => (
                <div key={p.name} className="flex flex-col items-center gap-1.5">
                  <Avatar name={p.name} size="lg" presence={p.presence} />
                  <StatusDot status={p.presence} label={p.presence[0].toUpperCase() + p.presence.slice(1)} />
                </div>
              ))}
            </div>
          </Demo>
          <Demo label="Sizes">
            <div className="flex items-end gap-3">
              <Avatar name="Priya Shah" size="xs" presence="online" />
              <Avatar name="Priya Shah" size="sm" presence="online" />
              <Avatar name="Priya Shah" size="md" presence="online" />
              <Avatar name="Priya Shah" size="lg" presence="online" />
              <Avatar name="Priya Shah" size="xl" presence="online" />
            </div>
          </Demo>
          <Demo label="Square, for companies">
            <div className="flex items-end gap-3">
              <Avatar name="Northwind Traders" size="sm" shape="square" />
              <Avatar name="Acme Corp" size="md" shape="square" />
              <Avatar name="Globex" size="lg" shape="square" />
              <Avatar name="Initech" size="xl" shape="square" />
            </div>
          </Demo>
          <Demo label="Tone dots in a list" className="w-60">
            <ul className="flex flex-col rounded-large border border-border-subtle bg-surface-primary py-1">
              {STAGES.map((s) => (
                <li key={s.label} className="flex items-center gap-2.5 px-3 py-2">
                  <StatusDot tone={s.tone} />
                  <span className="flex-1 text-body-2-regular text-text-primary">{s.label}</span>
                  <span className="text-body-3-regular text-text-secondary tabular-nums">{s.count}</span>
                </li>
              ))}
            </ul>
          </Demo>
        </div>
        <div className="flex items-center gap-2">
          <Avatar name="Priya Shah" size="sm" presence="online" />
          <span className="text-body-2-medium text-text-primary">Priya Shah</span>
          <span className="text-body-3-regular text-text-secondary">Viewing this deal</span>
        </div>
      </Section>

      <Section title="Time field and time select">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <TimeField label="Call starts" defaultValue={new Time(14, 30)} hint="Your time zone, CET" />
          <TimeField label="Reminder" defaultValue={new Time(9, 0)} isDisabled />
          <TimeField label="Follow-up at" defaultValue={new Time(23, 45)} error="Pick a time within working hours" />
          <TimeSelect label="Meeting time" defaultValue={new Time(9, 30)} minTime={new Time(8)} maxTime={new Time(18)} hint="15 min steps, 8:00 to 18:00" />
          <TimeSelect label="Demo slot" interval={30} minTime={new Time(9)} maxTime={new Time(17)} />
          <TimeSelect label="Send at" defaultValue={new Time(10)} isDisabled />
          <TimeSelect label="Call back" interval={60} isRequired error="Pick a time" />
        </div>
      </Section>

      <Section title="Tree view">
        <div className="flex flex-wrap items-start gap-8">
          <Demo label="Icons, counts, single selection">
            <Tree
              aria-label="Territories"
              items={TERRITORIES}
              defaultExpandedKeys={["emea", "uki"]}
              defaultSelectedKeys={["london"]}
              className="w-80 rounded-large border border-border-subtle bg-surface-primary p-1.5"
            />
          </Demo>
          <Demo label="Plain">
            <Tree aria-label="Pipelines" items={PIPELINES} defaultExpandedKeys={["new"]} className="w-64 rounded-large border border-border-subtle bg-surface-primary p-1.5" />
          </Demo>
          <Demo label="Loading">
            <Tree aria-label="Pipelines" items={[]} isLoading className="w-64 rounded-large border border-border-subtle bg-surface-primary p-1.5" />
          </Demo>
        </div>
      </Section>

      <Section title="Announcement bar">
        <AnnouncementDemo />
      </Section>
    </div>
  );
}

export default NewBase2Gallery;
