"use client";

import { Button } from "react-aria-components";
import {
  RiBuildingLine,
  RiCalendarLine,
  RiCheckboxCircleLine,
  RiCloseLine,
  RiMailLine,
  RiPriceTag3Line,
  RiUserLine,
} from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Context Chip (Prompt Input part, Figma 1275:57). A CRM record attached as context to a prompt.
 * Types: Deal · Contact · Company · Task · Email · Meeting · Overflow (+N).
 * Editable (30 tall, remove X) inside the composer; Read only (26) inside a sent User Message.
 * Surface/Secondary · Border/Subtle · Radius/Small · Label-2 Medium.
 */
export type ContextChipType = "deal" | "contact" | "company" | "task" | "email" | "meeting";

const icons = {
  deal: RiPriceTag3Line,
  contact: RiUserLine,
  company: RiBuildingLine,
  task: RiCheckboxCircleLine,
  email: RiMailLine,
  meeting: RiCalendarLine,
} as const;

export interface ContextChipProps {
  type: ContextChipType | "overflow";
  /** Record name, or for overflow the hidden count. */
  label: string | number;
  /** Shows the remove control (Editable mode). */
  onRemove?: () => void;
  isDisabled?: boolean;
  className?: string;
}

export function ContextChip({ type, label, onRemove, isDisabled, className }: ContextChipProps) {
  const Icon = type === "overflow" ? null : icons[type];
  const text = type === "overflow" ? `+${label} more` : label;
  return (
    <span
      className={cx(
        "inline-flex max-w-50 items-center gap-1 rounded-small border border-border-subtle bg-surface-secondary text-label-2-medium text-text-primary",
        onRemove ? "h-7.5 ps-2 pe-1" : "h-6.5 px-2",
        isDisabled && "border-border-disabled text-text-disabled",
        className,
      )}
    >
      {Icon && <Icon aria-hidden className={cx("size-3.5 shrink-0", isDisabled ? "text-icon-disabled" : "text-icon-secondary")} />}
      <span className="truncate">{text}</span>
      {onRemove && (
        <Button
          aria-label={`Remove ${text}`}
          onPress={onRemove}
          isDisabled={isDisabled}
          className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-icon-secondary outline-none hover:bg-surface-secondary-hover hover:text-icon-primary data-pressed:bg-surface-secondary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-icon-disabled"
        >
          <RiCloseLine aria-hidden className="size-3.5" />
        </Button>
      )}
    </span>
  );
}
