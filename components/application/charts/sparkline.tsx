"use client";

import { Line, LineChart, YAxis } from "recharts";
import { cx } from "@/utils/cx";

/**
 * Figma: Sparkline primitive (1502:229). 100 × 32 inline trend line.
 * Tone sets the colour: positive = Status/Success/Icon · negative = Status/Error/Icon · neutral = Icon/Tertiary.
 * Pick the tone from what the metric means, not its direction (a rising cost is negative).
 * Without `data` it draws Figma's illustrative shape for the tone.
 */

export type SparklineTone = "positive" | "negative" | "neutral";

const STROKE: Record<SparklineTone, string> = {
  positive: "var(--status-success-icon)",
  negative: "var(--status-error-icon)",
  neutral: "var(--icon-tertiary)",
};

const DEFAULT_SHAPES: Record<SparklineTone, number[]> = {
  positive: [4, 7, 6, 11, 10, 15, 14, 19, 18],
  negative: [19, 17, 18, 13, 14, 9, 10, 5, 6],
  neutral: [11, 12, 10, 12, 11, 12, 10, 12, 11],
};

export function Sparkline({
  tone = "positive",
  data,
  width = 100,
  height = 32,
  label,
  className,
}: {
  tone?: SparklineTone;
  data?: number[];
  width?: number;
  height?: number;
  /** Accessible description, e.g. "Revenue trending up over 9 weeks". Omit when purely decorative. */
  label?: string;
  className?: string;
}) {
  const points = (data ?? DEFAULT_SHAPES[tone]).map((value, i) => ({ i, value }));
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max(Math.abs(max) * 0.1, (max - min) / 2);
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx("shrink-0", className)}
      style={{ width, height }}
    >
      <LineChart width={width} height={height} data={points} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
        {/* Pad the range to at least 20% of the peak so a near-flat series reads flat, not as a full-height zigzag. */}
        <YAxis hide domain={[(min + max) / 2 - pad, (min + max) / 2 + pad]} />
        <Line
          type="linear"
          dataKey="value"
          stroke={STROKE[tone]}
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </div>
  );
}
