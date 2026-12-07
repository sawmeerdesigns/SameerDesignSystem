"use client";

import type { ReactNode } from "react";
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Figma: Switch (262:6), set 250:220 — Intent × Size × Value × State.
 * Takes effect immediately (use Checkbox for form-committed choices). No Error value-state.
 * OFF (all intents): track Surface/Disabled, thumb Border/Strong, focus ring Border/Strong.
 * ON: track = intent colour, thumb Surface/Primary (Inverse: Surface/Inverse), ring = intent border.
 * Primary/Neutral/Error deepen on Hover/Pressed; Info/Success/Inverse hold their ON colour.
 * Focus ring: 2px, 1px gap outside the track, Radius/Full. Disabled: 40% opacity.
 * Label: Text/Primary · Label-3 Medium, gap 8.
 */
export type SwitchIntent = "primary" | "info" | "neutral" | "success" | "error" | "inverse";

export interface SwitchProps extends Omit<AriaSwitchProps, "children" | "className"> {
  children?: ReactNode;
  intent?: SwitchIntent;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  // track 36×20 · thumb 14 · 3px inset
  sm: { track: "h-5 w-9 p-0.75", thumb: "size-3.5 group-data-selected:translate-x-4 rtl:group-data-selected:-translate-x-4" },
  // track 44×24 · thumb 16 · 4px inset (default)
  md: { track: "h-6 w-11 p-1", thumb: "size-4 group-data-selected:translate-x-5 rtl:group-data-selected:-translate-x-5" },
  // track 52×28 · thumb 20 · 4px inset
  lg: { track: "h-7 w-13 p-1", thumb: "size-5 group-data-selected:translate-x-6 rtl:group-data-selected:-translate-x-6" },
};

const intents: Record<SwitchIntent, { track: string; ring: string; thumb: string }> = {
  primary: {
    track: "group-data-selected:bg-action-primary group-data-selected:group-data-hovered:bg-action-primary-hover group-data-selected:group-data-pressed:bg-action-primary-pressed",
    ring: "group-data-selected:outline-border-focus",
    thumb: "group-data-selected:bg-surface-primary",
  },
  info: { track: "group-data-selected:bg-icon-info", ring: "group-data-selected:outline-border-info", thumb: "group-data-selected:bg-surface-primary" },
  neutral: {
    track: "group-data-selected:bg-action-neutral group-data-selected:group-data-hovered:bg-action-neutral-hover group-data-selected:group-data-pressed:bg-action-neutral-pressed",
    ring: "group-data-selected:outline-border-inverse",
    thumb: "group-data-selected:bg-surface-primary",
  },
  success: { track: "group-data-selected:bg-icon-success", ring: "group-data-selected:outline-border-success", thumb: "group-data-selected:bg-surface-primary" },
  error: {
    track: "group-data-selected:bg-action-destructive group-data-selected:group-data-hovered:bg-action-destructive-hover group-data-selected:group-data-pressed:bg-action-destructive-pressed",
    ring: "group-data-selected:outline-border-destructive",
    thumb: "group-data-selected:bg-surface-primary",
  },
  inverse: { track: "group-data-selected:bg-icon-inverse", ring: "outline-focus-inverse", thumb: "group-data-selected:bg-surface-inverse" },
};

export function Switch({ children, intent = "primary", size = "md", className, ...props }: SwitchProps) {
  const i = intents[intent];
  return (
    <AriaSwitch
      {...props}
      className={cx(
        "group inline-flex cursor-pointer items-center gap-2 text-label-3-medium text-text-primary",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
    >
      <span
        aria-hidden
        className={cx(
          "flex shrink-0 items-center rounded-full bg-surface-disabled",
          "outline-2 outline-offset-1 outline-border-strong outline-none group-data-focus-visible:outline-solid",
          "transition-colors duration-200 ease-standard motion-reduce:transition-none",
          sizes[size].track,
          i.track,
          i.ring,
        )}
      >
        <span
          className={cx(
            "rounded-full bg-border-strong transition-transform duration-200 ease-standard motion-reduce:transition-none",
            sizes[size].thumb,
            i.thumb,
          )}
        />
      </span>
      {children}
    </AriaSwitch>
  );
}
