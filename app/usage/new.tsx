"use client";

import { useState, type ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { parseDate, Time } from "@internationalized/date";
import {
  RiAddLine,
  RiArrowRightSLine,
  RiBarChartLine,
  RiBriefcaseLine,
  RiCalendarLine,
  RiDeleteBinLine,
  RiDownloadLine,
  RiExternalLinkLine,
  RiFolder3Line,
  RiGroupLine,
  RiHome5Line,
  RiKanbanView,
  RiLinksLine,
  RiListUnordered,
  RiMailLine,
  RiMapPin2Line,
  RiMoreLine,
  RiNotification3Line,
  RiPencilLine,
  RiPhoneLine,
  RiRefreshLine,
  RiSendPlaneLine,
  RiUploadLine,
  RiUserAddLine,
} from "@remixicon/react";
import { ActivityTimeline, type Activity } from "@/components/application/activity-timeline/activity-timeline";
import { ChartCard } from "@/components/application/cards/chart-card";
import { MetricCard } from "@/components/application/cards/metric-card";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellText } from "@/components/application/data-table/table-cells";
import { FilterBuilder, applyFilter, type Filter, type FilterField, type SavedView } from "@/components/application/filter-builder/filter-builder";
import { NotificationCenter, type NotificationItem } from "@/components/application/notification-center/notification-center";
import { PipelineBoard, type PipelineDeal } from "@/components/application/pipeline-board/pipeline-board";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { Scheduler, type SchedulerEvent } from "@/components/application/scheduler/scheduler";
import { NavItem, NavSection } from "@/components/application/sidebar/sidebar";
import { AnswerFeedback } from "@/components/ai/answer-feedback";
import { AssistantMessage } from "@/components/ai/assistant-message";
import { UserMessage } from "@/components/ai/user-message";
import { Alert } from "@/components/base/alert/alert";
import { AVATAR_IMAGES, Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badge/badge";
import { Button } from "@/components/base/buttons/button";
import { RangeCalendar, TimeField, TimeSelect, pickerCard } from "@/components/base/date-picker/date-picker";
import { DateRangePicker } from "@/components/base/date-picker/date-range-picker";
import { DropdownSeparator } from "@/components/base/dropdown/dropdown";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { FileUpload, FileUploadItem } from "@/components/base/file-upload/file-upload";
import { InlineEdit } from "@/components/base/inline-edit/inline-edit";
import { Combobox, ComboboxItem, ListEmptyState } from "@/components/base/input/combobox";
import { fieldStyles } from "@/components/base/input/field";
import { Input } from "@/components/base/input/input";
import { NumberField } from "@/components/base/input/number-field";
import { Textarea } from "@/components/base/input/textarea";
import { TokenInput } from "@/components/base/input/token-input";
import { ContextMenu } from "@/components/base/menu/context-menu";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { Select, SelectItem } from "@/components/base/select/select";
import { StatusDot } from "@/components/base/status-dot/status-dot";
import { Wizard } from "@/components/base/stepper/stepper";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { Toast } from "@/components/base/toast/toast";
import { Tree, type TreeNode } from "@/components/base/tree/tree";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

/* ---------- shared chrome ---------- */

function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("relative flex min-h-75 min-w-fit flex-col gap-5 bg-surface-primary p-6", className)}>{children}</div>;
}

function Header({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <h3 className="text-heading-3-semibold text-text-primary">{title}</h3>
        {sub && <p className="text-body-3-regular text-text-secondary">{sub}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Dims everything under a static overlay. */
function Scrim() {
  return <div aria-hidden className="absolute inset-0 bg-surface-scrim" />;
}

function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex flex-col gap-3 rounded-large border border-border-subtle bg-surface-raised p-4", className)}>
      {title && <h4 className="col-span-full text-label-1-medium text-text-primary">{title}</h4>}
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] items-baseline gap-3">
      <span className="text-label-2-medium text-text-secondary">{label}</span>
      <div className="min-w-0 text-body-2-regular text-text-primary">{children}</div>
    </div>
  );
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const noop = () => {};
const saveOk = () => new Promise<void>((resolve) => setTimeout(resolve, 600));

/* ---------- data ---------- */

const STAGES = ["Qualified", "Proposal", "Negotiation", "Won"];

const DEALS: PipelineDeal[] = [
  { id: "d1", company: "Acme Corp", name: "Platform renewal", value: 48000, owner: "Dana Ruiz", ownerAvatar: AVATAR_IMAGES[0], closeDate: "18 Dec", stage: "Qualified" },
  { id: "d2", company: "Northwind Traders", name: "Warehouse seats", value: 12800, owner: "Priya Nair", ownerAvatar: AVATAR_IMAGES[2], closeDate: "9 Jan", stage: "Qualified" },
  { id: "d3", company: "Halcyon Labs", name: "Research add-on", value: 21000, owner: "Dana Ruiz", ownerAvatar: AVATAR_IMAGES[0], closeDate: "14 Jan", stage: "Proposal" },
  { id: "d4", company: "Pioneer Freight", name: "Fleet tracking", value: 86400, owner: "Lena Fischer", ownerAvatar: AVATAR_IMAGES[3], closeDate: "30 Dec", stage: "Proposal" },
  { id: "d5", company: "Summit Bank", name: "Branch expansion", value: 124000, owner: "Omar Haddad", ownerAvatar: AVATAR_IMAGES[1], closeDate: "20 Dec", stage: "Negotiation" },
  { id: "d6", company: "Keystone Retail", name: "POS integration", value: 18750, owner: "Priya Nair", ownerAvatar: AVATAR_IMAGES[2], closeDate: "2 Dec", stage: "Won" },
];

const NOW = new Date(2026, 11, 8, 11, 20);
const at = (month: number, day: number, h: number, m = 0) => new Date(2026, month, day, h, m);

const ACTIVITIES: Activity[] = [
  { id: "a1", type: "stage", title: "Moved to Negotiation", actor: "Omar Haddad", at: at(11, 8, 9, 42) },
  { id: "a2", type: "call", title: "Call with Grace Lin", actor: "Omar Haddad", at: at(11, 7, 11, 5), body: "Procurement wants a 3-year term in exchange for 8% off. Sending revised quote by Wednesday" },
  { id: "a3", type: "email", title: "Sent revised proposal", actor: "Omar Haddad", at: at(11, 6, 16, 20) },
  { id: "a4", type: "meeting", title: "Security review with Summit IT", actor: "Lena Fischer", at: at(11, 4, 10, 0) },
];

/* ---------- screens ---------- */

function PipelineScreen() {
  const [deals, setDeals] = useState(DEALS);
  return (
    <Screen>
      <Header
        title="Q4 pipeline"
        sub="6 open deals · $311,000"
        actions={
          <Button leadingIcon={RiAddLine} size="sm">
            New deal
          </Button>
        }
      />
      <PipelineBoard stages={STAGES} deals={deals} onMove={(id, stage) => setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage } : d)))} />
    </Screen>
  );
}

