import { RiArrowRightDownLine, RiArrowRightLine, RiArrowRightUpLine } from "@remixicon/react";

import { cx } from "@/utils/cx";

/** Metric trend tone (Figma "Metric Content" Tone). Never colour-only: the arrow carries direction. */
export type TrendTone = "success" | "error" | "neutral";

const styles: Record<TrendTone, { pill: string; icon: typeof RiArrowRightUpLine; label: string }> = {
  success: { pill: "bg-status-success-surface text-status-success-text", icon: RiArrowRightUpLine, label: "Up" },
  error: { pill: "bg-status-error-surface text-status-error-text", icon: RiArrowRightDownLine, label: "Down" },
  neutral: { pill: "bg-surface-secondary text-text-secondary", icon: RiArrowRightLine, label: "Flat" },
};

/** Trend Badge from Chart Card v2: pill, 12px trending icon, label-2 value. */
export function TrendBadge({ tone = "success", children, className }: { tone?: TrendTone; children: string; className?: string }) {
  const { pill, icon: Icon, label } = styles[tone];
  return (
    <span className={cx("inline-flex shrink-0 items-center gap-1.5 rounded-full px-1.5 py-1 text-label-2-medium tabular-nums", pill, className)}>
      <Icon aria-hidden className="size-3" />
      <span className="sr-only">{label} </span>
      {children}
    </span>
  );
}
