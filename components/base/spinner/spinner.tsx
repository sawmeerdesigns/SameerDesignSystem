import { RiLoader4Line } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Spinner (Figma 550:2). Indeterminate loading of unknown duration, Icon/Secondary glyph, 16px default.
 * Arc = progress_activity glyph (RiLoader4Line), Figma frames 1–6 rotate it 60° clockwise → smooth CSS spin (~1s/turn).
 * Spoke = six 1.6×4.4 spokes (radius 0.8) with opacities 1/.78/.58/.42/.28/.16; the head steps
 * one spoke counter-clockwise per frame → reversed spin in 6 steps.
 *
 *   <Spinner />                      // 16px arc, announces "Loading"
 *   <Spinner size="md" variant="spoke" label="Saving" />
 *   <Spinner className="text-icon-button-primary" label={null} />   // decorative, e.g. inside a busy Button
 */

export type SpinnerSize = "sm" | "md" | "lg";

const sizes: Record<SpinnerSize, string> = { sm: "size-4", md: "size-6", lg: "size-12" };

const SPOKE_OPACITY = [1, 0.78, 0.58, 0.42, 0.28, 0.16];

export interface SpinnerProps {
  /** sm 16 (Figma default) · md 24 · lg 48. */
  size?: SpinnerSize;
  variant?: "arc" | "spoke";
  /** Announced text. `null` marks the spinner decorative (when the parent already says it is busy). */
  label?: string | null;
  className?: string;
}

export function Spinner({ size = "sm", variant = "arc", label = "Loading", className }: SpinnerProps) {
  const a11y = label === null ? { "aria-hidden": true } : { role: "status", "aria-label": label };
  const classes = cx("shrink-0 animate-spin motion-reduce:animate-none text-icon-secondary", sizes[size], className);
  if (variant === "arc") return <RiLoader4Line {...a11y} className={classes} />;
  return (
    <svg
      {...a11y}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={classes}
      style={{ animationTimingFunction: "steps(6)", animationDirection: "reverse" }}
    >
      {SPOKE_OPACITY.map((opacity, i) => (
        <rect key={i} x="7.2" y="1.2" width="1.6" height="4.4" rx="0.8" opacity={opacity} transform={`rotate(${i * 60} 8 8)`} />
      ))}
    </svg>
  );
}
