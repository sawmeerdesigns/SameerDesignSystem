"use client";

import { Radio, RadioGroup } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Figma: Billing Toggle (1545:349). Pill track (Surface/Secondary, 1px Border/Subtle, Shadow/White/1, padding 2)
 * holding two segments (px 12 · py 4 · Label-2). Selected = Action/Primary + Text/Button/Primary,
 * unselected = Text/Secondary. Yearly carries a Caption-1 Status/Success "Save 20%" note.
 * A radio group: arrow keys move between Monthly and Yearly.
 */

export type BillingPeriod = "monthly" | "yearly";

const segment = cx(
  "flex cursor-pointer items-center gap-0.5 rounded-full px-3 py-1 text-label-2-medium text-text-secondary",
  "transition-colors duration-120 ease-standard motion-reduce:transition-none hover:text-text-primary",
  "outline-none data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
  "data-selected:bg-action-primary data-selected:text-text-button-primary",
);

export function BillingToggle({
  value,
  onChange,
  saveText = "Save 20%",
  className,
}: {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
  saveText?: string;
  className?: string;
}) {
  return (
    <RadioGroup
      aria-label="Billing period"
      orientation="horizontal"
      value={value}
      onChange={(v) => onChange(v as BillingPeriod)}
      className={cx(
        "flex w-fit items-center rounded-full border border-border-subtle bg-surface-secondary p-0.5 shadow-white-1",
        className,
      )}
    >
      <Radio value="monthly" className={segment}>
        Monthly
      </Radio>
      <Radio value="yearly" className={segment}>
        {({ isSelected }) => (
          <>
            Yearly
            {saveText && (
              <span className={cx("text-caption-1-medium", isSelected ? "text-text-button-primary" : "text-status-success-text")}>
                {saveText}
              </span>
            )}
          </>
        )}
      </Radio>
    </RadioGroup>
  );
}
