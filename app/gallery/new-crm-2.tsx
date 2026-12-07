"use client";

import { useState, type ReactNode } from "react";
import { Scheduler, SlotPicker, type SchedulerEvent, type Slot } from "@/components/application/scheduler/scheduler";
import { Stepper, Wizard } from "@/components/base/stepper/stepper";
import { NotificationCenter, NotificationTrigger, type NotificationItem } from "@/components/application/notification-center/notification-center";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { cx } from "@/utils/cx";
import { Section } from "./section";


function Caption({ children }: { children: ReactNode }) {
  return <p className="text-body-2-regular text-text-secondary">{children}</p>;
}

/* Scheduler: fixed dates so server and client agree */

const NOW = new Date(2026, 11, 8, 11, 20);
const at = (day: number, h: number, m = 0) => new Date(2026, 11, day, h, m);

const EVENTS: SchedulerEvent[] = [
  { id: "e1", title: "Acme Corp demo", start: at(7, 9, 30), end: at(7, 10, 30), description: "Grace Lin" },
  { id: "e2", title: "Northwind pricing call", start: at(8, 13), end: at(8, 14), tone: "brand", description: "Tom Reyes" },
  { id: "e3", title: "Halden Logistics QBR", start: at(9, 10), end: at(9, 11, 30), description: "Priya Shah" },
  { id: "e4", title: "Forecast sync", start: at(9, 10, 30), end: at(9, 11, 30), tone: "success", description: "Sales leads" },
  { id: "e5", title: "Pipeline review", start: at(10, 15), end: at(10, 16), description: "Sales team" },
  { id: "e6", title: "Kestrel intro", start: at(11, 11), end: at(11, 11, 30), tone: "warning" },
  { id: "e8", title: "Private", start: at(11, 14), end: at(11, 15), description: "Disabled", isDisabled: true },
  { id: "e7", title: "Contract redlines", start: at(8, 9), end: at(8, 10), tone: "error", description: "Legal review overdue" },
];

const SLOTS: Slot[] = [
  [10, 9, 30],
  [10, 11, 0],
  [10, 13, 30],
  [10, 14, 0],
  [10, 16, 30],
  [11, 9, 0],
  [11, 10, 0],
].map(([d, h, m], i) => ({ start: at(d, h, m), end: at(d, h, m + 30), isDisabled: i === 2 }));

function SchedulerDemo() {
  const [pressed, setPressed] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const time = (d: Date) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return (
    <div className="flex flex-col gap-6">
      <Caption>Week view. Overlapping meetings on Wednesday sit side by side; the line marks the current time</Caption>
      <div className="flex flex-wrap items-start gap-4">
        <Scheduler events={EVENTS} defaultDate={NOW} now={NOW} onEventPress={(e) => setPressed(e.title)} className="max-w-180 flex-1 basis-120" />
        <div className="flex w-56 shrink-0 flex-col gap-3 rounded-large border border-border-subtle bg-surface-raised p-3">
          <SlotPicker slots={SLOTS} label="Book a slot" description="30 min with Grace Lin" onSelect={setSlot} />
          <Button size="sm" isDisabled={!slot}>
            {slot ? `Book ${time(slot.start)}` : "Pick a time"}
          </Button>
        </div>
      </div>
      <p aria-live="polite" className="text-body-3-regular text-text-tertiary">
        {pressed ? `Opened: ${pressed}` : "Press a meeting to open it"}
      </p>
      <Caption>Day view, 8 to 18, no toolbar</Caption>
      <Scheduler events={EVENTS} defaultView="day" defaultDate={at(9, 0)} now={NOW} startHour={8} endHour={18} hourHeight={40} showToolbar={false} className="max-w-120" />
      <Caption>Loading</Caption>
      <div className="flex flex-wrap items-start gap-4">
        <Scheduler events={[]} defaultDate={NOW} now={NOW} isLoading className="max-w-180 flex-1 basis-120" />
        <div className="w-56 shrink-0 rounded-large border border-border-subtle bg-surface-raised p-3">
          <SlotPicker slots={[]} label="Book a slot" description="30 min with Grace Lin" isLoading />
        </div>
      </div>
    </div>
  );
}

/* Stepper and wizard */

const IMPORT_STEPS = [
  { id: "upload", label: "Upload", description: "CSV up to 10 MB" },
  { id: "map", label: "Map fields", description: "Match columns to CRM fields" },
  { id: "review", label: "Review", description: "Check duplicates" },
  { id: "import", label: "Import", description: "Create records" },
];

const MAPPING = [
  { col: "Company", sample: "Acme Corp", field: "Account name" },
  { col: "Contact", sample: "Grace Lin", field: "Contact name" },
  { col: "E-mail", sample: "grace.lin@acme.com", field: "Email" },
  { col: "ARR (USD)", sample: "48,000", field: "Deal value" },
  { col: "Stage_2024", sample: "Negotiation", field: "Deal stage" },
];

