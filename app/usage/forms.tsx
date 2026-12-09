"use client";

import type { ReactNode } from "react";
import { parseDate, Time } from "@internationalized/date";
import { ListBox, Menu as AriaMenu } from "react-aria-components";
import {
  RiArrowRightLine,
  RiBuilding2Line,
  RiCalendarLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiFileTextLine,
  RiFilter3Line,
  RiMailLine,
  RiMore2Line,
  RiPencilLine,
  RiPhoneLine,
  RiShakeHandsLine,
  RiUploadLine,
  RiUserAddLine,
  RiUserLine,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { ButtonGroup } from "@/components/base/buttons/button-group";
import { Link } from "@/components/base/buttons/link";
import { Input } from "@/components/base/input/input";
import { Textarea } from "@/components/base/input/textarea";
import { SearchInput } from "@/components/base/input/search-input";
import { Combobox, ComboboxItem } from "@/components/base/input/combobox";
import { PhoneInput } from "@/components/base/input/phone-input";
import { HelperText, fieldStyles } from "@/components/base/input/field";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { CountBadge } from "@/components/base/badge/count-badge";
import { Tag } from "@/components/base/label/tag";
import { Chip } from "@/components/base/label/chip";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import { RadioCard, RadioCardGroup } from "@/components/base/radio-card/radio-card";
import { Switch } from "@/components/base/switch/switch";
import { Select, SelectItem } from "@/components/base/select/select";
import { DropdownItem, DropdownSeparator, DropdownTrigger } from "@/components/base/dropdown/dropdown";
import { Calendar, DatePicker, TimeField, pickerCard } from "@/components/base/date-picker/date-picker";
import { Slider } from "@/components/base/slider/slider";
import { FileUpload, FileUploadItem } from "@/components/base/file-upload/file-upload";
import { SentimentScale } from "@/components/base/sentiment-scale/sentiment-scale";
import { Avatar } from "@/components/base/avatar/avatar";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

const noop = () => {};

const Screen = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("relative flex min-h-80 flex-col gap-6 bg-surface-primary p-6", className)}>{children}</div>
);

const Panel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("rounded-large border border-border-subtle bg-surface-raised shadow-white-1", className)}>{children}</div>
);

