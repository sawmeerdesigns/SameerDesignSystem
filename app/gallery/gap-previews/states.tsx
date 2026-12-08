"use client";

import type { ComponentType, ReactNode } from "react";
import {
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBuildingLine,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiCloseLine,
  RiDeleteBinLine,
  RiErrorWarningFill,
  RiErrorWarningLine,
  RiFileTextLine,
  RiInformationLine,
  RiLoader4Line,
  RiLockLine,
  RiRefreshLine,
  RiSearchLine,
} from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { BreadcrumbItem, Breadcrumbs } from "@/components/base/breadcrumb/breadcrumb";
import { Button } from "@/components/base/buttons/button";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { Input } from "@/components/base/input/input";
import { Tag } from "@/components/base/label/tag";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { Spinner } from "@/components/base/spinner/spinner";
import { Switch } from "@/components/base/switch/switch";
import { Tab, TabList, Tabs } from "@/components/base/tabs/tabs";
import { Toast } from "@/components/base/toast/toast";
import { ExpandableCard } from "@/components/application/cards/expandable-card";
import { cx } from "@/utils/cx";

/* Static mockups of missing states. Built from each component's own classes; nothing here is wired up. */

function Frame({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <figure className={cx("m-0 flex flex-col gap-2", className)}>
      <figcaption className="text-label-3-medium text-text-tertiary">{label}</figcaption>
      {children}
    </figure>
  );
}

const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className="flex h-5 min-w-5 items-center justify-center rounded-small border border-border-subtle bg-surface-primary px-1 font-sans text-caption-1-medium text-text-secondary">
    {children}
  </kbd>
);

/* ------------------------------------------------------------- Input */

function FieldMock({ label, children, message }: { label: string; children: ReactNode; message?: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <span className="text-label-3-medium text-text-secondary">{label}</span>
      {children}
      {message}
    </div>
  );
}

const shell = "flex w-full items-center gap-2 rounded-default border border-border-default bg-surface-primary px-3 text-text-primary";

function Counter({ value, max, warn }: { value: number; max: number; warn?: boolean }) {
  return (
    <div className="flex w-full items-center justify-between gap-2 text-label-3-medium tabular-nums">
      <span className={warn ? "flex items-center gap-1 text-text-warning" : "text-text-secondary"}>
        {warn && <RiErrorWarningLine aria-hidden className="size-3.5" />}
        {warn ? "11 characters left" : "Visible to the deal team"}
      </span>
      <span className={warn ? "text-text-warning" : "text-text-tertiary"}>
        {value} / {max}
      </span>
    </div>
  );
}

