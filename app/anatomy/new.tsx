"use client";

import { parseDate, Time } from "@internationalized/date";
import { ListBox } from "react-aria-components";
import {
  RiArrowRightSLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
  RiFolder3Line,
  RiKanbanView,
  RiListUnordered,
  RiCalendarLine,
  RiMailLine,
  RiMapPin2Line,
  RiPencilLine,
  RiPhoneLine,
  RiRefreshLine,
  RiUserAddLine,
} from "@remixicon/react";
import type { ColumnDef } from "@tanstack/react-table";
import { ActivityTimeline } from "@/components/application/activity-timeline/activity-timeline";
import { ChartCard } from "@/components/application/cards/chart-card";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellText } from "@/components/application/data-table/table-cells";
import { FilterBuilder } from "@/components/application/filter-builder/filter-builder";
import { NotificationCenter } from "@/components/application/notification-center/notification-center";
import { PipelineBoard } from "@/components/application/pipeline-board/pipeline-board";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { Scheduler } from "@/components/application/scheduler/scheduler";
import { AnswerFeedback } from "@/components/ai/answer-feedback";
import { Alert } from "@/components/base/alert/alert";
import { Avatar, AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { DateRangePicker } from "@/components/base/date-picker/date-range-picker";
import { TimeField, TimeSelect } from "@/components/base/date-picker/date-picker";
import { DropdownSeparator } from "@/components/base/dropdown/dropdown";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { FileUploadItem } from "@/components/base/file-upload/file-upload";
import { ComboboxItem, ComboboxSection, ListEmptyState } from "@/components/base/input/combobox";
import { fieldStyles } from "@/components/base/input/field";
import { NumberField } from "@/components/base/input/number-field";
import { TokenInput } from "@/components/base/input/token-input";
import { InlineEdit } from "@/components/base/inline-edit/inline-edit";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { Select } from "@/components/base/select/select";
import { StatusDot } from "@/components/base/status-dot/status-dot";
import { Wizard } from "@/components/base/stepper/stepper";
import { Toast } from "@/components/base/toast/toast";
import { Tree } from "@/components/base/tree/tree";
import type { AnatomyRegistry } from "./types";

const noop = () => {};
const noSave = () => Promise.resolve();
const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);

/* Fixed dates so server and client render the same thing */
const NOW = new Date(2026, 11, 8, 11, 20);
const at = (day: number, h: number, m = 0) => new Date(2026, 11, day, h, m);

