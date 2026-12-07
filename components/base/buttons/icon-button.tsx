"use client";

import type { Ref } from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { cx } from "@/utils/cx";
import { directionalIconClass } from "@/utils/directional-icon";
import { buttonStyles, type ButtonSize, type ButtonVariant, type IconComponent } from "./button";

/**
 * Figma: Buttons → Icon Button (98:67). Square: Small 24 (icon 16) · Medium 36 · Large 44 (icon 20).
 * Same Tone × Appearance × State tokens as Button. `label` is the required accessible name.
 */
export interface IconButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  icon: IconComponent;
  label: string;
  variant?: Exclude<ButtonVariant, "link">;
  size?: ButtonSize;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

export function IconButton({ icon: Icon, label, variant = "ghost", size = "md", className, ...props }: IconButtonProps) {
  return (
    <AriaButton
      {...props}
      aria-label={label}
      className={cx(buttonStyles.base, buttonStyles.size[size], buttonStyles.iconOnly[size], buttonStyles.variant[variant], className)}
    >
      <Icon aria-hidden className={cx(buttonStyles.icon[size], directionalIconClass(Icon))} />
    </AriaButton>
  );
}
