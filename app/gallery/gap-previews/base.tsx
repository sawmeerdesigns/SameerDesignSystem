"use client";

import { useState, type ComponentType, type ReactNode } from "react";
import { Time } from "@internationalized/date";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components";
import {
  RiArrowDownSLine,
  RiArrowRightSLine,
  RiBarChart2Line,
  RiBriefcaseLine,
  RiCalendarLine,
  RiCheckLine,
  RiCloseLine,
  RiContactsLine,
  RiDeleteBinLine,
  RiErrorWarningLine,
  RiExternalLinkLine,
  RiFolder3Line,
  RiHome5Line,
  RiInformationLine,
  RiKanbanView,
  RiLinksLine,
  RiListUnordered,
  RiMapPin2Line,
  RiNotification3Line,
  RiPencilLine,
  RiSearchLine,
  RiSettings3Line,
  RiTimeLine,
  RiUserAddLine,
} from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { TimeField } from "@/components/base/date-picker/date-picker";
import { DropdownItem, DropdownSeparator } from "@/components/base/dropdown/dropdown";
import { fieldStyles, FieldLabel, HelperText } from "@/components/base/input/field";
import { Input } from "@/components/base/input/input";
import { Menu } from "@/components/base/menu/menu";
import { cx } from "@/utils/cx";

/**
 * Visual previews for the "Base" gaps. Mockups to judge whether each component is worth building,
 * not production components. Static unless a little local state makes the idea clearer.
 */

const Caption = ({ children }: { children: ReactNode }) => <p className="text-caption-1-medium text-text-tertiary">{children}</p>;

/* ---------- Segmented control ---------- */

const VIEWS = [
  { id: "list", label: "List", icon: RiListUnordered },
  { id: "board", label: "Board", icon: RiKanbanView },
  { id: "calendar", label: "Calendar", icon: RiCalendarLine },
];

