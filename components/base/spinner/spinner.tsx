import { cx } from "@/utils/cx";

/**
 * Spinner (Figma 550:2). Indeterminate loading of unknown duration. Icon/Secondary glyph that
 * rotates continuously (~1s per turn); Figma's Frame 1–6 keyframes become a CSS spin.
 * Style Arc (open ring) or Spoke (8 fading spokes). 16px default.
 *
 *   <Spinner />                      // 16px arc, announces "Loading"
 *   <Spinner size="md" variant="spoke" label="Saving" />
 *   <Spinner className="text-icon-button-primary" label={null} />   // decorative, e.g. inside a busy Button
 */

export type SpinnerSize = "sm" | "md" | "lg";

const sizes: Record<SpinnerSize, string> = { sm: "size-4", md: "size-6", lg: "size-12" };

const SPOKES = Array.from({ length: 8 }, (_, i) => i);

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
  return (
    <svg
      {...a11y}
      viewBox="0 0 16 16"
      fill="none"
      className={cx("shrink-0 animate-spin text-icon-secondary", sizes[size], className)}
    >
      {variant === "arc" ? (
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="28 10" />
      ) : (
        SPOKES.map((i) => (
          <line
            key={i}
            x1="8"
            y1="1.5"
            x2="8"
            y2="4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={0.25 + (0.75 * (i + 1)) / SPOKES.length}
            transform={`rotate(${i * 45} 8 8)`}
          />
        ))
      )}
    </svg>
  );
}
