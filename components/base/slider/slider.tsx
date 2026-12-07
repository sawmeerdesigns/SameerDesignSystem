"use client";

import type { ReactNode } from "react";
import { Label, Slider as AriaSlider, SliderOutput, SliderThumb, SliderTrack, type SliderProps as AriaSliderProps } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Figma: Slider (795:2). Single value or range (pass an array value for two thumbs).
 * Track Surface/Tertiary, fill Action/Primary, 20px thumb Surface/Raised with a Border/Selected ring,
 * Border/Focus ring on keyboard focus, value Label-2 Text/Secondary. Disabled → Action/Primary/Disabled fill.
 */
export interface SliderProps<T extends number | number[]> extends Omit<AriaSliderProps<T>, "className" | "children"> {
  label?: ReactNode;
  /** Hide the numeric output next to the label. */
  hideValue?: boolean;
  className?: string;
}

export function Slider<T extends number | number[]>({ label, hideValue, className, ...props }: SliderProps<T>) {
  return (
    <AriaSlider {...props} className={cx("group flex w-full flex-col gap-2", className)}>
      {(label || !hideValue) && (
        <div className="flex items-center justify-between gap-2">
          {label && <Label className="text-label-2-medium text-text-primary group-data-disabled:text-text-disabled">{label}</Label>}
          {!hideValue && <SliderOutput className="text-label-2-medium text-text-secondary tabular-nums" />}
        </div>
      )}
      <SliderTrack className="relative flex h-5 w-full items-center">
        {({ state }) => {
          const range = state.values.length > 1;
          const start = range ? state.getThumbPercent(0) : 0;
          const end = state.getThumbPercent(range ? 1 : 0);
          return (
            <>
              <span className="absolute h-1.5 w-full rounded-full bg-surface-tertiary" />
              <span
                className="absolute h-1.5 rounded-full bg-action-primary group-data-disabled:bg-action-primary-disabled"
                style={{ insetInlineStart: `${start * 100}%`, width: `${(end - start) * 100}%` }}
              />
              {state.values.map((_, i) => (
                <SliderThumb
                  key={i}
                  index={i}
                  className={cx(
                    "top-1/2 size-5 cursor-grab rounded-full border-2 border-border-selected bg-surface-raised shadow-white-1",
                    "transition-[box-shadow] duration-120 motion-reduce:transition-none",
                    "data-dragging:cursor-grabbing data-hovered:bg-surface-raised-hover",
                    "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary",
                    "data-disabled:cursor-not-allowed data-disabled:border-border-disabled",
                  )}
                />
              ))}
            </>
          );
        }}
      </SliderTrack>
    </AriaSlider>
  );
}
