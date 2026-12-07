"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/utils/cx";
import type { AnatomySpec } from "./types";

type Box = { top: number; left: number; width: number; height: number };
type Callout = Box & { side: "start" | "end"; ax: number; ay: number; mx: number; my: number; ex: number };

const GUTTER = 112; // room on each side of the example for the numbered markers
const STEP = 28; // minimum vertical distance between two markers on the same side

/**
 * Renders the example, finds each part's `target` inside it and labels it with a numbered callout in the side
 * gutter. Callout lines only run horizontally and vertically (90° elbows, no curves or slants): marker → across
 * to its own elbow column → up or down to the part → across to the part's edge. The part is outlined while its
 * row in the list is hovered or focused. Re-measures on resize.
 */
export function Anatomy({ spec }: { spec: AnatomySpec }) {
  const frame = useRef<HTMLDivElement>(null);
  const [callouts, setCallouts] = useState<(Callout | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const w = base.width;
      const h = base.height;
      const rtl = getComputedStyle(el).direction === "rtl";
      const out: (Callout | null)[] = spec.parts.map((p) => {
        const t = p.target ? el.querySelector<HTMLElement>(p.target) : null;
        if (!t) return null;
        const r = t.getBoundingClientRect();
        const box = { top: r.top - base.top, left: r.left - base.left, width: r.width, height: r.height };
        const onLeft = box.left + box.width / 2 <= w / 2;
        // Anchor at the vertical middle of small parts, near the top of tall ones (containers), on the near edge.
        const ay = Math.round(box.top + Math.min(box.height / 2, 16));
        const ax = Math.round(onLeft ? box.left : box.left + box.width);
        return { ...box, side: onLeft === !rtl ? "start" : "end", ax, ay, mx: onLeft ? 24 : w - 24, my: ay, ex: 0 };
      });
      // Two anchors on one row would merge into one line: move the later one down within its own part.
      const used: Callout[] = [];
      for (const c of out) {
        if (!c) continue;
        const clash = () => used.some((u) => Math.abs(u.ay - c.ay) < 6 && (u.mx < w / 2) === (c.mx < w / 2));
        while (clash() && c.ay + 8 < c.top + c.height - 2) c.ay += 8;
        if (clash()) {
          // No room to move down inside the part: label it from the other side instead.
          const toEnd = c.mx < w / 2;
          c.mx = toEnd ? w - 24 : 24;
          c.ax = Math.round(toEnd ? c.left + c.width : c.left);
          c.side = c.side === "start" ? "end" : "start";
        }
        c.my = c.ay;
        used.push(c);
      }
      // Per side: markers keep the order of their anchors top to bottom, at least STEP apart, each with its own elbow column.
      for (const side of ["start", "end"] as const) {
        const list = out.filter((c): c is Callout => !!c && c.side === side).sort((a, b) => a.ay - b.ay);
        let last = -Infinity;
        list.forEach((c, k) => {
          c.my = Math.min(Math.max(c.ay, last + STEP, 14), h - 14);
          last = c.my;
          const left = c.mx < w / 2;
          const col = 44 + (k % 8) * 6;
          c.ex = left ? Math.min(col, c.ax - 4) : Math.max(w - col, c.ax + 4);
        });
      }
      setSize({ w, h });
      setCallouts(out);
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
        data-anatomy-missing={callouts.length ? callouts.flatMap((c, i) => (c ? [] : [i + 1])).join(",") : undefined}
        className="relative mx-auto flex min-h-48 w-fit max-w-full min-w-120 items-center justify-center overflow-hidden rounded-large border border-border-subtle bg-surface-primary py-12"
        style={{ paddingInline: GUTTER }}
      >
        {/* The example is for reading, not using: no pointer or keyboard interaction. */}
        <div inert className="pointer-events-none">
          {spec.example}
        </div>
        <svg aria-hidden className="pointer-events-none absolute inset-0 z-200" width={size.w} height={size.h}>
          {callouts.map((c, i) =>
            c ? (
              <g key={i} className={active === i ? "text-border-brand" : "text-text-tertiary"}>
                <polyline
                  points={`${c.mx},${c.my} ${c.ex},${c.my} ${c.ex},${c.ay} ${c.ax},${c.ay}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active === i ? 1.5 : 1}
                  shapeRendering="crispEdges"
                />
                <rect x={c.ax - 2.5} y={c.ay - 2.5} width={5} height={5} fill="currentColor" />
              </g>
            ) : null,
          )}
        </svg>
        {callouts.map((c, i) =>
          c ? (
            <span key={i} aria-hidden>
              <span
                className={cx(
                  "pointer-events-none absolute z-200 rounded-small border border-dashed border-border-brand transition-opacity",
                  active === i ? "opacity-100" : "opacity-0",
                )}
                style={{ top: c.top - 2, left: c.left - 2, width: c.width + 4, height: c.height + 4 }}
              />
              <span
                className={cx(
                  "absolute z-200 flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-caption-1-medium leading-none",
                  active === i ? "bg-action-primary text-text-button-primary" : "bg-text-primary text-surface-primary",
                )}
                style={{ top: c.my, left: c.mx }}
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
