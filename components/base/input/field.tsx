"use client";

import type { ReactNode } from "react";
import { Label, Text } from "react-aria-components";
import { RiCheckboxCircleLine, RiErrorWarningFill, RiErrorWarningLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Shared field pattern from Figma "Inputs and Fields" (130:51): Label · Field · Message.
 *   Label   — Text/Secondary · Label-3 Medium (11)
 *   Field   — Surface/Primary + Border/Default · Focus = Border/Focus · Radius/Default (bound on every field symbol; the anatomy text says Radius/Small) · 37 tall
 *   Value   — Text/Primary · Body-2 Regular (14); placeholder Text/Secondary
 *   Message — Helper Text (145:79): Default / Error / Success / Warning · Label-3 Medium.
 *             Warning recolours only the message; Error and Success also swap the field border.
 * Every typed field (Input, Textarea, Search, Combobox, Select, Date Picker) reuses these.
 */

export type FieldSize = "sm" | "md";
export type FieldTone = "default" | "error" | "success" | "warning";

export const fieldStyles = {
  // 4px between field and helper text; the label adds 2px below itself so label → field is 6px.
  root: "group flex w-full flex-col items-start gap-1",
  shell: [
    "flex w-full items-center gap-2 rounded-default border border-border-default bg-surface-primary px-3 text-text-primary",
    "transition-[border-color,box-shadow] duration-120 ease-standard motion-reduce:transition-none",
    "data-hovered:border-border-strong",
    "data-focus-within:border-border-focus data-focus-within:ring-1 data-focus-within:ring-border-focus",
    "data-invalid:border-status-error-border data-invalid:ring-status-error-border",
    "data-disabled:cursor-not-allowed data-disabled:border-border-disabled data-disabled:bg-surface-disabled data-disabled:text-text-disabled",
    // Read-only (playbook: must differ from disabled): no box, quiet fill, full-contrast text, still focusable.
    "in-data-readonly:border-transparent in-data-readonly:bg-surface-secondary in-data-readonly:data-hovered:border-transparent",
  ].join(" "),
  success: "border-status-success-border data-hovered:border-status-success-border data-focus-within:border-status-success-border data-focus-within:ring-status-success-border",
  size: { sm: "h-8", md: "h-9" } satisfies Record<FieldSize, string>,
  input:
    "min-w-0 flex-1 bg-transparent text-body-2-regular text-text-primary outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:text-text-disabled disabled:placeholder:text-text-disabled",
  icon: "size-5 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled",
  popover:
    "min-w-(--trigger-width) overflow-auto rounded-large border border-border-subtle bg-surface-raised p-1 shadow-white-3 outline-none transition-opacity duration-120 ease-standard data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none",
  option: [
    "flex cursor-pointer items-center gap-2 rounded-small px-3 py-2 text-body-2-regular text-text-primary outline-none",
    "data-hovered:bg-surface-raised-hover data-focused:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
    "data-selected:bg-surface-raised-selected data-disabled:cursor-not-allowed data-disabled:text-text-disabled",
    "data-focus-visible:ring-2 data-focus-visible:ring-inset data-focus-visible:ring-focus-ring",
  ].join(" "),
};

export function FieldLabel({ children, isRequired, className }: { children: ReactNode; isRequired?: boolean; className?: string }) {
  return (
    <Label className={cx("mb-0.5 text-label-3-medium text-text-secondary group-data-disabled:text-text-disabled", className)}>
      {children}
      {isRequired && (
        <span aria-hidden className="ms-0.5 text-text-destructive">
          *
        </span>
      )}
    </Label>
  );
}

const toneStyles: Record<FieldTone, { text: string; icon?: typeof RiErrorWarningFill }> = {
  default: { text: "text-text-secondary" },
  error: { text: "text-text-destructive", icon: RiErrorWarningFill },
  success: { text: "text-text-success", icon: RiCheckboxCircleLine },
  warning: { text: "text-text-warning", icon: RiErrorWarningLine },
};

/** Helper Text. Inside a React Aria field it is wired up as the description / error message automatically. */
export function HelperText({ tone = "default", children, className }: { tone?: FieldTone; children: ReactNode; className?: string }) {
  const { text, icon: Icon } = toneStyles[tone];
  return (
    <Text
      slot={tone === "error" ? "errorMessage" : "description"}
      className={cx("flex items-center gap-1 text-label-3-medium", text, className)}
    >
      {Icon && <Icon aria-hidden className="size-3.5 shrink-0" />}
      {children}
    </Text>
  );
}

/** Picks the message to show: error > success > warning > hint. */
export function FieldMessage({ hint, error, success, warning }: { hint?: ReactNode; error?: ReactNode; success?: ReactNode; warning?: ReactNode }) {
  if (error) return <HelperText tone="error">{error}</HelperText>;
  if (success) return <HelperText tone="success">{success}</HelperText>;
  if (warning) return <HelperText tone="warning">{warning}</HelperText>;
  if (hint) return <HelperText>{hint}</HelperText>;
  return null;
}

export interface FieldMessageProps {
  /** Neutral guidance under the field. */
  hint?: ReactNode;
  /** Error message; also marks the field invalid. */
  error?: ReactNode;
  /** Success message; swaps the border to Border/Success. */
  success?: ReactNode;
  /** Caution that does not block submission; only the message is recoloured. */
  warning?: ReactNode;
}
