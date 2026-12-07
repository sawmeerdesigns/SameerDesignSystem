"use client";

import type { ReactNode, Ref } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiSparklingLine } from "@remixicon/react";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Generate (Figma 1380:2). The one control that carries the AI gradient: the hero CTA where AI generation
 * is the primary action. One per view; lesser actions use AI Action Button.
 * Desktop 52 / Mobile 48 tall · px 24 · gap 4 · Radius/Large · AI gradient (gold tone shift) · Shadow/AI/1 ·
 * Body-1 Regular label and sparkle (20px) in Icon/On AI.
 * Hover brightens slightly · Focus = 3px AI/Border ring (inside) · Pressed = 92% opacity ·
 * Disabled = Surface/Disabled, Text/Disabled, no gradient/shadow · Generating swaps the sparkle for Loading Dots + "Generating…".
 * Unslop: no shadow (Figma Shadow/AI/4 read as a glow, especially in dark mode).
 */
export interface GenerateButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  children?: ReactNode;
  isGenerating?: boolean;
  generatingLabel?: string;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

export function GenerateButton({
  children = "Generate",
  isGenerating = false,
  generatingLabel = "Generating…",
  className,
  ...props
}: GenerateButtonProps) {
  return (
    <AriaButton
      {...props}
      isPending={isGenerating}
      className={cx(
        "group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-large bg-ai-accent min-w-40 px-6 text-body-1-regular text-icon-on-ai select-none md:h-13",
        "transition-[filter,opacity] duration-120 ease-standard hover:brightness-105 data-pressed:opacity-92 motion-reduce:transition-none",
        "outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-focus-ring",
        "disabled:cursor-not-allowed disabled:bg-none disabled:bg-surface-disabled disabled:text-text-disabled disabled:shadow-none disabled:brightness-100",
        className,
      )}
    >
      {isGenerating ? <LoadingDots label={null} className="text-icon-on-ai" /> : <RiSparklingLine aria-hidden className="size-5 text-icon-on-ai group-disabled:text-icon-disabled" />}
      {isGenerating ? generatingLabel : children}
    </AriaButton>
  );
}
