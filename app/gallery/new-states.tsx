"use client";

import { useState, type ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { RiAddLine, RiBriefcaseLine } from "@remixicon/react";
import { ChartCard } from "@/components/application/cards/chart-card";
import { DataTable } from "@/components/application/data-table/data-table";
import { CellText } from "@/components/application/data-table/table-cells";
import { Button } from "@/components/base/buttons/button";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { Combobox, ComboboxItem, ComboboxSection } from "@/components/base/input/combobox";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import { Select, SelectItem, SelectSection } from "@/components/base/select/select";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

type Deal = { id: string; company: string; owner: string; stage: string; value: number; closeDate: string };

const DEALS: Deal[] = [
  { id: "1", company: "Northwind Traders", owner: "Ava Chen", stage: "Negotiation", value: 186000, closeDate: "2026-12-18" },
  { id: "2", company: "Halden Logistics", owner: "Liam Patel", stage: "Proposal", value: 74000, closeDate: "2027-01-09" },
  { id: "3", company: "Parcel Co.", owner: "Noah Okafor", stage: "Discovery", value: 48000, closeDate: "2027-02-14" },
  { id: "4", company: "Brightline Health", owner: "Mia Rossi", stage: "Contract sent", value: 240000, closeDate: "2026-12-12" },
  { id: "5", company: "Kestrel Studio", owner: "Zara Khan", stage: "Qualified", value: 18000, closeDate: "2027-03-02" },
  { id: "6", company: "Orbit Freight", owner: "Leo Martin", stage: "Proposal", value: 61000, closeDate: "2027-01-23" },
  { id: "7", company: "Lumen Retail", owner: "Ava Chen", stage: "Negotiation", value: 132000, closeDate: "2026-12-30" },
  { id: "8", company: "Fieldnote Apps", owner: "Liam Patel", stage: "Discovery", value: 12000, closeDate: "2027-02-27" },
  { id: "9", company: "Granite Bank", owner: "Mia Rossi", stage: "Qualified", value: 95000, closeDate: "2027-03-16" },
  { id: "10", company: "Tidewater Energy", owner: "Noah Okafor", stage: "Contract sent", value: 310000, closeDate: "2026-12-21" },
];

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const date = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const COLUMNS: ColumnDef<Deal>[] = [
  { accessorKey: "company", header: "Company", meta: { className: "min-w-48" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "owner", header: "Owner", meta: { className: "min-w-36" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  { accessorKey: "stage", header: "Stage", meta: { className: "min-w-36" }, cell: ({ getValue }) => <CellText>{getValue<string>()}</CellText> },
  {
    accessorKey: "value",
    header: "Value",
    sortDescFirst: false,
    meta: { align: "end", className: "min-w-28" },
    cell: ({ getValue }) => <CellText numeric>{usd(getValue<number>())}</CellText>,
  },
  {
    accessorKey: "closeDate",
    header: "Close date",
    meta: { className: "min-w-32" },
    cell: ({ getValue }) => <CellText numeric>{date(getValue<string>())}</CellText>,
  },
];

type TableState = "loaded" | "loading" | "error" | "empty";

function TableStatesDemo() {
  const [state, setState] = useState<TableState>("loaded");
  return (
    <div className="flex flex-col gap-4">
      <RadioGroup label="Table state" orientation="horizontal" value={state} onChange={(v) => setState(v as TableState)}>
        <Radio value="loaded">Loaded</Radio>
        <Radio value="loading">Loading</Radio>
        <Radio value="error">Error</Radio>
        <Radio value="empty">Empty</Radio>
      </RadioGroup>
      <DataTable
        label="Open deals"
        data={state === "empty" ? [] : DEALS}
        columns={COLUMNS}
        getRowId={(d) => d.id}
        getRowLabel={(d) => d.company}
        isLoading={state === "loading"}
        error={state === "error" ? "Couldn't load deals" : undefined}
        onRetry={() => setState("loaded")}
        emptyState={
          <EmptyState
            icon={RiBriefcaseLine}
            title="No open deals"
            description="Deals you create or import show up here"
            action={<Button leadingIcon={RiAddLine}>Create deal</Button>}
          />
        }
        columnMenu
        selectable={false}
      />
    </div>
  );
}

const ACCOUNTS = {
  Enterprise: ["Brightline Health", "Lumen Retail", "Northwind Traders", "Tidewater Energy"],
  "Mid-market": ["Halden Logistics", "Orbit Freight", "Parcel Co."],
  SMB: ["Fieldnote Apps", "Kestrel Studio"],
};

function AccountSections() {
  return Object.entries(ACCOUNTS).map(([segment, names]) => (
    <ComboboxSection key={segment} title={segment}>
      {names.map((n) => (
        <ComboboxItem key={n} id={n}>
          {n}
        </ComboboxItem>
      ))}
    </ComboboxSection>
  ));
}

const MONTHS = [
  { label: "Jul", current: 210, previous: 180 },
  { label: "Aug", current: 260, previous: 240 },
  { label: "Sep", current: 230, previous: 250 },
  { label: "Oct", current: 310, previous: 270 },
  { label: "Nov", current: 280, previous: 300 },
  { label: "Dec", current: 340, previous: 290 },
];

export default function NewStatesGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Data table states">
        <p className="text-body-2-regular text-text-secondary">
          Click a header or press Enter on it to sort ascending, descending, then unsorted. The more button opens Sort and Hide column
        </p>
        <TableStatesDemo />
        <DataTable label="Deals closing this quarter" data={DEALS} columns={COLUMNS} getRowId={(d) => d.id} maxHeight={320} selectable={false} />
      </Section>

      <Section title="Select and combobox states">
        <div className="grid max-w-160 gap-6 md:grid-cols-2">
          <Select label="Account" placeholder="Choose an account">
            <AccountSections />
          </Select>
          <Select label="Stage" isLoading placeholder="Loading stages">
            {[]}
          </Select>
          <Select label="Owners" selectionMode="multiple" defaultValue={["ava", "mia", "noah"]} placeholder="Choose owners">
            <SelectItem id="ava">Ava Chen</SelectItem>
            <SelectItem id="liam">Liam Patel</SelectItem>
            <SelectItem id="mia">Mia Rossi</SelectItem>
            <SelectItem id="noah">Noah Okafor</SelectItem>
            <SelectItem id="zara">Zara Khan</SelectItem>
          </Select>
          <Combobox label="Account" placeholder="Search accounts" hint="Type 'xyz' to see No results">
            <AccountSections />
          </Combobox>
          <Combobox label="Contact" placeholder="Search contacts" isLoading hint="Fetching contacts">
            {[]}
          </Combobox>
          <Combobox label="Account" placeholder="Search accounts" defaultInputValue="Acme" emptyLabel="No accounts match 'Acme'">
            <AccountSections />
          </Combobox>
        </div>
      </Section>

      <Section title="Chart card states">
        <div className="grid gap-6 lg:grid-cols-2">
          {(["loading", "empty", "error"] as const).map((state) => (
            <ChartCard
              key={state}
              type="bar"
              title="Closed revenue"
              selectLabel="This quarter"
              data={MONTHS}
              state={state}
              emptyMessage="No deals closed in this period"
              onRetry={() => {}}
            />
          ))}
          <ChartCard type="bar" title="Closed revenue" selectLabel="This quarter" data={MONTHS} />
        </div>
      </Section>
    </div>
  );
}
