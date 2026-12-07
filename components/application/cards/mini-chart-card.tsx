"use client";

import { RiArrowRightLine, RiMore2Line } from "@remixicon/react";
import { Link } from "react-aria-components";

import { BarChart } from "@/components/application/charts/bar-chart";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Card } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";
import { TrendBadge } from "./trend-badge";

/**
 * Chart Card v1 (Figma 1518:3701), rebuilt on the Chart Card v2 patterns: compact KPI card, a headline number
 * over a mini Bar Chart (Highlight Last). v2 padding (16 / 24 from md), Label-1 title, Heading-2 value with the
 * v2 Trend Badge pill, Label-3 Text/Tertiary comparison, more_vert menu at the end, and v2's "See details" footer
 * link when `href` is set. `onPress` makes the whole card pressable instead (Focus = Border/Focus ring).
 * Disabled = 50%. The menu sits outside the card's press target so nothing is nested.
 */
export function MiniChartCard({
  title,
  value,
  trend,
  trendTone = "success",
  compareText,
  data,
  href,
  onPress,
  onMenuPress,
  isDisabled,
  isLoading,
  className,
}: {
  title: string;
  value: string;
  /** Trend value, e.g. "18%". */
  trend?: string;
  trendTone?: "success" | "error";
  /** e.g. "vs last month". */
  compareText?: string;
  /** Bar values, oldest first; the last bar is highlighted. Defaults to Figma's sample. */
  data?: number[];
  href?: string;
  onPress?: () => void;
  onMenuPress?: () => void;
  isDisabled?: boolean;
  /** Data still loading: title, value, comparison and bar skeletons in the same layout. */
  isLoading?: boolean;
  className?: string;
}) {
  const pressable = onPress !== undefined;
  if (isLoading) {
    return (
      <Card aria-busy="true" className={cx("gap-0 overflow-hidden p-0", className)}>
        <span className="sr-only">Loading {title}</span>
        <div className="flex w-full flex-col gap-4 p-4 md:p-6">
          <div className="flex flex-col gap-1">
            <SkeletonBlock className="my-1 h-3 w-24" />
            <SkeletonBlock className="h-7 w-32" />
            {compareText && <SkeletonBlock className="my-px h-3 w-20" />}
          </div>
          <div className="flex h-14.5 w-full items-end justify-center gap-1">
            {/* Fixed illustrative heights: BarChart draws six bars by default. */}
            {["h-6", "h-10", "h-8", "h-12", "h-9", "h-14.5"].map((h) => (
              <SkeletonBlock key={h} className={cx("w-4 rounded-sm", h)} />
            ))}
          </div>
        </div>
      </Card>
    );
  }
  return (
    <div className={cx("relative", className)}>
      <Card
        {...(pressable ? { onPress } : {})}
        isDisabled={isDisabled}
        className="w-full gap-0 overflow-hidden p-0 data-hovered:border-border-subtle data-hovered:bg-surface-raised"
      >
        <div className="flex w-full flex-col gap-4 p-4 md:p-6">
          <div className={cx("flex min-w-0 flex-col gap-1", onMenuPress && "pe-8")}>
            <h3 className="truncate text-label-1-medium text-text-primary">{title}</h3>
            <p className="flex items-center gap-2">
              <span className="text-heading-2-semibold text-text-primary tabular-nums">{value}</span>
              {trend && <TrendBadge tone={trendTone}>{trend}</TrendBadge>}
            </p>
            {compareText && <p className="text-label-3-medium text-text-tertiary">{compareText}</p>}
          </div>
          <div className="flex w-full justify-center">
            <BarChart data={data} highlightLast label={title} />
          </div>
        </div>
        {href !== undefined && (
          <div className="flex w-full justify-center border-t border-border-default px-4 py-3 md:px-6">
            <Link
              href={href}
              isDisabled={isDisabled}
              className="inline-flex items-center gap-1 rounded-small text-body-2-regular text-text-brand outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
            >
              See details
              <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>
        )}
      </Card>
      {onMenuPress && (
        <IconButton
          icon={RiMore2Line}
          label={`More options for ${title}`}
          variant="ghost"
          size="sm"
          isDisabled={isDisabled}
          onPress={onMenuPress}
          className="absolute end-4 top-4 md:end-6 md:top-6"
        />
      )}
    </div>
  );
}
