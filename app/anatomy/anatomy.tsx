"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/utils/cx";
import type { AnatomySpec } from "./types";

type Rect = { left: number; top: number; right: number; bottom: number };
type Dir = "top" | "bottom" | "start" | "end";
type Callout = {
  box: Rect;
  ax: number;
  ay: number;
  mx: number;
  my: number;
  dir: Dir;
  clear: boolean;
  points: [number, number][];
};

const LANE = 32; // distance from the example's edge to the marker centres
const GAP = 26; // minimum distance between two markers in the same lane
const PAD = 2; // clearance kept around content when routing a line
const ELBOW = 12; // where a bent callout turns: just outside the example, never over it

const toRect = (r: DOMRect, o: DOMRect): Rect => ({
  left: r.left - o.left,
  top: r.top - o.top,
  right: r.right - o.left,
  bottom: r.bottom - o.top,
});

/** Axis-aligned segment against a rectangle (inflated by PAD). */
function hits(x1: number, y1: number, x2: number, y2: number, r: Rect) {
  const [lx, hx] = x1 < x2 ? [x1, x2] : [x2, x1];
  const [ly, hy] = y1 < y2 ? [y1, y2] : [y2, y1];
  return (
    hx >= r.left - PAD &&
    lx <= r.right + PAD &&
    hy >= r.top - PAD &&
    ly <= r.bottom + PAD
  );
}

/** Two axis-aligned segments touch or cross. */
function crosses(
  a: [number, number, number, number],
  b: [number, number, number, number],
) {
  return hits(a[0], a[1], a[2], a[3], {
    left: Math.min(b[0], b[2]),
    right: Math.max(b[0], b[2]),
    top: Math.min(b[1], b[3]),
    bottom: Math.max(b[1], b[3]),
  });
}

/** Visually hidden (screen-reader-only text, hidden inputs) or transparent: not something a line can run over. */
function invisible(
  el: Element | null,
  root: HTMLElement,
  cache: Map<Element, boolean>,
): boolean {
  if (!el || el === root) return false;
  const known = cache.get(el);
  if (known !== undefined) return known;
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const v =
    (cs.clipPath !== "none" && cs.clipPath !== "") ||
    (cs.clip !== "auto" && cs.clip !== "") ||
    cs.opacity === "0" ||
    cs.visibility === "hidden" ||
    (r.width <= 2 && r.height <= 2) ||
    invisible(el.parentElement, root, cache);
  cache.set(el, v);
  return v;
}

/** Everything a line must not run over: visible text runs, icons, images and form controls inside the example. */
function contentRects(root: HTMLElement, origin: DOMRect) {
  const out: { node: Node; r: Rect }[] = [];
  const cache = new Map<Element, boolean>();
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
  );
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) {
      if (!n.textContent?.trim() || invisible(n.parentElement, root, cache))
        continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const r of range.getClientRects())
        if (r.width && r.height) out.push({ node: n, r: toRect(r, origin) });
    } else if (
      n instanceof SVGSVGElement ||
      (n instanceof HTMLElement &&
        /^(IMG|INPUT|TEXTAREA|CANVAS|VIDEO)$/.test(n.tagName))
    ) {
      if (invisible(n as Element, root, cache)) continue;
      const r = (n as Element).getBoundingClientRect();
      if (r.width && r.height) out.push({ node: n, r: toRect(r, origin) });
    }
  }
  return out;
}

/** A part's visible extent: for a chart or icon, the drawn shapes rather than the SVG's empty box. */
function partRect(t: HTMLElement, origin: DOMRect): Rect {
  const svg =
    t instanceof SVGSVGElement
      ? t
      : t.children.length === 1 &&
          t.firstElementChild instanceof SVGSVGElement &&
          !t.textContent?.trim()
        ? t.firstElementChild
        : null;
  const shapes = svg
    ? [
        ...svg.querySelectorAll(
          "path, polyline, line, circle, ellipse, rect, polygon",
        ),
      ].filter((e) => !e.closest("defs, clipPath, mask"))
    : [];
  const rects = shapes
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.width || r.height);
  if (!rects.length) return toRect(t.getBoundingClientRect(), origin);
  const u = {
    left: Math.min(...rects.map((r) => r.left)),
    top: Math.min(...rects.map((r) => r.top)),
    right: Math.max(...rects.map((r) => r.right)),
    bottom: Math.max(...rects.map((r) => r.bottom)),
  };
  return {
    left: u.left - origin.left,
    top: u.top - origin.top,
    right: u.right - origin.left,
    bottom: u.bottom - origin.top,
  };
}

/**
 * Renders the example and labels each part's `target` with a numbered callout. A callout is a straight
 * horizontal or vertical line from the part's edge out to a marker just outside the example (top, bottom, start
 * or end). When no straight route is clear, it leaves the example straight and bends (90°) only OUTSIDE the
 * example to reach a free marker spot. A side is only used if that line runs over no text, icon, image or control
 * other than the part itself, crosses no other callout, and keeps its marker clear of the others in that lane.
 * Lines in one lane are parallel, so they never cross. The part is outlined while its list row is hovered or
 * focused. Re-measures on resize.
 */
