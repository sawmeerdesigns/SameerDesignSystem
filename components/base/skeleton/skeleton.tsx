import { cx } from "@/utils/cx";

/**
 * Skeleton (Figma 515:2). Placeholder while content whose shape is known is loading.
 * Blocks: 16px tall, Surface/Raised, Radius/Default, 8px apart. Figma's shimmer highlight is
 * Surface/Primary/Hover sweeping left→right; no sweep keyframe exists yet, so blocks pulse instead.
 * The geometry is hidden from assistive tech; the wrapper announces one "Loading" status instead.
 * Pulses while loading; still under reduced motion.
 *
 *   <Skeleton />                                   // Figma default: three full-width lines
 *   <Skeleton lines={2} className="w-60" />
 *   <SkeletonBlock className="size-10 rounded-full" />   // custom shape (avatar etc.)
 */

export function SkeletonBlock({ className }: { className?: string }) {
  return <div aria-hidden className={cx("h-4 w-full rounded-default bg-surface-raised animate-pulse motion-reduce:animate-none", className)} />;
}

export interface SkeletonProps {
  /** Number of text lines. Default 3. */
  lines?: number;
  label?: string;
  className?: string;
}

export function Skeleton({ lines = 3, label = "Loading", className }: SkeletonProps) {
  return (
    <div role="status" className={cx("flex w-full flex-col gap-2", className)}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: lines }, (_, i) => (
        <SkeletonBlock key={i} />
      ))}
    </div>
  );
}
