"use client";

import { memo, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cx } from "@/utils/cx";

/**
 * Streamed Text — an assistant answer arriving over the wire.
 *
 * Pattern from BoardUI's agent chat: animate at the LINE level, never per word. A token arrives as a fragment, so a
 * per-word blur-in plays on "Nego" and then snaps to "Negotiation", which reads as a stutter. A line mounts once,
 * softens in (opacity, 4px rise, 5px blur → 0 over 420ms) and then only grows, so nothing on screen re-animates.
 * Lines are memoised: they re-render on every token otherwise. Reduced motion: lines appear without the transition.
 *
 * Pass the whole text so far as `text`; split on single newlines, or on blank lines with `paragraphs`.
 */
export interface StreamedTextProps {
  text: string;
  /** Split on blank lines instead of single newlines. */
  paragraphs?: boolean;
  /** Still arriving: marks the region busy for assistive tech and shows the growing-edge caret. */
  isStreaming?: boolean;
  className?: string;
}

const HIDDEN = { opacity: 0, filter: "blur(5px)", y: 4 };
const SHOWN = { opacity: 1, filter: "blur(0px)", y: 0 };
const TRANSITION = { duration: 0.42, ease: [0.22, 0.61, 0.36, 1] } as const;

export function StreamedText({ text, paragraphs = false, isStreaming = false, className }: StreamedTextProps) {
  const reduce = useReducedMotion() ?? false;
  const lines = useMemo(
    () => text.split(paragraphs ? /\n\s*\n/ : "\n").filter((l) => l.trim() !== ""),
    [text, paragraphs],
  );

  return (
    <div aria-live="polite" aria-busy={isStreaming} className={cx("flex flex-col gap-3", className)}>
      {lines.map((line, i) => (
        <Line key={i} text={line} animate={!reduce} caret={isStreaming && i === lines.length - 1} />
      ))}
    </div>
  );
}

const Line = memo(function Line({ text, animate, caret }: { text: string; animate: boolean; caret: boolean }) {
  return (
    <motion.p
      initial={animate ? HIDDEN : false}
      animate={SHOWN}
      transition={TRANSITION}
      className="text-body-1-regular break-words text-text-primary tabular-nums"
    >
      {text}
      {caret && (
        <span aria-hidden className="ms-0.5 inline-block h-4 w-0.5 translate-y-0.5 rounded-full bg-ai-accent motion-safe:animate-pulse" />
      )}
    </motion.p>
  );
});