function Segmented({ size }: { size: "sm" | "md" }) {
  const [view, setView] = useState("board");
  return (
    <ToggleButtonGroup
      aria-label="Deal view"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={[view]}
      onSelectionChange={(k) => setView(String([...k][0]))}
      className="inline-flex rounded-default bg-surface-secondary p-0.5"
    >
      {VIEWS.map(({ id, label, icon: Icon }) => (
        <ToggleButton
          key={id}
          id={id}
          className={cx(
            "flex cursor-pointer items-center gap-1.5 rounded-small text-text-secondary outline-none",
            "transition-colors duration-120 ease-standard motion-reduce:transition-none",
            "hover:text-text-primary data-selected:bg-surface-primary data-selected:text-text-primary data-selected:shadow-white-1",
            "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
            size === "sm" ? "h-7 px-2.5 text-label-3-medium" : "h-8 px-3 text-label-2-medium",
          )}
        >
          <Icon aria-hidden className={size === "sm" ? "size-3.5" : "size-4"} />
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function SegmentedControlPreview() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      <div className="flex flex-col gap-2">
        <Caption>Small</Caption>
        <Segmented size="sm" />
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Default</Caption>
        <Segmented size="md" />
      </div>
      <div className="flex w-[420px] items-center justify-between rounded-large border border-border-subtle bg-surface-primary px-4 py-3">
        <span className="text-body-1-semibold text-text-primary">Open deals</span>
        <Segmented size="sm" />
      </div>
    </div>
  );
}

/* ---------- Context menu ---------- */

const ROWS = [
  { name: "Northwind renewal", company: "Northwind Traders", stage: "Proposal", value: "$48,000" },
  { name: "Acme platform expansion", company: "Acme Corp", stage: "Negotiation", value: "$126,500" },
  { name: "Globex pilot", company: "Globex", stage: "Qualified", value: "$18,200" },
  { name: "Initech annual", company: "Initech", stage: "Lead", value: "$9,600" },
];

function ContextMenuPreview() {
  return (
    <div className="relative h-[380px] w-[640px]">
      <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
        <div className="grid grid-cols-[1fr_140px_110px] border-b border-border-subtle px-4 py-2 text-label-3-medium text-text-secondary">
          <span>Deal</span>
          <span>Stage</span>
          <span className="text-end">Value</span>
        </div>
        {ROWS.map((r, i) => (
          <div
            key={r.name}
            className={cx(
              "grid grid-cols-[1fr_140px_110px] items-center border-b border-border-subtle px-4 py-2.5 last:border-b-0",
              i === 1 && "bg-surface-primary-selected",
            )}
          >
            <span className="flex flex-col">
              <span className="text-body-2-medium text-text-primary">{r.name}</span>
              <span className="text-body-3-regular text-text-secondary">{r.company}</span>
            </span>
            <span className="text-body-2-regular text-text-secondary">{r.stage}</span>
            <span className="text-end text-body-2-medium text-text-primary tabular-nums">{r.value}</span>
          </div>
        ))}
      </div>
      {/* Opened at the pointer on the second row */}
      <div className="absolute top-[92px] left-[210px] w-60">
        <Menu aria-label="Deal actions" className="w-60">
          <DropdownItem id="open" icon={RiExternalLinkLine} shortcut="↵">Open deal</DropdownItem>
          <DropdownItem id="edit" icon={RiPencilLine} shortcut="E">Edit</DropdownItem>
          <DropdownItem id="move" icon={RiKanbanView} trailingIcon={RiArrowRightSLine}>Move to stage</DropdownItem>
          <DropdownItem id="assign" icon={RiUserAddLine} shortcut="A">Assign owner</DropdownItem>
          <DropdownItem id="copy" icon={RiLinksLine} shortcut="⌘L">Copy link</DropdownItem>
          <DropdownSeparator />
          <DropdownItem id="delete" icon={RiDeleteBinLine} shortcut="⌫" isDestructive>Delete</DropdownItem>
        </Menu>
      </div>
    </div>
  );
}

/* ---------- Meter ---------- */

const MAX = 120; // the track runs to 120% so overage shows past the target tick

function MeterBar({ value, tone }: { value: number; tone: "brand" | "success" | "warning" | "error" }) {
  const fill = { brand: "bg-action-primary", success: "bg-status-success-icon", warning: "bg-status-warning-icon", error: "bg-status-error-icon" }[tone];
  return (
    <div className="relative h-2 w-full rounded-full bg-surface-tertiary" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={MAX}>
      <div className={cx("h-full rounded-full", fill)} style={{ width: `${(Math.min(value, MAX) / MAX) * 100}%` }} />
      <div className="absolute -top-1 -bottom-1 w-0.5 rounded-full bg-text-primary" style={{ left: `${(100 / MAX) * 100}%` }} aria-hidden />
    </div>
  );
}

const LOADS = [
  { name: "Priya Shah", deals: 31, cap: 50, pct: 62, tone: "success", note: "Room for new leads" },
  { name: "Marcus Lee", deals: 46, cap: 50, pct: 92, tone: "warning", note: "Near capacity" },
  { name: "Elena Ruiz", deals: 53, cap: 50, pct: 105, tone: "error", note: "Over capacity, reassign 3 deals" },
] as const;

function MeterPreview() {
  return (
    <div className="flex w-[560px] flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-large border border-border-subtle bg-surface-primary p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-label-2-medium text-text-secondary">Q4 quota</span>
          <span className="text-body-2-medium text-text-primary tabular-nums">78%</span>
        </div>
        <p className="text-body-1-regular text-text-secondary tabular-nums">
          <span className="text-heading-3-semibold text-text-primary">$310,000</span> of $400,000
        </p>
        <MeterBar value={78} tone="brand" />
        <span className="text-caption-1-regular text-text-tertiary tabular-nums">$90,000 to go · 24 days left</span>
      </div>
      <div className="flex flex-col gap-3 rounded-large border border-border-subtle bg-surface-primary p-4">
        <span className="text-label-2-medium text-text-secondary">Open deals vs capacity</span>
        {LOADS.map((l) => (
          <div key={l.name} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-body-2-medium text-text-primary">{l.name}</span>
              <span className="text-body-3-regular text-text-secondary tabular-nums">
                {l.deals} of {l.cap} · {l.pct}%
              </span>
            </div>
            <MeterBar value={l.pct} tone={l.tone} />
            <span className={cx("text-caption-1-regular", { success: "text-text-tertiary", warning: "text-text-warning", error: "text-text-destructive" }[l.tone])}>
              {l.note}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Status dot / presence ---------- */

const PRESENCE = {
  online: { label: "Online", dot: "bg-status-success-icon" },
  away: { label: "Away", dot: "bg-status-warning-icon" },
  busy: { label: "Busy", dot: "bg-status-error-icon" },
  offline: { label: "Offline", dot: "bg-surface-primary border-[1.5px] border-icon-tertiary" },
} as const;

const PEOPLE = [
  { name: "Priya Shah", status: "online" },
  { name: "Marcus Lee", status: "away" },
  { name: "Elena Ruiz", status: "busy" },
  { name: "Tom Becker", status: "offline" },
] as const;

const STAGES = [
  { label: "Lead", dot: "bg-data-neutral", count: 42 },
  { label: "Qualified", dot: "bg-data-categorical-2", count: 28 },
  { label: "Proposal", dot: "bg-data-categorical-3", count: 17 },
  { label: "Negotiation", dot: "bg-status-warning-icon", count: 9 },
  { label: "Won", dot: "bg-status-success-icon", count: 23 },
];

function StatusDotPreview() {
  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex flex-col gap-3">
        <Caption>Presence on avatars</Caption>
        <div className="flex items-end gap-5">
          {PEOPLE.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-1.5">
              <span className="relative inline-flex">
                <Avatar name={p.name} size="lg" />
                <span
                  aria-label={PRESENCE[p.status].label}
                  className={cx("absolute -end-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-surface-primary", PRESENCE[p.status].dot)}
                />
              </span>
              <span className="text-caption-1-medium text-text-secondary">{PRESENCE[p.status].label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-2">
          <span className="relative inline-flex">
            <Avatar name="Priya Shah" size="sm" />
            <span className="absolute -end-0.5 -bottom-0.5 size-2 rounded-full bg-status-success-icon ring-2 ring-surface-primary" />
          </span>
          <span className="text-body-2-medium text-text-primary">Priya Shah</span>
          <span className="text-body-3-regular text-text-secondary">Viewing this deal</span>
        </div>
      </div>
      <div className="flex w-60 flex-col gap-3">
        <Caption>Stage dots in a list</Caption>
        <ul className="flex flex-col rounded-large border border-border-subtle bg-surface-primary py-1">
          {STAGES.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5 px-3 py-2">
              <span aria-hidden className={cx("size-2 shrink-0 rounded-full", s.dot)} />
              <span className="flex-1 text-body-2-regular text-text-primary">{s.label}</span>
              <span className="text-body-3-regular text-text-secondary tabular-nums">{s.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Time field ---------- */

const SLOTS = ["9:00 AM", "9:15 AM", "9:30 AM", "9:45 AM", "10:00 AM", "10:15 AM"];

function TimeFieldPreview() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="grid w-[440px] grid-cols-2 gap-x-5 gap-y-4">
        <TimeField label="Call starts" defaultValue={new Time(14, 30)} hint="Your time zone, CET" />
        {/* Focused: static mock of the focus ring with the hour segment active */}
        <div className={fieldStyles.root}>
          <span className="text-label-3-medium text-text-secondary">Focused</span>
          <div className={cx(fieldStyles.shell, fieldStyles.size.md, "gap-0 border-border-focus ring-1 ring-border-focus text-body-2-regular tabular-nums")}>
            <span className="rounded-sm bg-surface-primary-selected px-0.5">2</span>
            <span className="px-0.5">:</span>
            <span className="px-0.5">30</span>
            <span className="px-0.5"> </span>
            <span className="px-0.5">PM</span>
          </div>
          <HelperText>Type or use arrow keys</HelperText>
        </div>
        <TimeField label="Disabled" defaultValue={new Time(9, 0)} isDisabled />
        <TimeField label="Follow-up at" defaultValue={new Time(23, 45)} error="Pick a time within working hours" />
      </div>
      <div className="flex w-52 flex-col gap-1.5">
        <span className="text-label-3-medium text-text-secondary">Meeting time, 15 min steps</span>
        <div className={cx(fieldStyles.shell, fieldStyles.size.md, "border-border-focus ring-1 ring-border-focus")}>
          <RiTimeLine aria-hidden className="size-4 text-icon-secondary" />
          <span className="flex-1 text-body-2-regular text-text-primary tabular-nums">9:30 AM</span>
          <RiArrowDownSLine aria-hidden className="size-4 rotate-180 text-icon-secondary" />
        </div>
        <div className={cx(fieldStyles.popover, "flex flex-col")}>
          {SLOTS.map((t) => (
            <div key={t} className={cx(fieldStyles.option, "tabular-nums", t === "9:30 AM" && "bg-surface-raised-selected")} data-selected={t === "9:30 AM" || undefined}>
              <span className="flex-1">{t}</span>
              {t === "9:30 AM" && <RiCheckLine aria-hidden className="size-4 text-icon-brand" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Kbd ---------- */

function Kbd({ children, size = "md" }: { children: ReactNode; size?: "sm" | "md" }) {
  return (
    <kbd
      className={cx(
        "inline-flex items-center justify-center rounded-small border border-border-default bg-surface-primary font-sans text-text-secondary shadow-white-1",
        size === "sm" ? "h-5 min-w-5 px-1 text-caption-1-medium" : "h-6 min-w-6 px-1.5 text-label-3-medium",
      )}
    >
      {children}
    </kbd>
  );
}

const COMBOS = [["⌘", "K"], ["Shift", "↵"], ["Esc"]];

function KbdPreview() {
  return (
    <div className="flex flex-col gap-5">
      {(["sm", "md"] as const).map((size) => (
        <div key={size} className="flex items-center gap-6">
          <span className="w-10 text-caption-1-medium text-text-tertiary">{size === "sm" ? "Small" : "Medium"}</span>
          {COMBOS.map((c) => (
            <span key={c.join("+")} className="flex items-center gap-1">
              {c.map((k) => (
                <Kbd key={k} size={size}>{k}</Kbd>
              ))}
            </span>
          ))}
        </div>
      ))}
      <div className="flex w-[420px] items-center gap-2 rounded-default border border-border-default bg-surface-primary px-3 py-2">
        <RiSearchLine aria-hidden className="size-4 text-icon-secondary" />
        <span className="flex-1 text-body-2-regular text-text-secondary">Press <Kbd size="sm">⌘</Kbd> <Kbd size="sm">K</Kbd> to search</span>
      </div>
      <p className="text-body-3-regular text-text-secondary">
        <Kbd size="sm">Shift</Kbd> <Kbd size="sm">↵</Kbd> adds a new line · <Kbd size="sm">Esc</Kbd> closes
      </p>
    </div>
  );
}

/* ---------- Input OTP ---------- */

function OtpCells({ value, active, error }: { value: string; active?: number; error?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="contents">
          {i === 3 && <span aria-hidden className="h-0.5 w-2 rounded-full bg-border-strong" />}
          <span
            className={cx(
              "relative flex size-10 items-center justify-center rounded-default border bg-surface-primary text-heading-4-medium text-text-primary tabular-nums",
              error ? "border-status-error-border" : i === active ? "border-border-focus ring-1 ring-border-focus" : "border-border-default",
            )}
          >
            {value[i]}
            {i === active && !value[i] && <span aria-hidden className="h-5 w-px bg-text-primary" />}
          </span>
        </div>
      ))}
    </div>
  );
}

function InputOtpPreview() {
  return (
    <div className="grid w-[640px] grid-cols-2 gap-x-8 gap-y-6">
      <div className="flex flex-col gap-2">
        <Caption>Empty</Caption>
        <OtpCells value="" />
        <span className="text-label-3-medium text-text-secondary">Enter the 6-digit code sent to priya@northwind.com</span>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Typing</Caption>
        <OtpCells value="482" active={3} />
        <span className="text-label-3-medium text-text-secondary tabular-nums">Resend code in 0:42</span>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Complete</Caption>
        <OtpCells value="482913" />
        <span className="flex items-center gap-1 text-label-3-medium text-text-success">
          <RiCheckLine aria-hidden className="size-3.5" />
          Verified
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Error</Caption>
        <OtpCells value="482931" error />
        <span className="flex items-center gap-1 text-label-3-medium text-text-destructive">
          <RiErrorWarningLine aria-hidden className="size-3.5" />
          That code didn&apos;t match. 2 tries left
        </span>
      </div>
    </div>
  );
}

/* ---------- Tree view ---------- */

interface Node {
  id: string;
  label: string;
  count: number;
  children?: Node[];
}

const TERRITORIES: Node[] = [
  {
    id: "emea",
    label: "EMEA",
    count: 412,
    children: [
      {
        id: "uki",
        label: "UK & Ireland",
        count: 138,
        children: [
          { id: "london", label: "London accounts", count: 64 },
          { id: "manchester", label: "Manchester accounts", count: 31 },
          { id: "dublin", label: "Dublin accounts", count: 43 },
        ],
      },
      { id: "dach", label: "DACH", count: 121, children: [{ id: "berlin", label: "Berlin accounts", count: 52 }] },
      { id: "nordics", label: "Nordics", count: 74 },
    ],
  },
  { id: "na", label: "North America", count: 586, children: [{ id: "east", label: "US East", count: 240 }] },
  { id: "apac", label: "APAC", count: 197, children: [{ id: "anz", label: "ANZ", count: 88 }] },
];

function TreeRows({ nodes, depth, open, toggle, selected, select }: { nodes: Node[]; depth: number; open: Set<string>; toggle: (id: string) => void; selected: string; select: (id: string) => void }) {
  return (
    <ul role={depth ? "group" : undefined} className="relative">
      {depth > 0 && <span aria-hidden className="absolute top-0 bottom-1 w-px bg-border-subtle" style={{ left: depth * 20 - 2 }} />}
      {nodes.map((n) => {
        const isOpen = open.has(n.id);
        return (
          <li key={n.id} role="treeitem" aria-expanded={n.children ? isOpen : undefined} aria-selected={selected === n.id}>
            <div
              onClick={() => select(n.id)}
              className={cx(
                "flex h-8 cursor-pointer items-center gap-1.5 rounded-small pe-2 text-body-2-regular text-text-primary",
                selected === n.id ? "bg-surface-primary-selected" : "hover:bg-surface-primary-hover",
              )}
              style={{ paddingInlineStart: depth * 20 + 4 }}
            >
              {n.children ? (
                <button
                  type="button"
                  aria-label={isOpen ? "Collapse" : "Expand"}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(n.id);
                  }}
                  className="flex size-5 cursor-pointer items-center justify-center rounded-sm text-icon-secondary hover:bg-surface-primary-pressed"
                >
                  <RiArrowRightSLine aria-hidden className={cx("size-4 transition-transform duration-120 ease-standard motion-reduce:transition-none", isOpen && "rotate-90")} />
                </button>
              ) : (
                <span className="size-5" />
              )}
              {n.children ? <RiFolder3Line aria-hidden className="size-4 text-icon-secondary" /> : <RiMapPin2Line aria-hidden className="size-4 text-icon-secondary" />}
              <span className={cx("flex-1 truncate", selected === n.id && "text-body-2-medium")}>{n.label}</span>
              <span className="text-body-3-regular text-text-tertiary tabular-nums">{n.count}</span>
            </div>
            {n.children && isOpen && <TreeRows nodes={n.children} depth={depth + 1} open={open} toggle={toggle} selected={selected} select={select} />}
          </li>
        );
      })}
    </ul>
  );
}

function TreeViewPreview() {
  const [open, setOpen] = useState(new Set(["emea", "uki"]));
  const [selected, setSelected] = useState("london");
  const toggle = (id: string) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return (
    <div role="tree" aria-label="Territories" className="w-80 rounded-large border border-border-subtle bg-surface-primary p-1.5">
      <TreeRows nodes={TERRITORIES} depth={0} open={open} toggle={toggle} selected={selected} select={setSelected} />
    </div>
  );
}

/* ---------- Announcement bar ---------- */

function MiniHeader() {
  return (
    <div className="flex h-12 items-center gap-3 border-b border-border-subtle bg-surface-primary px-4">
      <span className="text-body-1-semibold text-text-primary">Sameer CRM</span>
      <div className="ms-4 flex h-8 w-56 items-center gap-2 rounded-default border border-border-default px-2.5 text-body-3-regular text-text-secondary">
        <RiSearchLine aria-hidden className="size-4 text-icon-secondary" />
        Search deals and contacts
      </div>
      <span className="flex-1" />
      <RiNotification3Line aria-hidden className="size-5 text-icon-secondary" />
      <Avatar name="Priya Shah" size="sm" />
    </div>
  );
}

function Bar({ tone, children, action }: { tone: "info" | "warning"; children: ReactNode; action: string }) {
  const [shown, setShown] = useState(true);
  const Icon = tone === "info" ? RiInformationLine : RiErrorWarningLine;
  if (!shown) {
    return (
      <button type="button" onClick={() => setShown(true)} className="w-full cursor-pointer py-2 text-caption-1-medium text-text-tertiary">
        Dismissed. Show again
      </button>
    );
  }
  return (
    <div
      role="status"
      className={cx(
        "flex h-10 items-center gap-2 border-b px-4 text-body-3-regular",
        tone === "info" ? "border-status-info-border bg-status-info-surface text-status-info-text" : "border-status-warning-border bg-status-warning-surface text-status-warning-text",
      )}
    >
      <span className="flex-1" />
      <Icon aria-hidden className={cx("size-4 shrink-0", tone === "info" ? "text-status-info-icon" : "text-status-warning-icon")} />
      <span>{children}</span>
      <span aria-hidden>·</span>
      <a href="#" onClick={(e) => e.preventDefault()} className="text-body-3-medium underline underline-offset-2">
        {action}
      </a>
      <span className="flex flex-1 justify-end">
        <IconButton icon={RiCloseLine} label="Dismiss" size="sm" onPress={() => setShown(false)} />
      </span>
    </div>
  );
}

function AnnouncementBarPreview() {
  return (
    <div className="flex w-[700px] flex-col gap-5">
      <div className="overflow-hidden rounded-large border border-border-subtle">
        <Bar tone="info" action="See what's new">Pipeline reports are now in Reports</Bar>
        <MiniHeader />
        <div className="h-14 bg-surface-secondary" />
      </div>
      <div className="overflow-hidden rounded-large border border-border-subtle">
        <Bar tone="warning" action="Reconnect">Gmail sync paused</Bar>
        <MiniHeader />
        <div className="h-14 bg-surface-secondary" />
      </div>
    </div>
  );
}

/* ---------- App shell, settings, sign-in ---------- */

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[190px] w-[280px] overflow-hidden rounded-default border border-border-default bg-surface-secondary">{children}</div>
      <span className="text-label-3-medium text-text-secondary">{title}</span>
    </div>
  );
}

const Line = ({ w, className }: { w: string; className?: string }) => <span className={cx("block h-1.5 rounded-full bg-surface-tertiary", className)} style={{ width: w }} />;

function MiniNav({ items, selected }: { items: { icon: ComponentType<{ className?: string }>; label: string }[]; selected: number }) {
  return (
    <div className="flex flex-col gap-0.5">
      {items.map(({ icon: Icon, label }, i) => (
        <span key={label} className={cx("flex h-5 items-center gap-1.5 rounded-sm px-1.5 text-[10px] leading-none text-text-secondary", i === selected && "bg-surface-primary-selected text-text-primary")}>
          <Icon className="size-3" />
          {label}
        </span>
      ))}
    </div>
  );
}

function LayoutsPreview() {
  return (
    <div className="flex flex-wrap gap-5">
      <Frame title="App shell">
        <div className="flex h-full">
          <div className="flex w-[78px] flex-col gap-2 border-e border-border-subtle bg-surface-primary p-1.5">
            <span className="px-1 text-[10px] leading-none font-semibold text-text-primary">Sameer CRM</span>
            <MiniNav
              selected={1}
              items={[
                { icon: RiHome5Line, label: "Home" },
                { icon: RiBriefcaseLine, label: "Deals" },
                { icon: RiContactsLine, label: "Contacts" },
                { icon: RiBarChart2Line, label: "Reports" },
              ]}
            />
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex h-7 items-center gap-1.5 border-b border-border-subtle bg-surface-primary px-2">
              <span className="h-4 flex-1 rounded-sm border border-border-default" />
              <span className="size-3.5 rounded-full bg-surface-tertiary" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-2">
              <span className="text-[10px] leading-none font-semibold text-text-primary">Deals</span>
              <div className="grid grid-cols-3 gap-1.5">
                {["$1.2M", "184", "32%"].map((v) => (
                  <span key={v} className="rounded-sm border border-border-subtle bg-surface-primary p-1.5 text-[10px] leading-none text-text-primary tabular-nums">
                    {v}
                  </span>
                ))}
              </div>
              <div className="flex flex-1 flex-col justify-around rounded-sm border border-border-subtle bg-surface-primary px-1.5">
                <Line w="80%" />
                <Line w="65%" />
                <Line w="72%" />
                <Line w="50%" />
              </div>
            </div>
          </div>
        </div>
      </Frame>
      <Frame title="Settings layout">
        <div className="flex h-full bg-surface-primary">
          <div className="flex w-[86px] flex-col gap-2 border-e border-border-subtle p-1.5">
            <span className="px-1 text-[10px] leading-none font-semibold text-text-primary">Settings</span>
            <MiniNav
              selected={0}
              items={[
                { icon: RiSettings3Line, label: "General" },
                { icon: RiContactsLine, label: "Team" },
                { icon: RiKanbanView, label: "Pipelines" },
                { icon: RiLinksLine, label: "Integrations" },
              ]}
            />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-2.5">
            <span className="text-[11px] leading-none font-semibold text-text-primary">General</span>
            {["Workspace name", "Currency", "Fiscal year starts"].map((l) => (
              <div key={l} className="flex flex-col gap-1">
                <span className="text-[9px] leading-none text-text-secondary">{l}</span>
                <span className="h-4 rounded-sm border border-border-default" />
              </div>
            ))}
            <span className="mt-auto self-end rounded-sm bg-action-primary px-2 py-1 text-[9px] leading-none text-text-button-primary">Save changes</span>
          </div>
        </div>
      </Frame>
      <Frame title="Sign-in">
        <div className="flex h-full items-center justify-center">
          <div className="flex w-[150px] flex-col gap-1.5 rounded-default border border-border-subtle bg-surface-primary p-2.5 shadow-white-1">
            <span className="text-center text-[11px] leading-none font-semibold text-text-primary">Sign in to Sameer CRM</span>
            {["Email", "Password"].map((l) => (
              <div key={l} className="flex flex-col gap-0.5">
                <span className="text-[8px] leading-none text-text-secondary">{l}</span>
                <span className="h-3.5 rounded-sm border border-border-default" />
              </div>
            ))}
            <span className="rounded-sm bg-action-primary py-1 text-center text-[9px] leading-none text-text-button-primary">Sign in</span>
            <span className="rounded-sm border border-border-default py-1 text-center text-[9px] leading-none text-text-primary">Continue with SSO</span>
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* ---------- Scroll fade ---------- */

const DEALS = [
  ["Northwind renewal", "$48,000"],
  ["Acme platform expansion", "$126,500"],
  ["Globex pilot", "$18,200"],
  ["Initech annual", "$9,600"],
  ["Umbrella security suite", "$72,000"],
  ["Stark onboarding", "$34,800"],
  ["Wayne logistics", "$56,300"],
  ["Hooli seats add-on", "$12,400"],
  ["Soylent EU rollout", "$88,000"],
  ["Vandelay import", "$21,750"],
];

function DealPanel({ fade }: { fade: boolean }) {
  return (
    <div className="flex w-64 flex-col gap-2">
      <Caption>{fade ? "Soft fade" : "Hard clip"}</Caption>
      <div className="rounded-large border border-border-subtle bg-surface-primary">
        <div className="border-b border-border-subtle px-3 py-2 text-label-2-medium text-text-primary">Closing this month</div>
        <ul
          className={cx("h-56 overflow-y-auto px-1 py-1", fade && "[mask-image:linear-gradient(to_bottom,transparent,black_24px,black_calc(100%-24px),transparent)]")}
        >
          {DEALS.map(([n, v]) => (
            <li key={n} className="flex items-center justify-between rounded-small px-2 py-2 hover:bg-surface-primary-hover">
              <span className="truncate text-body-2-regular text-text-primary">{n}</span>
              <span className="text-body-3-medium text-text-secondary tabular-nums">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ScrollFadePreview() {
  return (
    <div className="flex flex-wrap gap-6">
      <DealPanel fade />
      <DealPanel fade={false} />
    </div>
  );
}

/* ---------- Color picker ---------- */

const SWATCHES = [
  { name: "Gold", bg: "bg-action-primary" },
  { name: "Category 1", bg: "bg-data-categorical-1" },
  { name: "Category 2", bg: "bg-data-categorical-2" },
  { name: "Category 3", bg: "bg-data-categorical-3" },
  { name: "Category 4", bg: "bg-data-categorical-4" },
  { name: "Category 5", bg: "bg-data-categorical-5" },
  { name: "Category 6", bg: "bg-data-categorical-6" },
  { name: "Category 7", bg: "bg-data-categorical-7" },
  { name: "Category 8", bg: "bg-data-categorical-8" },
  { name: "Neutral", bg: "bg-data-neutral" },
];

function ColorPickerPreview() {
  const [picked, setPicked] = useState(3);
  const [hex, setHex] = useState("#3E7CB1");
  return (
    <div className="flex w-[320px] flex-col gap-1.5">
      <FieldLabel>Stage colour</FieldLabel>
      <div className={cx(fieldStyles.shell, fieldStyles.size.md, "border-border-focus ring-1 ring-border-focus")}>
        <span className={cx("size-4 rounded-full", SWATCHES[picked].bg)} />
        <span className="flex-1 text-body-2-regular text-text-primary">Proposal</span>
        <RiArrowDownSLine aria-hidden className="size-4 rotate-180 text-icon-secondary" />
      </div>
      <div className="mt-1 w-70 rounded-default border border-border-default bg-surface-raised p-3 shadow-white-2">
        <div role="radiogroup" aria-label="Stage colour" className="grid grid-cols-5 gap-2">
          {SWATCHES.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="radio"
              aria-checked={picked === i}
              aria-label={s.name}
              onClick={() => setPicked(i)}
              className={cx(
                "flex size-9 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                s.bg,
                picked === i && "ring-2 ring-text-primary ring-offset-2 ring-offset-surface-raised",
              )}
            >
              {picked === i && <RiCheckLine aria-hidden className="size-4 text-icon-inverse" />}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-end gap-2 border-t border-border-subtle pt-3">
          {/* user-entered value previewed as-is */}
          <span className="mb-2 size-5 shrink-0 rounded-full border border-border-subtle" style={{ backgroundColor: /^#[0-9a-f]{6}$/i.test(hex) ? hex : "transparent" }} />
          <Input label="Custom" size="sm" value={hex} onChange={setHex} aria-label="Custom hex colour" className="flex-1" />
          <Button size="sm" variant="secondary">Add</Button>
        </div>
      </div>
    </div>
  );
}

export const PREVIEWS: Record<string, ComponentType> = {
  "Segmented control": SegmentedControlPreview,
  "Context menu": ContextMenuPreview,
  Meter: MeterPreview,
  "Status dot / presence": StatusDotPreview,
  "Time field": TimeFieldPreview,
  "Kbd (keycap)": KbdPreview,
  "Input OTP": InputOtpPreview,
  "Tree view": TreeViewPreview,
  "Announcement bar": AnnouncementBarPreview,
  "App shell, settings layout, sign-in": LayoutsPreview,
  "Scroll fade": ScrollFadePreview,
  "Color picker": ColorPickerPreview,
};
