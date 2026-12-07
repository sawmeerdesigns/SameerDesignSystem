"use client";

import type { ReactNode } from "react";
import {
  Checkbox as AriaCheckbox,
  CheckboxGroup as AriaCheckboxGroup,
  Label,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
  type CheckboxProps as AriaCheckboxProps,
} from "react-aria-components";
import { RiCheckLine, RiSubtractLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldMessage, type FieldMessageProps } from "@/components/base/input/field";

/**
 * Figma: Checkbox (262:2). Checked = Unchecked / Checked / Indeterminate × State Enabled / Hover / Focus /
 * Pressed / Disabled / Error.
 *   Box   — 24×24 · Surface/Primary + Border/Default · Radius/Small; Checked/Indeterminate fill Action/Primary,
 *           mark Icon/Inverse.
 *   Focus — Border/Focus ring around the box.
 *   Label — optional · Text/Primary · Label-3 Medium (11). Without a label pass `aria-label`.
 * Indeterminate is display-only (a "select all" with some children checked).
 */
export interface CheckboxProps extends Omit<AriaCheckboxProps, "children" | "className"> {
  children?: ReactNode;
  className?: string;
}

export function Checkbox({ children, className, ...props }: CheckboxProps) {
  return (
    <AriaCheckbox
      {...props}
      className={cx("group inline-flex cursor-pointer items-center gap-2 text-label-3-medium text-text-primary data-disabled:cursor-not-allowed data-disabled:text-text-disabled", className)}
    >
      {({ isSelected, isIndeterminate }) => (
        <>
          <span
            aria-hidden
            className={cx(
              "m-0.75 flex size-6 shrink-0 items-center justify-center rounded-small border border-border-default bg-surface-primary text-icon-inverse",
              "transition-colors duration-120 ease-standard motion-reduce:transition-none",
              "group-data-hovered:border-border-strong group-data-pressed:bg-surface-primary-pressed",
              "group-data-focus-visible:ring-2 group-data-focus-visible:ring-focus-ring group-data-focus-visible:ring-offset-1 group-data-focus-visible:ring-offset-surface-primary",
              "group-data-invalid:border-border-destructive",
              (isSelected || isIndeterminate) &&
                "border-action-primary bg-action-primary group-data-hovered:border-action-primary-hover group-data-hovered:bg-action-primary-hover group-data-pressed:bg-action-primary-pressed",
              "group-data-disabled:border-border-disabled group-data-disabled:bg-surface-disabled group-data-disabled:text-icon-disabled",
              (isSelected || isIndeterminate) && "group-data-disabled:bg-action-primary-disabled",
            )}
          >
            {isIndeterminate ? <RiSubtractLine className="size-4" /> : isSelected && <RiCheckLine className="size-4" />}
          </span>
          {children}
        </>
      )}
    </AriaCheckbox>
  );
}

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, "children" | "className">, Pick<FieldMessageProps, "hint" | "error"> {
  label?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Zero-to-many selection with a shared label and message. */
export function CheckboxGroup({ label, hint, error, isInvalid, className, children, ...props }: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup {...props} isInvalid={isInvalid || !!error} className={cx("flex flex-col gap-2", className)}>
      {label && <Label className="text-label-2-medium text-text-primary">{label}</Label>}
      <div className="flex flex-col gap-1">{children}</div>
      <FieldMessage hint={hint} error={error} />
    </AriaCheckboxGroup>
  );
}
