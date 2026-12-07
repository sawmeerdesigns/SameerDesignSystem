"use client";

import { Radio, RadioGroup } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Figma: Billing Toggle (1545:349). Value = Monthly | Yearly × State = Default | Hover | Focus | Pressed | Disabled.
 * Track: Surface/Secondary · 1px Border/Subtle · Radius/Full · Shadow/White/1 · p 2.
 * Segments: px 12 · py 4 · Radius/Full · Label-2 Medium.
 *   Selected   — Action/Primary + Text/Button/Primary; hover 90% opacity; pressed Action/Primary/Pressed
 *   Unselected — Text/Secondary; hover / pressed Surface/Icon
 * Yearly carries a Caption-1 Medium save note (Status/Success/Text when unselected, inherits when selected), gap 2.
 * Focus: the track border becomes 2px Border/Focus. Disabled: whole control at 50% opacity.
 * A radio group: arrow keys move between Monthly and Yearly.
 */

export type BillingPeriod = "monthly" | "yearly";

const segment = cx(
  "flex cursor-pointer items-center gap-0.5 rounded-full px-3 py-1 text-label-2-medium text-text-secondary outline-none",
  "transition-colors duration-120 ease-standard motion-reduce:transition-none",
  "data-hovered:bg-surface-icon data-pressed:bg-surface-icon",
  "data-selected:bg-action-primary data-selected:text-text-button-primary data-selected:data-hovered:bg-action-primary data-selected:data-hovered:opacity-90",
  "data-selected:data-pressed:bg-action-primary-pressed data-selected:data-pressed:opacity-100",
  "data-disabled:cursor-not-allowed",
);

export function BillingToggle({
  value,
  onChange,
  saveText = "Save 20%",
  isDisabled,
  className,
}: {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
  /** Empty string hides the save note (Figma Show Save Text). */
  saveText?: string;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <RadioGroup
      aria-label="Billing period"
      orientation="horizontal"
      value={value}
      onChange={(v) => onChange(v as BillingPeriod)}
      isDisabled={isDisabled}
      className={cx(
        "flex w-fit items-center rounded-full border border-border-subtle bg-surface-secondary p-0.5 shadow-white-1",
        "has-[[data-focus-visible]]:border-focus-ring has-[[data-focus-visible]]:ring-1 has-[[data-focus-visible]]:ring-focus-ring",
        "data-disabled:opacity-50",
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
            {saveText && <span className={cx("text-caption-1-medium", !isSelected && "text-status-success-text")}>{saveText}</span>}
          </>
        )}
      </Radio>
    </RadioGroup>
  );
}
