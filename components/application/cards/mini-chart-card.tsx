"use client";

import { RiArrowRightDownLine, RiArrowRightUpLine, RiMore2Line } from "@remixicon/react";

import { BarChart } from "@/components/application/charts/bar-chart";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Figma: Chart Card v1 (1518:3701): compact KPI card, a headline number over a mini Bar Chart
 * (Highlight Last). Header: Label-1 title, Heading-3 value + trend chip (14px trending icon, Label-3
 * status text), Label-3 Text/Tertiary comparison; more_vert menu at the end. Card: Radius/Large, XL padding,
 * LG gap. Pass `href` / `onPress` to make it pressable: Hover = Default (no change), Focus = Border/Focus
 * ring, Disabled = 50%. The menu sits outside the link so it is not nested.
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
  className?: string;
}) {
  const pressable = href !== undefined || onPress !== undefined;
  const TrendIcon = trendTone === "success" ? RiArrowRightUpLine : RiArrowRightDownLine;
  return (
    <div className={cx("relative", className)}>
      <Card
        {...(pressable ? { href, onPress } : {})}
        isDisabled={isDisabled}
        className="w-full gap-3 data-hovered:border-border-subtle data-hovered:bg-surface-raised"
      >
        <div className={cx("flex min-w-0 flex-col gap-0.5", onMenuPress && "pe-8")}>
          <h3 className="truncate text-label-1-medium text-text-primary">{title}</h3>
          <p className="flex items-center gap-1">
            <span className="text-heading-3-semibold text-text-primary tabular-nums">{value}</span>
            {trend && (
              <span
                className={cx(
                  "inline-flex items-center gap-0.5 text-label-3-medium tabular-nums",
                  trendTone === "success" ? "text-status-success-text" : "text-status-error-text",
                )}
              >
                <TrendIcon aria-hidden className="size-3.5" />
                <span className="sr-only">{trendTone === "success" ? "Up" : "Down"} </span>
                {trend}
              </span>
            )}
          </p>
          {compareText && <p className="text-label-3-medium text-text-tertiary">{compareText}</p>}
        </div>
        <div className="flex w-full justify-center pt-1">
          <BarChart data={data} highlightLast label={title} />
        </div>
      </Card>
      {onMenuPress && (
        <IconButton
          icon={RiMore2Line}
          label={`More options for ${title}`}
          variant="ghost"
          size="sm"
          isDisabled={isDisabled}
          onPress={onMenuPress}
          className="absolute end-4 top-4"
        />
      )}
    </div>
  );
}
