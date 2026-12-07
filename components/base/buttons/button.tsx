"use client";

import type { ComponentType, ReactNode, Ref } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { Spinner } from "@/components/base/spinner/spinner";
import { cx, sortCx } from "@/utils/cx";
import { directionalIconClass } from "@/utils/directional-icon";

/**
 * Figma: Buttons (110:38) → Button (91:78).
 * Tone × Appearance → variant:
 *   primary     = Brand Filled    (Action/Primary, Text/Button/Primary)
 *   secondary   = Neutral Outline (Border/Strong, Text/Primary)
 *   tertiary    = Brand Outline   (Border/Selected, Text/Brand)
 *   neutral     = Neutral Filled  (Action/Neutral, Text/Button/Neutral)
 *   ghost       = Neutral Ghost   (Text/Secondary)
 *   destructive = Action/Destructive (token set exists; not drawn on the Buttons page)
 *   link        = Link (105:62): Text/Brand, Body-2 Regular, underline on hover
 * Size: Small 24 (px 12, gap 2, icon 16, Label-2) · Medium 36 (px 16, gap 4, icon 20, Label-1)
 *       · Large 44 (px 24, gap 4, icon 20, Label-1). Radius/Default on all.
 * Hover / Pressed / Disabled resolve through the matching state tokens; Focus = 2px Border/Focus ring outside.
 */

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "neutral" | "ghost" | "destructive" | "link";
export type ButtonSize = "sm" | "md" | "lg";

export type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export const buttonStyles = sortCx({
  base: [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-default border border-transparent select-none",
    // Press feedback (playbook motion rule): colours plus a 0.97 press scale, 120ms; off under reduced motion.
    "transition-[color,background-color,border-color,transform] duration-120 ease-standard motion-reduce:transition-none",
    "motion-safe:data-pressed:scale-[0.97] disabled:scale-100",
    "outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
    "disabled:cursor-not-allowed",
  ].join(" "),
  size: {
    sm: "h-6 gap-0.5 px-3 text-label-2-medium",
    md: "h-9 gap-1 px-4 text-label-1-medium",
    lg: "h-11 gap-1 px-6 text-label-1-medium",
  },
  iconOnly: { sm: "size-6 p-0", md: "size-9 p-0", lg: "size-11 p-0" },
  // Optical padding: the side carrying an icon (or spinner) looks heavier, so it gets one step less padding.
  leadingPad: { sm: "ps-2.5", md: "ps-3", lg: "ps-5" },
  trailingPad: { sm: "pe-2.5", md: "pe-3", lg: "pe-5" },
  icon: { sm: "size-4 shrink-0", md: "size-5 shrink-0", lg: "size-5 shrink-0" },
  variant: {
    primary:
      "bg-action-primary text-text-button-primary hover:bg-action-primary-hover data-pressed:bg-action-primary-pressed disabled:bg-action-primary-disabled disabled:text-text-disabled",
    secondary:
      "border-border-strong bg-transparent text-text-primary hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed disabled:border-border-disabled disabled:bg-transparent disabled:text-text-disabled",
    tertiary:
      "border-border-selected bg-transparent text-text-brand hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed disabled:border-border-disabled disabled:bg-transparent disabled:text-text-disabled",
    neutral:
      "bg-action-neutral text-text-button-neutral hover:bg-action-neutral-hover data-pressed:bg-action-neutral-pressed disabled:bg-action-neutral-disabled disabled:text-text-disabled",
    ghost:
      "bg-transparent text-text-secondary hover:bg-surface-primary-hover hover:text-text-primary data-pressed:bg-surface-primary-pressed disabled:bg-transparent disabled:text-text-disabled",
    destructive:
      "bg-action-destructive text-text-button-destructive hover:bg-action-destructive-hover data-pressed:bg-action-destructive-pressed disabled:bg-action-destructive-disabled disabled:text-text-disabled focus-visible:ring-focus-destructive",
    link: "h-auto rounded-small motion-safe:data-pressed:scale-100 border-0 bg-transparent px-0 text-body-2-regular text-text-brand underline-offset-2 hover:underline disabled:text-text-disabled disabled:no-underline",
  },
});

export interface ButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  /** Shows a spinner in place of the leading icon and blocks presses. */
  isLoading?: boolean;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = "primary",
  size = "md",
  leadingIcon: Leading,
  trailingIcon: Trailing,
  isLoading = false,
  isDisabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const iconClass = buttonStyles.icon[size];
  const optical = variant !== "link" && children != null;
  return (
    <AriaButton
      {...props}
      isDisabled={isDisabled}
      isPending={isLoading}
      className={cx(
        buttonStyles.base,
        buttonStyles.size[size],
        buttonStyles.variant[variant],
        optical && (isLoading || Leading) && buttonStyles.leadingPad[size],
        optical && Trailing && buttonStyles.trailingPad[size],
        className,
      )}
    >
      {isLoading ? (
        <Spinner label={null} className={cx(iconClass, "text-current")} />
      ) : (
        Leading && <Leading aria-hidden className={cx(iconClass, directionalIconClass(Leading))} />
      )}
      {children}
      {Trailing && <Trailing aria-hidden className={cx(iconClass, directionalIconClass(Trailing))} />}
    </AriaButton>
  );
}
