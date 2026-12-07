"use client";

import type { ComponentType, ReactNode } from "react";
import { Button } from "react-aria-components";
import { RiCloseLine } from "@remixicon/react";
import { cx, sortCx } from "@/utils/cx";

/**
 * Figma: Label System → Tag (895:154) + Tag (Interactive States) (903:80). Categorisation, Radius/Small.
 * Appearance Subtle (fill) / Outline (border only) · Size S 24 / M 32 / L 36 · optional icon and ✕ remove.
 * Figma's category palette has 9 hues; Purple / Cyan / Indigo / Magenta have no Mapped tokens in code yet,
 * so only the hues backed by semantic tokens are exposed here.
 */

export type TagColor = "neutral" | "brand" | "red" | "amber" | "green" | "blue";

const styles = sortCx({
  base: "inline-flex w-max shrink-0 items-center gap-1 whitespace-nowrap rounded-small border",
  size: { sm: "h-6 px-2 text-label-3-medium", md: "h-8 px-2.5 text-label-2-medium", lg: "h-9 px-3 text-label-1-medium" },
  icon: { sm: "size-3", md: "size-3.5", lg: "size-4" },
  // Optical: the leading-icon side gets one step less padding.
  lead: { sm: "ps-1.5", md: "ps-2", lg: "ps-2.5" },
  subtle: {
    neutral: "border-transparent bg-surface-secondary text-text-secondary",
    brand: "border-transparent bg-surface-primary-selected text-text-brand",
    red: "border-transparent bg-status-error-surface text-status-error-text",
    amber: "border-transparent bg-status-warning-surface text-status-warning-text",
    green: "border-transparent bg-status-success-surface text-status-success-text",
    blue: "border-transparent bg-status-info-surface text-status-info-text",
  },
  outline: {
    neutral: "border-border-default bg-transparent text-text-secondary",
    brand: "border-border-selected bg-transparent text-text-brand",
    red: "border-status-error-border bg-transparent text-status-error-text",
    amber: "border-status-warning-border bg-transparent text-status-warning-text",
    green: "border-status-success-border bg-transparent text-status-success-text",
    blue: "border-status-info-border bg-transparent text-status-info-text",
  },
});

export interface TagProps {
  color?: TagColor;
  appearance?: "subtle" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  /** Shows the ✕ remove button. */
  onRemove?: () => void;
  isDisabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function Tag({ color = "neutral", appearance = "subtle", size = "md", icon: Icon, onRemove, isDisabled, className, children }: TagProps) {
  return (
    <span
      className={cx(
        styles.base,
        styles.size[size],
        styles[appearance][color],
        Icon && styles.lead[size],
        onRemove && "pe-1",
        isDisabled && "border-border-disabled bg-surface-disabled text-text-disabled",
        className,
      )}
    >
      {Icon && <Icon aria-hidden className={cx(styles.icon[size], "shrink-0")} />}
      {children}
      {onRemove && (
        <Button
          aria-label={`Remove ${typeof children === "string" ? children : "tag"}`}
          onPress={onRemove}
          isDisabled={isDisabled}
          className={cx(
            "flex shrink-0 cursor-pointer items-center justify-center rounded-sm p-0.5 outline-none",
            "hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring",
            "disabled:cursor-not-allowed disabled:bg-transparent",
          )}
        >
          <RiCloseLine aria-hidden className={styles.icon[size]} />
        </Button>
      )}
    </span>
  );
}
