"use client";

import type { ReactNode, Ref } from "react";
import { Button, Group, Input, NumberField as AriaNumberField, type NumberFieldProps as AriaNumberFieldProps } from "react-aria-components";
import { RiAddLine, RiSubtractLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "./field";

/**
 * Number Field. Currency and quantity input on the shared field pattern, tabular figures.
 * States: Default · Focus · Disabled · Error · Success. − / + steppers respect minValue / maxValue / step
 * (Arrow Up / Down and Page Up / Down too). `formatOptions` formats on blur, e.g.
 * `{ style: "currency", currency: "USD", maximumFractionDigits: 0 }` → $48,000.
 */
export interface NumberFieldProps extends Omit<AriaNumberFieldProps, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  size?: FieldSize;
  /** Hide the − / + steppers (keyboard stepping still works). */
  hideSteppers?: boolean;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

const stepper =
  "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:bg-surface-primary-hover hover:text-icon-primary data-pressed:bg-surface-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-icon-disabled";

export function NumberField({
  label,
  placeholder,
  hint,
  error,
  success,
  warning,
  size = "md",
  hideSteppers,
  isInvalid,
  className,
  ref,
  ...props
}: NumberFieldProps) {
  return (
    <AriaNumberField {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], !hideSteppers && "gap-0.5 pe-1", success && !error && fieldStyles.success)}>
        <Input ref={ref} placeholder={placeholder} className={cx(fieldStyles.input, "tabular-nums")} />
        {!hideSteppers && (
          <>
            <Button slot="decrement" className={stepper}>
              <RiSubtractLine aria-hidden className="size-4" />
            </Button>
            <Button slot="increment" className={stepper}>
              <RiAddLine aria-hidden className="size-4" />
            </Button>
          </>
        )}
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
    </AriaNumberField>
  );
}
