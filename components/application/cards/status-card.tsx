"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import {
  RiAlertLine,
  RiArrowRightLine,
  RiCheckboxCircleFill,
  RiErrorWarningLine,
  RiInformationLine,
} from "@remixicon/react";

import { Card, CardText } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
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
  isLoading,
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
  /** Status still loading: neutral skeleton in the same layout. */
  isLoading?: boolean;
  className?: string;
}) {
  const { icon: Icon, iconColor, title: titleColor } = toneStyles[tone];
  const interactive = href !== undefined || onPress !== undefined;
  if (isLoading) {
    return (
      <Card aria-busy="true" className={cx("gap-3", className)}>
        <span className="sr-only">Loading</span>
        <div className="flex w-full flex-col gap-1">
          <div className="flex w-full items-center gap-1">
            <SkeletonBlock className="m-0.5 size-5 rounded-full" />
            <SkeletonBlock className="h-3 w-40" />
          </div>
          <SkeletonBlock className="my-1 h-3 w-4/5" />
        </div>
        <SkeletonBlock className="my-px h-3 w-24" />
      </Card>
    );
  }
  return (
    <Card tone={tone} href={href} onPress={onPress} isDisabled={isDisabled} className={cx("gap-3", className)}>
      <CardText
        leading={
          <span className="-me-1 flex size-6 shrink-0 items-center justify-center">
            <Icon aria-hidden className={cx("size-5", iconColor)} />
          </span>
        }
        title={title}
        titleClassName={titleColor}
        description={description}
      />
      {(timestamp || interactive) && (
        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-label-3-medium text-text-tertiary">{timestamp}</span>
          {interactive && <RiArrowRightLine aria-hidden className="size-4 shrink-0 text-icon-tertiary rtl:-scale-x-100" />}
        </div>
      )}
    </Card>
  );
}
