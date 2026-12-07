"use client";

import type { ReactNode, Ref } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiSparklingLine } from "@remixicon/react";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Generate (Figma 1380:2). The one control that carries the AI gradient: the hero CTA where AI generation
 * is the primary action. One per view; lesser actions use AI Action Button.
 * 48 tall · Radius/Large · AI gradient · Shadow/AI/4 · label + sparkle fixed white in both modes.
 * Generating swaps the sparkle for Loading Dots and reads "Generating…". Disabled drops the gradient.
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
        // Figma pins the label to white on the gradient in both modes (contrast verified on the deepened ramp).
        "inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-large bg-ai-gradient px-6 text-body-1-medium text-white shadow-ai-4 select-none",
        "transition-[filter,box-shadow] duration-120 ease-standard hover:brightness-110 data-pressed:brightness-90 motion-reduce:transition-none",
        "outline-none focus-visible:ring-2 focus-visible:ring-ai-border focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
        "disabled:cursor-not-allowed disabled:bg-none disabled:bg-surface-disabled disabled:text-text-disabled disabled:shadow-none",
        className,
      )}
    >
      {isGenerating ? <LoadingDots label={null} className="text-current" /> : <RiSparklingLine aria-hidden className="size-5" />}
      {isGenerating ? generatingLabel : children}
    </AriaButton>
  );
}
