"use client";

import type { ReactNode, Ref } from "react";
import { TextArea, TextField, type TextFieldProps } from "react-aria-components";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps } from "./field";

/** Figma: Inputs and Fields → Textarea (170:34). Same field pattern, 80px tall, vertically resizable. */
export interface TextareaProps extends Omit<TextFieldProps, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  rows?: number;
  className?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({ label, placeholder, hint, error, success, warning, rows = 3, isInvalid, className, ref, ...props }: TextareaProps) {
  return (
    <TextField {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <TextArea
        ref={ref}
        rows={rows}
        placeholder={placeholder}
        className={cx(
          fieldStyles.shell,
          fieldStyles.input,
          "min-h-20 resize-y py-2 outline-none",
          "focus:border-border-focus focus:ring-1 focus:ring-border-focus hover:border-border-strong",
          "aria-invalid:border-status-error-border aria-invalid:ring-status-error-border",
          "disabled:border-border-disabled disabled:bg-surface-disabled",
          success && !error && "border-status-success-border focus:border-status-success-border focus:ring-status-success-border",
        )}
      />
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
    </TextField>
  );
}
