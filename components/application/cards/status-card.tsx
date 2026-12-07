"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import {
  RiAlertLine,
  RiArrowRightLine,
  RiCheckboxCircleFill,
  RiErrorWarningLine,
  RiInformationLine,
} from "@remixicon/react";

import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Status Card (Figma 1589:5934 / Status Content 1588:5851): a standing status report — the status is the subject,
 * not a reaction to an event (use Toast/Alert for those). Tone tints the whole surface, border, shadow, icon and
 * title together; the title always names the status so it is never colour-only.
 */
export type StatusTone = "success" | "error" | "warning" | "info" | "neutral";

const toneStyles: Record<StatusTone, { icon: RemixiconComponentType; iconColor: string; title: string }> = {
  success: { icon: RiCheckboxCircleFill, iconColor: "text-status-success-icon", title: "text-status-success-text" },
  error: { icon: RiErrorWarningLine, iconColor: "text-status-error-icon", title: "text-status-error-text" },
  warning: { icon: RiAlertLine, iconColor: "text-status-warning-icon", title: "text-status-warning-text" },
  info: { icon: RiInformationLine, iconColor: "text-status-info-icon", title: "text-status-info-text" },
  neutral: { icon: RiInformationLine, iconColor: "text-icon-primary", title: "text-text-primary" },
};

export function StatusCard({
  title,
  description,
  timestamp,
  tone = "neutral",
  href,
  onPress,
  isDisabled,
  className,
}: {
  /** Status headline, e.g. "All systems operational". */
  title: string;
  description?: string;
  /** Footer metadata, e.g. "Updated 12 min ago". */
  timestamp?: string;
  tone?: StatusTone;
  /** Makes the whole card a link to the status detail; shows the footer arrow. */
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  const { icon: Icon, iconColor, title: titleColor } = toneStyles[tone];
  const interactive = href !== undefined || onPress !== undefined;
  return (
    <Card tone={tone} href={href} onPress={onPress} isDisabled={isDisabled} className={cx("gap-2", className)}>
      <div className="flex w-full items-center gap-1">
        <span className="flex size-6 shrink-0 items-center justify-center">
          <Icon aria-hidden className={cx("size-5", iconColor)} />
        </span>
        <h3 className={cx("min-w-0 flex-1 text-label-1-medium", titleColor)}>{title}</h3>
      </div>
      {description && <p className="w-full text-body-2-regular text-text-secondary">{description}</p>}
      {(timestamp || interactive) && (
        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-label-3-medium text-text-tertiary tabular-nums">{timestamp}</span>
          {interactive && <RiArrowRightLine aria-hidden className="size-4 shrink-0 text-icon-tertiary rtl:-scale-x-100" />}
        </div>
      )}
    </Card>
  );
}