function InputStatesPreview() {
  return (
    <div className="grid w-[640px] grid-cols-2 gap-x-6 gap-y-5">
      <Frame label="Character count">
        <FieldMock label="Deal notes" message={<Counter value={142} max={500} />}>
          <div className={cx(shell, "min-h-20 items-start py-2 text-body-2-regular")}>
            Renewal call with Dana on Thursday. Wants a 2-year term and SSO bundled in; procurement needs the security review first
          </div>
        </FieldMock>
      </Frame>
      <Frame label="Near the limit">
        <FieldMock label="Deal notes" message={<Counter value={489} max={500} warn />}>
          <div className={cx(shell, "min-h-20 items-start py-2 text-body-2-regular")}>
            Renewal call with Dana on Thursday. Wants a 2-year term and SSO bundled in; procurement needs the security review first. Legal flagged the
            liability cap in section 7, asked for 12 months of fees instead of 6. Budget approved for $48,000; decision by Oct 14
          </div>
        </FieldMock>
      </Frame>
      <Frame label="Async validation: checking">
        <FieldMock
          label="Company domain"
          message={<span className="text-label-3-medium text-text-secondary">Checking domain…</span>}
        >
          <div className={cx(shell, "h-9 border-border-focus ring-1 ring-border-focus text-body-2-regular")}>
            <span className="flex-1">northwind.com</span>
            <Spinner label="Checking domain" />
          </div>
        </FieldMock>
      </Frame>
      <Frame label="Async validation: verified">
        <Input label="Company domain" defaultValue="northwind.com" success="Domain verified" trailingIcon={RiCheckLine} />
      </Frame>
      <Frame label="Read-only (exists, for reference)" className="col-span-2 w-[308px]">
        <Input label="Deal owner" defaultValue="Priya Raman" isReadOnly />
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Toast */

function ToastShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "relative flex w-[360px] max-w-full items-center gap-2 overflow-hidden rounded-default border border-status-success-border bg-surface-raised px-3 py-2 shadow-success-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

const CloseBtn = () => (
  <span className="-m-2.5 flex size-10 shrink-0 items-center justify-center rounded-full text-icon-primary">
    <RiCloseLine aria-hidden className="size-5" />
  </span>
);

function ToastStatesPreview() {
  return (
    <div className="flex w-[700px] flex-wrap items-start gap-x-6 gap-y-5">
      <div className="flex flex-col gap-5">
        <Frame label="With action">
          <ToastShell>
            <RiCheckLine aria-hidden className="size-5 shrink-0 text-status-success-icon" />
            <p className="min-w-0 flex-1 text-body-2-regular text-text-primary">Deal moved to Won</p>
            <span className="rounded-small px-1.5 py-0.5 text-label-2-medium text-text-brand underline-offset-2 hover:underline">Undo</span>
            <CloseBtn />
          </ToastShell>
        </Frame>
        <Frame label="Dismiss timer (4 of 6 s left)">
          <ToastShell>
            <RiCheckLine aria-hidden className="size-5 shrink-0 text-status-success-icon" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-text-primary">
              <p className="text-label-2-medium">Email sent</p>
              <p className="text-body-2-regular">Follow-up to Dana Whitfield at Acme Corp</p>
            </div>
            <CloseBtn />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-border-subtle">
              <span className="block h-full w-full origin-left bg-status-success-border" style={{ transform: "scaleX(0.66)" }} />
            </span>
          </ToastShell>
        </Frame>
      </div>
      <Frame label="Stacked, newest on top (hover expands)">
        <div className="relative h-[124px] w-[320px]">
          <Toast type="info" message="3 contacts imported from CSV" className="absolute inset-x-0 top-0 w-full origin-top scale-[0.9] opacity-60" />
          <Toast type="warning" message="Northwind close date is in 2 days" className="absolute inset-x-0 top-3 w-full origin-top scale-[0.95] opacity-85" />
          <Toast type="success" title="Deal saved" message="Acme Corp renewal · $48,000" onClose={() => {}} className="absolute inset-x-0 top-7 w-full" />
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Avatar */

const presence = {
  Online: "bg-icon-success",
  Away: "bg-icon-warning",
  Busy: "bg-icon-destructive",
  Offline: "bg-surface-raised border-2 border-icon-tertiary",
} as const;

function AvatarStatesPreview() {
  const people: [string, keyof typeof presence][] = [
    ["Priya Raman", "Online"],
    ["Marcus Lee", "Away"],
    ["Dana Whitfield", "Busy"],
    ["Tom Okafor", "Offline"],
  ];
  return (
    <div className="flex w-[520px] flex-col gap-5">
      <Frame label="Presence">
        <div className="flex items-end gap-5">
          {people.map(([name, status]) => (
            <div key={name} className="flex flex-col items-center gap-1.5">
              <span className="relative inline-flex">
                <Avatar name={name} size="lg" />
                <span
                  role="img"
                  aria-label={status}
                  className={cx("absolute end-0 bottom-0 size-3 rounded-full ring-2 ring-surface-primary", presence[status])}
                />
              </span>
              <span className="text-label-3-medium text-text-secondary">{status}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-1.5">
            <span className="relative inline-flex">
              <Avatar name="Priya Raman" size="sm" />
              <span className="absolute -end-0.5 -bottom-0.5 size-2 rounded-full bg-icon-success ring-2 ring-surface-primary" />
            </span>
            <span className="text-label-3-medium text-text-secondary">Small</span>
          </div>
        </div>
      </Frame>
      <Frame label="Square company logo (Radius/Default), initials fallback">
        <div className="flex items-center gap-5">
          {["Acme Corp", "Northwind"].map((name) => (
            <div key={name} className="flex items-center gap-2">
              <Avatar name={name} size="lg" className="rounded-default" />
              <div className="flex flex-col">
                <span className="text-label-2-medium text-text-primary">{name}</span>
                <span className="text-body-3-regular text-text-secondary tabular-nums">{name === "Acme Corp" ? "3 open deals" : "1 open deal"}</span>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-default bg-surface-secondary text-icon-secondary">
              <RiBuildingLine aria-hidden className="size-5" />
            </span>
            <span className="text-label-2-medium text-text-primary">No name</span>
          </div>
          <div className="flex items-center gap-2">
            <Avatar name="Acme Corp" size="sm" className="rounded-small" />
            <Avatar name="Northwind" size="md" className="rounded-default" />
            <Avatar name="Globex" size="xl" className="rounded-default" />
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Modal */

const TERMS = [
  ["1. Term", "This order runs for 24 months from the start date and renews for 12 months unless either party gives 60 days' notice"],
  ["2. Fees", "Annual fees of $48,000 are invoiced up front, net 30. Seats added mid-term are prorated to the next renewal"],
  ["3. Data", "Customer data stays in the EU region. Exports are available in CSV for 30 days after termination"],
  ["4. Support", "Business-hours support with a 4-hour first response. Priority support is available as an add-on"],
  ["5. Liability", "Each party's liability is capped at the fees paid in the 12 months before the claim"],
];

function ModalStatesPreview() {
  const footer = (
    <div className="flex items-center justify-end gap-2 border-t border-border-subtle px-4 py-3">
      <span className="text-body-2-regular text-text-secondary">Cancel</span>
      <Button size="md">Accept terms</Button>
    </div>
  );
  return (
    <div className="flex w-[700px] flex-wrap items-start gap-6">
      <Frame label="Scrolling body, fixed footer">
        <div className="flex h-[340px] w-[332px] flex-col rounded-large bg-surface-raised shadow-white-4">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle p-4">
            <h3 className="text-heading-4-semibold text-text-primary">Acme Corp order form</h3>
            <RiCloseLine aria-hidden className="size-5 text-icon-primary" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-3 text-body-2-regular text-text-secondary tabular-nums">
            {TERMS.map(([h, b]) => (
              <div key={h} className="flex flex-col gap-0.5">
                <p className="text-label-2-medium text-text-primary">{h}</p>
                <p>{b}</p>
              </div>
            ))}
          </div>
          {footer}
        </div>
      </Frame>
      <Frame label="Phone (360): full-screen sheet">
        <div className="h-[340px] w-[200px] overflow-hidden rounded-large border border-border-default bg-surface-primary">
          {/* 360-wide frame drawn at 0.555 scale so it fits beside the desktop modal */}
          <div className="flex h-[612px] w-[360px] origin-top-left scale-[0.5556] flex-col bg-surface-raised">
            <div className="flex h-6 items-center justify-between px-4 text-caption-1-medium text-text-primary tabular-nums">
              <span>9:41</span>
              <span>5G</span>
            </div>
            <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
              <RiCloseLine aria-hidden className="size-6 text-icon-primary" />
              <h3 className="text-heading-4-semibold text-text-primary">Acme Corp order form</h3>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 py-3 text-body-2-regular text-text-secondary tabular-nums">
              {TERMS.map(([h, b]) => (
                <div key={h} className="flex flex-col gap-0.5">
                  <p className="text-label-2-medium text-text-primary">{h}</p>
                  <p>{b}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-border-subtle px-4 pt-3 pb-6">
              <Button size="lg" className="w-full">
                Accept terms
              </Button>
            </div>
          </div>
        </div>
      </Frame>
      <Frame label="Form error summary" className="w-full">
        <div className="flex w-[420px] flex-col gap-3 rounded-large bg-surface-raised p-4 shadow-white-4">
          <div className="flex items-center justify-between">
            <h3 className="text-heading-4-semibold text-text-primary">New deal</h3>
            <RiCloseLine aria-hidden className="size-5 text-icon-primary" />
          </div>
          <div role="alert" className="flex gap-2 rounded-default border border-status-error-border bg-status-error-surface p-3">
            <RiErrorWarningFill aria-hidden className="size-5 shrink-0 text-status-error-icon" />
            <div className="flex flex-col gap-1 text-body-2-regular text-status-error-text">
              <p className="text-label-2-medium">2 fields need attention</p>
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                <li className="underline underline-offset-2">Deal value: enter an amount</li>
                <li className="underline underline-offset-2">Close date: pick a date after today</li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Deal name" defaultValue="Acme Corp renewal" />
            <Input label="Deal value" placeholder="$0" error="Enter an amount" isRequired />
          </div>
          <div className="flex items-center justify-end gap-2">
            <span className="text-body-2-regular text-text-secondary">Cancel</span>
            <Button size="md">Create deal</Button>
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Tabs */

function Count({ n }: { n: number }) {
  return <span className="ms-1.5 rounded-full bg-surface-secondary px-1.5 text-caption-1-medium text-text-secondary tabular-nums">{n}</span>;
}

function TabsStatesPreview() {
  return (
    <div className="flex w-[520px] flex-col gap-6">
      <Frame label="Counts and a disabled tab">
        <Tabs defaultSelectedKey="open">
          <TabList aria-label="Deals by status" className="border-b border-border-subtle">
            <Tab id="open">
              Open
              <Count n={12} />
            </Tab>
            <Tab id="won">
              Won
              <Count n={4} />
            </Tab>
            <Tab id="lost">
              Lost
              <Count n={2} />
            </Tab>
            <Tab id="archived" isDisabled>
              Archived
              <Count n={0} />
            </Tab>
          </TabList>
        </Tabs>
      </Frame>
      <Frame label="Overflow: tabs that don't fit move into More">
        <div className="flex w-[400px] max-w-full items-start border-b border-border-subtle">
          <Tabs defaultSelectedKey="overview" className="min-w-0 flex-1">
            <TabList aria-label="Account sections" className="overflow-hidden">
              <Tab id="overview">Overview</Tab>
              <Tab id="deals">
                Deals
                <Count n={3} />
              </Tab>
              <Tab id="contacts">
                Contacts
                <Count n={18} />
              </Tab>
              <Tab id="activity">Activity</Tab>
            </TabList>
          </Tabs>
          <span className="flex shrink-0 flex-col">
            <span className="flex items-center gap-0.5 px-3 pt-2 pb-1 text-label-2-medium text-text-secondary">
              More
              <RiArrowDownSLine aria-hidden className="size-4" />
            </span>
            <span className="h-0.5" />
          </span>
        </div>
        <div className="-mt-1 flex w-44 flex-col rounded-large border border-border-subtle bg-surface-raised p-1 shadow-white-2" style={{ marginInlineStart: 236 }}>
          {[
            ["Files", 7],
            ["Invoices", 5],
            ["Notes", 24],
          ].map(([label, n]) => (
            <span key={label} className="flex items-center justify-between rounded-small px-3 py-2 text-body-2-regular text-text-primary first:bg-surface-raised-hover">
              {label}
              <span className="text-caption-1-medium text-text-tertiary tabular-nums">{n}</span>
            </span>
          ))}
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Empty state */

function EmptyStatesPreview() {
  const card = "flex w-[300px] items-center justify-center rounded-large border border-border-subtle bg-surface-primary px-6 py-8";
  return (
    <div className="flex w-[640px] gap-6">
      <Frame label="Error">
        <div className={card}>
          <EmptyState
            icon={RiErrorWarningLine}
            title="Couldn't load contacts"
            description="The connection timed out. Your contacts are safe; try again"
            action={
              <Button variant="secondary" leadingIcon={RiRefreshLine}>
                Retry
              </Button>
            }
          />
        </div>
      </Frame>
      <Frame label="No access">
        <div className={card}>
          <EmptyState
            icon={RiLockLine}
            title="You don't have access to this pipeline"
            description="Enterprise renewals is owned by Marcus Lee. Ask for access to see its deals"
            action={<Button>Request access</Button>}
          />
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Tooltip */

const tip = "rounded-default border border-border-default bg-surface-raised shadow-white-2";

function TooltipStatesPreview() {
  return (
    <div className="flex w-[560px] items-start gap-12 pt-2">
      <Frame label="Rich (title + body)">
        <div className="flex flex-col items-start gap-1.5">
          <div className={cx(tip, "flex max-w-60 flex-col gap-0.5 px-2 py-1.5")}>
            <p className="text-label-3-medium text-text-primary">Weighted value</p>
            <p className="text-body-3-regular text-text-secondary tabular-nums">Deal value × stage probability. $48,000 at 60% counts as $28,800 in the forecast</p>
          </div>
          <span className="flex items-center gap-1 text-label-2-medium text-text-secondary underline decoration-dotted underline-offset-2">
            Weighted value
            <RiInformationLine aria-hidden className="size-4 text-icon-secondary" />
          </span>
        </div>
      </Frame>
      <Frame label="With shortcut">
        <div className="flex flex-col items-start gap-1.5">
          <div className={cx(tip, "flex items-center gap-2 py-0.5 ps-1.5 pe-1 text-body-3-regular text-text-primary")}>
            Search
            <span className="flex gap-0.5">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
          </div>
          <span className="flex size-9 items-center justify-center rounded-default border border-border-strong text-icon-primary">
            <RiSearchLine aria-hidden className="size-5" />
          </span>
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Switch */

/** Static switch face (md): track 44×24, thumb 16, on. */
function SwitchFace({ track, thumb = "bg-surface-primary", on = true }: { track: string; thumb?: string; on?: boolean }) {
  return (
    <span aria-hidden className={cx("flex h-6 w-11 shrink-0 items-center rounded-full p-1", track)}>
      <span className={cx("size-4 rounded-full", thumb, on && "translate-x-5 rtl:-translate-x-5")} />
    </span>
  );
}

// ponytail: hover/pressed for success and inverse are proposals (colour-mix toward the opposite surface); no tokens exist yet.
const deepen = (token: string, by: number) => `color-mix(in oklab, var(${token}) ${100 - by}%, var(--color-text-primary))`;

function SwitchStatesPreview() {
  const rows: { name: string; on: string; hover: string; pressed: string; thumb?: string; dark?: boolean; real?: "success" | "error" | "inverse" }[] = [
    { name: "Success", real: "success", on: "var(--color-icon-success)", hover: deepen("--color-icon-success", 12), pressed: deepen("--color-icon-success", 24) },
    { name: "Error", real: "error", on: "var(--color-action-destructive)", hover: "var(--color-action-destructive-hover)", pressed: "var(--color-action-destructive-pressed)" },
  ];
  const head = (
    <div className="grid grid-cols-[72px_repeat(4,64px)] items-center gap-3 text-label-3-medium text-text-tertiary">
      <span />
      <span>Off</span>
      <span>On</span>
      <span>Hover</span>
      <span>Pressed</span>
    </div>
  );
  return (
    <div className="flex w-[440px] flex-col gap-4">
      <div className="flex flex-col gap-3">
        {head}
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[72px_repeat(4,64px)] items-center gap-3">
            <span className="text-label-2-medium text-text-primary">{r.name}</span>
            <Switch intent={r.real} aria-label={`${r.name} off`} />
            <Switch intent={r.real} defaultSelected aria-label={`${r.name} on`} />
            <span style={{ ["--t" as string]: r.hover }}>
              <SwitchFace track="bg-(--t)" />
            </span>
            <span style={{ ["--t" as string]: r.pressed }}>
              <SwitchFace track="bg-(--t)" />
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-large bg-surface-inverse p-4">
        <div className="grid grid-cols-[72px_repeat(4,64px)] items-center gap-3 text-label-3-medium text-text-inverse opacity-70">
          <span />
          <span>Off</span>
          <span>On</span>
          <span>Hover</span>
          <span>Pressed</span>
        </div>
        <div className="grid grid-cols-[72px_repeat(4,64px)] items-center gap-3">
          <span className="text-label-2-medium text-text-inverse">Inverse</span>
          <SwitchFace on={false} track="bg-alpha-white-20 dark:bg-alpha-black-20" thumb="bg-icon-inverse opacity-60" />
          <SwitchFace track="bg-icon-inverse" thumb="bg-surface-inverse" />
          <span style={{ ["--t" as string]: "color-mix(in oklab, var(--color-icon-inverse) 86%, var(--color-surface-inverse))" }}>
            <SwitchFace track="bg-(--t)" thumb="bg-surface-inverse" />
          </span>
          <span style={{ ["--t" as string]: "color-mix(in oklab, var(--color-icon-inverse) 72%, var(--color-surface-inverse))" }}>
            <SwitchFace track="bg-(--t)" thumb="bg-surface-inverse" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- Expandable card */

function ExpandableStatesPreview() {
  const states: { label: string; className?: string; isDisabled?: boolean }[] = [
    { label: "Hover: Border/Strong", className: "border-border-strong" },
    { label: "Focus: ring", className: "border-border-focus ring-2 ring-focus-ring ring-offset-2 ring-offset-surface-primary" },
    { label: "Pressed: fill", className: "border-border-strong bg-surface-raised-pressed" },
    { label: "Disabled: 50%", isDisabled: true },
  ];
  const titles = ["Acme Corp", "Northwind", "Globex", "Initech"];
  return (
    <div className="grid w-[560px] grid-cols-2 gap-x-6 gap-y-4">
      {states.map((s, i) => (
        <Frame key={s.label} label={s.label}>
          <ExpandableCard title={titles[i]} defaultExpanded={false} isDisabled={s.isDisabled} className={s.className}>
            {null}
          </ExpandableCard>
        </Frame>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- File upload item */

function FileRow({
  name,
  meta,
  progress,
  status,
  action,
}: {
  name: string;
  meta: ReactNode;
  progress?: number;
  status?: "done" | "failed";
  action: ComponentType<{ className?: string }>;
}) {
  const Action = action;
  return (
    <div className={cx("flex w-full items-start gap-3 rounded-large border border-border-subtle bg-surface-raised p-3", status === "failed" && "border-border-destructive")}>
      <span
        className={cx(
          "flex size-9 shrink-0 items-center justify-center rounded-default",
          status === "failed" ? "bg-status-error-surface text-status-error-icon" : "bg-surface-icon text-icon-secondary",
        )}
      >
        {status === "failed" ? <RiErrorWarningLine aria-hidden className="size-5" /> : <RiFileTextLine aria-hidden className="size-5" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-label-1-medium text-text-primary">{name}</span>
          {status === "done" && <RiCheckboxCircleLine aria-label="Uploaded" className="size-4 shrink-0 text-icon-success" />}
        </span>
        <span className="text-body-3-regular text-text-secondary tabular-nums">{meta}</span>
        {progress !== undefined && (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
            <div className="h-full w-full rounded-full bg-action-primary" style={{ transform: `translateX(${progress - 100}%)` }} />
          </div>
        )}
      </div>
      <span className="-m-1 flex size-8 shrink-0 items-center justify-center rounded-default text-icon-secondary">
        <Action className="size-5" />
      </span>
    </div>
  );
}

function FileUploadStatesPreview() {
  return (
    <div className="flex w-[400px] max-w-full flex-col gap-3">
      <Frame label="Uploading, cancel">
        <FileRow name="Acme Corp – order form.pdf" meta="1.8 MB of 2.8 MB · 64%" progress={64} action={RiCloseLine} />
      </Frame>
      <Frame label="Complete, remove">
        <FileRow name="Northwind pricing v3.xlsx" meta="412 KB" status="done" action={RiDeleteBinLine} />
      </Frame>
      <Frame label="Failed, retry">
        <FileRow
          name="Call recording – Oct 9.m4a"
          meta={
            <span className="text-label-3-medium text-text-destructive">
              Upload failed · <span className="text-text-primary underline underline-offset-2">Retry</span>
            </span>
          }
          status="failed"
          action={RiCloseLine}
        />
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- Skeleton shimmer, disabled opacity, tag colours */

const SHIMMER_CSS = `
@keyframes gp-shimmer { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
.gp-shimmer { position: relative; overflow: hidden; }
.gp-shimmer::after {
  content: ""; position: absolute; inset: 0; transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, var(--color-surface-primary-hover), transparent);
}
@media (prefers-reduced-motion: no-preference) {
  .gp-shimmer::after { animation: gp-shimmer 1.6s var(--ease-standard) infinite; }
}
`;

function Shim({ className }: { className?: string }) {
  return <div aria-hidden className={cx("gp-shimmer h-4 rounded-default bg-surface-raised", className)} />;
}

const tint = (token: string) => ({
  background: `color-mix(in oklab, var(${token}) 14%, transparent)`,
  borderColor: `color-mix(in oklab, var(${token}) 40%, transparent)`,
});

function CategoryTag({ token, children }: { token: string; children: ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-small border px-2 text-label-3-medium text-text-primary" style={tint(token)}>
      <span className="size-2 rounded-full" style={{ background: `var(${token})` }} />
      {children}
    </span>
  );
}

function SkeletonMiscPreview() {
  return (
    <div className="flex w-[620px] flex-col gap-5">
      <style>{SHIMMER_CSS}</style>
      <div className="flex gap-6">
        <Frame label="Shimmer sweep (motion-safe)">
          <div role="status" className="flex w-[260px] flex-col gap-3 rounded-large border border-border-subtle bg-surface-primary p-4">
            <span className="sr-only">Loading deal</span>
            <div className="flex items-center gap-3">
              <Shim className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Shim className="w-3/4" />
                <Shim className="h-3 w-1/2" />
              </div>
            </div>
            <Shim />
            <Shim className="w-5/6" />
          </div>
        </Frame>
        <Frame label="Disabled opacity: 40% (most controls) vs 50% (cards)">
          <div className="flex flex-col gap-3">
            {[40, 50].map((o) => (
              <div key={o} className="flex items-center gap-3">
                <span className="w-9 text-label-3-medium text-text-tertiary tabular-nums">{o}%</span>
                <div className={cx("flex items-center gap-3", o === 40 ? "opacity-40" : "opacity-50")}>
                  <Button size="md">Save deal</Button>
                  <Button size="md" variant="secondary">
                    Export
                  </Button>
                  <Tag color="green" size="sm">
                    Won
                  </Tag>
                </div>
              </div>
            ))}
          </div>
        </Frame>
      </div>
      <Frame label="Tag colours from data-categorical tokens (purple, cyan and magenta have no slot yet)">
        <div className="flex flex-wrap gap-2">
          <CategoryTag token="--color-data-categorical-8">Enterprise</CategoryTag>
          <CategoryTag token="--color-data-categorical-2">Inbound</CategoryTag>
          <CategoryTag token="--color-data-categorical-3">Renewal</CategoryTag>
          <CategoryTag token="--color-data-categorical-4">Partner</CategoryTag>
          <CategoryTag token="--color-data-categorical-5">At risk</CategoryTag>
          <CategoryTag token="--color-data-categorical-7">Strategic</CategoryTag>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-label-3-medium text-text-tertiary">Proposed new slots</span>
          <CategoryTag token="--color-violet-500">Purple · Events</CategoryTag>
          <CategoryTag token="--color-teal-500">Cyan · Referral</CategoryTag>
          <CategoryTag token="--color-magenta-500">Magenta · Outbound</CategoryTag>
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------- RTL and reduced motion */

function DirectionSample({ dir }: { dir: "ltr" | "rtl" }) {
  const ar = dir === "rtl";
  return (
    <div dir={dir} className="flex w-[300px] flex-col gap-3 rounded-large border border-border-subtle bg-surface-primary p-4">
      <Breadcrumbs>
        <BreadcrumbItem href="#">{ar ? "الصفقات" : "Deals"}</BreadcrumbItem>
        <BreadcrumbItem href="#">{ar ? "التجديدات" : "Renewals"}</BreadcrumbItem>
        <BreadcrumbItem>{ar ? "أكمي كورب" : "Acme Corp"}</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center gap-3 rounded-default border border-border-subtle bg-surface-raised p-3">
        <Avatar name="Acme Corp" size="md" className="rounded-default" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-label-2-medium text-text-primary">{ar ? "تجديد أكمي" : "Acme renewal"}</span>
          <span className="text-body-3-regular text-text-secondary">{ar ? "التفاوض" : "Negotiation"}</span>
        </div>
        <span dir="ltr" className="text-label-2-medium text-text-primary tabular-nums">
          $48,000
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" leadingIcon={RiArrowLeftLine}>
          {ar ? "رجوع" : "Back"}
        </Button>
        <Button size="sm" trailingIcon={RiArrowRightLine} className="ms-auto">
          {ar ? "المرحلة التالية" : "Next stage"}
        </Button>
      </div>
    </div>
  );
}

function RtlMotionPreview() {
  return (
    <div className="flex w-[700px] flex-col gap-5">
      <div className="flex gap-6">
        <Frame label="LTR">
          <DirectionSample dir="ltr" />
        </Frame>
        <Frame label="RTL (dir=rtl): crumbs, icons and alignment mirror; numbers stay LTR">
          <DirectionSample dir="rtl" />
        </Frame>
      </div>
      <Frame label="Reduced motion: loops hold one frame">
        <div className="flex items-start gap-6 rounded-large border border-border-subtle bg-surface-primary p-4">
          <div className="flex flex-col gap-2">
            <span className="text-label-3-medium text-text-secondary">Shimmer frames</span>
            {[10, 50, 90].map((x) => (
              <div key={x} className="relative h-3 w-28 overflow-hidden rounded-default bg-surface-raised">
                <span className="absolute inset-y-0 w-8 bg-surface-primary-hover" style={{ insetInlineStart: `calc(${x}% - 16px)` }} />
              </div>
            ))}
            <span className="text-label-3-medium text-text-tertiary">Reduced: plain block</span>
            <SkeletonBlock className="h-3 w-28 animate-none" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-label-3-medium text-text-secondary">Spinner frames</span>
            <div className="flex gap-2">
              {[0, 120, 240].map((deg) => (
                <RiLoader4Line key={deg} aria-hidden className="size-6 text-icon-secondary" style={{ transform: `rotate(${deg}deg)` }} />
              ))}
            </div>
            <span className="text-label-3-medium text-text-tertiary">Reduced: still arc + label</span>
            <span className="flex items-center gap-1.5 text-body-3-regular text-text-secondary">
              <RiLoader4Line aria-hidden className="size-4 text-icon-secondary" />
              Loading
            </span>
          </div>
          <ul className="m-0 flex flex-1 list-none flex-col gap-1.5 p-0 text-body-3-regular text-text-secondary">
            <li className="text-label-2-medium text-text-primary">What freezes</li>
            <li>Skeleton shimmer and pulse: static fill</li>
            <li>Spinner and loading dots: one still frame</li>
            <li>Button press scale and switch slide: instant</li>
            <li>Modal scale-in: fade only</li>
            <li>Toast timer bar: hidden, toast stays until closed</li>
            <li>AI text shimmer: plain secondary text</li>
          </ul>
        </div>
      </Frame>
    </div>
  );
}

export const PREVIEWS: Record<string, ComponentType> = {
  "Input: read-only, character count, async validation": InputStatesPreview,
  "Toast: action, stacking, auto-dismiss": ToastStatesPreview,
  "Avatar: presence and square logo": AvatarStatesPreview,
  "Modal: long content and mobile full screen": ModalStatesPreview,
  "Tabs: overflow, counts, disabled": TabsStatesPreview,
  "Empty state: error and no access": EmptyStatesPreview,
  "Tooltip: rich and with shortcut": TooltipStatesPreview,
  "Switch: success, error and inverse hover/pressed": SwitchStatesPreview,
  "Expandable card: hover, focus, pressed, disabled": ExpandableStatesPreview,
  "File upload item": FileUploadStatesPreview,
  "Skeleton shimmer, disabled opacity, tag colours": SkeletonMiscPreview,
  "RTL and reduced-motion frames": RtlMotionPreview,
};
