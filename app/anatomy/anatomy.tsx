"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/utils/cx";
import type { AnatomySpec } from "./types";

type Box = { top: number; left: number; width: number; height: number; mx: number; my: number };

/**
 * Renders the example, finds each part's `target` inside it and places a numbered marker at the part's
 * top-start corner, with an outline on the part while its row is hovered or focused. Re-measures on resize.
 */
export function Anatomy({ spec }: { spec: AnatomySpec }) {
  const frame = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<(Box | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const placed: { x: number; y: number }[] = [];
      setBoxes(
        spec.parts.map((p) => {
          const t = p.target ? el.querySelector<HTMLElement>(p.target) : null;
          if (!t) return null;
          const r = t.getBoundingClientRect();
          const box: Box = { top: r.top - base.top, left: r.left - base.left, width: r.width, height: r.height, mx: r.left - base.left, my: r.top - base.top };
          // Two parts can share a corner (a container and its first child): slide the later marker along until it is clear.
          while (placed.some((q) => Math.abs(q.x - box.mx) < 22 && Math.abs(q.y - box.my) < 22)) box.mx += 24;
          placed.push({ x: box.mx, y: box.my });
          return box;
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [spec]);

  return (
    <div className="flex flex-col gap-6">
      <div
        ref={frame}
        data-anatomy-missing={boxes.length ? boxes.flatMap((b, i) => (b ? [] : [i + 1])).join(",") : undefined}
        className="relative flex min-h-40 items-center justify-center rounded-large border border-border-subtle bg-surface-primary p-12">
        {/* The example is for reading, not using: no pointer or keyboard interaction. */}
        <div inert className="pointer-events-none">
          {spec.example}
        </div>
        {boxes.map((b, i) =>
          b ? (
            <span key={i} aria-hidden>
              <span
                className={cx(
                  "pointer-events-none absolute z-200 rounded-small border border-dashed border-border-brand transition-opacity",
                  active === i ? "opacity-100" : "opacity-0",
                )}
                style={{ top: b.top - 2, left: b.left - 2, width: b.width + 4, height: b.height + 4 }}
              />
              <span
                className={cx(
                  "absolute z-200 flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-caption-1-medium leading-none rtl:translate-x-1/2",
                  active === i ? "bg-action-primary text-text-button-primary" : "bg-text-primary text-surface-primary",
                )}
                style={{ top: b.my, left: b.mx }}
              >
                {i + 1}
              </span>
            </span>
          ) : null,
        )}
      </div>
      <ol className="grid gap-x-8 gap-y-4 md:grid-cols-2">
        {spec.parts.map((p, i) => (
          <li
            key={p.name}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className="flex gap-3 rounded-default outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-caption-1-medium leading-none text-text-primary">
              {i + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-label-1-medium text-text-primary">{p.name}</span>
              <span className="text-body-3-regular text-text-secondary">{p.description}</span>
              {p.token && <code className="text-caption-1-medium text-text-tertiary">{p.token}</code>}
            </div>
          </li>
        ))}
      </ol>
      {spec.note && <p className="text-body-3-regular text-text-tertiary">{spec.note}</p>}
    </div>
  );
}
