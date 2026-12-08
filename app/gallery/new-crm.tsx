"use client";

import { useState, type ReactNode } from "react";
import { RiMailLine, RiPhoneLine } from "@remixicon/react";
import { ActivityTimeline, type Activity } from "@/components/application/activity-timeline/activity-timeline";
import { applyFilter, FilterBuilder, type Filter, type FilterField, type SavedView } from "@/components/application/filter-builder/filter-builder";
import { PipelineBoard, type PipelineDeal } from "@/components/application/pipeline-board/pipeline-board";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { InlineEdit } from "@/components/base/inline-edit/inline-edit";
import { Section } from "./section";


const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/* Pipeline board */

const STAGES = ["Lead", "Qualified", "Proposal", "Negotiation", "Won"];

const DEALS: PipelineDeal[] = [
  { id: "d1", company: "Acme Corp", name: "Platform renewal", value: 48000, owner: "Dana Ruiz", ownerAvatar: AVATAR_IMAGES[0], closeDate: "18 Dec", stage: "Lead" },
  { id: "d2", company: "Brightline Health", name: "Clinic rollout", value: 32500, owner: "Omar Haddad", ownerAvatar: AVATAR_IMAGES[1], closeDate: "22 Dec", stage: "Lead" },
  { id: "d3", company: "Northwind Traders", name: "Warehouse seats", value: 12800, owner: "Priya Nair", ownerAvatar: AVATAR_IMAGES[2], closeDate: "9 Jan", stage: "Qualified" },
  { id: "d4", company: "Halcyon Labs", name: "Research add-on", value: 21000, owner: "Dana Ruiz", ownerAvatar: AVATAR_IMAGES[0], closeDate: "14 Jan", stage: "Proposal" },
  { id: "d5", company: "Pioneer Freight", name: "Fleet tracking", value: 86400, owner: "Lena Fischer", ownerAvatar: AVATAR_IMAGES[3], closeDate: "30 Dec", stage: "Proposal" },
  { id: "d6", company: "Summit Bank", name: "Branch expansion", value: 124000, owner: "Omar Haddad", ownerAvatar: AVATAR_IMAGES[1], closeDate: "20 Dec", stage: "Negotiation" },
  { id: "d7", company: "Keystone Retail", name: "POS integration", value: 18750, owner: "Priya Nair", ownerAvatar: AVATAR_IMAGES[2], closeDate: "2 Dec", stage: "Won" },
];

function PipelineDemo() {
  const [deals, setDeals] = useState(DEALS);
  return (
    <PipelineBoard
      stages={STAGES}
      deals={deals}
      onMove={(id, stage) => setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage } : d)))}
    />
  );
}

/* Activity timeline: fixed dates so server and client agree */

const NOW = new Date(2026, 11, 7, 17, 0);
const at = (day: number, h: number, m = 0) => new Date(2026, day > 7 ? 10 : 11, day, h, m);

const ACTIVITIES: Activity[] = [
  { id: "a1", type: "stage", title: "Moved to Negotiation", actor: "Omar Haddad", at: at(7, 15, 42) },
  { id: "a2", type: "call", title: "Call with Grace Lin", actor: "Omar Haddad", at: at(7, 11, 5), body: "Procurement wants a 3-year term in exchange for 8% off. Sending revised quote by Wednesday" },
  { id: "a3", type: "email", title: "Sent revised proposal", actor: "Omar Haddad", at: at(6, 16, 20) },
  { id: "a4", type: "meeting", title: "Security review with Summit IT", actor: "Lena Fischer", at: at(6, 10, 0), body: "SSO and audit log questions answered. Data residency doc to follow" },
  { id: "a5", type: "note", title: "Budget confirmed for Q1", actor: "Omar Haddad", at: at(30, 14, 15), body: "CFO signed off on $124,000 for the branch expansion" },
  { id: "a6", type: "stage", title: "Moved to Proposal", actor: "Omar Haddad", at: at(30, 9, 30) },
];

/* Inline edit: async save, one value fails */

function fakeSave(value: string) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (value.toLowerCase().includes("fail") ? reject(new Error("Could not save. Try again")) : resolve()), 900),
  );
}

function Editable({ label, initial }: { label: string; initial: string }) {
  const [value, setValue] = useState(initial);
  return (
    <InlineEdit
      label={label}
      value={value}
      onSave={async (v) => {
        await fakeSave(v);
        setValue(v);
      }}
    />
  );
}

