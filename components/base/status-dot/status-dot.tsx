import type { HTMLAttributes } from "react";
import { cx } from "@/utils/cx";

/**
 * Status dot. Presence (online / away / busy / offline) or a plain tone dot for stages and states.
 * Offline is a hollow ring so it doesn't read as a colour. Sizes sm 6 · md 8 · lg 12.
 * With `label` the text sits beside the dot; without it, a `status` dot gets the status as its accessible name
 * and a `tone` dot is decorative.
 *
 *   <StatusDot status="online" label="Online" />
 *   <StatusDot tone="warning" size="sm" />
 */

export type Presence = "online" | "away" | "busy" | "offline";
export type StatusDotTone = "neutral" | "brand" | "success" | "warning" | "error" | "info";

export const PRESENCE_LABELS: Record<Presence, string> = { online: "Online", away: "Away", busy: "Busy", offline: "Offline" };

const presenceStyles: Record<Presence, string> = {
  online: "bg-status-success-icon",
  away: "bg-status-warning-icon",
  busy: "bg-status-error-icon",
  offline: "border-[1.5px] border-icon-tertiary bg-surface-primary",
};

const toneStyles: Record<StatusDotTone, string> = {
  neutral: "bg-icon-tertiary",
  brand: "bg-icon-brand",
  success: "bg-status-success-icon",
  warning: "bg-status-warning-icon",
  error: "bg-status-error-icon",
  info: "bg-status-info-icon",
};

const sizes = { sm: "size-1.5", md: "size-2", lg: "size-3" };

export interface StatusDotProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  status?: Presence;
  /** Plain colour when there is no presence meaning. Ignored if `status` is set. */
  tone?: StatusDotTone;
  size?: keyof typeof sizes;
  /** Visible text after the dot. */
  label?: string;
}

export function StatusDot({ status, tone = "neutral", size = "md", label, className, ...props }: StatusDotProps) {
  const dot = (
    <span
      role={!label && status ? "img" : undefined}
      aria-label={!label && status ? PRESENCE_LABELS[status] : undefined}
      aria-hidden={label || !status ? true : undefined}
      className={cx("inline-block shrink-0 rounded-full", sizes[size], status ? presenceStyles[status] : toneStyles[tone], !label && className)}
      {...(label ? {} : props)}
    />
  );
  if (!label) return dot;
  return (
    <span {...props} className={cx("inline-flex items-center gap-1.5 text-body-3-regular text-text-secondary", className)}>
      {dot}
      {label}
    </span>
  );
}
