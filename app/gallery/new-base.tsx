"use client";

import type { ReactNode } from "react";
import { parseDate } from "@internationalized/date";
import { NumberField } from "@/components/base/input/number-field";
import { TokenInput } from "@/components/base/input/token-input";
import { DateRangePicker } from "@/components/base/date-picker/date-range-picker";
import { AnswerFeedback } from "@/components/ai/answer-feedback";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Grid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);
const teammates = ["Priya Shah", "Marcus Lee", "Elena Garcia", "Tom Becker", "Aiko Tanaka", "Sam Okafor"];
const range = { start: parseDate("2026-10-01"), end: parseDate("2026-12-31") };

export default function NewBaseGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Number field">
        <Grid>
          <NumberField label="Deal value" placeholder="$0" formatOptions={usd} minValue={0} step={1000} hint="Steps of $1,000" />
          <NumberField label="Deal value" defaultValue={48000} formatOptions={usd} minValue={0} step={1000} />
          <NumberField label="Seats" defaultValue={25} minValue={1} maxValue={500} hint="1 to 500" />
          <NumberField label="Discount" defaultValue={0.15} formatOptions={{ style: "percent" }} minValue={0} maxValue={0.5} step={0.05} />
          <NumberField label="Deal value" defaultValue={48000} formatOptions={usd} isDisabled />
          <NumberField label="Seats" defaultValue={0} minValue={0} error="Add at least 1 seat" />
        </Grid>
      </Section>

      <Section title="Token input">
        <Grid>
          <TokenInput label="To" placeholder="Add email and press Enter" validate={isEmail} hint="Enter or comma adds a recipient" />
          <TokenInput label="To" defaultValue={["priya@northwind.com", "marcus@acme.io"]} validate={isEmail} />
          <TokenInput label="Owners" placeholder="Search teammates" suggestions={teammates} defaultValue={["Priya Shah"]} />
          <TokenInput label="Tags" defaultValue={["Enterprise", "Renewal"]} isDisabled />
          <TokenInput label="To" defaultValue={["priya@northwind.com", "marcus@acme"]} validate={isEmail} invalidMessage="marcus@acme is not a valid email" />
          <TokenInput label="Tags" placeholder="Add a tag" isRequired error="Add at least one tag" />
        </Grid>
      </Section>

      <Section title="Date range picker field">
        <Grid>
          <DateRangePicker label="Close date" showPresets hint="Pick a range or a preset" />
          <DateRangePicker label="Reporting period" defaultValue={range} showPresets />
          <DateRangePicker label="Reporting period" defaultValue={range} isDisabled />
          <DateRangePicker label="Close date" defaultValue={{ start: parseDate("2026-12-20"), end: parseDate("2026-12-05") }} error="End date is before the start date" />
        </Grid>
      </Section>

      <Section title="Answer feedback">
        <Grid>
          <div className="flex flex-col gap-2">
            <span className="text-label-3-medium text-text-secondary">Idle</span>
            <AnswerFeedback />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-label-3-medium text-text-secondary">Reason picker</span>
            <AnswerFeedback defaultStep="reasons" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-label-3-medium text-text-secondary">Thanks</span>
            <AnswerFeedback defaultStep="thanks" />
          </div>
        </Grid>
      </Section>
    </div>
  );
}