type Deal = { id: string; company: string; stage: string; value: number };
const TABLE_COLUMNS: ColumnDef<Deal>[] = [
  { accessorKey: "company", header: "Company", meta: { className: "min-w-44" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "stage", header: "Stage", meta: { className: "min-w-32" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  {
    accessorKey: "value",
    header: "Value",
    meta: { align: "end", className: "min-w-28" },
    cell: ({ getValue }) => <CellText numeric>{`$${getValue<number>().toLocaleString("en-US")}`}</CellText>,
  },
];

/** Anatomy specs for the "new" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "new-pipeline-board": {
    example: (
      <PipelineBoard
        stages={["Proposal", "Negotiation"]}
        deals={[
          { id: "d1", company: "Acme Corp", name: "Platform renewal", value: 48000, owner: "Dana Ruiz", ownerAvatar: AVATAR_IMAGES[0], closeDate: "18 Dec", stage: "Proposal" },
          { id: "d2", company: "Summit Bank", name: "Branch expansion", value: 124000, owner: "Omar Haddad", ownerAvatar: AVATAR_IMAGES[1], closeDate: "20 Dec", stage: "Negotiation" },
        ]}
        onMove={noop}
      />
    ),
    parts: [
      { name: "Stage column", description: "Fixed 272 wide; takes a selected border and fill while a card is dragged over it", token: "bg-surface-secondary · rounded-large · p-2 · w-68", target: "section" },
      { name: "Stage and count", description: "Stage name with the number of deals in it", token: "text-label-1-medium text-text-primary · count text-text-tertiary", target: "section h3" },
      { name: "Stage total", description: "Sum of deal values in the column, tabular figures", token: "text-label-2-medium text-text-secondary tabular-nums", target: "section header > span" },
      { name: "Deal card", description: "Draggable; hover steps the border, dragging fades it to 50%", token: "bg-surface-primary · border-border-subtle · rounded-default · p-3", target: "li" },
      { name: "Company, deal and value", description: "One tight group, 2px apart: muted company, deal name, value", token: "text-caption-1-medium · text-label-1-medium · text-label-2-medium", target: "li > div > div" },
      { name: "Move menu", description: "Keyboard alternative to dragging: moves the deal to another stage", token: "IconButton sm", target: "li button" },
      { name: "Meta row", description: "Close date and owner avatar, 8px below the group", token: "text-caption-1-medium text-text-tertiary · Avatar xs", target: "li > div:last-child" },
    ],
  },

  "new-activity-timeline": {
    example: (
      <ActivityTimeline
        className="w-[420px]"
        now={new Date(2026, 11, 7, 17, 0)}
        activities={[
          { id: "a1", type: "call", title: "Call with Grace Lin", actor: "Omar Haddad", at: new Date(2026, 11, 7, 11, 5), body: "Procurement wants a 3-year term for 8% off" },
          { id: "a2", type: "email", title: "Sent revised proposal", actor: "Omar Haddad", at: new Date(2026, 11, 7, 9, 20) },
        ]}
      />
    ),
    parts: [
      { name: "Day heading", description: "Today, Yesterday or a short date; days sit 32px apart", token: "text-label-2-medium text-text-secondary", target: "h3" },
      { name: "Type icon", description: "Call, email, note, meeting or stage change in a 28px ring", token: "size-7 · rounded-full · border-border-subtle · text-icon-secondary", target: "li > span:not([aria-hidden])" },
      { name: "Guide line", description: "Quiet 1px line joining entries within one day", token: "w-px bg-border-subtle", target: "li > span[aria-hidden]" },
      { name: "Title", description: "What happened", token: "text-label-1-medium text-text-primary", target: "li p" },
      { name: "Time", description: "Clock time at the end of the title row", token: "text-caption-1-medium text-text-tertiary tabular-nums", target: "time" },
      { name: "Actor", description: "Who did it, 2px under the title", token: "text-body-3-regular text-text-secondary", target: "li > div > p:first-of-type" },
      { name: "Body", description: "Optional note or summary, 4px below", token: "text-body-2-regular text-text-primary", target: "li > div > p:nth-of-type(2)" },
    ],
  },

  "new-record-header": {
    example: (
      <RecordHeader
        className="w-[580px]"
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
    ),
    parts: [
      { name: "Container", description: "Responds to its own width: actions move beside the title on wide containers", token: "bg-surface-primary · border-border-subtle · rounded-large · p-5", target: "header" },
      { name: "Avatar", description: "Company logo or contact photo, initials as fallback", token: "Avatar xl", target: "header > div > div:first-child > span:first-child" },
      { name: "Name", description: "Deal or contact name", token: "text-heading-2-semibold text-text-primary", target: "h1" },
      { name: "Stage badge", description: "Optional current stage, dot badge", token: "Badge sm dot", target: "h1 + span" },
      { name: "Owner and value", description: "Owner with avatar, then the deal value in tabular figures", token: "text-body-3-regular text-text-secondary · value text-label-1-medium", target: "header > div > div:first-child > div > div:last-child" },
      { name: "Actions", description: "Secondary first, primary last", token: "Button secondary · Button primary", target: "header > div > div:last-child" },
      { name: "Key fields", description: "Label 2px above value; 2 columns, 4 on wide containers. Values can be InlineEdit", token: "dt text-label-3-medium text-text-tertiary · dd text-label-2-medium", target: "dl" },
    ],
  },

  "new-inline-edit-field": {
    example: (
      <div className="flex w-[360px] flex-col gap-1 [&_button_svg]:opacity-100">
        {[
          ["Email", "grace.lin@summitbank.com"],
          ["Next step", ""],
        ].map(([label, value]) => (
          <div key={label} data-anatomy={label === "Email" ? "filled" : "empty"} className="grid grid-cols-[6rem_1fr] items-start gap-3">
            <span className="pt-1.5 text-label-2-medium text-text-secondary">{label}</span>
            <InlineEdit label={label} value={value} onSave={noSave} />
          </div>
        ))}
      </div>
    ),
    parts: [
      { name: "Read state", description: "The whole value is one button; hover and focus add a fill", token: "h-8 · rounded-small · px-2 · hover:bg-surface-primary-hover", target: "[data-anatomy=filled] button" },
      { name: "Value", description: "Truncates to one line", token: "text-body-2-regular text-text-primary", target: "[data-anatomy=filled] button > span" },
      { name: "Edit icon", description: "Shows on hover and focus only (forced visible here)", token: "size-4 text-icon-secondary", target: "[data-anatomy=filled] button svg" },
      { name: "Empty value", description: "Placeholder when there is no value, default \"Empty\"", token: "text-text-tertiary", target: "[data-anatomy=empty] button > span" },
    ],
    note: "Pressing the field swaps in a small Input with Save and Cancel. Enter saves, Escape cancels; a spinner shows while saving and a failed save keeps the editor open with its message under the input",
  },

  "new-filter-builder-and-saved-views": {
    example: (
      <FilterBuilder
        className="w-[600px]"
        fields={[
          { id: "company", label: "Company", type: "text" },
          { id: "stage", label: "Stage", type: "option", options: ["Proposal", "Negotiation", "Won"] },
          { id: "value", label: "Value", type: "number" },
        ]}
        filter={{
          join: "and",
          rules: [
            { id: "r1", field: "value", op: "gt", value: "40000" },
            { id: "r2", field: "stage", op: "is", value: "Negotiation" },
          ],
        }}
        onChange={noop}
        views={[
          { name: "All deals", filter: { join: "and", rules: [] } },
          { name: "Large deals", filter: { join: "and", rules: [{ id: "v1", field: "value", op: "gt", value: "40000" }] } },
        ]}
        onSaveView={noop}
      />
    ),
    parts: [
      { name: "Saved views", description: "One button per view; the view matching the current filter shows as pressed", token: "Button sm ghost · active secondary + bg-surface-primary-selected", target: "[aria-label='Saved views']" },
      { name: "Rules panel", description: "Holds the match switch, the rules and the footer", token: "bg-surface-primary · border-border-subtle · rounded-large · p-4", target: ":scope > div > :first-child > div:nth-child(2)" },
      { name: "Match switch", description: "All rules (and) or any rule (or)", token: "border-border-default · rounded-default · selected bg-surface-secondary", target: ":scope > div > :first-child > div:nth-child(2) > div:first-child > :last-child" },
      { name: "Join word", description: "Where on the first rule, then and / or", token: "text-label-2-medium text-text-secondary · w-12", target: "li > span:first-child" },
      { name: "Field, operator, value", description: "Two small Selects and a value Input or Select; operators follow the field type", token: "Select sm · Input sm", target: "li > :nth-child(2)" },
      { name: "Remove rule", description: "Drops the rule", token: "IconButton sm", target: "li > button" },
      { name: "Footer", description: "Add rule, and Save as view which asks for a name", token: "border-t border-border-subtle · pt-3", target: "ul + div" },
    ],
  },

  "new-number-field": {
    example: <NumberField className="w-64" label="Deal value" defaultValue={48000} formatOptions={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} minValue={0} step={1000} hint="Steps of $1,000" />,
    parts: [
      { name: "Label", description: "Always visible, never a placeholder", token: "text-label-3-medium text-text-secondary", target: "label" },
      { name: "Field", description: "Shared field shell; focus, error and disabled change the border", token: "bg-surface-primary · border-border-default · rounded-default · h-9", target: "[role=group]" },
      { name: "Value", description: "Formatted on blur, e.g. $48,000", token: "text-body-2-regular text-text-primary tabular-nums", target: "input" },
      { name: "Decrement", description: "Respects minValue and step; disables at the limit", token: "size-7 · rounded-small · text-icon-secondary", target: "[role=group] button:first-of-type" },
      { name: "Increment", description: "Respects maxValue and step; Arrow and Page keys step too", token: "size-7 · rounded-small · text-icon-secondary", target: "[role=group] button:last-of-type" },
      { name: "Helper text", description: "Hint, or the error, success or warning message", token: "text-label-3-medium text-text-secondary", target: ":scope > div > :first-child > :last-child" },
    ],
  },

  "new-token-input": {
    example: (
      <TokenInput
        className="w-80"
        label="To"
        defaultValue={["grace.lin@acme.com", "marcus@acme"]}
        validate={isEmail}
        invalidMessage="marcus@acme is not a valid email"
      />
    ),
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: "label" },
      { name: "Field", description: "Wraps to more lines as tokens are added", token: "fieldStyles.shell · min-h-9 · px-1.5 py-1 · gap-1", target: ":scope > div > :first-child > div" },
      { name: "Token", description: "One value per tag; Enter or comma adds one", token: "Tag sm neutral · rounded-small", target: ":scope > div > :first-child > div > span:first-child" },
      { name: "Remove", description: "Each token has its own remove button; Backspace removes the last", token: "RiCloseLine size-3", target: ":scope > div > :first-child > div > span:first-child button" },
      { name: "Invalid token", description: "Tokens that fail validate turn red", token: "Tag sm red · bg-status-error-surface", target: ":scope > div > :first-child > div > span:nth-child(2)" },
      { name: "Text input", description: "Placeholder only while there are no tokens", token: "text-body-2-regular · h-6 · min-w-24", target: "input" },
      { name: "Error message", description: "Names what is wrong, not colour alone", token: "text-label-3-medium text-text-destructive", target: ":scope > div > :first-child > :last-child" },
    ],
  },

  "new-date-range-picker-field": {
    example: (
      <DateRangePicker
        className="w-72"
        label="Reporting period"
        defaultValue={{ start: parseDate("2026-10-01"), end: parseDate("2026-12-31") }}
        hint="Pick a range or a preset"
      />
    ),
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: ":scope > div > :first-child > span:first-child" },
      { name: "Field", description: "Shared field shell", token: "bg-surface-primary · border-border-default · rounded-default · h-9", target: "[role=group]" },
      { name: "Start date", description: "Typed date segments; the focused segment takes the selected fill", token: "text-body-2-regular tabular-nums · data-focused:bg-surface-primary-selected", target: "[slot=start]" },
      { name: "Separator", description: "En dash between start and end", token: "text-text-secondary", target: "[role=group] > div > span[aria-hidden]" },
      { name: "Calendar button", description: "Opens the range calendar, with optional presets beside it", token: "size-7 · rounded-default · text-icon-secondary", target: "[role=group] > button" },
      { name: "Helper text", description: "Hint, or the error when the end is before the start", token: "text-label-3-medium text-text-secondary", target: "[slot=description]" },
    ],
  },

  "new-answer-feedback": {
    example: <AnswerFeedback className="w-[400px]" defaultStep="reasons" />,
    parts: [
      { name: "Rating buttons", description: "Thumbs up goes straight to thanks; neutral, no AI accent", token: "IconButton sm", target: ":scope > div > :first-child > div:first-child" },
      { name: "Thumbs down, pressed", description: "Stays pressed while the reasons are open", token: "bg-surface-primary-pressed text-text-primary", target: "button[aria-expanded=true]" },
      { name: "Reasons panel", description: "Opens under the buttons after a thumbs down", token: "bg-surface-primary · border-border-subtle · rounded-large · p-3", target: "form" },
      { name: "Prompt", description: "What went wrong", token: "text-label-2-medium text-text-primary", target: "form > p" },
      { name: "Reason chips", description: "Filter chips, pick any number", token: "Chip filter", target: "form [role=group]" },
      { name: "Note", description: "Optional free text", token: "Textarea · 2 rows", target: "textarea" },
      { name: "Actions", description: "Cancel, then Submit", token: "Button sm ghost · Button sm neutral", target: "form > div:last-child" },
    ],
    note: "After a rating the row shows \"Thanks for the feedback\" with Undo, announced through a polite live region",
  },

  "new-data-table-states": {
    example: (
      <DataTable
        className="w-[560px]"
        label="Open deals"
        data={[{ id: "1", company: "Acme Corp", stage: "Negotiation", value: 48000 }]}
        columns={TABLE_COLUMNS}
        getRowId={(d) => d.id}
        error="Couldn't load deals"
        onRetry={noop}
        selectable={false}
      />
    ),
    parts: [
      { name: "Container", description: "Toolbar and header stay in every state", token: "bg-surface-primary · border-border-subtle · rounded-large", target: ":scope > div > :first-child" },
      { name: "Toolbar", description: "Search stays visible; actions are disabled while there are no rows", token: "bg-surface-raised · min-h-14 · border-b border-border-subtle", target: ":scope > div > :first-child > div:first-child" },
      { name: "Header row", description: "Column headers keep their sort affordance", token: "h-12 · text-label-2-medium · bg-surface-raised", target: "thead" },
      { name: "Error row", description: "One row in place of the data, role alert", token: "text-body-2-regular text-text-primary · py-6", target: "[role=alert]" },
      { name: "Error icon", description: "Paired with the message, not colour alone", token: "size-5 text-icon-destructive", target: "[role=alert] svg" },
      { name: "Retry", description: "Shown when onRetry is set", token: "Button sm secondary · RiRefreshLine", target: "[role=alert] button" },
    ],
    note: "Loading shows 5 skeleton rows and aria-busy. Empty shows the passed EmptyState; a search with no matches says No results. Priority: loading, then error, then empty",
  },

  "new-select-and-combobox-states": {
    example: (
      <div className="flex items-start gap-6">
        <Select className="w-56" label="Stage" isLoading placeholder="Loading stages">
          {[]}
        </Select>
        <div className="flex w-56 flex-col gap-3">
          <div data-anatomy="list" className={fieldStyles.popover}>
            <ListBox aria-label="Account" selectionMode="single" defaultSelectedKeys={["Northwind Traders"]} className="outline-none">
              <ComboboxSection title="Enterprise">
                <ComboboxItem id="Brightline Health">Brightline Health</ComboboxItem>
                <ComboboxItem id="Northwind Traders">Northwind Traders</ComboboxItem>
              </ComboboxSection>
              <ComboboxSection title="Mid-market">
                <ComboboxItem id="Halden Logistics">Halden Logistics</ComboboxItem>
              </ComboboxSection>
            </ListBox>
          </div>
          <div data-anatomy="empty" className={fieldStyles.popover}>
            <ListEmptyState>No accounts match &lsquo;Acme&rsquo;</ListEmptyState>
          </div>
        </div>
      </div>
    ),
    parts: [
      { name: "Loading trigger", description: "Options are being fetched; the trigger stays usable and is aria-busy", token: "fieldStyles.shell · h-9", target: "button" },
      { name: "Spinner", description: "Sits before the chevron; the open list says Loading", token: "Spinner sm · text-icon-secondary", target: "button [role=status]" },
      { name: "Options panel", description: "Same panel for Select and Combobox", token: "bg-surface-raised · border-border-subtle · rounded-large · shadow-white-3 · p-1", target: "[data-anatomy=list]" },
      { name: "Section header", description: "Groups options; a rule separates sections", token: "text-label-3-medium text-text-tertiary", target: "[data-anatomy=list] header" },
      { name: "Selected option", description: "Selected fill and a brand check", token: "bg-surface-raised-selected · RiCheckLine text-icon-brand", target: "[role=option][aria-selected=true]" },
      { name: "No results", description: "Says what found nothing, e.g. the typed text", token: "text-body-2-regular text-text-secondary · px-3 py-2", target: "[data-anatomy=empty] > div" },
    ],
  },

  "new-chart-card-states": {
    example: (
      <ChartCard
        className="w-[420px]"
        type="bar"
        title="Closed revenue"
        selectLabel="This quarter"
        data={[{ label: "Dec", current: 340, previous: 290 }]}
        state="error"
        onRetry={noop}
      />
    ),
    parts: [
      { name: "Card", description: "Header stays in every state", token: "bg-surface-raised · border-border-subtle · rounded-large · shadow-white-1", target: ":scope > div > :first-child" },
      { name: "Title", description: "Chart name", token: "text-label-2-medium text-text-secondary", target: "h3" },
      { name: "Period button", description: "Stays usable in every state", token: "Button sm secondary", target: ":scope > div > :first-child button" },
      { name: "State area", description: "Same height as the plot, so a state swap doesn't move the layout", token: "h-48 md:h-56", target: "[aria-live=polite]" },
      { name: "Error icon and title", description: "Couldn't load and the chart name by default", token: "EmptyState · text-label-1-medium", target: "[role=alert] > div" },
      { name: "Retry", description: "Shown when onRetry is set", token: "Button sm secondary · RiRefreshLine", target: "[role=alert] button" },
    ],
    note: "Loading swaps the plot for bar-shaped skeletons; empty shows an EmptyState with emptyMessage",
  },

  "new-scheduler": {
    example: (
      <Scheduler
        className="w-[420px]"
        defaultView="day"
        defaultDate={NOW}
        now={NOW}
        startHour={9}
        endHour={13}
        hourHeight={44}
        events={[
          { id: "e1", title: "Acme Corp demo", start: at(8, 9, 0), end: at(8, 10, 0), description: "Grace Lin" },
          { id: "e2", title: "Northwind pricing call", start: at(8, 9, 30), end: at(8, 10, 30), tone: "brand", description: "Tom Reyes" },
          { id: "e3", title: "Forecast sync", start: at(8, 12, 0), end: at(8, 12, 45), tone: "success", description: "Sales leads" },
        ]}
      />
    ),
    parts: [
      { name: "Container", description: "Day or week grid; weeks start on Monday", token: "bg-surface-raised · border-border-subtle · rounded-large", target: ":scope > div > :first-child" },
      { name: "Toolbar", description: "Today, previous and next, and the visible range", token: "border-b border-border-subtle · px-3 py-2 · range text-label-1-medium", target: ":scope > div > :first-child > div:first-child" },
      { name: "View switch", description: "Day or Week", token: "border-border-default · rounded-default · selected bg-surface-secondary", target: ":scope > div > :first-child > div:first-child > div:last-child" },
      { name: "Day header", description: "Today is in the brand text colour", token: "text-label-2-medium · today text-text-brand", target: ":scope > div > :first-child > div:nth-child(2) > span:nth-child(2)" },
      { name: "Hour label", description: "One per hour row", token: "text-caption-1-medium text-text-tertiary tabular-nums", target: ":scope > div > :first-child > div:nth-child(3) > div:first-child > span" },
      { name: "Event", description: "Button with a 2px tone edge; overlapping events sit side by side", token: "rounded-small · border-s-2 · title text-label-3-medium", target: ":scope > div > :first-child > div:nth-child(3) button" },
      { name: "Current time", description: "Line and dot at now, today only", token: "h-px bg-status-error-icon", target: ":scope > div > :first-child > div:nth-child(3) span[aria-hidden]" },
    ],
    note: "SlotPicker is the companion for booking: free slots grouped by day, one selectable",
  },

  "new-stepper-and-wizard": {
    example: (
      <Wizard
        className="w-[560px]"
        steps={[
          { id: "upload", label: "Upload" },
          { id: "map", label: "Map fields" },
          { id: "review", label: "Review" },
          { id: "import", label: "Import" },
        ]}
        currentStep={1}
        onStepChange={noop}
        footerStart="4 of 5 columns mapped"
      >
        <p className="text-body-2-regular text-text-secondary">
          Match columns in <span className="text-text-primary">q4-leads.csv</span> to CRM fields
        </p>
      </Wizard>
    ),
    parts: [
      { name: "Wizard", description: "Stepper, body and footer in one card", token: "bg-surface-raised · border-border-subtle · rounded-large", target: ":scope > div > :first-child" },
      { name: "Complete step", description: "Check mark; pressable to go back", token: "bg-surface-secondary text-icon-primary · rounded-full", target: "ol > li:first-child > :first-child > span:first-child" },
      { name: "Connector", description: "Darker once the step before it is done", token: "h-px · bg-border-strong / bg-border-default", target: "ol > li:first-child > span[aria-hidden]" },
      { name: "Current step", description: "Gold indicator, aria-current=step", token: "bg-action-primary text-text-button-primary", target: "li[aria-current=step] > :first-child > span:first-child" },
      { name: "Upcoming step", description: "Outlined number, muted label", token: "border-border-default text-text-tertiary", target: "ol > li:nth-child(3) > :first-child" },
      { name: "Body", description: "The current step's content", token: "px-4 py-4 · gap-3", target: ":scope > div > :first-child > div:nth-child(2)" },
      { name: "Footer", description: "Progress note at the start; Back and Continue, Finish on the last step", token: "border-t border-border-subtle · text-caption-1-medium text-text-tertiary", target: ":scope > div > :first-child > div:last-child" },
    ],
    note: "Stepper also comes alone: horizontal or vertical, sm or md, and errorSteps marks steps that need attention",
  },

  "new-notification-center": {
    example: (
      <NotificationCenter
        onMarkAllRead={noop}
        items={[
          { id: "n1", type: "mention", actor: "Priya Shah", avatar: AVATAR_IMAGES[2], title: "Priya Shah mentioned you on Acme renewal", body: "Can you confirm the 40-seat price before Thursday?", time: "12 min ago", unread: true, group: "Today" },
          { id: "n2", type: "assigned", title: "Deal assigned: Halden Logistics · $72,500", time: "1 h ago", unread: false, group: "Today" },
        ]}
      />
    ),
    parts: [
      { name: "Panel", description: "Standalone or inside the bell trigger's popover", token: "bg-surface-raised · border-border-default · rounded-default · shadow-white-2 · w-90", target: ":scope > div > :first-child" },
      { name: "Title", description: "Notifications by default", token: "text-label-1-medium text-text-primary", target: "h3" },
      { name: "Mark all as read", description: "Disabled when nothing is unread", token: "Button sm ghost · RiCheckDoubleLine", target: ":scope > div > :first-child > div:first-child button" },
      { name: "Tabs", description: "All, Mentions, Assigned; each has its own empty state", token: "Tabs · border-b border-border-subtle", target: "[role=tablist]" },
      { name: "Group heading", description: "Today, Earlier; groups sit 16px apart", token: "text-caption-1-medium text-text-tertiary", target: "h4" },
      { name: "Row", description: "Avatar or type icon, then title, body and time 2px apart. Read titles are muted", token: "px-4 py-2 · gap-3 · text-body-2-regular", target: "[role=tabpanel] li > div" },
      { name: "Unread marker", description: "Gold dot on unread rows", token: "CountBadge md", target: "[role=tabpanel] li > div > :last-child" },
    ],
  },

  "new-segmented-control": {
    example: (
      <SegmentedControl
        aria-label="Deal view"
        defaultSelectedKey="board"
        items={[
          { id: "list", label: "List", icon: RiListUnordered },
          { id: "board", label: "Board", icon: RiKanbanView },
          { id: "calendar", label: "Calendar", icon: RiCalendarLine },
        ]}
      />
    ),
    parts: [
      { name: "Track", description: "2 to 5 segments, never empty", token: "bg-surface-secondary · rounded-default · p-0.5", target: ":scope > div > :first-child" },
      { name: "Selected segment", description: "Raised on the track", token: "bg-surface-primary · shadow-white-1 · text-text-primary", target: "[data-selected]" },
      { name: "Icon", description: "Optional; icon-only segments use the label as their name", token: "size-4 (sm size-3.5)", target: "[data-selected] svg" },
      { name: "Segment", description: "Unselected; arrow keys move between segments", token: "rounded-small · text-label-2-medium text-text-secondary · h-8", target: "button:not([data-selected])" },
    ],
  },

  "new-context-menu": {
    example: (
      <div className="flex w-[340px] flex-col">
        <div data-anatomy="row" className="flex items-center justify-between rounded-default border border-border-subtle bg-surface-primary-selected px-4 py-2.5">
          <span className="flex flex-col">
            <span className="text-body-2-medium text-text-primary">Acme platform expansion</span>
            <span className="text-body-3-regular text-text-secondary">Acme Corp</span>
          </span>
          <span className="text-body-2-medium text-text-primary tabular-nums">$126,500</span>
        </div>
        <div data-anatomy="menu" className="ms-20 mt-1">
          <Menu aria-label="Actions for Acme platform expansion" className="w-60">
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
            <DropdownSeparator />
            <MenuItem id="delete" leadingIcon={RiDeleteBinLine} shortcut="⌫" isDestructive>
              Delete
            </MenuItem>
          </Menu>
        </div>
      </div>
    ),
    parts: [
      { name: "Target", description: "Right-click or Shift+F10 opens the menu; keeps a selected fill while it is open", token: "bg-surface-primary-selected", target: "[data-anatomy=row]" },
      { name: "Menu", description: "The regular Menu, opened at the pointer", token: "bg-surface-raised · border-border-subtle · rounded-large · shadow-white-3 · w-60", target: "[data-anatomy=menu] > div" },
      { name: "Leading icon", description: "16px", token: "size-4 text-icon-secondary", target: "[role=menuitem] svg" },
      { name: "Item label", description: "36 tall rows", token: "text-body-2-regular text-text-primary · h-9 · rounded-small", target: "[role=menuitem] > span" },
      { name: "Shortcut", description: "Display only, one keycap per key", token: "kbd · border-border-subtle · text-caption-1-medium", target: "[role=menuitem] kbd" },
      { name: "Separator", description: "Sets destructive actions apart", token: "h-px bg-border-subtle · my-1", target: "[role=separator]" },
      { name: "Destructive item", description: "Delete and remove actions, last", token: "text-text-destructive · text-icon-destructive", target: "[role=menuitem]:last-child" },
    ],
  },

  "new-status-dot-and-presence": {
    example: (
      <div className="flex items-center gap-10">
        <div data-anatomy="avatar">
          <Avatar name="Priya Shah" size="lg" presence="online" />
        </div>
        <div data-anatomy="labels" className="flex flex-col gap-2">
          <StatusDot status="online" label="Online" />
          <StatusDot status="away" label="Away" />
          <StatusDot status="busy" label="Busy" />
          <StatusDot status="offline" label="Offline" />
        </div>
        <ul data-anatomy="tones" className="flex w-48 flex-col rounded-large border border-border-subtle bg-surface-primary py-1">
          {(
            [
              ["Negotiation", "warning", 9],
              ["Won", "success", 23],
              ["Lost", "error", 6],
            ] as const
          ).map(([label, tone, count]) => (
            <li key={label} className="flex items-center gap-2.5 px-3 py-2">
              <StatusDot tone={tone} />
              <span className="flex-1 text-body-2-regular text-text-primary">{label}</span>
              <span className="text-body-3-regular text-text-secondary tabular-nums">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
    parts: [
      { name: "Presence on avatar", description: "Bottom-end, ringed so it reads on any photo; added to the avatar's name", token: "ring-2 ring-surface-primary", target: "[data-anatomy=avatar] > span > span:last-child" },
      { name: "Status with label", description: "Dot and text; the text carries the meaning, not colour alone", token: "text-body-3-regular text-text-secondary · gap-1.5", target: "[data-anatomy=labels] > span:first-child" },
      { name: "Offline", description: "Hollow ring so it doesn't read as a colour", token: "border-[1.5px] border-icon-tertiary", target: "[data-anatomy=labels] > span:last-child > span" },
      { name: "Tone dot", description: "Plain colour for stages and states; decorative", token: "bg-status-{tone}-icon · size-2", target: "[data-anatomy=tones] li > span:first-child" },
    ],
  },

  "new-time-field-and-time-select": {
    example: (
      <div className="flex items-start gap-6">
        <div data-anatomy="field">
          <TimeField className="w-48" label="Call starts" defaultValue={new Time(14, 30)} hint="Your time zone, CET" />
        </div>
        <div data-anatomy="select">
          <TimeSelect className="w-48" label="Meeting time" defaultValue={new Time(9, 30)} minTime={new Time(8)} maxTime={new Time(18)} hint="15 min steps" />
        </div>
      </div>
    ),
    parts: [
      { name: "Time field", description: "Use when any minute is valid", token: "fieldStyles.shell · h-9", target: "[data-anatomy=field] [role=group]" },
      { name: "Segment", description: "Hour, minute and period are typed or stepped with arrow keys", token: "text-body-2-regular tabular-nums · data-focused:bg-surface-primary-selected", target: "[data-anatomy=field] [role=spinbutton]" },
      { name: "Helper text", description: "Hint, often the time zone", token: "text-label-3-medium text-text-secondary", target: "[data-anatomy=field] [slot=description]" },
      { name: "Time select", description: "A Select of fixed slots, 15 min apart by default, between minTime and maxTime", token: "Select · fieldStyles.shell · h-9", target: "[data-anatomy=select] button" },
      { name: "Clock icon", description: "Leading icon", token: "size-5 text-icon-secondary", target: "[data-anatomy=select] button svg" },
      { name: "Chevron", description: "Turns when open", token: "size-4 text-icon-secondary", target: "[data-anatomy=select] button > svg:last-child" },
    ],
  },

  "new-tree-view": {
    example: (
      <Tree
        aria-label="Territories"
        className="w-72 rounded-large border border-border-subtle bg-surface-primary p-1.5"
        defaultExpandedKeys={["emea", "uki"]}
        defaultSelectedKeys={["london"]}
        items={[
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
                  { id: "dublin", label: "Dublin accounts", icon: RiMapPin2Line, count: 43 },
                ],
              },
              { id: "dach", label: "DACH", icon: RiFolder3Line, count: 121, children: [{ id: "berlin", label: "Berlin accounts", icon: RiMapPin2Line, count: 52 }] },
            ],
          },
          { id: "na", label: "North America", icon: RiFolder3Line, count: 1586, children: [{ id: "east", label: "US East", icon: RiMapPin2Line, count: 1240 }] },
        ]}
      />
    ),
    parts: [
      { name: "Tree", description: "Arrow keys move and expand; typeahead", token: "flex-col", target: "[role=treegrid]" },
      { name: "Chevron", description: "Turns 90° when open; points the reading direction in RTL", token: "size-4 text-icon-secondary", target: "[role=row] button" },
      { name: "Icon", description: "Optional, 16px", token: "size-4 text-icon-secondary", target: "[role=gridcell] > span > svg" },
      { name: "Label", description: "Truncates to one line", token: "text-body-2-regular text-text-primary · h-8 row", target: "[role=gridcell] > span > span:nth-last-child(2)" },
      { name: "Count", description: "Optional, tabular figures", token: "text-body-3-regular text-text-tertiary tabular-nums", target: "[role=gridcell] > span > span:last-child" },
      { name: "Guide line", description: "One per ancestor level, 20px indent per level", token: "w-px bg-border-subtle", target: "[aria-level='2'] [role=gridcell] > span[aria-hidden]" },
      { name: "Selected row", description: "Selected fill and medium weight", token: "bg-surface-primary-selected · text-body-2-medium", target: "[role=row][aria-selected=true]" },
    ],
  },

  "new-announcement-bar": {
    example: (
      <div className="w-[600px]">
        <Alert variant="announcement" tone="brand" link={{ label: "See what's new", href: "#" }} onClose={noop}>
          Pipeline reports are now in Reports
        </Alert>
      </div>
    ),
    parts: [
      { name: "Bar", description: "Full width above the app header, no radius, bottom border only", token: "bg-surface-primary-selected · border-b border-border-selected · min-h-10", target: "[role=status]" },
      { name: "Icon", description: "Tone icon, centred with the message", token: "size-4 text-icon-brand", target: "[role=status] > div > svg" },
      { name: "Message", description: "One short line", token: "text-body-3-regular text-text-brand", target: "[role=status] > div > span" },
      { name: "Link", description: "The next step, underlined", token: "text-body-3-medium underline", target: "[role=status] a" },
      { name: "Dismiss", description: "Optional; a spacer on the other side keeps the message centred", token: "size-10 · rounded-full · text-icon-primary", target: "[role=status] > button" },
    ],
    note: "Tones: brand for product news, info and warning for status",
  },

  "new-toast-action-stacking-auto-dismiss": {
    example: <Toast message="Deal moved to Won" action={{ label: "Undo", onPress: noop }} duration={600000} showProgress onClose={noop} />,
    parts: [
      { name: "Card", description: "Tone sets the border and shadow", token: "bg-surface-raised · border-status-success-border · rounded-default · shadow-success-3 · w-[360px]", target: "[role=status]" },
      { name: "Icon", description: "Tone icon", token: "size-5 text-status-success-icon", target: "[role=status] > svg" },
      { name: "Message", description: "Optional title above", token: "text-body-2-regular text-text-primary", target: "[role=status] > div" },
      { name: "Action", description: "One inline action, e.g. Undo; runs it, then closes", token: "text-label-2-medium text-text-brand", target: "[role=status] > button:not([aria-label])" },
      { name: "Close", description: "Dismisses now", token: "size-10 · rounded-full · text-icon-primary", target: "[role=status] > button[aria-label]" },
      { name: "Timer bar", description: "Shrinks until auto-dismiss; pauses on hover and focus, static under reduced motion", token: "h-0.5 · bg-status-success-border", target: "[role=status] > span[aria-hidden]" },
    ],
    note: "The Toaster stacks toasts newest on top; older ones lift 14px and shrink 5%. Hover or focus expands the stack and pauses every timer. Default 5 s; errors stay until closed",
  },

  "new-empty-state-error-and-no-access": {
    example: (
      <div className="flex w-[300px] items-center justify-center rounded-large border border-border-subtle bg-surface-primary px-6 py-8">
        <EmptyState
          variant="error"
          title="Couldn't load contacts"
          description="The connection timed out. Your contacts are safe; try again"
          action={
            <Button variant="secondary" leadingIcon={RiRefreshLine}>
              Retry
            </Button>
          }
        />
      </div>
    ),
    parts: [
      { name: "Icon", description: "Error: warning icon in the error colour. No access: lock in Icon/Secondary", token: "size-6 text-status-error-icon", target: "[role=alert] > svg" },
      { name: "Title", description: "The only required part", token: "text-label-1-medium text-text-primary", target: "[role=alert] > div > p:first-child" },
      { name: "Description", description: "What happened and what is safe, 4px under the title", token: "text-body-2-regular text-text-secondary", target: "[role=alert] > div > p:last-child" },
      { name: "Action", description: "Retry for errors, Request access for no access", token: "Button md · mt-3", target: "[role=alert] button" },
    ],
    note: "The error variant has role alert; no access is a plain message",
  },

  "new-file-upload-item-states": {
    example: (
      <div className="flex w-[400px] flex-col gap-3">
        <div data-anatomy="uploading">
          <FileUploadItem name="Acme Corp – order form.pdf" size={2_936_000} status="uploading" progress={64} onCancel={noop} onRemove={noop} />
        </div>
        <div data-anatomy="failed">
          <FileUploadItem name="Call recording – Oct 9.m4a" size={18_400_000} status="failed" error="Upload failed: connection lost" onRetry={noop} onRemove={noop} />
        </div>
      </div>
    ),
    parts: [
      { name: "Item", description: "Takes a destructive border when the upload fails", token: "bg-surface-raised · border-border-subtle · rounded-large · p-3", target: "[data-anatomy=uploading] > div" },
      { name: "File tile", description: "File icon; error icon and error surface when failed", token: "size-9 · rounded-default · bg-surface-icon", target: "[data-anatomy=uploading] > div > span" },
      { name: "File name", description: "Truncates; a check follows it when complete", token: "text-label-1-medium text-text-primary", target: "[data-anatomy=uploading] > div > div > span:first-child" },
      { name: "Progress text", description: "Uploaded of total and percent", token: "text-body-3-regular text-text-secondary tabular-nums", target: "[data-anatomy=uploading] > div > div > span:nth-child(2)" },
      { name: "Progress bar", description: "Only while uploading", token: "h-1.5 · bg-surface-tertiary · fill bg-action-primary", target: "[role=progressbar]" },
      { name: "Cancel or remove", description: "Cancel while uploading, bin when complete, close when failed", token: "size-8 · rounded-default · text-icon-secondary", target: "[data-anatomy=uploading] button" },
      { name: "Failure message", description: "Says why, with Retry", token: "text-label-3-medium text-text-destructive", target: "[data-anatomy=failed] [role=alert]" },
    ],
  },
};
