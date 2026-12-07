"use client";

import type { ReactNode } from "react";
import {
  Label,
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  type RadioProps as AriaRadioProps,
} from "react-aria-components";
import { cx } from "@/utils/cx";
import { FieldMessage, type FieldMessageProps } from "@/components/base/input/field";

/**
 * Figma: Radio (262:4). Selected = Unselected / Selected × State Enabled / Hover / Focus / Pressed / Disabled / Error.
 *   Outer ring — 24×24 circle · Surface/Primary + Border/Default; Selected inner dot = Action/Primary.
 *   Focus      — Border/Focus ring. Label — optional · Text/Primary · Label-3 Medium.
 * Grouping, arrow-key navigation and group validation come from React Aria's RadioGroup.
 */

/** The 24px ring + dot; reused by Radio Card. Reads state from the closest `group` (a React Aria Radio). */
export function RadioIndicator({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        "flex size-6 shrink-0 items-center justify-center rounded-full border border-border-default bg-surface-primary",
        "transition-colors duration-120 ease-standard motion-reduce:transition-none",
        "group-data-hovered:border-border-strong group-data-pressed:bg-surface-primary-pressed",
        "group-data-selected:border-border-selected",
        "group-data-invalid:border-border-destructive",
        "group-data-disabled:border-border-disabled group-data-disabled:bg-surface-disabled",
        className,
      )}
    >
      <span className="size-3 scale-0 rounded-full bg-action-primary transition-transform duration-120 ease-standard group-data-selected:scale-100 group-data-hovered:bg-action-primary-hover group-data-disabled:bg-action-primary-disabled motion-reduce:transition-none" />
    </span>
  );
}

export interface RadioProps extends Omit<AriaRadioProps, "children" | "className"> {
  children?: ReactNode;
  className?: string;
}

export function Radio({ children, className, ...props }: RadioProps) {
  return (
    <AriaRadio
      {...props}
      className={cx("group inline-flex cursor-pointer items-center gap-2 text-label-3-medium text-text-primary data-disabled:cursor-not-allowed data-disabled:text-text-disabled", className)}
    >
      <RadioIndicator className="m-0.75 group-data-focus-visible:ring-2 group-data-focus-visible:ring-focus-ring group-data-focus-visible:ring-offset-1 group-data-focus-visible:ring-offset-surface-primary" />
      {children}
    </AriaRadio>
  );
}

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, "children" | "className">, Pick<FieldMessageProps, "hint" | "error"> {
  label?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function RadioGroup({ label, hint, error, isInvalid, orientation = "vertical", className, children, ...props }: RadioGroupProps) {
  return (
    <AriaRadioGroup {...props} orientation={orientation} isInvalid={isInvalid || !!error} className={cx("flex flex-col gap-2", className)}>
      {label && <Label className="text-label-2-medium text-text-primary">{label}</Label>}
      <div className={cx("flex gap-1", orientation === "horizontal" ? "flex-row flex-wrap gap-4" : "flex-col")}>{children}</div>
      <FieldMessage hint={hint} error={error} />
    </AriaRadioGroup>
  );
}
