"use client";

import { useState, type ComponentType, type ReactNode } from "react";
import {
  RiAlarmLine,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightLine,
  RiArrowRightSLine,
  RiAtLine,
  RiBold,
  RiCheckDoubleLine,
  RiCheckLine,
  RiDeleteBinLine,
  RiFileTextLine,
  RiItalic,
  RiLinkM,
  RiListUnordered,
  RiMailLine,
  RiNotification3Line,
  RiSparkling2Line,
  RiTimeLine,
  RiToolsLine,
  RiUserAddLine,
} from "@remixicon/react";
import { Button, type IconComponent } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badge/badge";
import { TokenInput } from "@/components/base/input/token-input";
import { Textarea } from "@/components/base/input/textarea";
import { Chip } from "@/components/base/label/chip";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { UserMessage } from "@/components/ai/user-message";
import { AssistantMessage } from "@/components/ai/assistant-message";
import { Citation } from "@/components/ai/source";
import { PromptInput } from "@/components/ai/prompt-input";
import { cx } from "@/utils/cx";

const panel = "rounded-large border border-border-subtle bg-surface-raised";
const popover = "rounded-default border border-border-default bg-surface-raised shadow-white-2";

/* ---------------------------------------------------------------- Email composer */

function EmailComposerPreview() {
  return (
    <div className={cx(panel, "flex w-full max-w-160 flex-col")}>
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
        <span className="text-label-1-medium text-text-primary">New email · Acme Corp renewal</span>
        <Button size="sm" variant="ghost" trailingIcon={RiArrowDownSLine}>
          Template: Demo follow-up
        </Button>
      </div>
      <div className="flex flex-col gap-2 px-4 pt-3">
        <TokenInput label="To" defaultValue={["grace.lin@acme.com", "dev.patel@acme.com"]} />
        <div className="flex items-center gap-3 border-b border-border-subtle pb-2">
          <span className="text-label-2-medium text-text-secondary">Subject</span>
          <span className="text-body-2-regular text-text-primary">Next steps after Tuesday&apos;s demo</span>
        </div>
      </div>
      <div className="flex items-center gap-0.5 px-3 pt-2">
        <IconButton size="sm" icon={RiBold} label="Bold" />
        <IconButton size="sm" icon={RiItalic} label="Italic" />
        <IconButton size="sm" icon={RiListUnordered} label="Bulleted list" />
        <IconButton size="sm" icon={RiLinkM} label="Insert link" />
      </div>
      <div className="flex flex-col gap-2 px-4 py-2 text-body-2-regular text-text-primary">
        <p>Hi Grace,</p>
        <p>Thanks for the time on Tuesday. As promised, here is a summary of what we covered:</p>
        <ul className="list-disc ps-5 text-text-primary">
          <li>Renewal for 40 seats at <span className="tabular-nums">$48,000</span> per year</li>
          <li>Pipeline reporting rolled out to the EMEA team in Q1</li>
        </ul>
        <p>I&apos;ve attached the proposal. Does Thursday work for a quick call with Dev?</p>
      </div>
      <div className="px-4 pb-3">
        <Chip type="input" icon={RiFileTextLine} onRemove={() => {}}>
          Acme renewal proposal.pdf · 240 KB
        </Chip>
      </div>
      <div className="flex items-center justify-between border-t border-border-subtle px-4 py-2.5">
        <IconButton icon={RiDeleteBinLine} label="Discard draft" />
        <div className="flex items-center gap-2">
          <Button variant="secondary" leadingIcon={RiTimeLine}>
            Schedule
          </Button>
          <Button>Send</Button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Calendar / scheduler */

const DAYS = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11"];
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16];
const ROW = 32;
const MEETINGS = [
  { day: 0, start: 9.5, end: 10.5, title: "Acme Corp demo", who: "Grace Lin" },
  { day: 1, start: 13, end: 14, title: "Northwind pricing call", who: "Tom Reyes", selected: true },
  { day: 2, start: 10, end: 11.5, title: "Halden Logistics QBR", who: "Priya Shah" },
  { day: 3, start: 15, end: 16, title: "Pipeline review", who: "Sales team" },
  { day: 4, start: 11, end: 11.5, title: "Kestrel intro", who: "Ana Ruiz" },
];

function CalendarPreview() {
  const [view, setView] = useState<"Day" | "Week">("Week");
  return (
    <div className="flex w-full max-w-180 gap-3">
      <div className={cx(panel, "flex min-w-0 flex-1 flex-col")}>
        <div className="flex items-center gap-2 border-b border-border-subtle px-3 py-2">
          <Button size="sm" variant="secondary">Today</Button>
          <IconButton size="sm" icon={RiArrowLeftSLine} label="Previous week" />
          <IconButton size="sm" icon={RiArrowRightSLine} label="Next week" />
          <span className="text-label-1-medium text-text-primary tabular-nums">Dec 7 – 11, 2026</span>
          <div className="ms-auto flex rounded-small border border-border-default p-0.5">
            {(["Day", "Week"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cx(
                  "rounded-small px-2.5 py-0.5 text-label-2-medium outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                  view === v ? "bg-surface-secondary text-text-primary" : "text-text-secondary",
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[40px_repeat(5,1fr)] border-b border-border-subtle">
          <span />
          {DAYS.map((d, i) => (
            <span key={d} className={cx("py-1.5 text-center text-label-2-medium tabular-nums", i === 0 ? "text-text-brand" : "text-text-secondary")}>
              {d}
            </span>
          ))}
        </div>
        <div className="relative grid grid-cols-[40px_repeat(5,1fr)]">
          <div className="flex flex-col">
            {HOURS.map((h) => (
              <span key={h} style={{ height: ROW }} className="pe-1.5 pt-0.5 text-end text-caption-1-medium text-text-tertiary tabular-nums">
                {h}:00
              </span>
            ))}
          </div>
          {DAYS.map((d, day) => (
            <div key={d} className="relative border-s border-border-subtle">
              {HOURS.map((h) => (
                <div key={h} style={{ height: ROW }} className="border-b border-border-subtle last:border-b-0" />
              ))}
              {MEETINGS.filter((m) => m.day === day).map((m) => (
                <div
                  key={m.title}
                  style={{ top: (m.start - 9) * ROW + 1, height: (m.end - m.start) * ROW - 2 }}
                  className={cx(
                    "absolute inset-x-1 overflow-hidden rounded-small border-s-2 px-1.5 py-0.5",
                    m.selected ? "border-action-primary bg-surface-primary-selected" : "border-border-strong bg-surface-secondary",
                  )}
                >
                  <p className="truncate text-caption-1-medium text-text-primary">{m.title}</p>
                  {m.end - m.start >= 1 && <p className="truncate text-caption-1-medium text-text-tertiary">{m.who}</p>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className={cx(panel, "flex w-48 shrink-0 flex-col gap-2 p-3")}>
        <span className="text-label-1-medium text-text-primary">Book a slot</span>
        <span className="text-caption-1-medium text-text-tertiary">30 min with Grace Lin · Thu 10</span>
        {["9:30", "11:00", "13:30", "14:00", "16:30"].map((t, i) => (
          <button
            key={t}
            className={cx(
              "rounded-small border px-3 py-1.5 text-start text-label-2-medium tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
              i === 1 ? "border-border-selected bg-surface-primary-selected text-text-brand" : "border-border-default text-text-primary hover:bg-surface-primary-hover",
            )}
          >
            {t}
          </button>
        ))}
        <Button size="sm" className="mt-1">Book 11:00</Button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Stepper / wizard */

const STEPS = ["Upload", "Map fields", "Review", "Import"];
const MAPPING = [
  { col: "Company", sample: "Acme Corp", field: "Account name", ok: true },
  { col: "Contact", sample: "Grace Lin", field: "Contact name", ok: true },
  { col: "E-mail", sample: "grace.lin@acme.com", field: "Email", ok: true },
  { col: "ARR (USD)", sample: "48000", field: "Deal value", ok: true },
  { col: "Stage_2024", sample: "Negotiation", field: "Choose a field", ok: false },
];

function StepperPreview() {
  const current = 1;
  return (
    <div className={cx(panel, "flex w-full max-w-160 flex-col")}>
      <ol className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2 last:flex-none">
            <span
              className={cx(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-label-3-medium tabular-nums",
                i < current && "bg-surface-secondary text-icon-primary",
                i === current && "bg-action-primary text-text-button-primary",
                i > current && "border border-border-default text-text-tertiary",
              )}
              aria-current={i === current ? "step" : undefined}
            >
              {i < current ? <RiCheckLine aria-hidden className="size-3.5" /> : i + 1}
            </span>
            <span className={cx("whitespace-nowrap text-label-2-medium", i === current ? "text-text-primary" : "text-text-secondary")}>{s}</span>
            {i < STEPS.length - 1 && <span aria-hidden className="h-px flex-1 bg-border-default" />}
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-2 px-4 py-3">
        <p className="text-body-2-regular text-text-secondary">
          Match columns in <span className="text-text-primary">q4-leads.csv</span> to CRM fields · <span className="tabular-nums">1,284</span> rows
        </p>
        <table className="w-full text-start">
          <thead>
            <tr className="border-b border-border-subtle text-caption-1-medium text-text-tertiary">
              <th className="py-1.5 text-start font-medium">CSV column</th>
              <th className="py-1.5 text-start font-medium">Sample</th>
              <th className="py-1.5 text-start font-medium">CRM field</th>
            </tr>
          </thead>
          <tbody>
            {MAPPING.map((r) => (
              <tr key={r.col} className="border-b border-border-subtle last:border-b-0">
                <td className="py-1.5 text-label-2-medium text-text-primary">{r.col}</td>
                <td className="py-1.5 text-body-2-regular text-text-secondary tabular-nums">{r.sample}</td>
                <td className="py-1.5">
                  <span
                    className={cx(
                      "flex h-8 w-44 items-center justify-between rounded-small border px-2.5 text-body-2-regular",
                      r.ok ? "border-border-default text-text-primary" : "border-status-warning-border text-text-tertiary",
                    )}
                  >
                    {r.field}
                    <RiArrowDownSLine aria-hidden className="size-4 text-icon-secondary" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border-subtle px-4 py-2.5">
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">4 of 5 columns mapped</span>
        <div className="flex gap-2">
          <Button variant="secondary">Back</Button>
          <Button>Continue</Button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Notification center */

type Note = { id: string; kind: "mention" | "assigned" | "reminder"; text: ReactNode; time: string; unread: boolean; group: "Today" | "Earlier"; who?: string };
const NOTES: Note[] = [
  { id: "1", kind: "mention", who: "Priya Shah", text: <><b className="font-semibold">Priya Shah</b> mentioned you on Acme renewal</>, time: "12 min ago", unread: true, group: "Today" },
  { id: "2", kind: "assigned", text: <>Deal assigned: <b className="font-semibold">Halden Logistics</b> · <span className="tabular-nums">$72,500</span></>, time: "1 h ago", unread: true, group: "Today" },
  { id: "3", kind: "reminder", text: <>Reminder: follow up with <b className="font-semibold">Grace Lin</b></>, time: "9:00", unread: false, group: "Today" },
  { id: "4", kind: "mention", who: "Tom Reyes", text: <><b className="font-semibold">Tom Reyes</b> mentioned you on Northwind pricing</>, time: "Fri", unread: false, group: "Earlier" },
];
const KIND_ICON = { assigned: RiUserAddLine, reminder: RiAlarmLine, mention: RiAtLine };

function NoteList({ notes, read }: { notes: Note[]; read: boolean }) {
  return (
    <div className="flex flex-col">
      {(["Today", "Earlier"] as const).map((g) => {
        const items = notes.filter((n) => n.group === g);
        if (!items.length) return null;
        return (
          <section key={g} className="flex flex-col">
            <h4 className="px-4 pt-2 pb-1 text-caption-1-medium text-text-tertiary">{g}</h4>
            {items.map((n) => {
              const Icon = KIND_ICON[n.kind];
              const unread = n.unread && !read;
              return (
                <div key={n.id} className="flex items-start gap-3 px-4 py-2 hover:bg-surface-raised-hover">
                  {n.who ? (
                    <Avatar name={n.who} size="md" />
                  ) : (
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-secondary">
                      <Icon aria-hidden className="size-4 text-icon-secondary" />
                    </span>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className={cx("text-body-2-regular", unread ? "text-text-primary" : "text-text-secondary")}>{n.text}</p>
                    <span className="text-caption-1-medium text-text-tertiary tabular-nums">{n.time}</span>
                  </div>
                  {unread && <span aria-label="Unread" className="mt-1.5 size-2 shrink-0 rounded-full bg-action-primary" />}
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

function NotificationPanel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className={cx(popover, "flex w-90 flex-col overflow-hidden")}>
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="text-label-1-medium text-text-primary">Notifications</span>
        {action}
      </div>
      {children}
    </div>
  );
}

function NotificationCenterPreview() {
  const [read, setRead] = useState(false);
  const tabs = [
    { id: "all", label: "All", notes: NOTES },
    { id: "mentions", label: "Mentions", notes: NOTES.filter((n) => n.kind === "mention") },
    { id: "assigned", label: "Assigned", notes: NOTES.filter((n) => n.kind === "assigned") },
  ];
  return (
    <div className="flex flex-wrap items-start gap-4">
      <NotificationPanel
        action={
          <Button size="sm" variant="ghost" leadingIcon={RiCheckDoubleLine} onPress={() => setRead(true)} isDisabled={read}>
            Mark all as read
          </Button>
        }
      >
        <Tabs className="gap-0">
          <TabList aria-label="Notification filter" className="border-b border-border-subtle px-2">
            {tabs.map((t) => (
              <Tab key={t.id} id={t.id}>
                {t.label}
              </Tab>
            ))}
          </TabList>
          {tabs.map((t) => (
            <TabPanel key={t.id} id={t.id} className="pb-2">
              <NoteList notes={t.notes} read={read} />
            </TabPanel>
          ))}
        </Tabs>
      </NotificationPanel>
      <NotificationPanel>
        <EmptyState
          icon={RiNotification3Line}
          title="You're all caught up"
          description="Mentions, assigned deals and reminders will show up here"
          className="py-10"
        />
      </NotificationPanel>
    </div>
  );
}

/* ---------------------------------------------------------------- Edit and resend (AI) */

function EditAndResendPreview() {
  const [version, setVersion] = useState(2);
  return (
    <div className="grid w-full max-w-200 gap-6 md:grid-cols-2">
      <div className="flex flex-col items-end gap-1">
        <div className="flex w-full flex-col gap-2 rounded-large border border-border-default bg-surface-secondary p-3">
          <Textarea aria-label="Edit message" rows={3} defaultValue="Which deals over $40,000 are likely to slip this quarter, and why?" />
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="secondary">Cancel</Button>
            <Button size="sm">Save and resend</Button>
          </div>
        </div>
        <span className="text-caption-1-medium text-text-tertiary">Editing creates a new version of the answer</span>
      </div>
      <div className="flex flex-col gap-3">
        <UserMessage timestamp="Edited">Which deals over $40,000 are likely to slip this quarter, and why?</UserMessage>
        <AssistantMessage disclaimer={null} actions={{ versions: { current: version, total: 2, onChange: setVersion } }}>
          {version === 2 ? (
            <p>
              Two deals over <span className="tabular-nums">$40,000</span> are at risk. Halden Logistics (<span className="tabular-nums">$72,500</span>) has had no reply
              in 18 days, and Acme Corp (<span className="tabular-nums">$48,000</span>) moved its legal review to January.
            </p>
          ) : (
            <p>
              Three deals look likely to slip: Halden Logistics, Acme Corp and Kestrel Foods. All three have close dates this month and no activity in the last two weeks.
            </p>
          )}
        </AssistantMessage>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Source preview (AI) */

function SourcePreviewPreview() {
  return (
    <div className="relative w-full max-w-140 pb-40">
      <p className="text-body-1-regular text-text-primary">
        Acme Corp is ready to renew at <span className="tabular-nums">$48,000</span>, but legal wants the data processing addendum signed first
        <span className="rounded-sm bg-surface-secondary ring-2 ring-focus-ring">
          <Citation index={1} />
        </span>
        . Grace Lin asked for a call with Dev Patel before Thursday<Citation index={2} />, and the last pricing change was approved in October
        <Citation index={3} />.
      </p>
      <div role="dialog" aria-label="Source 1 preview" className={cx(popover, "absolute top-20 left-24 flex w-80 flex-col gap-2 p-3")}>
        <div className="flex items-center gap-2">
          <RiMailLine aria-hidden className="size-4 text-icon-secondary" />
          <span className="text-caption-1-medium text-text-tertiary">Email · Dec 3, 2026</span>
        </div>
        <span className="text-label-1-medium text-text-primary">Re: Renewal paperwork</span>
        <span className="text-caption-1-medium text-text-secondary">From Grace Lin &lt;grace.lin@acme.com&gt;</span>
        <p className="line-clamp-2 text-body-2-regular text-text-secondary">
          Happy to move ahead with the 40-seat renewal. Our legal team needs the DPA countersigned before we can issue the PO, can you send it over this week?
        </p>
        <Button size="sm" variant="link" className="self-start">Open email</Button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Mode or model picker (AI) */

const MODES = [
  { id: "quick", label: "Quick", desc: "Fast answers from recent deals and activity" },
  { id: "thorough", label: "Thorough", desc: "Reads emails, calls and notes. Takes longer" },
];

function ModePickerPreview() {
  const [mode, setMode] = useState("thorough");
  const [value, setValue] = useState("Summarise every open deal with Northwind Traders");
  const current = MODES.find((m) => m.id === mode)!;
  return (
    <div className="flex w-full max-w-140 flex-col gap-1">
      <div role="listbox" aria-label="Answer mode" className={cx(popover, "flex w-72 flex-col p-1")}>
        {MODES.map((m) => (
          <button
            key={m.id}
            role="option"
            aria-selected={m.id === mode}
            onClick={() => setMode(m.id)}
            className="flex items-start gap-2 rounded-small px-2.5 py-2 text-start outline-none hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-label-1-medium text-text-primary">{m.label}</span>
              <span className="text-caption-1-medium text-text-tertiary">{m.desc}</span>
            </span>
            {m.id === mode && <RiCheckLine aria-hidden className="mt-0.5 size-4 shrink-0 text-icon-primary" />}
          </button>
        ))}
      </div>
      <PromptInput
        value={value}
        onChange={setValue}
        onSubmit={() => {}}
        context={
          <span className="inline-flex h-7 items-center gap-1 rounded-full border border-border-default bg-surface-secondary px-2.5 text-label-2-medium text-text-primary">
            {current.label}
            <RiArrowDownSLine aria-hidden className="size-4 rotate-180 text-icon-secondary" />
          </span>
        }
        hint={null}
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Live model wiring (AI) */

function Node({ icon: Icon, title, detail }: { icon: IconComponent; title: string; detail: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-default border border-border-default bg-surface-primary p-2.5">
      <Icon aria-hidden className="size-4 text-icon-secondary" />
      <span className="text-label-2-medium text-text-primary">{title}</span>
      <span className="text-caption-1-medium text-text-tertiary">{detail}</span>
    </div>
  );
}

const Arrow = () => <RiArrowRightLine aria-hidden className="size-4 shrink-0 self-center text-icon-tertiary" />;

function LiveWiringPreview() {
  return (
    <div className={cx(panel, "flex w-full max-w-180 flex-col gap-4 p-4")}>
      <div className="flex items-stretch gap-2">
        <Node icon={RiSparkling2Line} title="Composer" detail="PromptInput sends the message" />
        <Arrow />
        <Node icon={RiArrowRightSLine} title="/api/chat" detail="useChat streams parts back" />
        <Arrow />
        <Node icon={RiToolsLine} title="Tool calls" detail="Each call becomes an AgentLog step" />
        <Arrow />
        <Node icon={RiFileTextLine} title="Answer" detail="StreamingResponse with citations" />
      </div>
      <div className="flex flex-col gap-1.5 rounded-default bg-surface-secondary p-3">
        {[
          ["tool-call searchDeals", "Searching deals over $40,000", "done"],
          ["tool-call readEmails", "Reading 12 emails from Acme Corp", "done"],
          ["text-delta", "Writing the answer", "running"],
        ].map(([part, step, status]) => (
          <div key={part} className="flex items-center gap-3">
            <code className="w-44 shrink-0 text-code-2-regular text-text-tertiary">{part}</code>
            <RiArrowRightLine aria-hidden className="size-3.5 text-icon-tertiary" />
            <span className="flex-1 text-body-2-regular text-text-primary">{step}</span>
            {status === "done" ? (
              <RiCheckLine aria-label="Done" className="size-4 text-icon-success" />
            ) : (
              <span aria-label="Streaming" className="size-2 rounded-full bg-ai-accent motion-safe:animate-pulse" />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-caption-1-medium text-text-secondary">
        <Badge color="success" size="sm" dot>
          Connected
        </Badge>
        <span className="tabular-nums">claude-sonnet-4-5 · 1.2s first token · 38 tokens/s</span>
      </div>
    </div>
  );
}

export const PREVIEWS: Record<string, ComponentType> = {
  "Email composer": EmailComposerPreview,
  "Calendar / scheduler": CalendarPreview,
  "Stepper / wizard": StepperPreview,
  "Notification center": NotificationCenterPreview,
  "Edit and resend": EditAndResendPreview,
  "Source preview": SourcePreviewPreview,
  "Mode or model picker": ModePickerPreview,
  "Live model wiring": LiveWiringPreview,
};
