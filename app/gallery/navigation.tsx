"use client";

import { useState, type ReactNode } from "react";
import {
  RiBarChartLine,
  RiBuildingLine,
  RiDeleteBinLine,
  RiFileCopyLine,
  RiFileTextLine,
  RiGroupLine,
  RiHome5Line,
  RiPencilLine,
  RiSearchLine,
  RiSettings3Line,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { BreadcrumbItem, Breadcrumbs } from "@/components/base/breadcrumb/breadcrumb";
import { CommandItem, CommandMenu, CommandMenuPanel } from "@/components/base/command-menu/command-menu";
import { Divider } from "@/components/base/divider/divider";
import { Menu, MenuItem, MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { PageNumber, Pagination } from "@/components/base/pagination/pagination";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { PageHeader } from "@/components/application/page-header/page-header";
import { NavItem, Sidebar } from "@/components/application/sidebar/sidebar";
import { TopNav } from "@/components/application/top-nav/top-nav";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="text-caption-1-medium text-text-tertiary">{children}</p>;
}

const NAV = [
  { label: "Dashboard", icon: RiFileTextLine },
  { label: "Customers", icon: RiGroupLine },
  { label: "Deals", icon: RiBuildingLine },
  { label: "Analytics", icon: RiBarChartLine },
  { label: "Settings", icon: RiSettings3Line },
];

function DemoSidebar(props: { collapsed?: boolean; breakpoint?: "desktop" | "mobile"; workspace?: boolean }) {
  const [collapsed, setCollapsed] = useState(props.collapsed ?? false);
  const [current, setCurrent] = useState("Dashboard");
  return (
    <Sidebar
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      breakpoint={props.breakpoint}
      onClose={() => {}}
      workspace={props.workspace ? "Acme Corp" : undefined}
      plan={props.workspace ? "Enterprise Plan" : undefined}
      user={{ name: "Sameer M.", role: "Product Design" }}
      className="h-[560px]"
    >
      {NAV.map((item) => (
        <NavItem
          key={item.label}
          {...item}
          isSelected={current === item.label}
          onPress={() => setCurrent(item.label)}
          badge={item.label === "Deals" ? 12 : undefined}
        />
      ))}
    </Sidebar>
  );
}

export default function NavigationGallery() {
  const [page1, setPage1] = useState(5);
  const [page2, setPage2] = useState(10);
  const [page3, setPage3] = useState(2);
  const [commandOpen, setCommandOpen] = useState(false);

  const commands = (
    <>
      <CommandItem id="open" icon={RiSearchLine} shortcut="⌘O">Open File</CommandItem>
      <CommandItem id="save" shortcut="⌘S">Save</CommandItem>
      <CommandItem id="export" shortcut="⌘E">Export</CommandItem>
      <CommandItem id="window" shortcut="⌘N">New Window</CommandItem>
      <CommandItem id="palette" icon={RiSearchLine} shortcut="⌘K">Command Palette</CommandItem>
      <CommandItem id="delete" isDisabled>Delete</CommandItem>
    </>
  );

  return (
    <div className="flex flex-col gap-12">
      <Section title="Breadcrumbs">
        <Breadcrumbs>
          <BreadcrumbItem href="#">Home</BreadcrumbItem>
          <BreadcrumbItem href="#">Settings</BreadcrumbItem>
          <BreadcrumbItem>Security</BreadcrumbItem>
        </Breadcrumbs>
        <Caption>With leading icon on the first crumb</Caption>
        <Breadcrumbs>
          <BreadcrumbItem href="#" leadingIcon={RiHome5Line}>Home</BreadcrumbItem>
          <BreadcrumbItem href="#">Projects</BreadcrumbItem>
          <BreadcrumbItem>Q4 Pipeline</BreadcrumbItem>
        </Breadcrumbs>
      </Section>

      <Section title="Tabs">
        <Tabs defaultSelectedKey="overview">
          <TabList aria-label="Record views">
            <Tab id="overview">Overview</Tab>
            <Tab id="details">Details</Tab>
            <Tab id="activity">Activity</Tab>
            <Tab id="settings">Settings</Tab>
            <Tab id="archived" isDisabled>Archived</Tab>
          </TabList>
          <TabPanel id="overview" className="text-body-2-regular text-text-secondary">Overview content</TabPanel>
          <TabPanel id="details" className="text-body-2-regular text-text-secondary">Details content</TabPanel>
          <TabPanel id="activity" className="text-body-2-regular text-text-secondary">Activity content</TabPanel>
          <TabPanel id="settings" className="text-body-2-regular text-text-secondary">Settings content</TabPanel>
        </Tabs>
      </Section>

      <Section title="Pagination">
        <Caption>Page Number: Default · Selected (hover a default chip for Hover)</Caption>
        <div className="flex gap-4">
          <PageNumber page={1} />
          <PageNumber page={1} isSelected />
        </div>
        <Caption>Pagination 1: prev · pages · next</Caption>
        <Pagination page={page1} totalPages={9} onChange={setPage1} />
        <Caption>Pagination 2: page selector · prev/next</Caption>
        <Pagination variant="select" page={page2} totalPages={21} onChange={setPage2} />
        <Caption>Pagination 3: chevrons · truncation · Load More</Caption>
        <Pagination variant="load-more" page={page3} totalPages={21} onChange={setPage3} onLoadMore={() => setPage3((p) => p + 1)} />
      </Section>

      <Section title="Sidebar">
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex flex-col gap-2">
            <Caption>Expanded · Desktop (toggle collapses)</Caption>
            <DemoSidebar />
          </div>
          <div className="flex flex-col gap-2">
            <Caption>Expanded · Desktop · workspace + plan</Caption>
            <DemoSidebar workspace />
          </div>
          <div className="flex flex-col gap-2">
            <Caption>Collapsed · Desktop</Caption>
            <DemoSidebar collapsed />
          </div>
          <div className="flex flex-col gap-2">
            <Caption>Expanded · Mobile</Caption>
            <DemoSidebar breakpoint="mobile" />
          </div>
          <div className="flex flex-col gap-2">
            <Caption>Collapsed · Mobile</Caption>
            <DemoSidebar breakpoint="mobile" collapsed />
          </div>
        </div>
        <Caption>Nav Item states: Selected · Default · Disabled (hover / press / focus are live)</Caption>
        <div className="flex w-56 flex-col gap-2">
          <NavItem label="Nav item" icon={RiFileTextLine} isSelected />
          <NavItem label="Nav item" icon={RiFileTextLine} />
          <NavItem label="Nav item" icon={RiFileTextLine} isSelected isDisabled />
          <NavItem label="Nav item" icon={RiFileTextLine} isDisabled />
          <NavItem label="With badge" icon={RiFileTextLine} badge={12} />
        </div>
      </Section>

      <Section title="Top Navigation Bar">
        <Caption>Desktop</Caption>
        <TopNav
          user={{ name: "Sameer Acharya", role: "Product Design" }}
          notificationCount={12}
          onMenuPress={() => {}}
          userMenu={
            <Menu aria-label="Account">
              <MenuItem id="profile">Profile</MenuItem>
              <MenuItem id="settings" leadingIcon={RiSettings3Line}>Settings</MenuItem>
              <MenuItem id="signout">Sign out</MenuItem>
            </Menu>
          }
        />
        <Caption>Mobile (390px container)</Caption>
        <div className="w-full max-w-[390px]">
          <TopNav user={{ name: "Sameer Acharya", role: "Product Design" }} notificationCount={12} onMenuPress={() => {}} />
        </div>
      </Section>

      <Section title="Page Header">
        <Caption>Desktop</Caption>
        <PageHeader
          heading="Good morning, Sameer"
          subheading="Here’s what’s happening with your business today."
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button variant="primary">New report</Button>
            </>
          }
        />
        <Caption>Mobile (390px container)</Caption>
        <div className="w-full max-w-[390px]">
          <PageHeader
            heading="Good morning, Sameer"
            subheading="Here’s what’s happening with your business today."
            actions={
              <>
                <Button variant="secondary">Export</Button>
                <Button variant="primary">New report</Button>
              </>
            }
          />
        </div>
      </Section>

      <Section title="Menu">
        <div className="flex flex-wrap items-start gap-8">
          <div className="flex flex-col gap-2">
            <Caption>Menu Item: Default · Selected · Disabled (hover is live)</Caption>
            <Menu aria-label="Item actions" selectionMode="single" defaultSelectedKeys={["duplicate"]} disabledKeys={["delete"]}>
              <MenuItem id="edit" leadingIcon={RiPencilLine}>Edit</MenuItem>
              <MenuItem id="duplicate" leadingIcon={RiFileCopyLine}>Duplicate</MenuItem>
              <MenuItem id="delete" leadingIcon={RiDeleteBinLine}>Delete</MenuItem>
            </Menu>
          </div>
          <div className="flex flex-col gap-2">
            <Caption>Menu: header · drag + checkbox items · footer</Caption>
            <Menu
              aria-label="Columns"
              title="Menu Title"
              onBack={() => {}}
              selectionMode="multiple"
              defaultSelectedKeys={["name", "status"]}
              footer={
                <>
                  <Button size="sm" variant="secondary">Cancel</Button>
                  <Button size="sm" variant="primary">Apply</Button>
                </>
              }
            >
              <MenuItem id="name" showDrag showCheckbox>Name</MenuItem>
              <MenuItem id="status" showDrag showCheckbox>Status</MenuItem>
              <MenuItem id="date" showDrag showCheckbox>Date</MenuItem>
              <MenuItem id="owner" showDrag showCheckbox>Owner</MenuItem>
            </Menu>
          </div>
          <div className="flex flex-col gap-2">
            <Caption>In a popover</Caption>
            <MenuTrigger>
              <Button variant="secondary">Open menu</Button>
              <MenuPopover>
                <Menu aria-label="Actions">
                  <MenuItem id="edit" leadingIcon={RiPencilLine}>Edit</MenuItem>
                  <MenuItem id="duplicate" leadingIcon={RiFileCopyLine}>Duplicate</MenuItem>
                  <MenuItem id="delete" leadingIcon={RiDeleteBinLine}>Delete</MenuItem>
                </Menu>
              </MenuPopover>
            </MenuTrigger>
          </div>
        </div>
      </Section>

      <Section title="Command Menu">
        <Caption>Panel (Desktop). Below md the modal adds a Cancel action (Mobile).</Caption>
        <CommandMenuPanel>{commands}</CommandMenuPanel>
        <div>
          <Button variant="secondary" onPress={() => setCommandOpen(true)}>
            Open command menu (⌘K)
          </Button>
        </div>
        <CommandMenu isOpen={commandOpen} onOpenChange={setCommandOpen}>
          {commands}
        </CommandMenu>
      </Section>

      <Section title="Divider">
        <Caption>Horizontal</Caption>
        <div className="w-full max-w-90">
          <Divider />
        </div>
        <Caption>Vertical</Caption>
        <div className="flex h-20 items-center gap-4">
          <span className="text-body-2-regular text-text-secondary">Left</span>
          <Divider orientation="vertical" />
          <span className="text-body-2-regular text-text-secondary">Right</span>
        </div>
      </Section>

      <Section title="Accordion">
        <Accordion defaultExpandedKeys={["security"]} className="max-w-125">
          <AccordionItem id="start" title="Getting started">Set up your workspace, invite your team and import contacts.</AccordionItem>
          <AccordionItem id="billing" title="Billing and plans">Change plan, update payment details and download invoices.</AccordionItem>
          <AccordionItem id="security" title="Security settings">
            Accordion content goes here. Text only in V0.1; rich content is deferred pending real product evidence.
          </AccordionItem>
          <AccordionItem id="notifications" title="Notifications">Choose which events notify you by email or in-app.</AccordionItem>
        </Accordion>
      </Section>
    </div>
  );
}
