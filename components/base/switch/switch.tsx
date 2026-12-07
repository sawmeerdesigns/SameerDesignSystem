"use client";

import type { ReactNode } from "react";
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Figma: Switch (262:6). Takes effect immediately (use Checkbox for form-committed choices).
 * Built on the same control language as Checkbox/Radio: Off track Border/Strong, On track Action/Primary,
 * thumb Surface/Raised, Border/Focus ring, label Text/Primary · Label-3 Medium.
 * NOTE: the Figma page could not be read (API rate limit); sizes and state tokens follow the sibling controls.
 */
export interface SwitchProps extends Omit<AriaSwitchProps, "children" | "className"> {
  children?: ReactNode;
  size?: "sm" | "md";
  className?: string;
}

const sizes = {
  sm: { track: "h-4 w-7", thumb: "size-3 group-data-selected:translate-x-3 rtl:group-data-selected:-translate-x-3" },
  md: { track: "h-6 w-10", thumb: "size-5 group-data-selected:translate-x-4 rtl:group-data-selected:-translate-x-4" },
};

export function Switch({ children, size = "md", className, ...props }: SwitchProps) {
  return (
    <AriaSwitch
      {...props}
      className={cx("group inline-flex cursor-pointer items-center gap-2 text-label-3-medium text-text-primary data-disabled:cursor-not-allowed data-disabled:text-text-disabled", className)}
    >
      <span
        aria-hidden
        className={cx(
          "flex shrink-0 items-center rounded-full bg-border-strong p-0.5",
          "transition-colors duration-200 ease-standard motion-reduce:transition-none",
          "group-data-selected:bg-action-primary group-data-selected:group-data-hovered:bg-action-primary-hover group-data-pressed:group-data-selected:bg-action-primary-pressed",
          "group-data-focus-visible:ring-2 group-data-focus-visible:ring-focus-ring group-data-focus-visible:ring-offset-2 group-data-focus-visible:ring-offset-surface-primary",
          "group-data-disabled:bg-border-disabled group-data-disabled:group-data-selected:bg-action-primary-disabled",
          sizes[size].track,
        )}
      >
        <span className={cx("rounded-full bg-surface-raised shadow-white-1 transition-transform duration-200 ease-standard motion-reduce:transition-none", sizes[size].thumb)} />
      </span>
      {children}
    </AriaSwitch>
  );
}
