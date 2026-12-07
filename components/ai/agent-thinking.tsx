"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cx } from "@/utils/cx";

/**
 * Agent Thinking — the live "working on it" line that sits above the composer or in place of the answer.
 *
 * Pattern from BoardUI's agent-thinking: a 3×3 dot grid whose light travels (wave: diagonal sweep, spin: orbit),
 * a status label with a slow highlight passing over it, and an elapsed timer from mount. Re-toned for this system:
 * one hue, text tokens only (no blue accent), and under reduced motion the grid freezes on its first frame and the
 * label is plain text (see .ai-shimmer-text in globals.css).
 *
 * The grid is driven by a 80ms interval rather than CSS so each cell can carry its own opacity on one shared phase.
 */
export type AgentThinkingVariant = "wave" | "spin";
export type AgentThinkingTone = "subtle" | "default" | "ai";

export interface AgentThinkingProps {
  /** Status line, e.g. "Searching deals". Keep it short; one ellipsis at most. */
  label?: string;
  variant?: AgentThinkingVariant;
  tone?: AgentThinkingTone;
  /** Highlight travelling across the label. */
  shimmer?: boolean;
  /** Seconds since mount, after the label ("12s"). */
  showTimer?: boolean;
  className?: string;
}

const TONE: Record<AgentThinkingTone, string> = {
  subtle: "var(--text-tertiary)",
  default: "var(--text-secondary)",
  ai: "var(--ai-text)",
};

const GRID = 3;
const TRAIL = 0.3;
const MIN = 0.12;
const STEP = 1 / 8;
/** First frame: identical on server and client, and the resting frame under reduced motion. */
const SEED = [0.55, 0.3, 0.15, 0.85, 0.55, 0.3, 1, 0.85, 0.55];

function scalar(variant: AgentThinkingVariant, col: number, row: number) {
  const m = GRID - 1;
  if (variant === "wave") return ((col + row) / (2 * m)) * (GRID / (GRID + 1));
  return (Math.atan2(row - m / 2, col - m / 2) / (2 * Math.PI) + 1) % 1;
}

function frame(variant: AgentThinkingVariant, phase: number) {
  return Array.from({ length: GRID * GRID }, (_, i) => {
    const behind = (phase - scalar(variant, i % GRID, Math.floor(i / GRID)) + 1) % 1;
    const lit = Math.max(0, 1 - behind / TRAIL) ** 1.5;
    return MIN + (1 - MIN) * lit;
  });
}

export function DotGrid({ variant = "wave", className }: { variant?: AgentThinkingVariant; className?: string }) {
  const [cells, setCells] = useState(SEED);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let phase = 0;
    const id = window.setInterval(() => {
      phase = (phase + STEP) % 1;
      setCells(frame(variant, phase));
    }, 80);
    return () => window.clearInterval(id);
  }, [variant]);

  return (
    <span aria-hidden className={cx("grid shrink-0 grid-cols-[repeat(3,4px)] gap-0.5", className)}>
      {cells.map((o, i) => (
        <span key={i} className="size-1 rounded-[1px] bg-current transition-opacity duration-200 ease-standard" style={{ opacity: o }} />
      ))}
    </span>
  );
}

export function AgentThinking({
  label = "Thinking",
  variant = "wave",
  tone = "default",
  shimmer = true,
  showTimer = true,
  className,
}: AgentThinkingProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!showTimer) return;
    const start = Date.now();
    const id = window.setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, [showTimer]);

  const toneVar = { "--ai-shimmer-tone": TONE[tone], color: TONE[tone] } as CSSProperties;

  return (
    <span role="status" aria-live="polite" className={cx("inline-flex items-center gap-2 text-label-2-medium", className)} style={toneVar}>
      <DotGrid variant={variant} />
      <span className={cx(shimmer && "ai-shimmer-text")} style={toneVar}>
        {label}
      </span>
      {showTimer && (
        <span aria-hidden className="text-caption-1-medium text-text-tertiary tabular-nums">
          {seconds}s
        </span>
      )}
    </span>
  );
}
