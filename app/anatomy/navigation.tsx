"use client";

import {
  RiAddLine,
  RiBarChartLine,
  RiBriefcase4Line,
  RiContactsBook2Line,
  RiDashboardLine,
  RiDeleteBinLine,
  RiDownload2Line,
  RiFileCopyLine,
  RiHome5Line,
  RiPencilLine,
  RiSearchLine,
  RiSettings3Line,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { BreadcrumbItem, Breadcrumbs } from "@/components/base/breadcrumb/breadcrumb";
import { CommandItem, CommandMenuPanel } from "@/components/base/command-menu/command-menu";
import { Divider } from "@/components/base/divider/divider";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import { Pagination } from "@/components/base/pagination/pagination";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { PageHeader } from "@/components/application/page-header/page-header";
import { NavItem, NavSection, Sidebar } from "@/components/application/sidebar/sidebar";
import { TopNav } from "@/components/application/top-nav/top-nav";
import type { AnatomyRegistry } from "./types";

const noop = () => {};

/** Anatomy specs for the "navigation" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "navigation-breadcrumbs": {
    example: (
      <Breadcrumbs>
        <BreadcrumbItem href="#" leadingIcon={RiHome5Line}>Home</BreadcrumbItem>
        <BreadcrumbItem href="#">Deals</BreadcrumbItem>
        <BreadcrumbItem>Northwind renewal</BreadcrumbItem>
      </Breadcrumbs>
    ),
    parts: [
      { name: "Trail", description: "Nav landmark labelled Breadcrumb; crumbs wrap, 8px apart", token: "nav · flex flex-wrap gap-2", target: "nav" },
      { name: "Leading icon", description: "Optional 16px icon, first crumb only (e.g. home)", token: "size-4", target: "li:first-child a svg" },
      { name: "Link crumb", description: "Parent page. Secondary text, primary with underline on hover", token: "text-body-2-regular text-text-secondary", target: "li:nth-child(2) a" },
      { name: "Separator", description: "Chevron between crumbs, flips in RTL", token: "size-4 text-icon-tertiary", target: "li:first-child > svg" },
      { name: "Current page", description: "Always the last crumb. Plain text, not a link (aria-current=page)", token: "text-text-primary", target: "li:last-child > *" },
    ],
  },

  "navigation-tabs": {
    example: (
      <Tabs defaultSelectedKey="overview">
        <TabList aria-label="Deal views">
          <Tab id="overview">Overview</Tab>
          <Tab id="details">Details</Tab>
          <Tab id="activity">Activity</Tab>
          <Tab id="archived" isDisabled>Archived</Tab>
        </TabList>
        <TabPanel id="overview" className="text-body-2-regular text-text-secondary tabular-nums">
          Northwind renewal · $48,000 · Proposal stage
        </TabPanel>
      </Tabs>
    ),
    parts: [
      { name: "Tab list", description: "One row of text tabs; scrolls sideways when it overflows", token: "flex overflow-x-auto", target: "[role=tablist]" },
      { name: "Selected tab", description: "Brand label. Only one tab is selected", token: "text-label-2-medium text-text-brand", target: "[role=tab][aria-selected=true]" },
      { name: "Indicator", description: "2px bar under the selected tab. Hover shows a Border/Default bar", token: "h-0.5 bg-action-primary", target: "[role=tab][aria-selected=true] > span:last-child" },
      { name: "Tab", description: "Unselected tab, secondary text, no indicator", token: "text-label-2-medium text-text-secondary", target: "[role=tab][aria-selected=false]" },
      { name: "Disabled tab", description: "40% opacity, skipped by arrow keys", token: "opacity-40", target: "[role=tab][aria-disabled=true]" },
      { name: "Panel", description: "Content of the selected tab, 16px below the list", token: "gap-4", target: "[role=tabpanel]" },
    ],
  },

  "navigation-pagination": {
    example: (
      <div className="w-[600px]">
        <Pagination page={5} totalPages={9} onChange={noop} />
      </div>
    ),
    parts: [
      { name: "Bar", description: "Nav landmark; Previous, pages and Next spread across the width", token: "flex justify-between gap-2 px-2", target: "nav" },
      { name: "Previous", description: "Secondary button, disabled on the first page", token: "Button variant=secondary", target: "nav > button:first-child" },
      { name: "Page number", description: "36px round chip with tabular figures", token: "size-9 rounded-full border-border-subtle text-label-1-medium", target: "nav li:first-child button" },
      { name: "Ellipsis", description: "Stands in for skipped pages; hidden from screen readers", token: "text-text-secondary", target: "nav li[aria-hidden]" },
      { name: "Current page", description: "Filled chip, the only accent in the bar", token: "bg-action-primary text-text-button-primary", target: "[aria-current=page]" },
      { name: "Next", description: "Secondary button, disabled on the last page", token: "Button variant=secondary", target: "nav > button:last-child" },
    ],
  },

  "navigation-sidebar": {
    example: (
      <Sidebar
        workspace="Acme Corp"
        plan="Enterprise plan"
        onCollapsedChange={noop}
        user={{ name: "Grace Lin", role: "Sales lead" }}
        className="h-[440px]"
      >
        <NavItem label="Dashboard" icon={RiDashboardLine} isSelected />
        <NavItem label="Deals" icon={RiBriefcase4Line} badge={12} />
        <NavItem label="Contacts" icon={RiContactsBook2Line} />
        <NavSection label="Workspace">
          <NavItem label="Reports" icon={RiBarChartLine} />
          <NavItem label="Settings" icon={RiSettings3Line} />
        </NavSection>
      </Sidebar>
    ),
    parts: [
      { name: "Panel", description: "260px raised column, full height", token: "w-65 bg-surface-raised border-border-subtle py-3 gap-5", target: "aside" },
      { name: "Brand", description: "Logo, product name, optional workspace and plan", token: "text-label-1-medium · text-caption-1-medium text-text-secondary", target: "aside > div:first-child" },
      { name: "Collapse toggle", description: "Ghost icon button, desktop only. Mobile shows Close instead", token: "IconButton variant=ghost", target: "aside > div:first-child button" },
      { name: "Selected item", description: "Current page: filled row and a 2px indicator at the start", token: "bg-surface-icon · bg-action-primary", target: "[aria-current=page]" },
      { name: "Count", description: "Optional quiet count at the row end", token: "text-caption-1-medium text-text-tertiary tabular-nums", target: "nav > :nth-child(2) > span:last-child" },
      { name: "Section label", description: "Groups items under a heading, 24px above, 8px below", token: "text-caption-1-medium text-text-tertiary", target: "[role=group] > span" },
      { name: "User", description: "Pinned to the bottom over a top rule: 24px avatar, name and role", token: "border-t border-border-subtle · text-label-2-medium", target: "aside > div:last-child" },
    ],
  },

  "navigation-top-navigation-bar": {
    example: (
      <div className="w-[800px]">
        <TopNav user={{ name: "Grace Lin", role: "Sales lead" }} notificationCount={12} />
      </div>
    ),
    parts: [
      { name: "Bar", description: "64px raised bar with a bottom rule", token: "h-16 bg-surface-raised border-b border-border-subtle px-3", target: "header" },
      { name: "Brand", description: "Logo and product name. Mobile adds a menu button before it", token: "text-label-1-medium text-text-primary", target: "header > div:first-child" },
      { name: "Search", description: "240px input with a leading search icon, desktop only", token: "Input · w-60", target: "header > div:nth-child(2) > *" },
      { name: "Notifications", description: "Ghost icon button; label includes the unread count", token: "IconButton variant=ghost", target: "header > div:last-child button" },
      { name: "Count", description: "16px pill on the icon's corner, shows 99+ past 99", token: "h-4 rounded-full bg-action-primary text-caption-1-medium", target: "header > div:last-child > span > span" },
      { name: "Account", description: "Avatar, name, role and chevron. Mobile shows the avatar only", token: "text-label-2-medium · text-caption-1-medium text-text-tertiary", target: "[aria-label^=Account]" },
    ],
  },

  "navigation-page-header": {
    example: (
      <div className="w-[800px]">
        <PageHeader
          heading="Pipeline"
          subheading="42 open deals · $1,284,000 weighted value"
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button variant="primary">New report</Button>
            </>
          }
        />
      </div>
    ),
    parts: [
      { name: "Header", description: "16px padding. Stacks below 768px of its own width", token: "p-4 · @3xl:flex-row", target: "header" },
      { name: "Heading", description: "Page title, one h1 per page", token: "text-heading-1-semibold text-text-primary", target: "h1" },
      { name: "Subheading", description: "Optional summary line, 2px under the heading", token: "text-body-2-regular text-text-secondary tabular-nums", target: "header p" },
      { name: "Actions", description: "Buttons at the end, 8px apart. Full width and equal on mobile", token: "gap-2", target: "header > div:last-child" },
      { name: "Primary action", description: "At most one primary, placed last", token: "Button variant=primary", target: "header > div:last-child > button:last-child" },
    ],
  },

  "navigation-menu": {
    example: (
      <Menu aria-label="Deal actions" title="Deal actions" onBack={noop} selectionMode="single" defaultSelectedKeys={["duplicate"]}>
        <MenuItem id="edit" leadingIcon={RiPencilLine} shortcut="⌘E">Edit</MenuItem>
        <MenuItem id="duplicate" leadingIcon={RiFileCopyLine}>Duplicate</MenuItem>
        <MenuItem id="delete" leadingIcon={RiDeleteBinLine} isDestructive>Delete</MenuItem>
      </Menu>
    ),
    parts: [
      { name: "Panel", description: "280px raised panel", token: "w-70 rounded-large border-border-subtle bg-surface-raised shadow-white-3", target: ":scope > div > :first-child" },
      { name: "Header", description: "Optional 40px row: back arrow and title over a bottom rule", token: "h-10 border-b · text-label-2-medium", target: ":scope > div > :first-child > div:first-child > span" },
      { name: "Item", description: "36px row: 16px leading icon and label", token: "h-9 px-3 rounded-small text-body-2-regular", target: "[role=menu] > :first-child" },
      { name: "Shortcut", description: "One keycap per key. Display only, bind the key yourself", token: "border-border-subtle text-caption-1-medium text-text-secondary", target: "kbd" },
      { name: "Selected item", description: "Selected fill and a trailing brand check", token: "bg-surface-primary-selected · text-icon-brand", target: "[aria-checked=true]" },
      { name: "Destructive item", description: "For delete and remove. Destructive label and icon", token: "text-text-destructive", target: "[role=menu] > :last-child" },
    ],
  },

  "navigation-command-menu": {
    example: (
      <CommandMenuPanel>
        <CommandItem id="search" icon={RiSearchLine} shortcut="⌘K">Search deals</CommandItem>
        <CommandItem id="deal" icon={RiAddLine} shortcut="⌘N">New deal</CommandItem>
        <CommandItem id="export" icon={RiDownload2Line} shortcut="⌘E">Export report</CommandItem>
        <CommandItem id="delete" icon={RiDeleteBinLine} isDisabled>Delete deal</CommandItem>
      </CommandMenuPanel>
    ),
    parts: [
      { name: "Panel", description: "340px raised panel. Opens with ⌘K or Ctrl+K", token: "rounded-large bg-surface-raised p-2 shadow-white-4 md:w-85", target: ":scope > div > :first-child" },
      { name: "Search", description: "Filters items as you type; focus stays here while arrows move the highlight", token: "border-border-default bg-surface-primary rounded-default px-3 py-2", target: ":scope > div > :first-child > div:first-child" },
      { name: "Item", description: "Command row. Hover and highlight fill Surface/Primary/Hover", token: "px-2.5 py-2 rounded-small text-body-3-regular", target: "[role=menuitem]" },
      { name: "Icon", description: "Optional 16px leading icon", token: "size-4 text-icon-secondary", target: "[role=menuitem] svg" },
      { name: "Shortcut", description: "One keycap per key. Display only", token: "border-border-subtle text-caption-1-medium text-text-secondary", target: "kbd" },
      { name: "Disabled item", description: "Secondary text, not runnable", token: "text-text-secondary", target: "[aria-disabled=true]" },
    ],
  },

  "navigation-divider": {
    example: (
      <div className="flex w-80 flex-col gap-4">
        <p className="text-label-2-medium text-text-primary">Northwind Traders</p>
        <Divider />
        <div className="flex h-6 items-center gap-4">
          <span className="text-body-2-regular text-text-secondary tabular-nums">12 open deals</span>
          <Divider orientation="vertical" />
          <span className="text-body-2-regular text-text-secondary tabular-nums">$284,000</span>
        </div>
      </div>
    ),
    parts: [
      { name: "Horizontal", description: "1px rule that fills the parent's width", token: "h-px w-full bg-border-default", target: "[role=separator]:not([aria-orientation=vertical]), hr" },
      { name: "Vertical", description: "1px rule that fills the parent's height", token: "w-px self-stretch bg-border-default", target: "[aria-orientation=vertical]" },
    ],
    note: "The divider has no content or radius; spacing around it comes from the parent's gap.",
  },

  "navigation-accordion": {
    example: (
      <Accordion defaultExpandedKeys={["security"]} className="w-[420px]">
        <AccordionItem id="security" title="Security settings">
          Require two-factor sign-in, set session length and review active devices.
        </AccordionItem>
        <AccordionItem id="billing" title="Billing and plans">Change plan, update payment details and download invoices.</AccordionItem>
        <AccordionItem id="notifications" title="Notifications">Choose which events notify you by email or in-app.</AccordionItem>
      </Accordion>
    ),
    parts: [
      { name: "Item", description: "Full-width section with a bottom rule. One item open at a time", token: "border-b border-border-subtle", target: ":scope > div > :first-child > :nth-child(2)" },
      { name: "Header", description: "Button that toggles the item", token: "ps-3 pe-2 py-2 text-label-2-medium text-text-primary", target: "h3 button" },
      { name: "Chevron", description: "20px, flips when the item is open", token: "size-5 text-icon-secondary", target: "h3 svg" },
      { name: "Content", description: "Shown only while open", token: "px-3 pb-2 text-body-3-regular text-text-secondary", target: "[role=group]" },
    ],
  },
};
