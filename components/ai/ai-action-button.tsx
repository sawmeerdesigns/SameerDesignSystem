"use client";

import type { ReactNode, Ref } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiFileList3Line, RiBrainLine, RiQuillPenLine, RiSparklingLine } from "@remixicon/react";
import type { IconComponent } from "@/components/base/buttons/button";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx, sortCx } from "@/utils/cx";

/**
 * AI Action Button (Figma 1372:285). A quick AI shortcut (Ask AI, Summarize, Rewrite) marked as AI powered
 * with the flat AI tokens; never the gradient (that is Generate only).
 *   Filled  AI/Surface/Mid + AI/Border · hover AI/Surface/Start · pressed AI/Surface/End
 *   Outline 1.5px AI/Border · hover AI/Surface/Mid · pressed AI/Surface/Start
 *   Ghost   text only · hover AI/Surface/Mid · pressed AI/Surface/Start
 *   S 32 (icon 16, Label-2) · M 40 (icon 18, Label-1) · L 48 (icon 20, Body-1) · Radius/Default
 *   Loading swaps the sparkle for Loading Dots; Disabled = Surface/Disabled + Text/Disabled.
 */

export type AiActionButtonAppearance = "filled" | "outline" | "ghost";
export type AiActionButtonSize = "sm" | "md" | "lg";

const styles = sortCx({
  base: [
    "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-default text-ai-text select-none",
    "transition-colors duration-120 ease-standard motion-reduce:transition-none",
    "outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
    "disabled:cursor-not-allowed disabled:text-text-disabled",
  ].join(" "),
  size: {
    sm: "h-8 gap-0.5 px-2 text-label-2-medium",
    md: "h-10 gap-1 px-3 text-label-1-medium",
    lg: "h-12 gap-1 px-4 text-body-1-regular",
  },
  iconOnly: { sm: "w-8 px-0", md: "w-10 px-0", lg: "w-12 px-0" },
  icon: { sm: "size-4", md: "size-4.5", lg: "size-5" },
  appearance: {
    filled:
      "border border-ai-border bg-ai-surface-mid hover:bg-ai-surface-start data-pressed:bg-ai-surface-end disabled:bg-surface-disabled",
    outline:
      "border-[1.5px] border-ai-border hover:bg-ai-surface-mid data-pressed:bg-ai-surface-start disabled:border-border-disabled disabled:bg-transparent",
    ghost: "hover:bg-ai-surface-mid data-pressed:bg-ai-surface-start disabled:bg-transparent",
  },
});

export interface AiActionButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  appearance?: AiActionButtonAppearance;
  size?: AiActionButtonSize;
  /** Leading glyph; the sparkle by default. */
  icon?: IconComponent;
  trailingIcon?: IconComponent;
  /** Visible label. With `iconOnly` it becomes the accessible name. */
  children: ReactNode;
  iconOnly?: boolean;
  isLoading?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

export function AiActionButton({
  appearance = "filled",
  size = "sm",
  icon: Icon = RiSparklingLine,
  trailingIcon: Trailing,
  children,
  iconOnly,
  isLoading = false,
  className,
  ...props
}: AiActionButtonProps) {
  const iconClass = cx("shrink-0 text-ai-icon group-disabled:text-icon-disabled", styles.icon[size]);
  return (
    <AriaButton
      {...props}
      isPending={isLoading}
      aria-label={iconOnly && typeof children === "string" ? children : props["aria-label"]}
      className={cx("group", styles.base, styles.size[size], styles.appearance[appearance], iconOnly && styles.iconOnly[size], className)}
    >
      {isLoading ? <LoadingDots label={null} className="text-ai-icon" /> : <Icon aria-hidden className={iconClass} />}
      {!iconOnly && children}
      {Trailing && !iconOnly && <Trailing aria-hidden className={cx(iconClass, "size-4")} />}
    </AriaButton>
  );
}

/**
 * AI Actions (Figma 1408:2) — a catalog of AI Action Button configurations, not components.
 *   const a = aiActions.summarize; <AiActionButton icon={a.icon}>{a.label}</AiActionButton>
 */
export const aiActions = {
  summarize: { icon: RiFileList3Line, label: "Summarize", description: "Condense a long answer, document or thread into key points" },
  explain: { icon: RiBrainLine, label: "Explain", description: "Clarify a term, record or decision in plain language" },
  improve: { icon: RiQuillPenLine, label: "Improve", description: "Refine the tone, clarity or structure of a draft" },
} satisfies Record<string, { icon: IconComponent; label: string; description: string }>;

export type AiActionKey = keyof typeof aiActions;