function InlineEditDemo() {
  return (
    <div className="flex max-w-md flex-col gap-1">
      {[
        ["Contact", "Grace Lin"],
        ["Email", "grace.lin@summitbank.com"],
        ["Next step", ""],
      ].map(([label, initial]) => (
        <div key={label} className="grid grid-cols-[7rem_1fr] items-start gap-3">
          <span className="pt-1.5 text-label-2-medium text-text-secondary">{label}</span>
          <Editable label={label} initial={initial} />
        </div>
      ))}
      <div className="grid grid-cols-[7rem_1fr] items-start gap-3">
        <span className="pt-1.5 text-label-2-medium text-text-secondary">Owner</span>
        <InlineEdit label="Owner" value="Priya Shah" onSave={async () => {}} isDisabled />
      </div>
      <p className="pt-2 text-body-3-regular text-text-tertiary">Saving a value that contains &ldquo;fail&rdquo; shows the error state</p>
    </div>
  );
}

/* Filter builder */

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
  {
    name: "Late stage",
    filter: {
      join: "or",
      rules: [
        { id: "v2", field: "stage", op: "is", value: "Negotiation" },
        { id: "v3", field: "stage", op: "is", value: "Proposal" },
      ],
    },
  },
];

function FilterDemo() {
  const [views, setViews] = useState(VIEWS);
  const [filter, setFilter] = useState<Filter>(VIEWS[1].filter);
  const rows = applyFilter(ROWS, filter);
  return (
    <div className="flex flex-col gap-4">
      <FilterBuilder
        fields={FIELDS}
        filter={filter}
        onChange={setFilter}
        views={views}
        onSaveView={(name) => setViews((v) => [...v.filter((x) => x.name !== name), { name, filter }])}
      />
      <div className="overflow-x-auto rounded-large border border-border-subtle">
        <table className="w-full min-w-120 text-start">
          <caption className="sr-only">Filtered deals</caption>
          <thead>
            <tr className="border-b border-border-subtle text-label-2-medium text-text-secondary">
              <th className="px-4 py-2 text-start font-medium">Deal</th>
              <th className="px-4 py-2 text-start font-medium">Stage</th>
              <th className="px-4 py-2 text-start font-medium">Owner</th>
              <th className="px-4 py-2 text-end font-medium">Value</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-border-subtle text-body-2-regular text-text-primary last:border-0">
                <td className="px-4 py-2.5">
                  <span className="block">{r.name}</span>
                  <span className="text-body-3-regular text-text-secondary">{r.company}</span>
                </td>
                <td className="px-4 py-2.5">{r.stage}</td>
                <td className="px-4 py-2.5">{r.owner}</td>
                <td className="px-4 py-2.5 text-end tabular-nums">{money(r.value)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-body-2-regular text-text-secondary">
                  No deals match these rules
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-body-3-regular text-text-secondary tabular-nums">
        {rows.length} of {ROWS.length} deals · {money(rows.reduce((s, r) => s + r.value, 0))}
      </p>
    </div>
  );
}

export default function NewCrmGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Pipeline board">
        <p className="text-body-2-regular text-text-secondary">Drag a deal to another stage, or use its menu to move it with the keyboard</p>
        <PipelineDemo />
        <p className="text-body-2-regular text-text-secondary">Loading</p>
        <PipelineBoard stages={STAGES.slice(0, 3)} deals={[]} onMove={() => {}} isLoading />
      </Section>

      <Section title="Activity timeline">
        <div className="max-w-xl">
          <ActivityTimeline activities={ACTIVITIES} now={NOW} />
        </div>
        <p className="text-body-2-regular text-text-secondary">Loading</p>
        <div className="max-w-xl">
          <ActivityTimeline activities={[]} now={NOW} isLoading />
        </div>
      </Section>

      <Section title="Record header">
        <RecordHeader headingLevel={2}
          name="Branch expansion"
          subtitle="Summit Bank"
          owner="Omar Haddad"
          ownerAvatar={AVATAR_IMAGES[1]}
          stage={{ label: "Negotiation", color: "brand" }}
          value="$124,000"
          fields={[
            { label: "Close date", value: <Editable label="Close date" initial="20 Dec 2026" /> },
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
        <RecordHeader headingLevel={2}
          name="Grace Lin"
          subtitle="VP Operations, Summit Bank"
          avatarSrc={AVATAR_IMAGES[4]}
          owner="Omar Haddad"
          ownerAvatar={AVATAR_IMAGES[1]}
          fields={[
            { label: "Email", value: "grace.lin@summitbank.com" },
            { label: "Phone", value: "+1 415 555 0142" },
            { label: "Open deals", value: "2" },
            { label: "Last contacted", value: "Today" },
          ]}
          actions={<Button variant="secondary">Edit contact</Button>}
          className="max-w-xl"
        />
        <p className="text-body-2-regular text-text-secondary">Loading</p>
        <RecordHeader headingLevel={2} name="" owner="" isLoading className="max-w-xl" />
      </Section>

      <Section title="Inline edit field">
        <InlineEditDemo />
      </Section>

      <Section title="Filter builder and saved views">
        <FilterDemo />
      </Section>
    </div>
  );
}