function ActivityScreen() {
  return (
    <Screen className="grid grid-cols-[18rem_1fr] items-start">
      <Panel title="Branch expansion">
        <Field label="Company">Summit Bank</Field>
        <Field label="Value">$124,000</Field>
        <Field label="Stage">Negotiation</Field>
        <Field label="Close date">20 Dec 2026</Field>
        <Field label="Owner">Omar Haddad</Field>
      </Panel>
      <Panel title="Activity">
        <ActivityTimeline activities={ACTIVITIES} now={NOW} />
      </Panel>
    </Screen>
  );
}

function RecordHeaderScreen() {
  return (
    <Screen className="gap-4">
      <RecordHeader headingLevel={2}
        name="Branch expansion"
        subtitle="Summit Bank"
        owner="Omar Haddad"
        ownerAvatar={AVATAR_IMAGES[1]}
        stage={{ label: "Negotiation", color: "brand" }}
        value="$124,000"
        fields={[
          { label: "Close date", value: "20 Dec 2026" },
          { label: "Probability", value: "70%" },
          { label: "Primary contact", value: "Grace Lin" },
          { label: "Source", value: "Partner referral" },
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
      <Tabs defaultSelectedKey="overview">
        <TabList aria-label="Deal sections">
          <Tab id="overview">Overview</Tab>
          <Tab id="activity">Activity</Tab>
          <Tab id="files">Files</Tab>
        </TabList>
        <TabPanel id="overview" className="pt-3 text-body-2-regular text-text-secondary">
          Procurement wants a 3-year term in exchange for 8% off. Revised quote due Wednesday
        </TabPanel>
        <TabPanel id="activity" className="pt-3 text-body-2-regular text-text-secondary">
          4 activities this week
        </TabPanel>
        <TabPanel id="files" className="pt-3 text-body-2-regular text-text-secondary">
          2 files
        </TabPanel>
      </Tabs>
    </Screen>
  );
}

function Editable({ label, initial }: { label: string; initial: string }) {
  const [value, setValue] = useState(initial);
  return (
    <InlineEdit
      label={label}
      value={value}
      onSave={async (v) => {
        await saveOk();
        setValue(v);
      }}
    />
  );
}

function InlineEditScreen() {
  return (
    <Screen className="grid grid-cols-[1fr_22rem] items-start">
      <div className="flex flex-col gap-4">
        <Header title="Grace Lin" sub="VP Operations, Summit Bank" />
        <Panel title="Latest activity">
          <ActivityTimeline activities={ACTIVITIES.slice(1, 3)} now={NOW} />
        </Panel>
      </div>
      <Panel title="Contact details">
        {[
          ["Email", "grace.lin@summitbank.com"],
          ["Phone", "+1 415 555 0142"],
          ["Title", "VP Operations"],
          ["Next step", ""],
        ].map(([label, initial]) => (
          <div key={label} className="grid grid-cols-[6rem_1fr] items-start gap-2">
            <span className="pt-1.5 text-label-2-medium text-text-secondary">{label}</span>
            <Editable label={label} initial={initial} />
          </div>
        ))}
      </Panel>
    </Screen>
  );
}

const FIELDS: FilterField[] = [
  { id: "company", label: "Company", type: "text" },
  { id: "stage", label: "Stage", type: "option", options: STAGES },
  { id: "value", label: "Value", type: "number" },
  { id: "owner", label: "Owner", type: "option", options: ["Dana Ruiz", "Omar Haddad", "Priya Nair", "Lena Fischer"] },
];
const ROWS = DEALS.map(({ company, name, stage, value, owner }) => ({ company, name, stage, value, owner }));
const VIEWS: SavedView[] = [
  { name: "All deals", filter: { join: "and", rules: [] } },
  { name: "Large deals", filter: { join: "and", rules: [{ id: "v1", field: "value", op: "gt", value: "40000" }] } },
];

function FilterScreen() {
  const [views, setViews] = useState(VIEWS);
  const [filter, setFilter] = useState<Filter>(VIEWS[1].filter);
  const rows = applyFilter(ROWS, filter);
  return (
    <Screen>
      <Header title="Deals" sub={`${rows.length} of ${ROWS.length} deals · ${money(rows.reduce((s, r) => s + r.value, 0))}`} />
      <FilterBuilder
        fields={FIELDS}
        filter={filter}
        onChange={setFilter}
        views={views}
        onSaveView={(name) => setViews((v) => [...v.filter((x) => x.name !== name), { name, filter }])}
      />
      <div className="overflow-hidden rounded-large border border-border-subtle">
        <table className="w-full text-start">
          <thead>
            <tr className="border-b border-border-subtle text-label-2-medium text-text-secondary">
              <th className="px-4 py-2 text-start font-medium">Deal</th>
              <th className="px-4 py-2 text-start font-medium">Stage</th>
              <th className="px-4 py-2 text-start font-medium">Owner</th>
              <th className="px-4 py-2 text-end font-medium">Value</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-border-subtle text-body-2-regular text-text-primary last:border-0">
                <td className="px-4 py-2">
                  {r.name} <span className="text-text-secondary">· {r.company}</span>
                </td>
                <td className="px-4 py-2">{r.stage}</td>
                <td className="px-4 py-2">{r.owner}</td>
                <td className="px-4 py-2 text-end">{money(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Screen>
  );
}

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;

function NumberFieldScreen() {
  return (
    <Screen className="grid grid-cols-[1fr_18rem] items-start">
      <Panel title="Quote for Acme Corp">
        <div className="grid grid-cols-2 gap-4">
          <NumberField label="List price per seat" defaultValue={1600} formatOptions={usd} minValue={0} step={100} />
          <NumberField label="Seats" defaultValue={30} minValue={1} maxValue={500} hint="1 to 500" />
          <NumberField label="Discount" defaultValue={0.0} formatOptions={{ style: "percent" }} minValue={0} maxValue={0.5} step={0.05} hint="Over 20% needs approval" />
          <NumberField label="Term in years" defaultValue={1} minValue={1} maxValue={5} />
        </div>
      </Panel>
      <Panel title="Summary">
        <Field label="Subtotal">$48,000</Field>
        <Field label="Discount">$0</Field>
        <Field label="Total">$48,000</Field>
        <Button className="mt-2">Save quote</Button>
      </Panel>
    </Screen>
  );
}

const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);

function TokenInputScreen() {
  return (
    <Screen className="grid grid-cols-[16rem_1fr] items-start">
      <Panel title="Northwind Traders">
        <Field label="Deal">Warehouse seats</Field>
        <Field label="Value">$12,800</Field>
        <Field label="Stage">Qualified</Field>
      </Panel>
      <Panel title="New email">
        <TokenInput label="To" defaultValue={["priya@northwind.com", "tom.reyes@northwind.com"]} validate={isEmail} placeholder="Add email and press Enter" />
        <TokenInput label="Cc" defaultValue={["dana.ruiz@acme"]} validate={isEmail} invalidMessage="dana.ruiz@acme is not a valid email" />
        <Input label="Subject" defaultValue="Revised quote for warehouse seats" />
        <div className="flex justify-end">
          <Button leadingIcon={RiSendPlaneLine}>Send</Button>
        </div>
      </Panel>
    </Screen>
  );
}

function DateRangeScreen() {
  const range = { start: parseDate("2026-10-01"), end: parseDate("2026-12-31") };
  return (
    <Screen className="min-h-120">
      <div className="flex items-end justify-between gap-4">
        <Header title="Revenue report" sub="Closed won, all owners" />
        <DateRangePicker label="Reporting period" defaultValue={range} className="w-72" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <MetricCard label="Closed revenue" value="$1,284,000" trend="12%" tone="success" compareText="vs last quarter" />
        <MetricCard label="Deals won" value="38" trend="4" tone="success" compareText="vs last quarter" />
        <MetricCard label="Average deal" value="$33,800" trend="2%" tone="error" compareText="vs last quarter" />
      </div>
      <Scrim />
      <div className={cx(pickerCard, "absolute end-6 top-24 flex gap-3")}>
        <div className="flex w-36 flex-col gap-0.5 border-e border-border-subtle pe-3">
          {["Last 7 days", "Last 30 days", "This quarter"].map((p) => (
            <span key={p} className={cx(fieldStyles.option, p === "This quarter" && "bg-surface-raised-selected")}>
              {p}
            </span>
          ))}
        </div>
        <RangeCalendar aria-label="Reporting period" defaultValue={range} defaultFocusedValue={parseDate("2026-12-01")} />
      </div>
    </Screen>
  );
}

function AnswerFeedbackScreen() {
  return (
    <Screen className="mx-auto w-full max-w-180">
      <UserMessage timestamp="11:02">Which deals are at risk of slipping this quarter?</UserMessage>
      <AssistantMessage>
        <div className="flex flex-col gap-3">
          <p className="text-body-2-regular text-text-primary">
            Two deals worth $210,400 are at risk. Summit Bank&apos;s branch expansion ($124,000) has had no reply since the revised quote on 6 Dec, and Pioneer
            Freight ($86,400) still has the security review open with close set for 30 Dec
          </p>
          <AnswerFeedback defaultStep="reasons" />
        </div>
      </AssistantMessage>
    </Screen>
  );
}

type Deal = { id: string; company: string; owner: string; stage: string; value: number };
const TABLE_DEALS: Deal[] = DEALS.map(({ id, company, owner, stage, value }) => ({ id, company, owner, stage, value }));
const COLUMNS: ColumnDef<Deal>[] = [
  { accessorKey: "company", header: "Company", cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "owner", header: "Owner", cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "stage", header: "Stage", cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "value", header: "Value", meta: { align: "end" }, cell: ({ getValue }) => <CellText numeric>{money(getValue<number>())}</CellText> },
];

function TableStatesScreen() {
  return (
    <Screen>
      <Header
        title="Deals"
        sub="Q4 pipeline"
        actions={
          <Button size="sm" leadingIcon={RiAddLine}>
            New deal
          </Button>
        }
      />
      <DataTable label="Open deals" data={TABLE_DEALS} columns={COLUMNS} getRowId={(d) => d.id} error="Couldn't load deals" onRetry={noop} selectable={false} />
    </Screen>
  );
}

function SelectStatesScreen() {
  return (
    <Screen className="min-h-105">
      <Header title="New deal" sub="Pipeline · Q4 new business" />
      <div className="grid max-w-180 grid-cols-2 gap-4">
        <Select label="Stage" isLoading placeholder="Loading stages">
          {[]}
        </Select>
        <Select label="Owners" selectionMode="multiple" defaultValue={["dana", "omar"]} placeholder="Choose owners">
          <SelectItem id="dana">Dana Ruiz</SelectItem>
          <SelectItem id="omar">Omar Haddad</SelectItem>
          <SelectItem id="priya">Priya Nair</SelectItem>
        </Select>
        <Combobox label="Account" placeholder="Search accounts" defaultInputValue="Acme" emptyLabel="No accounts match 'Acme'">
          <ComboboxItem id="northwind">Northwind Traders</ComboboxItem>
        </Combobox>
        <Select label="Source" placeholder="Choose a source">
          <SelectItem id="referral">Partner referral</SelectItem>
          <SelectItem id="inbound">Inbound</SelectItem>
        </Select>
      </div>
      {/* Static open list under the Account field: nothing matches what was typed */}
      <div className={cx(fieldStyles.popover, "absolute start-6 top-59 w-87")}>
        <ListEmptyState>No accounts match &lsquo;Acme&rsquo;</ListEmptyState>
        <div className="border-t border-border-subtle p-1">
          <Button variant="ghost" size="sm" leadingIcon={RiAddLine}>
            Create account &lsquo;Acme&rsquo;
          </Button>
        </div>
      </div>
    </Screen>
  );
}

const MONTHS = [
  { label: "Jul", current: 210, previous: 180 },
  { label: "Aug", current: 260, previous: 240 },
  { label: "Sep", current: 230, previous: 250 },
  { label: "Oct", current: 310, previous: 270 },
  { label: "Nov", current: 280, previous: 300 },
  { label: "Dec", current: 340, previous: 290 },
];

function ChartStatesScreen() {
  return (
    <Screen>
      <Header title="Sales dashboard" sub="Q4, all teams" />
      <div className="grid grid-cols-2 gap-4">
        <ChartCard type="bar" title="Closed revenue" selectLabel="This quarter" data={MONTHS} metrics={[{ value: "$1,284,000", label: "Closed", trend: "12%", tone: "success" }]} />
        <ChartCard type="bar" title="Pipeline created" selectLabel="This quarter" data={MONTHS} state="error" errorMessage="Couldn't load pipeline created" onRetry={noop} />
      </div>
    </Screen>
  );
}

const d = (day: number, h: number, m = 0) => new Date(2026, 11, day, h, m);
const EVENTS: SchedulerEvent[] = [
  { id: "e1", title: "Acme Corp demo", start: d(7, 9, 30), end: d(7, 10, 30), description: "Grace Lin" },
  { id: "e2", title: "Northwind pricing call", start: d(8, 13), end: d(8, 14), tone: "brand", description: "Tom Reyes" },
  { id: "e3", title: "Halden Logistics QBR", start: d(9, 10), end: d(9, 11, 30), description: "Priya Shah" },
  { id: "e4", title: "Forecast sync", start: d(9, 10, 30), end: d(9, 11, 30), tone: "success", description: "Sales leads" },
  { id: "e5", title: "Pipeline review", start: d(10, 14), end: d(10, 15), description: "Sales team" },
  { id: "e6", title: "Contract redlines", start: d(8, 9), end: d(8, 10), tone: "error", description: "Legal review overdue" },
];

function SchedulerScreen() {
  return (
    <Screen>
      <Scheduler events={EVENTS} defaultDate={NOW} now={NOW} startHour={9} endHour={15} hourHeight={44} />
    </Screen>
  );
}

const IMPORT_STEPS = [
  { id: "upload", label: "Upload", description: "CSV up to 10 MB" },
  { id: "map", label: "Map fields", description: "Match columns" },
  { id: "review", label: "Review", description: "Check duplicates" },
  { id: "import", label: "Import", description: "Create records" },
];
const MAPPING = [
  ["Company", "Acme Corp", "Account name"],
  ["Contact", "Grace Lin", "Contact name"],
  ["E-mail", "grace.lin@acme.com", "Email"],
  ["ARR (USD)", "48,000", "Deal value"],
];

function WizardScreen() {
  const [step, setStep] = useState(1);
  return (
    <Screen className="items-center">
      <Wizard steps={IMPORT_STEPS} currentStep={step} onStepChange={setStep} finishLabel="Import 1,284 contacts" footerStart="4 of 4 columns mapped" className="w-full max-w-180">
        <ul className="flex flex-col">
          {MAPPING.map(([col, sample, field]) => (
            <li key={col} className="grid grid-cols-[8rem_1fr_10rem] items-center gap-3 border-b border-border-subtle py-1.5 last:border-b-0">
              <span className="text-label-2-medium text-text-primary">{col}</span>
              <span className="truncate text-body-2-regular text-text-secondary">{sample}</span>
              <span className="text-body-2-regular text-text-primary">{field}</span>
            </li>
          ))}
        </ul>
      </Wizard>
    </Screen>
  );
}

function AppBar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-14 items-center justify-between border-b border-border-subtle bg-surface-raised px-6">
      <span className="text-heading-4-semibold text-text-primary">Deals</span>
      <div className="flex items-center gap-2">
        {children}
        <Avatar name="Omar Haddad" src={AVATAR_IMAGES[1]} size="sm" />
      </div>
    </div>
  );
}

const NOTES: NotificationItem[] = [
  { id: "n1", type: "mention", actor: "Priya Shah", avatar: AVATAR_IMAGES[2], title: "Priya Shah mentioned you on Acme renewal", body: "Can you confirm the 40-seat price before Thursday?", time: "12 min ago", unread: true, group: "Today" },
  { id: "n2", type: "assigned", title: "Deal assigned: Halden Logistics · $72,500", time: "1 h ago", unread: true, group: "Today" },
  { id: "n3", type: "reminder", title: "Follow up with Grace Lin", time: "9:00", unread: false, group: "Today" },
];

function NotificationScreen() {
  return (
    <div className="relative h-115 bg-surface-primary">
      <AppBar>
        <Button variant="ghost" size="md" aria-label="Notifications, 2 unread" leadingIcon={RiNotification3Line} />
      </AppBar>
      <div className="flex flex-col gap-3 p-6">
        {DEALS.slice(0, 4).map((x) => (
          <div key={x.id} className="flex justify-between border-b border-border-subtle pb-3 text-body-2-regular text-text-primary">
            <span>
              {x.name} <span className="text-text-secondary">· {x.company}</span>
            </span>
            <span>{money(x.value)}</span>
          </div>
        ))}
      </div>
      <NotificationCenter items={NOTES} onMarkAllRead={noop} onItemPress={noop} className="absolute end-14 top-13" />
    </div>
  );
}

const VIEW_ITEMS = [
  { id: "list", label: "List", icon: RiListUnordered },
  { id: "board", label: "Board", icon: RiKanbanView },
  { id: "calendar", label: "Calendar", icon: RiCalendarLine },
];

function SegmentedScreen() {
  const [view, setView] = useState<string>("board");
  return (
    <Screen>
      <Header
        title="Q4 pipeline"
        actions={
          <>
            <SegmentedControl aria-label="Deal view" size="sm" items={VIEW_ITEMS} selectedKey={view} onSelectionChange={(k) => setView(String(k))} />
            <Button size="sm" leadingIcon={RiAddLine}>
              New deal
            </Button>
          </>
        }
      />
      <PipelineBoard stages={STAGES.slice(0, 3)} deals={DEALS.filter((x) => x.stage !== "Won")} onMove={noop} />
    </Screen>
  );
}

function ContextMenuScreen() {
  return (
    <Screen className="min-h-100">
      <Header title="Deals" sub="Right-click a row for actions" />
      <div className="overflow-hidden rounded-large border border-border-subtle">
        {DEALS.slice(0, 5).map((r, i) => (
          <ContextMenu
            key={r.id}
            aria-label={`Actions for ${r.name}`}
            menu={
              <>
                <MenuItem id="open">Open deal</MenuItem>
                <MenuItem id="delete" isDestructive>
                  Delete
                </MenuItem>
              </>
            }
          >
            <div
              tabIndex={0}
              className={cx(
                "grid grid-cols-[1fr_10rem_8rem] items-center border-b border-border-subtle px-4 py-2.5 outline-none last:border-b-0 focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
                i === 1 ? "bg-surface-primary-selected" : "hover:bg-surface-primary-hover",
              )}
            >
              <span className="text-body-2-regular text-text-primary">
                {r.name} <span className="text-text-secondary">· {r.company}</span>
              </span>
              <span className="text-body-2-regular text-text-secondary">{r.stage}</span>
              <span className="text-end text-body-2-regular text-text-primary">{money(r.value)}</span>
            </div>
          </ContextMenu>
        ))}
      </div>
      <Menu aria-label="Actions for Warehouse seats" className="absolute start-72 top-36 w-60">
        <MenuItem id="open" leadingIcon={RiExternalLinkLine} shortcut="↵">
          Open deal
        </MenuItem>
        <MenuItem id="edit" leadingIcon={RiPencilLine} shortcut="E">
          Edit
        </MenuItem>
        <MenuItem id="move" leadingIcon={RiKanbanView} trailingIcon={RiArrowRightSLine}>
          Move to stage
        </MenuItem>
        <MenuItem id="assign" leadingIcon={RiUserAddLine} shortcut="A">
          Assign owner
        </MenuItem>
        <MenuItem id="copy" leadingIcon={RiLinksLine} shortcut="⌘L">
          Copy link
        </MenuItem>
        <DropdownSeparator />
        <MenuItem id="delete" leadingIcon={RiDeleteBinLine} shortcut="⌫" isDestructive>
          Delete
        </MenuItem>
      </Menu>
    </Screen>
  );
}

const TEAM = [
  { name: "Priya Shah", role: "Account executive", presence: "online", deals: 12 },
  { name: "Marcus Lee", role: "Sales engineer", presence: "away", deals: 4 },
  { name: "Elena Ruiz", role: "Account executive", presence: "busy", deals: 9 },
  { name: "Tom Becker", role: "SDR", presence: "offline", deals: 0 },
] as const;
const STAGE_DOTS = [
  { label: "Lead", tone: "neutral", count: 42 },
  { label: "Qualified", tone: "info", count: 28 },
  { label: "Negotiation", tone: "warning", count: 9 },
  { label: "Won", tone: "success", count: 23 },
  { label: "Lost", tone: "error", count: 6 },
] as const;

function PresenceScreen() {
  return (
    <Screen className="grid grid-cols-[1fr_16rem] items-start">
      <Panel title="Sales team">
        {TEAM.map((p) => (
          <div key={p.name} className="flex items-center gap-3 border-b border-border-subtle pb-3 last:border-0 last:pb-0">
            <Avatar name={p.name} size="md" presence={p.presence} />
            <div className="flex flex-1 flex-col">
              <span className="text-body-2-medium text-text-primary">{p.name}</span>
              <span className="text-body-3-regular text-text-secondary">{p.role}</span>
            </div>
            <StatusDot status={p.presence} label={p.presence[0].toUpperCase() + p.presence.slice(1)} />
            <span className="w-20 text-end text-body-3-regular text-text-secondary">{p.deals} deals</span>
          </div>
        ))}
      </Panel>
      <Panel title="Deals by stage">
        <ul className="flex flex-col">
          {STAGE_DOTS.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5 py-1.5">
              <StatusDot tone={s.tone} />
              <span className="flex-1 text-body-2-regular text-text-primary">{s.label}</span>
              <span className="text-body-3-regular text-text-secondary">{s.count}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </Screen>
  );
}

function TimeScreen() {
  return (
    <Screen className="grid grid-cols-[1fr_20rem] items-start">
      <Panel title="Schedule call with Grace Lin">
        <div className="grid grid-cols-2 gap-4">
          <TimeSelect label="Start" defaultValue={new Time(14, 30)} minTime={new Time(8)} maxTime={new Time(18)} hint="15 min steps, 8:00 to 18:00" />
          <Select label="Duration" defaultValue="30" placeholder="Choose">
            <SelectItem id="15">15 min</SelectItem>
            <SelectItem id="30">30 min</SelectItem>
            <SelectItem id="60">1 hour</SelectItem>
          </Select>
          <TimeField label="Reminder at" defaultValue={new Time(14, 15)} hint="Your time zone, CET" />
        </div>
        <Textarea label="Agenda" defaultValue="Walk through the revised quote and 3-year term" rows={2} />
        <div className="flex justify-end">
          <Button>Schedule call</Button>
        </div>
      </Panel>
      <Panel title="Branch expansion">
        <Field label="Company">Summit Bank</Field>
        <Field label="Value">$124,000</Field>
        <Field label="Stage">Negotiation</Field>
      </Panel>
    </Screen>
  );
}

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
    ],
  },
  { id: "na", label: "North America", icon: RiFolder3Line, count: 1586, children: [{ id: "east", label: "US East", icon: RiMapPin2Line, count: 1240 }] },
  { id: "apac", label: "APAC", icon: RiFolder3Line, count: 197, children: [{ id: "anz", label: "ANZ", icon: RiMapPin2Line, count: 88 }] },
];
const LONDON = [
  ["Northwind Traders", "Priya Shah", "$48,000"],
  ["Halcyon Labs", "Marcus Lee", "$21,000"],
  ["Keystone Retail", "Elena Ruiz", "$18,750"],
  ["Pioneer Freight", "Priya Shah", "$86,400"],
];

