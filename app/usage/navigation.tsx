"use client";

import type { ReactNode } from "react";
import {
  RiAddLine,
  RiArrowRightLine,
  RiBarChartLine,
  RiBriefcase4Line,
  RiCalendarLine,
  RiContactsBook2Line,
  RiDashboardLine,
  RiDeleteBinLine,
  RiDownload2Line,
  RiFileCopyLine,
  RiFilter3Line,
  RiFlowChart,
  RiMailLine,
  RiMoreLine,
  RiPencilLine,
  RiPhoneLine,
  RiSearchLine,
  RiSettings3Line,
  RiUserAddLine,
  RiUserLine,
} from "@remixicon/react";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { BreadcrumbItem, Breadcrumbs } from "@/components/base/breadcrumb/breadcrumb";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { CommandItem, CommandMenuPanel } from "@/components/base/command-menu/command-menu";
import { Divider } from "@/components/base/divider/divider";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import { Pagination } from "@/components/base/pagination/pagination";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { PageHeader } from "@/components/application/page-header/page-header";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { NavItem, NavSection, Sidebar } from "@/components/application/sidebar/sidebar";
import { TopNav } from "@/components/application/top-nav/top-nav";
import { cx } from "@/utils/cx";
import type { UsageRegistry } from "./types";

const noop = () => {};
const USER = { name: "Grace Lin", role: "Account executive" };

type Deal = { name: string; company: string; owner: string; stage: string; color: BadgeColor; value: string };
const DEALS: Deal[] = [
  { name: "Northwind renewal", company: "Northwind Traders", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$48,000" },
  { name: "Acme Corp expansion", company: "Acme Corp", owner: "Jordan Lee", stage: "Negotiation", color: "warning", value: "$126,500" },
  { name: "Globex onboarding", company: "Globex", owner: "Priya Shah", stage: "Qualified", color: "neutral", value: "$32,000" },
  { name: "Initech platform", company: "Initech", owner: "Maya Chen", stage: "Closed won", color: "success", value: "$84,200" },
  { name: "Umbrella pilot", company: "Umbrella Health", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$18,750" },
];

function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("relative flex min-h-75 min-w-fit flex-col bg-surface-primary", className)}>{children}</div>;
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

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-label-3-medium text-text-tertiary">{label}</span>
      <span className="text-label-2-medium text-text-primary tabular-nums">{value}</span>
    </div>
  );
}

const MAIN_NAV = [
  { label: "Dashboard", icon: RiDashboardLine },
  { label: "Deals", icon: RiBriefcase4Line, badge: 12 },
  { label: "Contacts", icon: RiContactsBook2Line },
  { label: "Pipelines", icon: RiFlowChart },
];

