"use client";

import { ProgressBar as AriaProgressBar } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Progress (Figma 680:2). Determinate loading: known, measurable completion 0–100.
 * Track 8px Surface/Raised + 1px Border/Default, Radius/Full; fill Action/Primary over the border; optional Label-2 Medium percentage
 * (Text/Primary) 8px after the track. Unknown duration → Spinner; inline waits → LoadingDots.
 *
 *   <Progress value={60} aria-label="Uploading contacts.csv" />
 */

export interface ProgressProps {
  value: number;
  minValue?: number;
  maxValue?: number;
  /** Show the percentage label. Default true. */
  showLabel?: boolean;
  /** Accessible name (required unless the surrounding UI labels it via aria-labelledby). */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export function Progress({ value, minValue = 0, maxValue = 100, showLabel = true, className, ...aria }: ProgressProps) {
  return (
    <AriaProgressBar {...aria} value={value} minValue={minValue} maxValue={maxValue} className={cx("flex w-full items-center gap-2", className)}>
      {({ percentage = 0, valueText }) => (
        <>
          <div className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-full border border-border-default bg-surface-raised">
            {/* Figma offsets the fill -1px so it covers the track border; width is a share of the outer track. */}
            <div
              className="absolute -start-px -top-px h-2 rounded-full bg-action-primary transition-[width] duration-200 ease-standard"
              style={{ width: `calc((100% + 2px) * ${percentage / 100})` }}
            />
          </div>
          {showLabel && <span className="shrink-0 text-label-2-medium text-text-primary tabular-nums">{valueText}</span>}
        </>
      )}
    </AriaProgressBar>
  );
}
