import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { TrendBadge, type TrendTone } from "./trend-badge";

/**
 * Metric Card: one key number with a trend. `tone` (Metric Content Tone) matches the story:
 * success = good movement, error = bad movement, neutral = flat.
 */
export function MetricCard({
  label,
  value,
  trend,
  tone = "success",
  caption,
  className,
}: {
  label: string;
  value: string;
  /** Trend text, e.g. "12%". */
  trend?: string;
  tone?: TrendTone;
  /** Comparison context, e.g. "vs last month". */
  caption?: string;
  className?: string;
}) {
  return (
    <Card className={cx("gap-2", className)}>
      <p className="text-label-2-medium text-text-secondary">{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-heading-1-semibold text-text-primary">{value}</p>
        {trend && <TrendBadge tone={tone}>{trend}</TrendBadge>}
      </div>
      {caption && <p className="text-caption-1-medium text-text-tertiary">{caption}</p>}
    </Card>
  );
}
