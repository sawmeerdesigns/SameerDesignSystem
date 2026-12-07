"use client";

import { useState, type ReactNode, type Ref } from "react";
import { Button as AriaButton, Group, Input as AriaInput, TextField, type TextFieldProps } from "react-aria-components";
import { RiEyeLine, RiEyeOffLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import type { IconComponent } from "@/components/base/buttons/button";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "./field";

/**
 * Figma: Inputs and Fields → Text Input (130:115). States: Default · Focus · Disabled · Error · Success.
 * `type="password"` adds the Show / Hide toggle (eye shows while hidden, eye-off once revealed).
 */
export interface InputProps extends Omit<TextFieldProps, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  /** Custom element in the leading slot (e.g. a country code select). */
  leadingAddon?: ReactNode;
  size?: FieldSize;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  placeholder,
  hint,
  error,
  success,
  warning,
  leadingIcon: Leading,
  trailingIcon: Trailing,
  leadingAddon,
  size = "md",
  type,
  isInvalid,
  className,
  ref,
  ...props
}: InputProps) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";

  return (
    <TextField
      {...props}
      type={isPassword && revealed ? "text" : type}
      isInvalid={isInvalid || !!error}
      className={cx(fieldStyles.root, className)}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], success && !error && fieldStyles.success)}>
        {leadingAddon}
        {Leading && <Leading aria-hidden className={fieldStyles.icon} />}
        <AriaInput ref={ref} placeholder={placeholder} className={fieldStyles.input} />
        {isPassword ? (
          <AriaButton
            aria-label={revealed ? "Hide password" : "Show password"}
            onPress={() => setRevealed((r) => !r)}
            isDisabled={props.isDisabled}
            className="-me-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:text-icon-primary focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled"
          >
            {revealed ? <RiEyeOffLine aria-hidden className="size-5" /> : <RiEyeLine aria-hidden className="size-5" />}
          </AriaButton>
        ) : (
          Trailing && <Trailing aria-hidden className={fieldStyles.icon} />
        )}
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
    </TextField>
  );
}
