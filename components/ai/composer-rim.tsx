"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/utils/cx";

/**
 * Composer Rim — the composer's "busy" state while the assistant answers.
 *
 * Pattern from BoardUI's composer-loader (a light band orbiting the composer's rim), cut down for this system:
 * one short segment in the AI border colour with a soft copy under it, no iridescent four-colour band and no inward
 * bloom (those read as glow). The segment runs on an SVG rounded-rect stroke normalised with `pathLength`, so it
 * travels at constant speed and bends around the corners. `active` fades it in and out over 300ms, so starting and
 * stopping reads as the composer lighting up rather than snapping. Reduced motion: a static segment, still visible.
 *
 * Place it as the last child of a `relative` container with the same radius:
 *   <div className="relative rounded-large ..."> … <ComposerRim active={busy} radius={12} /></div>
 */
export interface ComposerRimProps {
  active: boolean;
  /** Corner radius of the container, px (Radius/Large = 12). */
  radius?: number;
  className?: string;
}

export function ComposerRim({ active, radius = 12, className }: ComposerRimProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  return (
    <span
      ref={ref}
      aria-hidden
      className={cx(
        "pointer-events-none absolute -inset-px transition-opacity duration-300 ease-standard",
        active ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {w > 0 && (
        <svg width={w} height={h} className="absolute inset-0 overflow-visible text-ai-border">
          {[
            { width: 4, opacity: 0.25, blur: true },
            { width: 1.5, opacity: 1, blur: false },
          ].map((layer, i) => (
            <rect
              key={i}
              x={0.75}
              y={0.75}
              width={Math.max(0, w - 1.5)}
              height={Math.max(0, h - 1.5)}
              rx={radius}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth={layer.width}
              strokeLinecap="round"
              opacity={layer.opacity}
              className="ai-rim-segment"
              style={layer.blur ? { filter: "blur(2px)" } : undefined}
            />
          ))}
        </svg>
      )}
    </span>
  );
}
