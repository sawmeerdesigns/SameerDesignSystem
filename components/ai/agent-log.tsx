"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RiCheckLine, RiCloseLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Agent Log — the work the assistant does before it answers, drawn down the page one step at a time
 * ("Searched 14 deals", "Read 3 emails from Dana Lee", "Drafting the answer").
 *
 * Pattern from BoardUI's agent-log: each row grows in (height from 0, 4px rise, 6px blur → 0 on a soft curve; the row
 * makes room slightly before the text sharpens) while a curved tree guide strokes itself in beside it. The step in
 * progress carries the shimmer label; finished steps settle to quiet secondary text with a check. Nothing re-animates
 * once settled. Reduced motion: rows and guides appear without transitions.
 *
 * Controlled by `steps` + each step's `status`. Use `useRevealTicker` to pace a scripted list for demos.
 */
export type AgentStepStatus = "pending" | "running" | "done" | "failed";

export interface AgentStep {
  id: string;
  label: string;
  /** Quiet meta after the label: a count, a source, a duration. */
  detail?: ReactNode;
  status: AgentStepStatus;
}

export interface AgentLogProps {
  steps: AgentStep[];
  /** Title row above the guide, e.g. "Working on it" / "Worked for 9s". */
  title?: ReactNode;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const ROW_INITIAL = { opacity: 0, height: 0, y: 4, filter: "blur(6px)" };
const ROW_ANIMATE = { opacity: 1, height: "auto", y: 0, filter: "blur(0px)" };
const ROW_TRANSITION = {
  height: { duration: 0.38, ease: EASE },
  opacity: { duration: 0.42, ease: EASE },
  filter: { duration: 0.42, ease: EASE },
  y: { duration: 0.42, ease: EASE },
};

/** Curved branch from the guide into the row, plus the guide's continuation down to the next row. */
const BRANCH_Y = 14;
const BRANCH_R = 6;
const BRANCH_PATH = `M0.5 0 V${BRANCH_Y - BRANCH_R} Q0.5 ${BRANCH_Y} ${0.5 + BRANCH_R} ${BRANCH_Y} H11.5`;

function Connector({ last, reduce }: { last: boolean; reduce: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 start-0 w-3 text-border-default">
      <svg width={12} height={BRANCH_Y + 1} viewBox={`0 0 12 ${BRANCH_Y + 1}`} fill="none" className="absolute start-0 top-0 rtl:-scale-x-100">
        <motion.path
          d={BRANCH_PATH}
          stroke="currentColor"
          strokeWidth={1}
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.14, ease: "linear" }}
        />
      </svg>
      {!last && (
        <motion.span
          className="absolute start-0 w-px origin-top bg-current"
          style={{ top: BRANCH_Y - BRANCH_R, bottom: 0 }}
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.12, ease: "linear" }}
        />
      )}
    </span>
  );
}

function StepIcon({ status }: { status: AgentStepStatus }) {
  if (status === "done") return <RiCheckLine aria-hidden className="size-3.5 text-icon-secondary" />;
  if (status === "failed") return <RiCloseLine aria-hidden className="size-3.5 text-status-error-icon" />;
  return null;
}

export function AgentLog({ steps, title, className }: AgentLogProps) {
  const reduce = useReducedMotion() ?? false;
  const visible = steps.filter((s) => s.status !== "pending");

  return (
    <div className={cx("flex flex-col gap-1", className)}>
      {title && <div className="text-label-2-medium text-text-secondary">{title}</div>}
      <ol aria-label="Assistant steps" className="flex flex-col">
        <AnimatePresence initial={false}>
          {visible.map((step, i) => (
            <motion.li
              key={step.id}
              initial={reduce ? false : ROW_INITIAL}
              animate={ROW_ANIMATE}
              transition={ROW_TRANSITION}
              className="relative overflow-hidden ps-5"
              aria-current={step.status === "running" ? "step" : undefined}
            >
              <Connector last={i === visible.length - 1} reduce={reduce} />
              <div className="flex min-h-7 items-center gap-2 py-1">
                <span
                  className={cx(
                    "min-w-0 truncate text-body-2-regular",
                    step.status === "running" ? "ai-shimmer-text" : step.status === "failed" ? "text-status-error-text" : "text-text-secondary",
                  )}
                >
                  {step.label}
                </span>
                {step.detail && <span className="shrink-0 text-caption-1-medium text-text-tertiary tabular-nums">{step.detail}</span>}
                <StepIcon status={step.status} />
                <span className="sr-only">
                  {step.status === "done" ? "(done)" : step.status === "running" ? "(in progress)" : step.status === "failed" ? "(failed)" : ""}
                </span>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}

/**
 * Paces a scripted list: returns how many units are revealed, advancing every `stepInterval` ms after `startDelay`.
 * Pass `run=false` to hold, and change `resetKey` to start over. Used by demos; real apps drive status from the stream.
 */
export function useRevealTicker({
  total,
  run = true,
  stepInterval = 900,
  startDelay = 300,
  resetKey,
}: {
  total: number;
  run?: boolean;
  stepInterval?: number;
  startDelay?: number;
  resetKey?: unknown;
}) {
  const [revealed, setRevealed] = useState(0);
  const key = useRef(resetKey);

  useEffect(() => {
    if (key.current !== resetKey) {
      key.current = resetKey;
      setRevealed(0);
    }
  }, [resetKey]);

  useEffect(() => {
    if (!run || revealed >= total) return;
    const id = window.setTimeout(() => setRevealed((n) => n + 1), revealed === 0 ? startDelay : stepInterval);
    return () => window.clearTimeout(id);
  }, [run, revealed, total, startDelay, stepInterval]);

  return revealed;
}
