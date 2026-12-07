import { cx } from "@/utils/cx";

/**
 * Figma: Bar Chart primitive (1504:29493). Six 16px bars, Radius 4, gap 4, max height 58, bottom-aligned.
 * Bars are Border/Strong at 85% opacity. Highlight Last mutes the history to 45% and paints the final bar
 * Action/Primary, for "this period vs recent history". Nests into Chart Card.
 * Figma calls it decorative; here it takes optional `data` (scaled to the tallest value) and is exposed
 * as one image with a text summary, so screen readers get the numbers rather than six empty boxes.
 */

/** Figma's illustrative heights (px of 58). */
const DEFAULT_DATA = [18, 34, 30, 46, 26, 58];

export function BarChart({
  data = DEFAULT_DATA,
  highlightLast = false,
  label = "Recent activity",
  className,
}: {
  data?: number[];
  highlightLast?: boolean;
  /** Accessible summary prefix, e.g. "Monthly sign-ups". */
  label?: string;
  className?: string;
}) {
  const max = Math.max(...data, 1);
  return (
    <div
      role="img"
      aria-label={`${label}: ${data.join(", ")}`}
      className={cx("flex h-14.5 items-end gap-1", className)}
    >
      {data.map((value, i) => {
        const isHighlighted = highlightLast && i === data.length - 1;
        return (
          <span
            key={i}
            style={{ height: `${(value / max) * 100}%` }}
            className={cx(
              "w-4 rounded-sm",
              isHighlighted ? "bg-action-primary" : "bg-border-strong",
              !isHighlighted && (highlightLast ? "opacity-45" : "opacity-85"),
            )}
          />
        );
      })}
    </div>
  );
}
