"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowRightDownLine, RiArrowRightLine, RiArrowRightUpLine } from "@remixicon/react";

import { Sparkline, type SparklineTone } from "@/components/application/charts/sparkline";
import { Card } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";
import type { TrendTone } from "./trend-badge";

/**
 * Metric Content tone (Figma 1576:5593). Pick it from what the change means, not its direction:
 * success = good movement, error = bad movement, neutral = flat. Tone drives the trend colour and sparkline;
 * the optional icon tile stays neutral (Figma tints it by tone).
 */
const toneStyles: Record<
  TrendTone,
  { tile: string; trend: string; trendIcon: RemixiconComponentType; spark: SparklineTone; label: string }
> = {
  success: {
    tile: "bg-surface-icon text-icon-secondary",
    trend: "text-status-success-text",
    trendIcon: RiArrowRightUpLine,
    spark: "positive",
    label: "Up",
  },
  error: {
    tile: "bg-surface-icon text-icon-secondary",
    trend: "text-status-error-text",
    trendIcon: RiArrowRightDownLine,
    spark: "negative",
    label: "Down",
  },
  neutral: {
    tile: "bg-surface-icon text-icon-secondary",
    trend: "text-text-tertiary",
    trendIcon: RiArrowRightLine,
    spark: "neutral",
    label: "Flat",
  },
};

/**
 * Metric Card (Figma 1576:5779): a number. Label, heading-2 value, trend row (icon, value, comparison).
 * The 36px icon tile (`icon`) and 72 × 24 Sparkline (`sparkline`) are opt-in and off by default. Pass `href`/`onPress` to make the whole card a link to the detailed report.
 */
export function MetricCard({
  label,
  value,
  icon,
  tone = "success",
  trend,
  compareText,
  sparkline,
  href,
  onPress,
  isDisabled,
  isLoading,
  className,
}: {
  label: string;
  value: string;
  /** Icon Tile glyph; omit to hide the tile. */
  icon?: RemixiconComponentType;
  tone?: TrendTone;
  /** Trend value, e.g. "12%". */
  trend?: string;
  /** Comparison context, e.g. "vs last 7 days". */
  compareText?: string;
  /** Sparkline points; `true` draws the tone's illustrative shape; omit to hide. */
  sparkline?: number[] | true;
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  /** Value still loading: label, value and trend skeletons in the same layout. */
  isLoading?: boolean;
  className?: string;
}) {
  const s = toneStyles[tone];
  const TrendIcon = s.trendIcon;
  const Icon = icon;
  if (isLoading) {
    return (
      <Card aria-busy="true" className={cx("gap-3", className)}>
        <span className="sr-only">Loading {label}</span>
        <div className="flex w-full flex-col gap-1">
          <div className="flex w-full items-center justify-between gap-2">
            <SkeletonBlock className="my-0.5 h-3 w-24" />
            {Icon && <SkeletonBlock className="size-9 shrink-0 rounded-full" />}
          </div>
          <SkeletonBlock className="h-7 w-32" />
        </div>
        <div className="flex w-full items-center justify-between gap-1">
          <SkeletonBlock className="my-0.5 h-3 w-28" />
          {sparkline && <SkeletonBlock className="h-6 w-18 shrink-0" />}
        </div>
      </Card>
    );
  }
  return (
    <Card href={href} onPress={onPress} isDisabled={isDisabled} className={cx("gap-3", className)}>
      <div className="flex w-full flex-col gap-1">
        <div className="flex w-full items-center justify-between gap-2">
          <p className="truncate text-label-2-medium text-text-secondary">{label}</p>
          {Icon && (
            <span className={cx("flex size-9 shrink-0 items-center justify-center rounded-full", s.tile)}>
              <Icon aria-hidden className="size-4.5" />
            </span>
          )}
        </div>
        <p className="text-heading-2-semibold text-text-primary">{value}</p>
      </div>
      {(trend || compareText || sparkline) && (
        <div className="flex w-full items-center justify-between gap-1">
          <div className="flex min-w-0 items-center gap-0.5">
            {trend && (
              <>
                <TrendIcon aria-hidden className={cx("size-4 shrink-0", s.trend)} />
                <span className="sr-only">{s.label} </span>
                <span className={cx("text-label-2-medium", s.trend)}>{trend}</span>
              </>
            )}
            {compareText && <span className="ms-1 truncate text-label-3-medium text-text-tertiary">{compareText}</span>}
          </div>
          {sparkline && <Sparkline tone={s.spark} data={sparkline === true ? undefined : sparkline} width={72} height={24} />}
        </div>
      )}
    </Card>
  );
}