export function Anatomy({ spec }: { spec: AnatomySpec }) {
  const frame = useRef<HTMLDivElement>(null);
  const example = useRef<HTMLDivElement>(null);
  const [callouts, setCallouts] = useState<(Callout | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = frame.current;
    const ex = example.current;
    if (!el || !ex) return;
    const measure = () => {
      const o = el.getBoundingClientRect();
      const targets = spec.parts.map((p) =>
        p.target ? el.querySelector<HTMLElement>(p.target) : null,
      );
      const boxes = targets.map((t) => (t ? partRect(t, o) : null));
      // The example's outline: its root plus any part that sits outside it (an open popover).
      const E = toRect(ex.getBoundingClientRect(), o);
      for (const b of boxes)
        if (b)
          Object.assign(E, {
            left: Math.min(E.left, b.left),
            top: Math.min(E.top, b.top),
            right: Math.max(E.right, b.right),
            bottom: Math.max(E.bottom, b.bottom),
          });
      const content = contentRects(ex, o);
      const lines: [number, number, number, number][] = [];
      const lanes: Record<Dir, number[]> = {
        top: [],
        bottom: [],
        start: [],
        end: [],
      };

      const out: (Callout | null)[] = targets.map(() => null);
      // Smallest parts first: they have the fewest clear routes; containers have long edges and can take what's left.
      const order = targets
        .map((_, i) => i)
        .sort((x, y) => {
          const bx = boxes[x],
            by = boxes[y];
          return (
            (bx ? (bx.right - bx.left) * (bx.bottom - bx.top) : 0) -
            (by ? (by.right - by.left) * (by.bottom - by.top) : 0)
          );
        });
      const segsOf = (pts: [number, number][]) =>
        pts
          .slice(1)
          .map(
            (q, k) =>
              [pts[k][0], pts[k][1], q[0], q[1]] as [
                number,
                number,
                number,
                number,
              ],
          );
      for (const i of order) {
        const t = targets[i];
        const b = boxes[i];
        if (!t || !b) continue;
        // The part itself and anything it sits inside (a chart line inside its SVG) are not obstacles to its own callout.
        const obstacles = content
          .filter((c) => !t.contains(c.node) && !c.node.contains(t))
          .map((c) => c.r);
        const cx = (b.left + b.right) / 2;
        const cy = (b.top + b.bottom) / 2;
        const dirs = (
          [
            ["top", b.top - E.top],
            ["bottom", E.bottom - b.bottom],
            ["start", b.left - E.left],
            ["end", E.right - b.right],
          ] as [Dir, number][]
        ).sort((a, z) => a[1] - z[1]);
        // Points along one edge of the part, middle first, then stepping outwards.
        const spotsOn = (dir: Dir) => {
          const vertical = dir === "top" || dir === "bottom";
          const [lo, hi, mid] = vertical
            ? [b.left + 3, b.right - 3, cx]
            : [b.top + 3, b.bottom - 3, Math.min(cy, b.top + 16)];
          const spots = [Math.max(lo, Math.min(hi, mid))];
          for (let d = 4; mid - d >= lo || mid + d <= hi; d += 4) {
            if (mid - d >= lo) spots.push(mid - d);
            if (mid + d <= hi) spots.push(mid + d);
          }
          return spots;
        };
        const anchor = (dir: Dir, s: number): [number, number] =>
          dir === "top"
            ? [s, b.top]
            : dir === "bottom"
              ? [s, b.bottom]
              : dir === "start"
                ? [b.left, s]
                : [b.right, s];
        const edge = (dir: Dir) =>
          dir === "top"
            ? E.top
            : dir === "bottom"
              ? E.bottom
              : dir === "start"
                ? E.left
                : E.right;
        const outward = (dir: Dir) =>
          dir === "top" || dir === "start" ? -1 : 1;
        const route = (pts: [number, number][], dir: Dir): Callout | null => {
          const vertical = dir === "top" || dir === "bottom";
          const [mx, my] = pts[pts.length - 1];
          const pos = vertical ? mx : my;
          if (!lanes[dir].every((q) => Math.abs(q - pos) >= GAP)) return null;
          const segs = segsOf(pts);
          if (segs.some((sg) => obstacles.some((r) => hits(...sg, r))))
            return null;
          if (segs.some((sg) => lines.some((l) => crosses(sg, l)))) return null;
          return {
            box: b,
            dir,
            clear: true,
            ax: pts[0][0],
            ay: pts[0][1],
            mx,
            my,
            points: pts,
          };
        };
        let found: Callout | null = null;
        // 1. One straight line from the part's edge out to its marker.
        for (const [dir] of dirs) {
          for (const s of spotsOn(dir)) {
            const [ax, ay] = anchor(dir, s);
            const m = edge(dir) + outward(dir) * LANE;
            found = route(
              dir === "top" || dir === "bottom"
                ? [
                    [ax, ay],
                    [ax, m],
                  ]
                : [
                    [ax, ay],
                    [m, ay],
                  ],
              dir,
            );
            if (found) break;
          }
          if (found) break;
        }
        // 2. Straight out to just beyond the example, then along its outside to a free marker spot.
        if (!found) {
          for (const [dir] of dirs) {
            const vertical = dir === "top" || dir === "bottom";
            const turn = edge(dir) + outward(dir) * ELBOW;
            const m = edge(dir) + outward(dir) * LANE;
            for (const s of spotsOn(dir)) {
              const [ax, ay] = anchor(dir, s);
              for (let d = GAP; d < 240 && !found; d += 6) {
                for (const shift of [d, -d]) {
                  const slot = s + shift;
                  const pts: [number, number][] = vertical
                    ? [
                        [ax, ay],
                        [ax, turn],
                        [slot, turn],
                        [slot, m],
                      ]
                    : [
                        [ax, ay],
                        [turn, ay],
                        [turn, slot],
                        [m, slot],
                      ];
                  found = route(pts, dir);
                  if (found) break;
                }
              }
              if (found) break;
            }
            if (found) break;
          }
        }
        // 3. Nothing clear (very dense example): straight line at the middle of the nearest side, flagged for review.
        if (!found) {
          const dir = dirs[0][0];
          const [ax, ay] = anchor(dir, spotsOn(dir)[0]);
          const m = edge(dir) + outward(dir) * LANE;
          const pts: [number, number][] =
            dir === "top" || dir === "bottom"
              ? [
                  [ax, ay],
                  [ax, m],
                ]
              : [
                  [ax, ay],
                  [m, ay],
                ];
          found = {
            box: b,
            dir,
            clear: false,
            ax,
            ay,
            mx: pts[1][0],
            my: pts[1][1],
            points: pts,
          };
        }
        lines.push(...segsOf(found.points));
        lanes[found.dir].push(
          found.dir === "top" || found.dir === "bottom" ? found.mx : found.my,
        );
        out[i] = found;
      }
      setSize({ w: o.width, h: o.height });
      setCallouts(out);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [spec]);

  return (
    <div className="flex flex-col gap-6">
      {/* On a phone a wide example scrolls sideways instead of being clipped. */}
      <div className="max-w-full overflow-x-auto">
        <div
          ref={frame}
          data-anatomy-missing={
            callouts.length
              ? callouts.flatMap((c, i) => (c ? [] : [i + 1])).join(",")
              : undefined
          }
          data-anatomy-crossing={
            callouts
              .flatMap((c, i) => (c && !c.clear ? [i + 1] : []))
              .join(",") || undefined
          }
          className="relative mx-auto flex w-fit min-w-full sm:min-w-120 items-center justify-center overflow-hidden rounded-large border border-border-subtle bg-surface-primary p-16"
        >
          {/* The example is for reading, not using: no pointer or keyboard interaction. */}
          <div ref={example} inert className="pointer-events-none">
            {spec.example}
          </div>
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 z-200"
            width={size.w}
            height={size.h}
          >
            {callouts.map((c, i) =>
              c ? (
                <g
                  key={i}
                  className={
                    active === i ? "text-icon-brand" : "text-text-tertiary"
                  }
                >
                  <polyline
                    points={c.points.map((q) => q.join(",")).join(" ")}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={active === i ? 1.5 : 1}
                    shapeRendering="crispEdges"
                  />
                  <circle cx={c.ax} cy={c.ay} r={2.5} fill="currentColor" />
                </g>
              ) : null,
            )}
          </svg>
          {callouts.map((c, i) =>
            c ? (
              <span key={i} aria-hidden>
                <span
                  className={cx(
                    "pointer-events-none absolute z-200 rounded-small border border-dashed border-border-focus transition-opacity",
                    active === i ? "opacity-100" : "opacity-0",
                  )}
                  style={{
                    top: c.box.top - 2,
                    left: c.box.left - 2,
                    width: c.box.right - c.box.left + 4,
                    height: c.box.bottom - c.box.top + 4,
                  }}
                />
                <span
                  className={cx(
                    "absolute z-200 flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-caption-1-medium leading-none",
                    active === i
                      ? "bg-action-primary text-text-button-primary"
                      : "bg-text-primary text-surface-primary",
                  )}
                  style={{ top: c.my, left: c.mx }}
                >
                  {i + 1}
                </span>
              </span>
            ) : null,
          )}
        </div>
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
              <span className="text-label-1-medium text-text-primary">
                {p.name}
              </span>
              <span className="text-body-3-regular text-text-secondary">
                {p.description}
              </span>
              {p.token && (
                <code className="text-caption-1-medium text-text-tertiary">
                  {p.token}
                </code>
              )}
            </div>
          </li>
        ))}
      </ol>
      {spec.note && (
        <p className="text-body-3-regular text-text-tertiary">{spec.note}</p>
      )}
    </div>
  );
}