function ImportWizard() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState(false);
  const [mapped, setMapped] = useState<string[]>(MAPPING.slice(0, 4).map((r) => r.col));
  const [skipDupes, setSkipDupes] = useState(true);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const nextDisabled = (step === 0 && !file) || (step === 1 && mapped.length < MAPPING.length);
  const reset = () => {
    setStep(0);
    setFile(false);
    setDone(false);
  };

  return (
    <Wizard
      steps={IMPORT_STEPS}
      currentStep={done ? IMPORT_STEPS.length : step}
      onStepChange={setStep}
      isNextDisabled={nextDisabled || done}
      isLoading={loading}
      showBack={!done}
      finishLabel="Import 1,284 contacts"
      onFinish={() => {
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          setDone(true);
        }, 900);
      }}
      footerStart={step === 1 ? `${mapped.length} of ${MAPPING.length} columns mapped` : undefined}
      className="max-w-160"
    >
      {done ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-body-2-regular text-text-primary">
            Imported <span className="tabular-nums">1,284</span> contacts{skipDupes && <> and skipped <span className="tabular-nums">37</span> duplicates</>}
          </p>
          <Button size="sm" variant="secondary" onPress={reset}>
            Start another import
          </Button>
        </div>
      ) : step === 0 ? (
        <div className="flex flex-col items-start gap-3">
          <Caption>Choose a CSV file with one contact per row</Caption>
          <Button variant="secondary" onPress={() => setFile(true)}>
            {file ? "q4-leads.csv · 1,284 rows" : "Choose file"}
          </Button>
        </div>
      ) : step === 1 ? (
        <div className="flex flex-col gap-2">
          <Caption>
            Match columns in <span className="text-text-primary">q4-leads.csv</span> to CRM fields
          </Caption>
          <ul className="flex flex-col">
            {MAPPING.map((r) => (
              <li key={r.col} className="flex items-center gap-3 border-b border-border-subtle py-1.5 last:border-b-0">
                <Checkbox
                  isSelected={mapped.includes(r.col)}
                  onChange={(on) => setMapped((m) => (on ? [...m, r.col] : m.filter((c) => c !== r.col)))}
                  aria-label={`Map ${r.col} to ${r.field}`}
                />
                <span className="w-28 text-label-2-medium text-text-primary">{r.col}</span>
                <span className="flex-1 truncate text-body-2-regular text-text-secondary tabular-nums">{r.sample}</span>
                <span className={cx("text-body-2-regular", mapped.includes(r.col) ? "text-text-primary" : "text-text-tertiary")}>{r.field}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : step === 2 ? (
        <div className="flex flex-col gap-3">
          <Caption>
            <span className="tabular-nums">1,284</span> rows ready · <span className="tabular-nums">37</span> match existing contacts by email
          </Caption>
          <Checkbox isSelected={skipDupes} onChange={setSkipDupes}>
            Skip duplicates
          </Checkbox>
        </div>
      ) : (
        <Caption>
          Create <span className="tabular-nums">{skipDupes ? "1,247" : "1,284"}</span> contacts owned by you
        </Caption>
      )}
    </Wizard>
  );
}

/* Notification center */

const NOTES: NotificationItem[] = [
  { id: "n1", type: "mention", actor: "Priya Shah", avatar: AVATAR_IMAGES[2], title: "Priya Shah mentioned you on Acme renewal", body: "Can you confirm the 40-seat price before Thursday?", time: "12 min ago", unread: true, group: "Today" },
  { id: "n2", type: "assigned", title: "Deal assigned: Halden Logistics · $72,500", time: "1 h ago", unread: true, group: "Today" },
  { id: "n3", type: "reminder", title: "Follow up with Grace Lin", time: "9:00", unread: false, group: "Today" },
  { id: "n4", type: "mention", actor: "Tom Reyes", title: "Tom Reyes mentioned you on Northwind pricing", time: "Fri", unread: false, group: "Earlier" },
  { id: "n5", type: "assigned", title: "Deal archived: Kestrel Foods", time: "Thu", unread: false, group: "Earlier", isDisabled: true },
];

function NotificationDemo() {
  const [items, setItems] = useState(NOTES);
  const markAll = () => setItems((all) => all.map((n) => ({ ...n, unread: false })));
  const open = (item: NotificationItem) => setItems((all) => all.map((n) => (n.id === item.id ? { ...n, unread: false } : n)));
  return (
    <div className="flex flex-col gap-4">
      <Caption>Press an item to mark it read. The Assigned tab is empty in the second panel</Caption>
      <div className="flex flex-wrap items-start gap-4">
        <NotificationCenter items={items} onMarkAllRead={markAll} onItemPress={open} />
        <NotificationCenter items={NOTES.filter((n) => n.type !== "assigned")} defaultTab="assigned" />
        <div className="flex flex-col items-start gap-2">
          <span className="text-label-2-medium text-text-secondary">Trigger</span>
          <NotificationTrigger items={items} onMarkAllRead={markAll} onItemPress={open} />
        </div>
      </div>
      <Caption>Loading</Caption>
      <NotificationCenter items={[]} isLoading />
    </div>
  );
}

export function NewCrm2Gallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Scheduler">
        <SchedulerDemo />
      </Section>

      <Section title="Stepper and wizard">
        <Caption>Horizontal, current step 2</Caption>
        <Stepper steps={IMPORT_STEPS} currentStep={1} className="max-w-160" />
        <Caption>Small, with an error on Map fields. Completed steps are pressable</Caption>
        <Stepper steps={IMPORT_STEPS} currentStep={2} size="sm" errorSteps={["map"]} onStepPress={() => {}} className="max-w-160" />
        <Caption>Vertical with descriptions</Caption>
        <Stepper steps={IMPORT_STEPS} currentStep={2} orientation="vertical" className="max-w-xs" />
        <Caption>Working CSV import wizard</Caption>
        <ImportWizard />
      </Section>

      <Section title="Notification center">
        <NotificationDemo />
      </Section>
    </div>
  );
}

export default NewCrm2Gallery;
