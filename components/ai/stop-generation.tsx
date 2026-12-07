"use client";

import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiStopFill } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Stop Generation (Figma 1365:24484). Halts an in-progress answer on a Neutral Filled treatment
 * (a firm neutral action, never the AI gradient). No disabled state: render it only while generating.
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-action-neutral text-label-1-medium text-text-button-neutral",
        "transition-colors duration-120 ease-standard hover:bg-action-neutral-hover data-pressed:bg-action-neutral-pressed motion-reduce:transition-none",
        "outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
        iconOnly ? "size-9" : "h-8 px-3",
        className,
      )}
    >
      <RiStopFill aria-hidden className="size-3.5 text-icon-button-neutral" />
      {!iconOnly && label}
    </AriaButton>
  );
}
