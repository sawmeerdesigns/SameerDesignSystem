import {
  RiAlertFill,
  RiCheckboxCircleFill,
  RiErrorWarningFill,
  RiInformationLine,
  RiSubtractLine,
} from "@remixicon/react";

import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Status Card: a standing status report (the status is the subject), not a reaction to an event —
 * use Toast/Alert for those. `tone` sets Status Content's icon + label colour; the label always
 * names the status so it is never colour-only.
 */
export type StatusTone = "success" | "error" | "warning" | "info" | "neutral";

const toneStyles: Record<StatusTone, { icon: typeof RiInformationLine; text: string; surface: string }> = {
  success: { icon: RiCheckboxCircleFill, text: "text-status-success-text", surface: "bg-status-success-surface" },
  error: { icon: RiErrorWarningFill, text: "text-status-error-text", surface: "bg-status-error-surface" },
  warning: { icon: RiAlertFill, text: "text-status-warning-text", surface: "bg-status-warning-surface" },
  info: { icon: RiInformationLine, text: "text-status-info-text", surface: "bg-status-info-surface" },
  neutral: { icon: RiSubtractLine, text: "text-text-secondary", surface: "bg-surface-secondary" },
};

export function StatusCard({
  title,
  status,
  tone = "neutral",
  description,
  updatedAt,
  className,
}: {
  title: string;
  /** Status label, e.g. "Operational". */
  status: string;
  tone?: StatusTone;
  description?: string;
  /** Metadata, e.g. "Updated 5 min ago". */
  updatedAt?: string;
  className?: string;
}) {
  const { icon: Icon, text, surface } = toneStyles[tone];
  return (
    <Card className={cx("gap-3", className)}>
      <h3 className="text-label-1-medium text-text-primary">{title}</h3>
      <div className="flex items-center gap-2">
        <span className={cx("flex size-8 shrink-0 items-center justify-center rounded-full", surface, text)}>
          <Icon aria-hidden className="size-5" />
        </span>
        <p className={cx("text-heading-4-semibold", text)}>{status}</p>
      </div>
      {description && <p className="text-body-2-regular text-text-secondary">{description}</p>}
      {updatedAt && <p className="text-caption-1-medium text-text-tertiary">{updatedAt}</p>}
    </Card>
  );
}
