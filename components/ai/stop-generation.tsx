"use client";

import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiStopFill } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Stop Generation (Figma 1365:24484). Halts an in-progress answer on a Neutral Filled treatment
 * (a firm neutral action, never the AI gradient). Render it only while generating; `isDisabled` greys it out
 * (Action/Neutral/Disabled, Text/Disabled) for the moment a stop is already in flight.
 *   iconOnly — 36 circle that replaces Send in the Prompt Input.
 *   label    — 32 pill used near a streaming answer.
 * Pair with a "Press Esc to stop" hint in the surrounding surface.
 */
export interface StopGenerationButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  iconOnly?: boolean;
  label?: string;
  className?: string;
}

export function StopGenerationButton({ iconOnly = false, label = "Stop", className, ...props }: StopGenerationButtonProps) {
  return (
    <AriaButton
      {...props}
      aria-label={iconOnly ? "Stop generating" : undefined}
      className={cx(
        "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-action-neutral text-label-1-medium text-text-button-neutral",
        "transition-colors duration-120 ease-standard hover:bg-action-neutral-hover data-pressed:bg-action-neutral-pressed motion-reduce:transition-none",
        "outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
        "disabled:cursor-not-allowed disabled:bg-action-neutral-disabled disabled:text-text-disabled",
        iconOnly ? "size-9" : "h-8 px-3",
        className,
      )}
    >
      <RiStopFill aria-hidden className="size-3.5 text-icon-button-neutral group-disabled:text-icon-disabled" />
      {!iconOnly && label}
    </AriaButton>
  );
}