export const USAGE: UsageRegistry = {
  "navigation-breadcrumbs": {
    screen: (
      <Screen className="gap-4 p-6">
        <Breadcrumbs>
          <BreadcrumbItem href="#">Deals</BreadcrumbItem>
          <BreadcrumbItem href="#">Enterprise pipeline</BreadcrumbItem>
          <BreadcrumbItem>Northwind renewal</BreadcrumbItem>
        </Breadcrumbs>
        <RecordHeader headingLevel={2}
          name="Northwind renewal"
          subtitle="Northwind Traders"
          owner="Grace Lin"
          stage={{ label: "Proposal", color: "info" }}
          value="$48,000"
          fields={[
            { label: "Close date", value: "Dec 18, 2026" },
            { label: "Probability", value: "60%" },
            { label: "Pipeline", value: "Enterprise" },
            { label: "Last activity", value: "3 days ago" },
          ]}
          actions={
            <>
              <Button variant="secondary">Edit</Button>
              <Button>Log activity</Button>
            </>
          }
        />
      </Screen>
    ),
    caption: "A deal record three levels deep: the trail leads back to the pipeline and the deals list",
    use: [
      "Records nested under a pipeline, account or folder, e.g. Deals › Enterprise pipeline › deal",
      "Settings pages two or more levels below the settings home",
      "Detail pages people reach from search and need a way up the hierarchy",
    ],
    avoid: [
      "Top-level sections with no parent — the sidebar already shows where you are",
      "Switching between views of the same record — use tabs",
      "Stepping through a linear flow like an import — use a stepper",
    ],
  },

  "navigation-tabs": {
    screen: (
      <Screen className="gap-5 p-6">
        <div className="flex items-center gap-3">
          <Avatar name="Acme Corp" size="lg" decorative />
          <div className="flex flex-col">
            <span className="text-heading-3-semibold text-text-primary">Acme Corp</span>
            <span className="text-body-3-regular text-text-secondary">Manufacturing · San Francisco · 1,200 employees</span>
          </div>
        </div>
        <Tabs defaultSelectedKey="overview">
          <TabList aria-label="Company views" className="border-b border-border-subtle">
            <Tab id="overview">Overview</Tab>
            <Tab id="activity">Activity</Tab>
            <Tab id="deals">Deals</Tab>
            <Tab id="contacts">Contacts</Tab>
            <Tab id="files">Files</Tab>
          </TabList>
          <TabPanel id="overview" className="flex flex-col gap-5">
            <div className="grid grid-cols-4 gap-6">
              <Field label="Open pipeline" value="$174,500" />
              <Field label="Won this year" value="$412,000" />
              <Field label="Account owner" value="Jordan Lee" />
              <Field label="Renewal date" value="Mar 1, 2027" />
            </div>
            <DealTable deals={DEALS.slice(0, 2)} />
          </TabPanel>
          <TabPanel id="activity" className="text-body-2-regular text-text-secondary">
            3 calls and 5 emails in the last 14 days
          </TabPanel>
          <TabPanel id="deals" className="text-body-2-regular text-text-secondary">
            2 open deals, 6 closed
          </TabPanel>
          <TabPanel id="contacts" className="text-body-2-regular text-text-secondary">
            14 contacts at Acme Corp
          </TabPanel>
          <TabPanel id="files" className="text-body-2-regular text-text-secondary">
            Master services agreement, Q3 proposal
          </TabPanel>
        </Tabs>
      </Screen>
    ),
    caption: "A company record split into views of the same account; the URL and header stay put",
    use: [
      "Views of one record or page: overview, activity, deals, files",
      "Splitting a long settings page into 3–6 named sections",
      "Content where people switch back and forth without losing context",
    ],
    avoid: [
      "Moving between app sections like Deals and Contacts — use the sidebar",
      "Toggling 2–3 display modes of one list (board, table) — use a segmented control",
      "Steps that must be done in order — use a stepper",
    ],
  },

  "navigation-pagination": {
    screen: (
      <Screen className="gap-4 p-6">
        <div className="flex items-center justify-between">
          <span className="text-heading-4-semibold text-text-primary">All deals</span>
          <span className="text-body-3-regular text-text-secondary tabular-nums">Showing 11–15 of 284</span>
        </div>
        <DealTable />
        <Pagination page={3} totalPages={57} onChange={noop} className="px-0" />
      </Screen>
    ),
    caption: "A long deals list split into pages, with the current page as the only accent",
    use: [
      "Long tables where people jump to a known position or share a page link",
      "Search results and audit logs with a stable order",
      "Lists where the total count matters (284 deals)",
    ],
    avoid: [
      "Short lists under ~25 rows — show them all",
      "Feeds read top to bottom, like an activity timeline — use the load-more variant or infinite scroll",
      "Stepping through a wizard — use a stepper",
    ],
  },

  "navigation-sidebar": {
    screen: (
      <Screen className="h-120 flex-row">
        <Sidebar user={USER} workspace="Acme Sales" plan="Enterprise plan" onCollapsedChange={noop} className="border-y-0 border-s-0">
          {MAIN_NAV.map((item) => (
            <NavItem key={item.label} {...item} href="#" isSelected={item.label === "Deals"} />
          ))}
          <NavSection label="Workspace">
            <NavItem label="Reports" icon={RiBarChartLine} href="#" />
            <NavItem label="Settings" icon={RiSettings3Line} href="#" />
          </NavSection>
        </Sidebar>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <PageHeader headingLevel={2}
            heading="Deals"
            subheading="42 open deals · $1,284,000 in pipeline"
            actions={<Button leadingIcon={RiAddLine}>New deal</Button>}
            className="-mx-4 -mt-4"
          />
          <DealTable deals={DEALS.slice(0, 4)} />
        </div>
      </Screen>
    ),
    caption: "The app's main sections on the left; Deals is current and carries the only gold marker",
    use: [
      "The top-level sections of the app: dashboard, deals, contacts, reports",
      "Workspaces with 5–10 destinations people switch between all day",
      "Desktop layouts; on phones put the mobile sidebar in a drawer",
    ],
    avoid: [
      "Views inside one record — use tabs",
      "Fewer than four destinations — use the top navigation bar",
      "Filters for the current list — use a filter bar or chips",
    ],
  },

  "navigation-top-navigation-bar": {
    screen: (
      <Screen>
        <TopNav user={USER} notificationCount={3} />
        <PageHeader headingLevel={2}
          heading="Dashboard"
          subheading="Q4 pipeline · $1,284,000 open · 42 deals"
          actions={
            <>
              <Button variant="secondary" leadingIcon={RiDownload2Line}>
                Export
              </Button>
              <Button leadingIcon={RiAddLine}>New deal</Button>
            </>
          }
          className="px-2"
        />
        <div className="px-6 pb-6">
          <DealTable deals={DEALS.slice(0, 3)} />
        </div>
      </Screen>
    ),
    caption: "The bar spans every page: product name, global search, notifications and the account menu",
    use: [
      "App-wide chrome: global search, notifications, apps and account",
      "Small products with few sections, where the bar replaces a sidebar",
      "Pairing with the sidebar on desktop, and opening it as a drawer on phones",
    ],
    avoid: [
      "Page titles and page actions — use the page header",
      "Section-level filters or views — use tabs or chips under the page header",
      "A second, nested bar — fold it into tabs",
    ],
  },

  "navigation-page-header": {
    screen: (
      <Screen>
        <PageHeader headingLevel={2}
          heading="Pipeline"
          subheading="42 open deals · $1,284,000 weighted value"
          actions={
            <>
              <Button variant="secondary" leadingIcon={RiFilter3Line}>
                Filter
              </Button>
              <Button variant="secondary" leadingIcon={RiDownload2Line}>
                Export
              </Button>
              <Button leadingIcon={RiAddLine}>New deal</Button>
            </>
          }
          className="border-b border-border-subtle px-2"
        />
        <div className="grid grid-cols-4 gap-4 p-6">
          {[
            ["Qualified", "12", DEALS[2]],
            ["Proposal", "9", DEALS[0]],
            ["Negotiation", "6", DEALS[1]],
            ["Closed won", "15", DEALS[3]],
          ].map(([stage, count, deal]) => {
            const d = deal as Deal;
            return (
              <div key={stage as string} className="flex flex-col gap-2 rounded-large bg-surface-secondary p-3">
                <div className="flex items-center justify-between">
                  <span className="text-label-2-medium text-text-primary">{stage as string}</span>
                  <span className="text-caption-1-medium text-text-tertiary tabular-nums">{count as string}</span>
                </div>
                <div className="flex flex-col gap-1 rounded-default border border-border-subtle bg-surface-raised p-3">
                  <span className="text-label-2-medium text-text-primary">{d.name}</span>
                  <span className="text-body-3-regular text-text-secondary tabular-nums">{d.value}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Screen>
    ),
    caption: "Title, a one-line summary in figures and the page's actions, with one primary on the end",
    use: [
      "The top of every list, board or dashboard page: title, summary and page actions",
      "Pages with one main action (New deal) and a few secondary ones",
      "Stacked layout on phones, where actions go full width",
    ],
    avoid: [
      "A single record's title, owner and stage — use the record header",
      "App-wide search and account controls — use the top navigation bar",
      "Section titles inside a page — use a heading style",
    ],
  },

  "navigation-menu": {
    screen: (
      <Screen className="h-100 gap-4 p-6">
        <span className="text-heading-4-semibold text-text-primary">Open deals</span>
        <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-raised">
          {DEALS.slice(0, 4).map((d, i) => (
            <DealRow key={d.name} deal={d} trailing={<IconButton icon={RiMoreLine} label={`Actions for ${d.name}`} size="sm" className={cx(i === 1 && "bg-surface-primary-pressed")} />} />
          ))}
        </div>
        <Menu aria-label="Deal actions" className="absolute end-8 top-39 z-10 w-60">
          <MenuItem id="edit" leadingIcon={RiPencilLine} shortcut="⌘E">
            Edit deal
          </MenuItem>
          <MenuItem id="duplicate" leadingIcon={RiFileCopyLine} shortcut="⌘D">
            Duplicate
          </MenuItem>
          <MenuItem id="owner" leadingIcon={RiUserLine}>
            Change owner
          </MenuItem>
          <MenuItem id="delete" leadingIcon={RiDeleteBinLine} isDestructive>
            Delete deal
          </MenuItem>
        </Menu>
      </Screen>
    ),
    caption: "Row actions tucked behind a More button; destructive actions sit last, in red",
    use: [
      "Secondary actions on a row or card: edit, duplicate, change owner, delete",
      "Overflow for a toolbar that has run out of room",
      "Column pickers and other short multi-select lists, with checkboxes",
    ],
    avoid: [
      "Picking a value for a form field — use select or combobox",
      "The one main action on a page — show it as a button",
      "Searching every command in the app — use the command menu",
    ],
  },

  "navigation-command-menu": {
    screen: (
      <Screen className="h-110">
        <TopNav user={USER} notificationCount={3} />
        <PageHeader headingLevel={2} heading="Deals" subheading="42 open deals · $1,284,000 in pipeline" className="px-2" />
        <div className="px-6">
          <DealTable deals={DEALS.slice(0, 3)} />
        </div>
        {/* inert: the panel autofocuses its search, which would pull the docs page down on load. */}
        <div inert className="absolute inset-0 flex justify-center bg-surface-scrim pt-12">
          <CommandMenuPanel placeholder="Search or jump to" className="h-fit">
            <CommandItem id="search" icon={RiSearchLine} shortcut="⌘K">
              Search deals
            </CommandItem>
            <CommandItem id="deal" icon={RiAddLine} shortcut="⌘N">
              New deal
            </CommandItem>
            <CommandItem id="contact" icon={RiUserAddLine} shortcut="⌘⇧N">
              New contact
            </CommandItem>
            <CommandItem id="pipeline" icon={RiFlowChart} shortcut="G P">
              Go to pipeline
            </CommandItem>
            <CommandItem id="export" icon={RiDownload2Line} shortcut="⌘E">
              Export report
            </CommandItem>
          </CommandMenuPanel>
        </div>
      </Screen>
    ),
    caption: "Opened with ⌘K over any page: type to filter, Enter to run, shortcuts shown as keycaps",
    use: [
      "A keyboard shortcut to every create and go-to action in the app",
      "Jumping to a record by name from anywhere",
      "Power users who already know what they want",
    ],
    avoid: [
      "The only way to reach a feature — it's additive; keep sidebar and buttons",
      "Actions on one row — use a menu",
      "Filtering the current list — use search",
    ],
  },

  "navigation-divider": {
    screen: (
      <Screen className="items-center justify-center bg-surface-secondary p-6">
        <div className="flex w-120 flex-col gap-4 rounded-large border border-border-subtle bg-surface-raised p-5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-heading-4-semibold text-text-primary">Northwind renewal</span>
              <span className="text-body-3-regular text-text-secondary">Northwind Traders</span>
            </div>
            <Badge size="sm" color="info" dot>
              Proposal
            </Badge>
          </div>
          <div className="flex h-10 items-center gap-4">
            <Field label="Value" value="$48,000" />
            <Divider orientation="vertical" />
            <Field label="Probability" value="60%" />
            <Divider orientation="vertical" />
            <Field label="Close date" value="Dec 18, 2026" />
          </div>
          <Divider />
          <div className="flex flex-col gap-2 text-body-3-regular text-text-secondary">
            <span className="flex items-center gap-2">
              <RiPhoneLine className="size-4 text-icon-secondary" aria-hidden /> Call with Grace Lin · 2 days ago
            </span>
            <span className="flex items-center gap-2">
              <RiMailLine className="size-4 text-icon-secondary" aria-hidden /> Proposal sent · 3 days ago
            </span>
            <span className="flex items-center gap-2">
              <RiCalendarLine className="size-4 text-icon-secondary" aria-hidden /> Review meeting · Dec 12
            </span>
          </div>
        </div>
      </Screen>
    ),
    caption: "Vertical rules separate the deal's figures; a horizontal rule splits summary from activity",
    use: [
      "Separating groups of figures in one row, like value, probability and close date",
      "Splitting a card or panel into sections that spacing alone can't separate",
      "Between groups of items in a long menu or settings list",
    ],
    avoid: [
      "Between every row of a list — let the list's own row dividers or spacing do it",
      "Around a whole region — use a card's border",
      "Separating page sections — use spacing and headings",
    ],
  },

  "navigation-accordion": {
    screen: (
      <Screen className="flex-row gap-6 p-6">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <span className="text-heading-4-semibold text-text-primary">Pipeline settings</span>
          <p className="text-body-2-regular text-text-secondary">
            Enterprise pipeline · 5 stages · used by 12 people. Changes apply to new and open deals.
          </p>
          <Accordion defaultExpandedKeys={["probability"]} className="rounded-large border border-border-subtle bg-surface-raised">
            <AccordionItem id="stages" title="Stages">
              Qualified, Proposal, Negotiation, Closed won, Closed lost
            </AccordionItem>
            <AccordionItem id="probability" title="Win probability">
              <div className="flex flex-col gap-1 tabular-nums">
                <span>Qualified 20% · Proposal 60% · Negotiation 80%</span>
                <span>Weighted value uses these figures in every forecast and report</span>
              </div>
            </AccordionItem>
            <AccordionItem id="fields" title="Required fields">
              Close date and value are required before a deal can move to Proposal
            </AccordionItem>
            <AccordionItem id="notifications" title="Notifications" className="border-b-0">
              Notify the owner when a deal has no activity for 14 days
            </AccordionItem>
          </Accordion>
        </div>
        <div className="flex w-70 flex-col gap-3 self-start rounded-large border border-border-subtle bg-surface-raised p-4">
          <span className="text-label-1-medium text-text-primary">Need a new pipeline?</span>
          <span className="text-body-3-regular text-text-secondary">Copy this one and change the stages</span>
          <Button variant="secondary" trailingIcon={RiArrowRightLine} className="w-fit">
            Duplicate pipeline
          </Button>
        </div>
      </Screen>
    ),
    caption: "Long settings collapsed by topic; one section is open at a time",
    use: [
      "Settings or FAQs where people need one topic at a time",
      "Secondary details on a record that would make the page too long",
      "Grouped content on narrow panels and phones",
    ],
    avoid: [
      "Content everyone needs to read — show it expanded",
      "Switching between peer views — use tabs",
      "A single show/hide toggle for one block — use a link button or expandable card",
    ],
  },
};
