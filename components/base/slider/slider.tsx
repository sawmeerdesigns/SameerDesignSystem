"use client";

import type { ReactNode } from "react";
import { Slider as AriaSlider, SliderOutput, SliderThumb, SliderTrack, type SliderProps as AriaSliderProps } from "react-aria-components";
import { cx } from "@/utils/cx";
import { FieldLabel } from "@/components/base/input/field";

/**
 * Figma: Slider (795:2), set 795:28 — State = Enabled / Hover / Focus / Pressed / Disabled. 28px tall.
 * Track 4px Border/Subtle · fill Action/Primary from start to handle · 20px handle Action/Primary + 2px Border/Strong.
 * Hover → Action/Primary/Hover, Pressed (dragging) → Action/Primary/Pressed on fill + handle.
 * Focus → 28px Border/Focus ring (2px, 2px gap). Disabled → 40% opacity. Radius/Full throughout.
 * Single value or range (pass an array value for two thumbs). Label + value row is a code extra: label muted (FieldLabel, Label-3 Text/Secondary), value strong (Label-2 Text/Primary).
 */
export interface SliderProps<T extends number | number[]> extends Omit<AriaSliderProps<T>, "className" | "children"> {
  label?: ReactNode;
  /** Hide the numeric output next to the label. */
  hideValue?: boolean;
  className?: string;
}

export function Slider<T extends number | number[]>({ label, hideValue, className, ...props }: SliderProps<T>) {
  return (
    <AriaSlider {...props} className={cx("group flex w-full flex-col gap-2 data-disabled:opacity-40", className)}>
      {(label || !hideValue) && (
        <div className="flex items-center justify-between gap-2">
          {label && <FieldLabel className="mb-0">{label}</FieldLabel>}
          {!hideValue && <SliderOutput className="ms-auto text-label-2-medium text-text-primary tabular-nums" />}
        </div>
      )}
      <SliderTrack className="group/track relative flex h-7 w-full items-center">
        {({ state }) => {
          const range = state.values.length > 1;
          const start = range ? state.getThumbPercent(0) : 0;
          const end = state.getThumbPercent(range ? 1 : 0);
          return (
            <>
              <span className="absolute h-1 w-full rounded-full bg-border-subtle" />
              <span
                className={cx(
                  "absolute h-1 rounded-full bg-action-primary",
                  "group-data-hovered/track:bg-action-primary-hover",
                  state.isThumbDragging(0) || (range && state.isThumbDragging(1)) ? "bg-action-primary-pressed group-data-hovered/track:bg-action-primary-pressed" : "",
                )}
                style={{ insetInlineStart: `${start * 100}%`, width: `${(end - start) * 100}%` }}
              />
              {state.values.map((_, i) => (
                <SliderThumb
                  key={i}
                  index={i}
                  className={cx(
                    "top-1/2 size-5 cursor-grab rounded-full border-2 border-border-strong bg-action-primary",
                    "transition-colors duration-120 ease-standard motion-reduce:transition-none",
                    "group-data-hovered/track:bg-action-primary-hover data-hovered:bg-action-primary-hover",
                    "data-dragging:cursor-grabbing data-dragging:bg-action-primary-pressed group-data-hovered/track:data-dragging:bg-action-primary-pressed",
                    "outline-2 outline-offset-2 outline-border-focus outline-none data-focus-visible:outline-solid",
                    "data-disabled:cursor-not-allowed",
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
