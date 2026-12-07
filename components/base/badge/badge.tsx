import type { ComponentType, ReactNode } from "react";
import { cx, sortCx } from "@/utils/cx";

/**
 * Figma: Label System (262:8) → Status Badge (893:196). System state label, Radius/Full.
 * Appearance → color: Neutral · Informative (info) · Positive (success) · Warning · Negative (error);
 * `brand` added for the shared Badge contract. Emphasis Subtle (fill only) / Default (fill + border).
 * Optional status dot or leading icon (icon replaces dot). Status is never colour-only: keep a text label.
 * Size S 28 · M 30 · L 32 tall.
 */

export type BadgeColor = "neutral" | "brand" | "success" | "warning" | "error" | "info";
export type BadgeSize = "sm" | "md" | "lg";

const styles = sortCx({
  base: "inline-flex w-max shrink-0 items-center gap-1 whitespace-nowrap rounded-full border py-1.5",
  size: { sm: "px-2 text-label-3-medium", md: "px-2.5 text-label-2-medium", lg: "px-3 text-label-1-medium" },
  icon: { sm: "size-3", md: "size-3.5", lg: "size-4" },
  // Optical: a leading dot/icon side gets one step less padding.
  lead: { sm: "ps-1.5", md: "ps-2", lg: "ps-2.5" },
  color: {
    neutral: { fill: "bg-surface-secondary text-text-secondary", border: "border-border-default", dot: "bg-icon-tertiary", icon: "text-icon-secondary" },
    brand: { fill: "bg-surface-primary-selected text-text-brand", border: "border-border-selected", dot: "bg-action-primary", icon: "text-icon-brand" },
    success: { fill: "bg-status-success-surface text-status-success-text", border: "border-status-success-border", dot: "bg-status-success-icon", icon: "text-status-success-icon" },
    warning: { fill: "bg-status-warning-surface text-status-warning-text", border: "border-status-warning-border", dot: "bg-status-warning-icon", icon: "text-status-warning-icon" },
    error: { fill: "bg-status-error-surface text-status-error-text", border: "border-status-error-border", dot: "bg-status-error-icon", icon: "text-status-error-icon" },
    info: { fill: "bg-status-info-surface text-status-info-text", border: "border-status-info-border", dot: "bg-status-info-icon", icon: "text-status-info-icon" },
  },
});

export interface BadgeProps {
  color?: BadgeColor;
  size?: BadgeSize;
  emphasis?: "subtle" | "default";
  dot?: boolean;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  className?: string;
  children: ReactNode;
}

export function Badge({ color = "neutral", size = "md", emphasis = "default", dot, icon: Icon, className, children }: BadgeProps) {
  const c = styles.color[color];
  return (
    <span className={cx(styles.base, styles.size[size], (Icon || dot) && styles.lead[size], c.fill, emphasis === "default" ? c.border : "border-transparent", className)}>
      {Icon ? (
        <Icon aria-hidden className={cx(styles.icon[size], "shrink-0", c.icon)} />
      ) : (
        dot && <span aria-hidden className={cx("size-1.5 shrink-0 rounded-full", c.dot)} />
      )}
      {children}
    </span>
  );
}
