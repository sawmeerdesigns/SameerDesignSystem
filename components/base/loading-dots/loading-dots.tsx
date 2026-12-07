import { cx } from "@/utils/cx";

/**
 * Loading Dots (Figma 564:2). Inline conversational wait (chat bubble, compact slot).
 * Three 4px Icon/Secondary dots in a 24x8 box, pulsing in sequence (Figma Frames 1–6).
 * Reduced motion: dots hold still.
 *
 *   <LoadingDots />                    // announces "Loading"
 *   <LoadingDots label="Assistant is typing" />
 */

const DELAYS = ["[animation-delay:0ms]", "[animation-delay:160ms]", "[animation-delay:320ms]"];

export interface LoadingDotsProps {
  /** Announced text. `null` marks it decorative. */
  label?: string | null;
  className?: string;
}

export function LoadingDots({ label = "Loading", className }: LoadingDotsProps) {
  const a11y = label === null ? { "aria-hidden": true } : { role: "status", "aria-label": label };
  return (
    <span {...a11y} className={cx("inline-flex h-2 w-6 items-center justify-center gap-1.5 text-icon-secondary", className)}>
      {DELAYS.map((delay) => (
        <span key={delay} className={cx("size-1 rounded-full bg-current animate-pulse motion-reduce:animate-none", delay)} />
      ))}
    </span>
  );
}