function TreeScreen() {
  return (
    <Screen className="grid grid-cols-[18rem_1fr] items-start">
      <Panel title="Territories" className="p-2">
        <Tree aria-label="Territories" items={TERRITORIES} defaultExpandedKeys={["emea", "uki"]} defaultSelectedKeys={["london"]} />
      </Panel>
      <div className="flex flex-col gap-3">
        <Header title="London accounts" sub="64 accounts · UK & Ireland" />
        <div className="overflow-hidden rounded-large border border-border-subtle">
          {LONDON.map(([c, o, v]) => (
            <div key={c} className="grid grid-cols-[1fr_10rem_6rem] border-b border-border-subtle px-4 py-2.5 text-body-2-regular last:border-0">
              <span className="text-text-primary">{c}</span>
              <span className="text-text-secondary">{o}</span>
              <span className="text-end text-text-primary">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

function AnnouncementScreen() {
  return (
    <div className="flex flex-col bg-surface-primary">
      <Alert variant="announcement" tone="brand" link={{ label: "See what's new", href: "#" }} onClose={noop}>
        Pipeline reports are now in Reports
      </Alert>
      <AppBar />
      <div className="grid grid-cols-3 gap-4 p-6">
        <MetricCard label="Open pipeline" value="$2,140,000" trend="8%" tone="success" compareText="vs last month" />
        <MetricCard label="Deals won" value="38" trend="4" tone="success" compareText="vs last month" />
        <MetricCard label="Win rate" value="27%" trend="3%" tone="error" compareText="vs last month" />
      </div>
    </div>
  );
}

function ToastScreen() {
  return (
    <Screen className="min-h-100">
      <Header title="Q4 pipeline" sub="5 open deals" />
      <div className="overflow-hidden rounded-large border border-border-subtle">
        {DEALS.slice(0, 5).map((r) => (
          <div key={r.id} className="grid grid-cols-[1fr_10rem_8rem] border-b border-border-subtle px-4 py-2.5 text-body-2-regular last:border-0">
            <span className="text-text-primary">
              {r.name} <span className="text-text-secondary">· {r.company}</span>
            </span>
            <span className="text-text-secondary">{r.stage}</span>
            <span className="text-end text-text-primary">{money(r.value)}</span>
          </div>
        ))}
      </div>
      <div className="absolute end-6 bottom-6 flex flex-col gap-2">
        <Toast type="info" message="3 contacts imported from CSV" onClose={noop} paused />
        <Toast type="success" message="Keystone Retail moved to Won" action={{ label: "Undo", onPress: noop }} duration={8000} showProgress paused onClose={noop} />
      </div>
    </Screen>
  );
}

function EmptyErrorScreen() {
  return (
    <div className="grid min-h-100 grid-cols-[13rem_1fr] bg-surface-primary">
      <nav aria-label="Main" className="flex flex-col gap-1 border-e border-border-subtle p-3">
        <NavSection label="Workspace">
          <NavItem label="Home" icon={RiHome5Line} href="#" />
          <NavItem label="Pipelines" icon={RiBriefcaseLine} href="#" isSelected />
          <NavItem label="Contacts" icon={RiGroupLine} href="#" />
          <NavItem label="Reports" icon={RiBarChartLine} href="#" />
        </NavSection>
      </nav>
      <div className="flex flex-col gap-5 p-6">
        <Header title="Enterprise renewals" sub="Pipeline" />
        <div className="flex flex-1 items-center justify-center rounded-large border border-border-subtle">
          <EmptyState
            variant="no-access"
            title="You don't have access to this pipeline"
            description="Enterprise renewals is owned by Marcus Lee. Ask for access to see its deals"
            action={<Button>Request access</Button>}
          />
        </div>
      </div>
    </div>
  );
}

function FileUploadScreen() {
  return (
    <Screen>
      <Header title="Branch expansion" sub="Summit Bank · $124,000 · Negotiation" />
      <Panel title="Files" className="grid grid-cols-2 items-start gap-4">
        <FileUpload onFiles={noop} allowsMultiple hint="PDF, XLSX or audio up to 25 MB" className="row-span-3" />
        <FileUploadItem name="Summit Bank – order form.pdf" size={2_936_000} status="uploading" progress={64} onCancel={noop} />
        <FileUploadItem name="Pricing v3.xlsx" size={421_888} status="complete" onRemove={noop} />
        <FileUploadItem name="Call recording – Dec 7.m4a" size={18_400_000} status="failed" error="Upload failed: connection lost" onRetry={noop} onRemove={noop} />
      </Panel>
    </Screen>
  );
}

/* ---------- registry ---------- */

export const USAGE: UsageRegistry = {
  "new-pipeline-board": {
    screen: <PipelineScreen />,
    caption: "The Q4 pipeline as columns by stage; drag a deal or use its menu to move it",
    use: ["Seeing every open deal by stage at a glance", "Moving a deal to the next stage during a pipeline review", "Spotting which stage holds the most value"],
    avoid: ["Comparing many fields across deals — use data table", "A single deal's progress through stages — use stepper", "More than six or seven stages — use data table grouped by stage"],
  },
  "new-activity-timeline": {
    screen: <ActivityScreen />,
    caption: "A deal record with its calls, emails, meetings and stage changes, newest first",
    use: ["The history of a deal, contact or account", "Showing who did what and when before a call", "Notes and call summaries in context with stage changes"],
    avoid: ["Alerts that need a response — use notification center", "Upcoming meetings — use scheduler", "Audit logs people filter and export — use data table"],
  },
  "new-record-header": {
    screen: <RecordHeaderScreen />,
    caption: "The top of a deal record: name, stage, value, key fields and one primary action over tabs",
    use: ["The top of a deal, contact or account page", "Key facts people check before acting on a record", "The record's main actions, one of them primary"],
    avoid: ["List and dashboard pages — use page header", "A record previewed in a list — use list card", "Editing many fields at once — use a form in a drawer"],
  },
  "new-inline-edit-field": {
    screen: <InlineEditScreen />,
    caption: "Contact details edited in place: click a value, change it, save",
    use: ["Fixing one field on a record without leaving the page", "Filling in a missing value such as a next step", "Detail panels people scan more than they edit"],
    avoid: ["Creating a record or editing several related fields — use a form with text inputs", "Values that need review before saving — use modal", "Fields people change on every visit — use text input"],
  },
  "new-filter-builder-and-saved-views": {
    screen: <FilterScreen />,
    caption: "A deals list narrowed by rules, with the rule set saved as a view",
    use: ["Narrowing a long list by several fields at once", "Saving a filter the team reuses, such as Large deals", "Rules that combine with and or or"],
    avoid: ["One quick filter on one field — use select or segmented control", "Finding a record by name — use search input", "Switching between a few fixed views — use tabs"],
  },
  "new-number-field": {
    screen: <NumberFieldScreen />,
    caption: "A quote form with price, seats, discount and term as number fields",
    use: ["Money, counts and percentages with a min and max", "Values people nudge by a step, such as seats", "Inputs that must be formatted as currency or percent"],
    avoid: ["Picking from a continuous range by feel — use slider", "IDs, phone numbers or postcodes — use text input", "A handful of fixed amounts — use select"],
  },
  "new-token-input": {
    screen: <TokenInputScreen />,
    caption: "An email composer with recipients as tokens; the invalid one is flagged",
    use: ["Email recipients and Cc lists", "Tags, owners or other free-form multi-value fields", "Values that are checked one by one as they are added"],
    avoid: ["Choosing several from a fixed list — use multi select", "One value — use text input or combobox", "Very long lists of values — use a dedicated picker"],
  },
  "new-date-range-picker-field": {
    screen: <DateRangeScreen />,
    caption: "A revenue report's reporting period, open on this quarter with presets",
    use: ["Report and dashboard periods", "Filtering deals by close date between two days", "Common ranges offered as presets"],
    avoid: ["One date — use date picker", "Switching between week, month and quarter — use segmented control", "Dates far in the past such as birthdays — use date input"],
  },
  "new-answer-feedback": {
    screen: <AnswerFeedbackScreen />,
    caption: "Rating an assistant answer, with reasons asked after a thumbs down",
    use: ["Under each assistant answer", "Collecting why an answer missed, in a few taps", "Improving answers without a support ticket"],
    avoid: ["Rating a whole conversation or product — use sentiment scale", "Reporting a bug — use a form in a modal", "Feedback on user messages — never"],
  },
  "new-data-table-states": {
    screen: <TableStatesScreen />,
    caption: "The deals table failed to load; the error replaces the rows and offers retry",
    use: ["Loading, error and empty states of any data table", "Keeping the page header and toolbar while data is missing", "Retrying in place without a reload"],
    avoid: ["A whole page that failed — use empty state with variant error", "Transient save errors — use toast", "A new account with no data yet — use empty state with a create action"],
  },
  "new-select-and-combobox-states": {
    screen: <SelectStatesScreen />,
    caption: "A new deal form: Account has no match for what was typed, Stage is still loading",
    use: ["Option lists fetched from the server", "Typing a name that doesn't exist yet, with a create action", "Multi-select fields that summarise as N selected"],
    avoid: ["Two to five options always visible — use radio or segmented control", "Free-form values — use token input", "Failure to load the whole form — use alert"],
  },
  "new-chart-card-states": {
    screen: <ChartStatesScreen />,
    caption: "A dashboard where one chart failed to load and keeps its size with a retry",
    use: ["Loading, empty and error states of a chart card", "Dashboards where one card fails and the rest still work", "Periods with no data, said plainly"],
    avoid: ["A single headline number — use metric card", "The whole dashboard failing — use empty state with variant error", "Tables of figures — use data table states"],
  },
  "new-scheduler": {
    screen: <SchedulerScreen />,
    caption: "A rep's week of calls and meetings, with overlaps side by side and a now line",
    use: ["Planning a week of calls and demos", "Spotting free time and double bookings", "Opening a meeting from the calendar"],
    avoid: ["Picking one date — use date picker", "Past activity — use activity timeline", "Picking a free slot to book — use the slot picker"],
  },
  "new-stepper-and-wizard": {
    screen: <WizardScreen />,
    caption: "A CSV import split into upload, map, review and import steps",
    use: ["Imports and setups with three to five ordered steps", "Tasks where later steps depend on earlier ones", "Showing how far along a long task is"],
    avoid: ["Independent sections — use tabs", "A short form — use one form", "A deal's progress through sales stages — use pipeline board or badge"],
  },
  "new-notification-center": {
    screen: <NotificationScreen />,
    caption: "The bell opens a panel of mentions, assignments and reminders grouped by day",
    use: ["Mentions, assignments and reminders that wait for the user", "Catching up after time away", "Marking items read in bulk"],
    avoid: ["Confirming an action just taken — use toast", "Problems on the current page — use alert", "A record's history — use activity timeline"],
  },
  "new-segmented-control": {
    screen: <SegmentedScreen />,
    caption: "The pipeline switches between list, board and calendar views",
    use: ["Choosing one of two to five views of the same data", "Period switches such as week, month, quarter", "Compact toggles in a toolbar"],
    avoid: ["Sections with different content — use tabs", "Options in a form that submits — use radio", "More than five options — use select"],
  },
  "new-context-menu": {
    screen: <ContextMenuScreen />,
    caption: "Right-clicking a deal row opens its actions at the pointer",
    use: ["Shortcuts on rows, cards and board items", "Power users acting on many records quickly", "Repeating actions that also exist elsewhere"],
    avoid: ["The only way to reach an action — add a visible more button with menu", "Touch-first screens — use menu", "Bulk actions on a selection — use the data table's bulk bar"],
  },
  "new-status-dot-and-presence": {
    screen: <PresenceScreen />,
    caption: "Who on the team is online, and deals by stage marked with tone dots",
    use: ["Teammate presence on avatars and lists", "A small status marker beside a label", "Legends for stages or health"],
    avoid: ["A status that must read on its own — use badge", "Counts — use count badge", "Status with an explanation — use alert or status card"],
  },
  "new-time-field-and-time-select": {
    screen: <TimeScreen />,
    caption: "Scheduling a call: start from fixed slots, reminder at any minute",
    use: ["Meeting starts on 15 or 30 minute steps — time select", "Any exact time such as a reminder — time field", "Times paired with a date picker"],
    avoid: ["Picking a free slot from a calendar — use scheduler", "Durations — use select or number field", "Date and time together — use date picker with time"],
  },
  "new-tree-view": {
    screen: <TreeScreen />,
    caption: "Territories nested by region; the selected node filters the account list",
    use: ["Territories, folders and other nested groups", "Navigating a hierarchy with counts", "Choosing one node to scope the page"],
    avoid: ["Main app sections — use sidebar", "Flat lists — use list or select", "Expandable content sections — use accordion"],
  },
  "new-announcement-bar": {
    screen: <AnnouncementScreen />,
    caption: "A dismissible bar above the app announcing a new feature",
    use: ["Product news that applies across the app", "Maintenance windows and paused syncs", "Trial and billing notices with one link"],
    avoid: ["A problem on this page — use alert banner", "Confirming an action — use toast", "Personal updates — use notification center"],
  },
  "new-toast-action-stacking-auto-dismiss": {
    screen: <ToastScreen />,
    caption: "Toasts stack at the bottom-end; the newest offers Undo before it times out",
    use: ["Confirming an action with an Undo", "Background results such as a finished import", "Several confirmations in a row, stacked"],
    avoid: ["Errors that block work — use alert", "Anything that needs a decision — use modal", "Messages people must read later — use notification center"],
  },
  "new-empty-state-error-and-no-access": {
    screen: <EmptyErrorScreen />,
    caption: "A pipeline the user can't open explains why and offers to request access",
    use: ["A page or panel that failed to load", "Content the user has no permission to see", "Saying what happened and the one next step"],
    avoid: ["A table that failed inside a page — use data table states", "A failed save — use toast", "A list with no records yet — use empty state with a create action"],
  },
  "new-file-upload-item-states": {
    screen: <FileUploadScreen />,
    caption: "Deal files uploading, done and failed, each with its own action",
    use: ["Showing progress per file after a drop", "Retrying one failed file without the rest", "Removing an attached file before saving"],
    avoid: ["Files already attached to a message — use attachment", "Long batch imports — use stepper and wizard", "Single image fields such as an avatar — use avatar upload"],
  },
};