/** Page title row: title, optional meta line, optional actions at the end. */
const PageHead = ({ title, meta, actions }: { title: ReactNode; meta?: ReactNode; actions?: ReactNode }) => (
  <div className="flex items-start justify-between gap-4">
    <div className="flex min-w-0 flex-col gap-1">
      <h3 className="text-heading-3-semibold text-text-primary">{title}</h3>
      {meta && <div className="flex items-center gap-2 text-body-3-regular text-text-secondary">{meta}</div>}
    </div>
    {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
  </div>
);

const Field = ({ label, value }: { label: string; value: ReactNode }) => (
  <div className="flex flex-col gap-1">
    <span className="text-label-2-medium text-text-tertiary">{label}</span>
    <span className="text-body-2-regular text-text-primary">{value}</span>
  </div>
);

/** An open option list, drawn static under its field (no portal). */
const StaticList = ({ label, selected, children, className }: { label: string; selected?: string; children: ReactNode; className?: string }) => (
  <div className={cx(fieldStyles.popover, "absolute z-10", className)}>
    <ListBox aria-label={label} selectionMode="single" defaultSelectedKeys={selected ? [selected] : []} className="outline-none">
      {children}
    </ListBox>
  </div>
);

const DEALS: { name: string; account: string; owner: string; value: string; stage: string; color: BadgeColor }[] = [
  { name: "Platform renewal", account: "Acme Corp", owner: "Grace Lin", value: "$48,000", stage: "Negotiation", color: "info" },
  { name: "Fleet expansion", account: "Northwind Traders", owner: "Marcus Webb", value: "$126,500", stage: "Won", color: "success" },
  { name: "Analytics add-on", account: "Halcyon Labs", owner: "Priya Shah", value: "$18,200", stage: "At risk", color: "warning" },
  { name: "Pilot rollout", account: "Pioneer Freight", owner: "Grace Lin", value: "$9,800", stage: "Lost", color: "error" },
  { name: "Q4 seats", account: "Summit Bank", owner: "Daniel Ortiz", value: "$64,000", stage: "Qualified", color: "neutral" },
];

const th = "px-4 py-2 text-start text-label-2-medium text-text-secondary";
const td = "border-t border-border-subtle px-4 py-3 text-body-2-regular text-text-primary";

export const USAGE: UsageRegistry = {
  "forms-button": {
    screen: (
      <Screen>
        <PageHead
          title="Acme Corp · Platform renewal"
          meta={
            <>
              <Badge color="info" dot size="sm">
                Negotiation
              </Badge>
              <span>$48,000 · closes Dec 19</span>
            </>
          }
          actions={
            <>
              <Button variant="ghost" leadingIcon={RiMore2Line}>
                More
              </Button>
              <Button variant="secondary" leadingIcon={RiPencilLine}>
                Edit
              </Button>
              <Button leadingIcon={RiPhoneLine}>Log activity</Button>
            </>
          }
        />
        <Panel className="grid grid-cols-4 gap-6 p-5">
          <Field label="Owner" value="Grace Lin" />
          <Field label="Primary contact" value="Daniel Ortiz" />
          <Field label="Probability" value="70%" />
          <Field label="Next step" value="Send revised order form" />
        </Panel>
        <Panel className="flex items-center justify-between p-5">
          <div className="flex flex-col gap-1">
            <span className="text-label-1-medium text-text-primary">Last activity</span>
            <span className="text-body-3-regular text-text-secondary">Call with Daniel Ortiz · 2 days ago</span>
          </div>
          <Button variant="tertiary" size="sm" trailingIcon={RiArrowRightLine}>
            View timeline
          </Button>
        </Panel>
      </Screen>
    ),
    caption: "A deal header: one primary for the main next step, secondary and ghost for the rest",
    use: [
      "The main action on a record or form, like Log activity or Save deal",
      "Secondary actions next to it, stepped down to secondary, tertiary or ghost",
      "Submitting or cancelling a modal, drawer or form",
    ],
    avoid: [
      "Moving to another page — use link",
      "A toolbar action with a well-known icon — use icon button",
      "Choosing one of several views — use segmented control",
    ],
  },

  "forms-icon-button": {
    screen: (
      <Screen>
        <PageHead
          title="Contacts"
          meta="248 people at 64 accounts"
          actions={
            <>
              <IconButton variant="secondary" icon={RiFilter3Line} label="Filter contacts" />
              <IconButton variant="secondary" icon={RiUploadLine} label="Import contacts" />
              <Button leadingIcon={RiUserAddLine}>Add contact</Button>
            </>
          }
        />
        <Panel>
          <table className="w-full">
            <thead>
              <tr>
                <th className={th}>Name</th>
                <th className={th}>Account</th>
                <th className={th}>Title</th>
                <th className={cx(th, "text-end")}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Grace Lin", "Acme Corp", "VP Operations"],
                ["Daniel Ortiz", "Summit Bank", "Head of IT"],
                ["Priya Shah", "Halcyon Labs", "CFO"],
              ].map(([name, account, title]) => (
                <tr key={name}>
                  <td className={td}>
                    <span className="flex items-center gap-2">
                      <Avatar name={name} size="sm" />
                      {name}
                    </span>
                  </td>
                  <td className={cx(td, "text-text-secondary")}>{account}</td>
                  <td className={cx(td, "text-text-secondary")}>{title}</td>
                  <td className={td}>
                    <span className="flex justify-end gap-1">
                      <IconButton variant="ghost" size="sm" icon={RiMailLine} label={`Email ${name}`} />
                      <IconButton variant="ghost" size="sm" icon={RiPhoneLine} label={`Call ${name}`} />
                      <IconButton variant="ghost" size="sm" icon={RiMore2Line} label={`More actions for ${name}`} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Screen>
    ),
    caption: "Row actions and toolbar tools as icon buttons, each with an accessible name",
    use: [
      "Repeated row actions in tables and lists, like email, call, more",
      "Toolbar tools with a familiar icon, like filter or import",
      "Closing a panel, drawer or modal",
    ],
    avoid: [
      "The main action of a screen — use button with a text label",
      "An icon whose meaning isn't obvious — use button with a label",
      "Toggling a persistent setting — use switch",
    ],
  },

  "forms-button-group": {
    screen: (
      <Screen className="items-center justify-center bg-surface-secondary">
        <Panel className="flex w-150 flex-col">
          <div className="border-b border-border-subtle px-6 py-4">
            <h3 className="text-heading-4-semibold text-text-primary">Edit deal</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 px-6 py-5">
            <Input label="Deal name" defaultValue="Platform renewal" />
            <Input label="Amount" defaultValue="$48,000" />
            <Input label="Account" defaultValue="Acme Corp" leadingIcon={RiBuilding2Line} />
            <Input label="Owner" defaultValue="Grace Lin" leadingIcon={RiUserLine} />
          </div>
          <div className="flex justify-end border-t border-border-subtle px-6 py-4">
            <ButtonGroup aria-label="Deal actions">
              <Button variant="ghost">Cancel</Button>
              <Button variant="secondary">Save draft</Button>
              <Button>Save deal</Button>
            </ButtonGroup>
          </div>
        </Panel>
      </Screen>
    ),
    caption: "A form footer: related actions grouped and spaced as one unit, primary at the end",
    use: [
      "Footer actions of a form, modal or drawer",
      "A set of related actions that belong together, like Cancel, Save draft, Save",
    ],
    avoid: [
      "Picking one of several views or filters — use segmented control",
      "More than three actions — keep the main ones and put the rest in a dropdown",
      "A single action — use button on its own",
    ],
  },

  "forms-link": {
    screen: (
      <Screen>
        <PageHead title="Northwind Traders" meta="Logistics · Seattle · customer since 2022" />
        <div className="grid grid-cols-3 gap-4">
          <Panel className="flex flex-col gap-3 p-5">
            <span className="text-label-1-medium text-text-primary">Primary contact</span>
            <span className="text-body-2-regular text-text-secondary">
              <Link href="#">Marcus Webb</Link>, Director of Procurement
            </span>
            <Link href="#" icon={RiArrowRightLine}>
              All 6 contacts
            </Link>
          </Panel>
          <Panel className="flex flex-col gap-3 p-5">
            <span className="text-label-1-medium text-text-primary">Open deals</span>
            <span className="text-body-2-regular text-text-secondary">2 deals worth $126,500 in Q4 pipeline</span>
            <Link href="#" icon={RiArrowRightLine}>
              View deals
            </Link>
          </Panel>
          <Panel className="flex flex-col gap-3 p-5">
            <span className="text-label-1-medium text-text-primary">Contract</span>
            <span className="text-body-2-regular text-text-secondary">Signed Mar 4, renews Mar 2027</span>
            <Link href="#" target="_blank" rel="noopener noreferrer" icon={RiExternalLinkLine}>
              Open in DocuSign
            </Link>
          </Panel>
        </div>
        <p className="text-body-3-regular text-text-secondary">
          Website and billing details come from your accounting sync. <Link href="#">Manage integrations</Link>
        </p>
      </Screen>
    ),
    caption: "Links take you somewhere: another record, a filtered list, or an outside tool",
    use: [
      "Going to another record or page, inline in text or under a card",
      "Opening an outside tool, with the external icon",
      "Low-key navigation like View all at the end of a list",
    ],
    avoid: [
      "Doing something on the current page, like saving — use button",
      "Moving between views of the same page — use tabs",
      "Showing where you are in a hierarchy — use breadcrumbs",
    ],
  },

  "forms-text-input": {
    screen: (
      <Screen>
        <PageHead title="New contact" meta="Adds the person to Acme Corp" />
        <Panel className="grid grid-cols-2 gap-x-6 gap-y-4 p-6">
          <Input label="First name" defaultValue="Grace" isRequired />
          <Input label="Last name" defaultValue="Lin" isRequired />
          <Input
            label="Work email"
            leadingIcon={RiMailLine}
            defaultValue="grace.lin@acme"
            error="Enter a valid email, like name@company.com"
          />
          <Input label="Job title" placeholder="VP Operations" hint="Shown on deal cards" />
          <Input label="Account" value="Acme Corp" isReadOnly />
          <Input label="LinkedIn" placeholder="linkedin.com/in/" />
        </Panel>
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Save contact</Button>
        </div>
      </Screen>
    ),
    caption: "A contact form: labels on top, hint and error text under the field",
    use: [
      "Single-line values like names, emails, job titles",
      "Read-only values that should stay copyable",
      "Fields with a known format, paired with a hint or an inline error",
    ],
    avoid: [
      "Notes and long text — use textarea",
      "Choosing from a fixed list — use select, or combobox for long lists",
      "Phone numbers — use country code / phone",
    ],
  },

  "forms-helper-text": {
    screen: (
      <Screen>
        <PageHead title="Deal settings" meta="Q4 pipeline · Acme Corp" />
        <Panel className="grid grid-cols-2 gap-x-6 gap-y-5 p-6">
          <Input label="Amount" defaultValue="$148,000" warning="Above the usual range for this stage" />
          <Input label="Close date" defaultValue="Nov 28, 2026" error="Close date is in the past" />
          <Input label="Deal name" defaultValue="Platform renewal" hint="Shown on the deal card and in reports" />
          <div className="flex flex-col gap-1">
            <span className="text-label-2-medium text-text-primary">Owner</span>
            <span className="flex h-9 items-center gap-2">
              <Avatar name="Grace Lin" size="sm" />
              <span className="text-body-2-regular text-text-primary">Grace Lin</span>
            </span>
            <HelperText>The owner is notified of every stage change</HelperText>
          </div>
          <div className="col-span-2 flex flex-col gap-1">
            <Switch defaultSelected>Sync to forecast</Switch>
            <HelperText tone="success">Included in the Q4 forecast</HelperText>
          </div>
        </Panel>
      </Screen>
    ),
    caption: "Hints, warnings and errors sit under the field they describe",
    use: [
      "Explaining what a field is for or how it's used",
      "Inline validation: error, warning or success under the field",
      "A note under a custom control that has no built-in hint prop",
    ],
    avoid: [
      "A problem with the whole form or page — use alert banner",
      "Confirming a saved change — use toast",
      "Long explanations — link to docs or use a popover",
    ],
  },

  "forms-textarea": {
    screen: (
      <Screen className="flex-row">
        <Panel className="flex flex-1 flex-col gap-4 p-6">
          <PageHead title="Log a call" meta="With Daniel Ortiz · Summit Bank" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Subject" defaultValue="Q4 seats follow-up" />
            <Input label="Duration" defaultValue="25 min" />
          </div>
          <Textarea
            label="Notes"
            rows={4}
            defaultValue="Daniel confirmed budget for 40 seats. Legal needs the revised DPA before signing. Wants a decision by Dec 15."
            hint="Visible to everyone on the deal team"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost">Cancel</Button>
            <Button>Log call</Button>
          </div>
        </Panel>
        <div className="flex w-64 flex-col gap-3">
          <span className="text-label-1-medium text-text-primary">Recent notes</span>
          {["Intro call · Nov 12", "Pricing review · Nov 26"].map((n) => (
            <Panel key={n} className="flex items-center gap-2 p-3 text-body-3-regular text-text-secondary">
              <RiFileTextLine aria-hidden className="size-4 shrink-0 text-icon-secondary" />
              {n}
            </Panel>
          ))}
        </div>
      </Screen>
    ),
    caption: "Call notes in a textarea sized for a few sentences",
    use: [
      "Notes, descriptions and messages that run past one line",
      "Free-form context on a record, like call notes or deal summaries",
    ],
    avoid: [
      "Short single values like a name or title — use text input",
      "Writing to the assistant — use prompt input",
      "Editing one value in place on a record — use inline edit",
    ],
  },

  "forms-search": {
    screen: (
      <Screen>
        <PageHead title="Deals" meta="Q4 pipeline · 5 of 42 deals" actions={<Button>New deal</Button>} />
        <div className="flex items-center gap-3">
          <SearchInput aria-label="Search deals" defaultValue="Acme" className="w-80" />
          <span className="text-body-3-regular text-text-secondary">3 results</span>
        </div>
        <Panel>
          {[
            ["Platform renewal", "Acme Corp", "$48,000"],
            ["Support upgrade", "Acme Corp", "$12,000"],
            ["EMEA rollout", "Acme Corp · Europe", "$86,000"],
          ].map(([name, acc, val], i) => (
            <div key={name} className={cx("flex items-center justify-between px-4 py-3", i > 0 && "border-t border-border-subtle")}>
              <span className="flex flex-col">
                <span className="text-label-1-medium text-text-primary">{name}</span>
                <span className="text-body-3-regular text-text-secondary">{acc}</span>
              </span>
              <span className="text-body-2-regular text-text-primary">{val}</span>
            </div>
          ))}
        </Panel>
      </Screen>
    ),
    caption: "Search above a list narrows it as you type",
    use: [
      "Filtering a list or table by free text",
      "Finding a record by name in a long list",
    ],
    avoid: [
      "Picking a value for a form field — use combobox",
      "Jumping anywhere in the app or running commands — use command menu",
      "Structured filters like stage or owner — use filter chips or filter builder",
    ],
  },

  "forms-combobox": {
    screen: (
      <Screen className="min-h-100">
        <PageHead title="New deal" meta="Step 1 of 2 · basics" />
        <Panel className="grid grid-cols-2 gap-x-6 gap-y-4 p-6">
          <div className="relative">
            <Combobox label="Account" defaultInputValue="Nor" isRequired>
              <ComboboxItem id="northwind">Northwind Traders</ComboboxItem>
            </Combobox>
            <StaticList label="Accounts" selected="northwind" className="top-full mt-2 w-full">
              <ComboboxItem id="northwind">Northwind Traders</ComboboxItem>
              <ComboboxItem id="northstar">North Star Logistics</ComboboxItem>
              <ComboboxItem id="nordic">Nordic Outdoor Co</ComboboxItem>
              <ComboboxItem id="norfolk">Norfolk Health</ComboboxItem>
            </StaticList>
          </div>
          <Input label="Deal name" placeholder="Fleet expansion" />
          <Input label="Amount" placeholder="$0" />
          <Input label="Close date" placeholder="MM/DD/YYYY" />
        </Panel>
      </Screen>
    ),
    caption: "Typing filters 64 accounts down to the few that match",
    use: [
      "Choosing from a long list, like accounts, contacts or owners",
      "When people know the name and would rather type than scroll",
    ],
    avoid: [
      "Fewer than about 8 options — use select",
      "2–5 options that should all be visible — use radio",
      "Free text with no fixed list — use text input",
    ],
  },

  "forms-country-code-phone": {
    screen: (
      <Screen>
        <PageHead title="Add contact" meta="Northwind Traders" />
        <Panel className="grid grid-cols-2 gap-x-6 gap-y-4 p-6">
          <Input label="Full name" defaultValue="Marcus Webb" />
          <Input label="Work email" defaultValue="marcus@northwind.com" leadingIcon={RiMailLine} />
          <PhoneInput label="Work phone" defaultValue="206 555 0148" hint="Used for click-to-call" />
          <PhoneInput label="Mobile" defaultCountry="GB" placeholder="7700 900123" />
        </Panel>
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Save contact</Button>
        </div>
      </Screen>
    ),
    caption: "Phone fields with a country code, so numbers dial correctly from the CRM",
    use: [
      "Any phone number that may be outside your own country",
      "Numbers used for click-to-call or SMS",
    ],
    avoid: [
      "Other numbers like amounts or seats — use number field",
      "Choosing a country on its own — use combobox",
    ],
  },

  "forms-badge-status-badge": {
    screen: (
      <Screen>
        <PageHead title="Q4 pipeline" meta="5 deals · $266,500" />
        <Panel>
          <table className="w-full">
            <thead>
              <tr>
                <th className={th}>Deal</th>
                <th className={th}>Account</th>
                <th className={th}>Stage</th>
                <th className={cx(th, "text-end")}>Value</th>
              </tr>
            </thead>
            <tbody>
              {DEALS.map((d) => (
                <tr key={d.name}>
                  <td className={td}>{d.name}</td>
                  <td className={cx(td, "text-text-secondary")}>{d.account}</td>
                  <td className={td}>
                    <Badge color={d.color} dot size="sm">
                      {d.stage}
                    </Badge>
                  </td>
                  <td className={cx(td, "text-end")}>{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Screen>
    ),
    caption: "Stage badges in a deals table: colour plus a word, never colour alone",
    use: [
      "Showing the status of a record, like a deal stage or invoice state",
      "Read-only labels in tables, cards and headers",
    ],
    avoid: [
      "A number of unread or pending items — use count badge",
      "Labels people add or remove — use tag",
      "Filters people can toggle — use chip",
    ],
  },

  "forms-count-badge": {
    screen: (
      <Screen className="flex-row gap-0 p-0">
        <nav aria-label="Workspace" className="flex w-60 flex-col gap-0.5 border-e border-border-subtle bg-surface-secondary p-3">
          {(
            [
              ["Inbox", 12, "primary"],
              ["Tasks", 3, "negative"],
              ["Deals", 42, "neutral"],
              ["Contacts", undefined, "neutral"],
              ["Reports", undefined, "neutral"],
            ] as const
          ).map(([label, n, a], i) => (
            <a
              key={label}
              href="#"
              className={cx(
                "flex h-9 items-center justify-between rounded-default px-3 text-label-1-medium",
                i === 0 ? "bg-surface-secondary-selected text-text-primary" : "text-text-secondary",
              )}
            >
              {label}
              {n !== undefined && <CountBadge value={n} appearance={a} size="sm" />}
            </a>
          ))}
        </nav>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <PageHead title="Inbox" meta="12 unread" />
          <Panel>
            {[
              ["Grace Lin", "Re: revised order form", "9:41 AM"],
              ["Marcus Webb", "Fleet expansion kickoff", "Yesterday"],
              ["Priya Shah", "Analytics add-on pricing", "Mon"],
            ].map(([from, subj, t], i) => (
              <div key={from} className={cx("flex items-center gap-3 px-4 py-3", i > 0 && "border-t border-border-subtle")}>
                <Avatar name={from} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-label-1-medium text-text-primary">{from}</span>
                  <span className="truncate text-body-3-regular text-text-secondary">{subj}</span>
                </span>
                <span className="text-caption-1-medium text-text-tertiary">{t}</span>
              </div>
            ))}
          </Panel>
        </div>
      </Screen>
    ),
    caption: "Counts on nav items: brand for unread, negative for overdue tasks",
    use: [
      "Unread or pending counts on nav items, tabs and icons",
      "A small dot when something is new but the number doesn't matter",
    ],
    avoid: [
      "A status word like Won or At risk — use badge",
      "Big numbers that are the point of the screen — use metric card",
    ],
  },

  "forms-tag": {
    screen: (
      <Screen>
        <div className="flex items-center gap-4">
          <Avatar name="Grace Lin" size="lg" />
          <PageHead title="Grace Lin" meta="VP Operations · Acme Corp" />
        </div>
        <Panel className="flex flex-col gap-3 p-5">
          <span className="text-label-1-medium text-text-primary">Tags</span>
          <div className="flex flex-wrap items-center gap-2">
            <Tag color="brand" onRemove={noop}>
              Decision maker
            </Tag>
            <Tag onRemove={noop}>Enterprise</Tag>
            <Tag onRemove={noop}>Renewal 2027</Tag>
            <Tag icon={RiShakeHandsLine} onRemove={noop}>
              Partner referral
            </Tag>
            <Button variant="ghost" size="sm">
              Add tag
            </Button>
          </div>
        </Panel>
        <Panel className="grid grid-cols-3 gap-6 p-5">
          <Field label="Email" value="grace.lin@acme.com" />
          <Field label="Phone" value="+1 415 555 0132" />
          <Field label="Owner" value="Priya Shah" />
        </Panel>
      </Screen>
    ),
    caption: "Tags label a contact; each can be removed in place",
    use: [
      "Labels people add to records, like segment or source",
      "Categories shown on cards and rows, removable when editable",
    ],
    avoid: [
      "System status like a deal stage — use badge",
      "Toggling a filter on a list — use chip",
      "Typing several values into one field — use token input",
    ],
  },

  "forms-chip": {
    screen: (
      <Screen>
        <PageHead title="Deals" meta="3 of 42 deals · $192,700" />
        <div className="flex flex-wrap items-center gap-2">
          <Chip type="filter">
            My deals
          </Chip>
          <Chip type="filter" defaultSelected>
            Closing this month
          </Chip>
          <Chip type="filter">Over $50,000</Chip>
          <Chip type="filter">At risk</Chip>
          <Chip type="input" onRemove={noop}>
            Value: over $10,000
          </Chip>
        </div>
        <Panel>
          {DEALS.slice(0, 3).map((d, i) => (
            <div key={d.name} className={cx("flex items-center justify-between px-4 py-3", i > 0 && "border-t border-border-subtle")}>
              <span className="flex flex-col">
                <span className="text-label-1-medium text-text-primary">{d.name}</span>
                <span className="text-body-3-regular text-text-secondary">
                  {d.account} · {d.owner}
                </span>
              </span>
              <span className="text-body-2-regular text-text-primary">{d.value}</span>
            </div>
          ))}
        </Panel>
        <div className="flex items-center gap-2">
          <span className="text-body-3-regular text-text-secondary">Next step</span>
          <Chip icon={RiMailLine}>Email Grace Lin</Chip>
          <Chip icon={RiCalendarLine}>Schedule follow-up</Chip>
        </div>
      </Screen>
    ),
    caption: "Filter chips above a list, and assist chips for quick next steps",
    use: [
      "Quick filters people toggle on and off above a list",
      "An applied filter value that can be removed",
      "Small suggested actions, like Email or Schedule follow-up",
    ],
    avoid: [
      "Read-only labels on a record — use tag or badge",
      "Picking exactly one view — use segmented control",
      "Many structured conditions — use filter builder",
    ],
  },

  "forms-checkbox": {
    screen: (
      <Screen>
        <div className="flex items-center justify-between rounded-large bg-surface-secondary px-4 py-2">
          <span className="text-label-1-medium text-text-primary">2 selected</span>
          <span className="flex gap-2">
            <Button variant="secondary" size="sm" leadingIcon={RiUserLine}>
              Change owner
            </Button>
            <Button variant="secondary" size="sm" leadingIcon={RiDeleteBinLine}>
              Delete
            </Button>
          </span>
        </div>
        <Panel>
          <table className="w-full">
            <thead>
              <tr>
                <th className={cx(th, "w-10")}>
                  <Checkbox aria-label="Select all deals" isIndeterminate />
                </th>
                <th className={th}>Deal</th>
                <th className={th}>Owner</th>
                <th className={cx(th, "text-end")}>Value</th>
              </tr>
            </thead>
            <tbody>
              {DEALS.slice(0, 4).map((d, i) => (
                <tr key={d.name} className={i < 2 ? "bg-surface-raised-selected" : undefined}>
                  <td className={td}>
                    <Checkbox aria-label={`Select ${d.name}`} defaultSelected={i < 2} />
                  </td>
                  <td className={td}>{d.name}</td>
                  <td className={cx(td, "text-text-secondary")}>{d.owner}</td>
                  <td className={cx(td, "text-end")}>{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Screen>
    ),
    caption: "Row checkboxes for bulk actions; the header shows a partial selection",
    use: [
      "Selecting any number of rows for a bulk action",
      "Opt-ins and settings that are saved with a form",
      "A list of options where zero, one or many can apply",
    ],
    avoid: [
      "A setting that applies right away — use switch",
      "Exactly one of a few options — use radio",
    ],
  },

  "forms-radio": {
    screen: (
      <Screen>
        <PageHead title="Share pipeline view" meta="Q4 pipeline · saved by Grace Lin" />
        <Panel className="grid grid-cols-2 gap-8 p-6">
          <RadioGroup label="Who can see this view" defaultValue="team" hint="You can change this later">
            <Radio value="private">Only me</Radio>
            <Radio value="team">Sales team (12 people)</Radio>
            <Radio value="org">Everyone at Sameer CRM</Radio>
          </RadioGroup>
          <RadioGroup label="Default sort" defaultValue="close">
            <Radio value="close">Close date</Radio>
            <Radio value="value">Deal value</Radio>
            <Radio value="updated">Last updated</Radio>
          </RadioGroup>
        </Panel>
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Save view</Button>
        </div>
      </Screen>
    ),
    caption: "Radios for a choice of exactly one, with every option visible",
    use: [
      "Picking exactly one of 2–5 options that should all be visible",
      "Settings in a form that are applied on save",
    ],
    avoid: [
      "Options that need a description or icon to choose — use radio card",
      "More than about 6 options — use select",
      "Switching views right away — use segmented control",
    ],
  },

  "forms-radio-card": {
    screen: (
      <Screen>
        <PageHead title="Import contacts" meta="Step 1 of 3 · choose a source" />
        <RadioCardGroup aria-label="Import source" orientation="horizontal" defaultValue="csv">
          <RadioCard value="csv" layout="vertical" icon={RiFileTextLine} title="CSV file" description="Upload a spreadsheet export" help="Up to 10,000 rows" />
          <RadioCard value="gmail" layout="vertical" icon={RiMailLine} title="Gmail" description="Contacts from your inbox" />
          <RadioCard value="crm" layout="vertical" icon={RiBuilding2Line} title="Another CRM" description="Salesforce or HubSpot" />
        </RadioCardGroup>
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button trailingIcon={RiArrowRightLine}>Continue</Button>
        </div>
      </Screen>
    ),
    caption: "Radio cards when each option needs an icon and a line of explanation",
    use: [
      "A one-of-few choice where each option needs a description",
      "Setup steps and plan pickers where the choice matters",
    ],
    avoid: [
      "Simple options a word can describe — use radio",
      "Choosing several options — use checkbox",
      "Long lists — use select",
    ],
  },

  "forms-switch": {
    screen: (
      <Screen>
        <PageHead title="Notifications" meta="Changes save automatically" />
        <Panel>
          {(
            [
              ["Deal stage changes", "When a deal you own moves stage", true],
              ["Mentions", "When someone @mentions you in a note", true],
              ["Daily pipeline digest", "A summary of your Q4 pipeline at 8:00 AM", false],
              ["Deals at risk", "When the assistant flags a deal as at risk", true],
            ] as const
          ).map(([title, desc, on], i) => (
            <div key={title} className={cx("flex items-center justify-between gap-6 px-5 py-4", i > 0 && "border-t border-border-subtle")}>
              <span className="flex flex-col">
                <span className="text-label-1-medium text-text-primary">{title}</span>
                <span className="text-body-3-regular text-text-secondary">{desc}</span>
              </span>
              <Switch aria-label={title} defaultSelected={on} />
            </div>
          ))}
        </Panel>
      </Screen>
    ),
    caption: "Switches for settings that take effect the moment they flip",
    use: [
      "On/off settings that apply immediately, with no Save button",
      "Enabling a feature or notification",
    ],
    avoid: [
      "Options saved with a form — use checkbox",
      "Choosing between two named options — use radio or segmented control",
    ],
  },

  "forms-select": {
    screen: (
      <Screen className="min-h-112">
        <PageHead title="Edit deal" meta="Acme Corp · Platform renewal" />
        <Panel className="grid grid-cols-3 gap-x-6 gap-y-4 p-6">
          <div className="relative">
            <Select label="Stage" defaultSelectedKey="negotiation">
              <SelectItem id="negotiation">Negotiation</SelectItem>
            </Select>
            <StaticList label="Stage" selected="negotiation" className="top-full mt-2 w-full">
              <SelectItem id="lead">Lead</SelectItem>
              <SelectItem id="qualified">Qualified</SelectItem>
              <SelectItem id="proposal">Proposal</SelectItem>
              <SelectItem id="negotiation">Negotiation</SelectItem>
              <SelectItem id="won">Won</SelectItem>
              <SelectItem id="lost">Lost</SelectItem>
            </StaticList>
          </div>
          <Select label="Owner" defaultSelectedKey="grace">
            <SelectItem id="grace">Grace Lin</SelectItem>
            <SelectItem id="priya">Priya Shah</SelectItem>
          </Select>
          <Select label="Currency" defaultSelectedKey="usd">
            <SelectItem id="usd">USD</SelectItem>
            <SelectItem id="eur">EUR</SelectItem>
          </Select>
          <Input label="Amount" defaultValue="$48,000" />
        </Panel>
      </Screen>
    ),
    caption: "A form select, open on the stage list with the current stage checked",
    use: [
      "Picking one value from a short fixed list inside a form",
      "Space is tight and the options don't need to be visible all at once",
    ],
    avoid: [
      "Long lists people would rather search — use combobox",
      "2–5 options worth showing at once — use radio",
      "Actions, not values — use dropdown",
    ],
  },

  "forms-dropdown": {
    screen: (
      <Screen>
        <PageHead
          title="Acme Corp · Platform renewal"
          meta="$48,000 · Negotiation"
          actions={
            <>
              <DropdownTrigger aria-label="Pipeline">New business</DropdownTrigger>
              <div className="relative">
                <Button variant="secondary" trailingIcon={RiMore2Line}>
                  Actions
                </Button>
                <div className="absolute end-0 top-full z-10 mt-1 w-60 rounded-default border border-border-default bg-surface-raised shadow-white-3">
                  <AriaMenu aria-label="Deal actions" className="outline-none">
                    <DropdownItem icon={RiPencilLine} shortcut="⌘E">
                      Edit deal
                    </DropdownItem>
                    <DropdownItem icon={RiFileCopyLine} description="Creates a copy in Draft">
                      Duplicate
                    </DropdownItem>
                    <DropdownItem icon={RiUserLine}>Change owner</DropdownItem>
                    <DropdownSeparator />
                    <DropdownItem icon={RiDeleteBinLine} isDestructive>
                      Delete deal
                    </DropdownItem>
                  </AriaMenu>
                </div>
              </div>
            </>
          }
        />
        <Panel className="grid grid-cols-3 gap-6 p-5">
          <Field label="Owner" value="Grace Lin" />
          <Field label="Close date" value="Dec 19, 2026" />
          <Field label="Probability" value="70%" />
        </Panel>
        <Panel className="flex flex-col gap-1 p-5">
          <span className="text-label-1-medium text-text-primary">Next step</span>
          <span className="text-body-3-regular text-text-secondary">Send revised order form to Daniel Ortiz by Dec 12</span>
        </Panel>
      </Screen>
    ),
    caption: "An Actions dropdown open on a deal header, with destructive actions set apart",
    use: [
      "A list of actions behind one button, like Edit, Duplicate, Delete",
      "Switching a page-level context, like the current pipeline",
    ],
    avoid: [
      "A value inside a form — use select",
      "Actions on a right-click — use context menu",
      "One or two actions — show them as buttons",
    ],
  },

  "forms-date-time-picker": {
    screen: (
      <Screen className="min-h-136">
        <PageHead title="Schedule a meeting" meta="With Marcus Webb · Northwind Traders" />
        <Panel className="grid grid-cols-4 gap-x-6 gap-y-4 p-6">
          <div className="relative">
            <DatePicker label="Date" defaultValue={parseDate("2026-12-15")} />
            <div className={cx(pickerCard, "absolute top-full z-10 mt-2")}>
              <Calendar aria-label="Meeting date" defaultValue={parseDate("2026-12-15")} />
            </div>
          </div>
          <TimeField label="Start" defaultValue={new Time(10, 30)} />
          <TimeField label="End" defaultValue={new Time(11, 0)} />
          <Input label="Location" defaultValue="Zoom" />
        </Panel>
      </Screen>
    ),
    caption: "A date field open on its calendar, with time fields beside it",
    use: [
      "Close dates, meeting dates and due dates",
      "Times for meetings and reminders",
    ],
    avoid: [
      "A start and end date together — use date range picker",
      "Picking from fixed time slots — use time select",
      "Showing when something happened — use plain formatted text",
    ],
  },

  "forms-slider": {
    screen: (
      <Screen className="flex-row">
        <Panel className="flex w-80 flex-col gap-6 p-5">
          <span className="text-label-1-medium text-text-primary">Filter deals</span>
          <Slider label="Win probability" defaultValue={60} formatOptions={{ style: "unit", unit: "percent" }} />
          <Slider
            label="Deal size"
            minValue={0}
            maxValue={200_000}
            step={5_000}
            defaultValue={[40_000, 120_000]}
            formatOptions={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm">
              Reset
            </Button>
            <Button size="sm">Apply</Button>
          </div>
        </Panel>
        <div className="flex flex-1 flex-col gap-3">
          <span className="text-body-3-regular text-text-secondary">2 deals · $112,000</span>
          <Panel>
            {DEALS.filter((d) => d.name === "Platform renewal" || d.name === "Q4 seats").map((d, i) => (
              <div key={d.name} className={cx("flex items-center justify-between px-4 py-3", i > 0 && "border-t border-border-subtle")}>
                <span className="text-label-1-medium text-text-primary">{d.name}</span>
                <span className="text-body-2-regular text-text-primary">{d.value}</span>
              </div>
            ))}
          </Panel>
        </div>
      </Screen>
    ),
    caption: "Sliders set a rough threshold and range to narrow the deal list",
    use: [
      "Setting an approximate value or range, like probability or deal size",
      "Filters where the exact number matters less than the feel",
    ],
    avoid: [
      "Exact values like an amount — use number field",
      "Rating an experience — use sentiment scale",
    ],
  },

  "forms-file-upload-dropzone": {
    screen: (
      <Screen>
        <PageHead title="Files" meta="Acme Corp · Platform renewal" />
        <div className="grid grid-cols-2 gap-6">
          <FileUpload hint="or click to browse · PDF, DOCX or PNG up to 10 MB" onFiles={noop} />
          <div className="flex flex-col gap-3">
            <FileUploadItem name="order-form-v3.pdf" size={2_400_000} progress={64} onCancel={noop} />
            <FileUploadItem name="security-questionnaire.docx" size={860_000} status="complete" onRemove={noop} />
            <FileUploadItem name="discovery-call.mov" size={240_000_000} error="File is larger than 10 MB" onRemove={noop} />
          </div>
        </div>
      </Screen>
    ),
    caption: "A dropzone on a deal's files, with uploads in progress beside it",
    use: [
      "Attaching contracts and documents to a record",
      "Importing a file, like a contacts CSV",
    ],
    avoid: [
      "Attaching a file to an assistant message — use attachment in prompt input",
      "Changing a profile photo — use a button that opens the file picker",
    ],
  },

  "forms-sentiment-scale": {
    screen: (
      <Screen className="items-center justify-center bg-surface-secondary">
        <Panel className="flex w-130 flex-col gap-5 p-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-heading-4-semibold text-text-primary">Demo with Northwind Traders</h3>
            <span className="text-body-3-regular text-text-secondary">Today, 10:30 AM · Marcus Webb, Grace Lin</span>
          </div>
          <SentimentScale label="How did the demo go?" defaultValue="4" />
          <Textarea label="What stood out" rows={2} placeholder="Objections, next steps, who to loop in" />
          <div className="flex justify-end gap-2">
            <Button variant="ghost">Skip</Button>
            <Button>Save feedback</Button>
          </div>
        </Panel>
      </Screen>
    ),
    caption: "A quick read on how a meeting went, logged against the deal",
    use: [
      "Rating how a call, demo or meeting felt",
      "Quick feedback where a face is faster than a number",
    ],
    avoid: [
      "Rating an assistant answer — use answer feedback",
      "Setting a numeric value — use slider",
    ],
  },
};
