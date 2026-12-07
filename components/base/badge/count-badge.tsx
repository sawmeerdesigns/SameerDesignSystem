import { cx, sortCx } from "@/utils/cx";

/**
 * Figma: Label System → Badge (892:106). Compact numeric count or status dot, Radius/Full.
 * Type Numeric (overflow "99+") / Dot · Appearance Neutral / Primary / Positive / Warning / Negative
 * · Size S 24 / M 30 / L 40 (dot 6 / 8 / 10).
 */

export type CountBadgeAppearance = "neutral" | "primary" | "positive" | "warning" | "negative";

const styles = sortCx({
  numeric: {
    sm: "h-6 min-w-6 px-1.5 text-label-3-medium",
    md: "h-7.5 min-w-7.5 px-2 text-label-2-medium",
    lg: "h-10 min-w-10 px-2.5 text-label-1-medium",
  },
  dot: { sm: "size-1.5", md: "size-2", lg: "size-2.5" },
  fill: {
    neutral: "border-border-default bg-surface-tertiary text-text-primary",
    primary: "border-transparent bg-action-primary text-text-button-primary",
    positive: "border-status-success-border bg-status-success-surface text-status-success-text",
    warning: "border-status-warning-border bg-status-warning-surface text-status-warning-text",
    negative: "border-status-error-border bg-status-error-surface text-status-error-text",
  },
  dotFill: {
    neutral: "bg-icon-tertiary",
    primary: "bg-action-primary",
    positive: "bg-status-success-icon",
    warning: "bg-status-warning-icon",
    negative: "bg-status-error-icon",
  },
});

export interface CountBadgeProps {
  /** Omit for a dot. */
  value?: number;
  max?: number;
  appearance?: CountBadgeAppearance;
  size?: "sm" | "md" | "lg";
  /** Accessible text, e.g. "3 unread messages". Required for dots, which have no visible text. */
  label?: string;
  className?: string;
}

export function CountBadge({ value, max = 99, appearance = "primary", size = "md", label, className }: CountBadgeProps) {
  if (value === undefined) {
    return (
      <span
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cx("inline-block shrink-0 rounded-full", styles.dot[size], styles.dotFill[appearance], className)}
      />
    );
  }
  return (
    <span
      aria-label={label}
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full border tabular-nums",
        styles.numeric[size],
        styles.fill[appearance],
        className,
      )}
    >
      {value > max ? `${max}+` : value}
    </span>
  );
}
