import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Skeleton (Figma 515:2). Placeholder while content whose shape is known is loading; match the real content's shape.
 * Blocks: 16px tall, Surface/Secondary (Figma: Surface/Raised, which vanished inside raised cards), Radius/Default, 8px apart.
 * A neutral highlight sweeps start→end on a 1.5s loop (`.skeleton-shimmer` in globals.css); static under reduced motion.
 * The geometry is hidden from assistive tech; the wrapper announces one "Loading" status and sets aria-busy.
 *
 *   <Skeleton />                                   // Figma default: three full-width lines
 *   <Skeleton lines={2} className="w-60" />
 *   <SkeletonText lines={3} />                     // paragraph: last line shorter
 *   <SkeletonRow />                                // avatar + two lines (lists, timelines, notifications)
 *   <SkeletonBlock className="size-10 rounded-full" />   // custom shape (avatar etc.)
 */

export function SkeletonBlock({ className }: { className?: string }) {
  return <div aria-hidden className={cx("skeleton-shimmer h-4 w-full rounded-default bg-surface-secondary", className)} />;
}

export interface SkeletonProps {
  /** Number of text lines. Default 3. */
  lines?: number;
  label?: string;
  className?: string;
}

function Status({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function Skeleton({ lines = 3, label = "Loading", className }: SkeletonProps) {
  return (
    <Status label={label} className={cx("flex w-full flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <SkeletonBlock key={i} />
      ))}
    </Status>
  );
}

/** Paragraph placeholder: n lines, the last one shorter so it reads as text. */
export function SkeletonText({ lines = 3, label = "Loading", className }: SkeletonProps) {
  return (
    <Status label={label} className={cx("flex w-full flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <SkeletonBlock key={i} className={cx("h-3", lines > 1 && i === lines - 1 && "w-3/5")} />
      ))}
    </Status>
  );
}

const AVATAR_SIZE = { sm: "size-6", md: "size-8", lg: "size-10", xl: "size-12" } as const;

export interface SkeletonRowProps {
  /** Leading circle size (matches Avatar sizes). Default "lg" (40). */
  avatarSize?: keyof typeof AVATAR_SIZE;
  /** Text lines beside the circle; first is the title, the rest are shorter meta. Default 2. */
  lines?: number;
  label?: string;
  className?: string;
}

/** List / timeline / notification row placeholder: circle + stacked text lines. */
export function SkeletonRow({ avatarSize = "lg", lines = 2, label = "Loading", className }: SkeletonRowProps) {
  return (
    <Status label={label} className={cx("flex w-full items-center gap-3", className)}>
      <SkeletonBlock className={cx("shrink-0 rounded-full", AVATAR_SIZE[avatarSize])} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {Array.from({ length: lines }, (_, i) => (
          <SkeletonBlock key={i} className={i === 0 ? "h-3.5 w-2/5" : "h-3 w-3/5"} />
        ))}
      </div>
    </Status>
  );
}
