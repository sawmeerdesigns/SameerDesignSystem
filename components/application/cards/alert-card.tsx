"use client";

import {
  RiArrowRightLine,
  RiCheckboxCircleFill,
  RiErrorWarningFill,
  RiAlertLine,
  RiInformationLine,
} from "@remixicon/react";
import { Link } from "react-aria-components";

import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Variants by Tone — Alert Style=Card: elevated status card with a next-step link.
 * Use when an alert deserves its own surface; use the Alert banner for inline messages.
 */
export type AlertCardTone = "info" | "success" | "warning" | "error";

const toneStyles: Record<AlertCardTone, { icon: typeof RiInformationLine; text: string; role: "status" | "alert" }> = {
  info: { icon: RiInformationLine, text: "text-status-info-text", role: "status" },
  success: { icon: RiCheckboxCircleFill, text: "text-status-success-text", role: "status" },
  warning: { icon: RiAlertLine, text: "text-status-warning-text", role: "status" },
  error: { icon: RiErrorWarningFill, text: "text-status-error-text", role: "alert" },
};

export function AlertCard({
  tone = "info",
  title,
  message,
  linkLabel,
  href,
  onLinkPress,
  isLinkDisabled,
  className,
}: {
  tone?: AlertCardTone;
  title: string;
  message: string;
  /** Show Link action; omit to hide. */
  linkLabel?: string;
  href?: string;
  onLinkPress?: () => void;
  /** Disable the link action (e.g. while a retry is already running). */
  isLinkDisabled?: boolean;
  className?: string;
}) {
  const { icon: Icon, text, role } = toneStyles[tone];
  return (
    <Card tone={tone} role={role} className={cx("gap-3 p-3", className)}>
      {/* Header and body read as one group (4px); the next-step link sits apart (12px). */}
      <div className="flex w-full flex-col gap-1">
        <div className="flex w-full items-center gap-1">
          <Icon aria-hidden className={cx("size-5 shrink-0", text)} />
          <p className={cx("min-w-0 flex-1 text-label-1-medium", text)}>{title}</p>
        </div>
        <p className="text-body-2-regular text-text-secondary">{message}</p>
      </div>
      {linkLabel && (
        <Link
          href={href}
          onPress={onLinkPress}
          isDisabled={isLinkDisabled}
          className={cx(
            "inline-flex w-fit cursor-pointer items-center gap-0.5 rounded-small text-label-2-medium outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2",
            isLinkDisabled ? "cursor-not-allowed text-text-disabled no-underline" : text,
          )}
        >
          {linkLabel}
          <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
        </Link>
      )}
    </Card>
  );
}
