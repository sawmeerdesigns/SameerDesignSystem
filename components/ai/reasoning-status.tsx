"use client";

import type { CSSProperties } from "react";
import { DotGrid } from "./agent-thinking";
import { cx } from "@/utils/cx";

/**
 * Reasoning / Status Indicator (Figma 1398:5). Names what the assistant is doing right now
 * ("Searching deals…") with the travelling dot grid and a shimmering status line (BoardUI agent-thinking pattern).
 *   Inline — bare form nested in Thinking and Streaming Response.
 *   Chip   — pilled AI/Surface form for standalone use (e.g. above a form being autofilled).
 * No accent dot here: the dots already mark it live. Announced politely so status changes are read out.
 */
export interface ReasoningStatusProps {
  children: string;
  variant?: "inline" | "chip";
  className?: string;
}

export function ReasoningStatus({ children, variant = "inline", className }: ReasoningStatusProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cx(
        "inline-flex items-center gap-2 text-label-2-medium text-ai-text",
        variant === "chip" && "h-6 rounded-full bg-ai-surface-mid ps-2 pe-3",
        className,
      )}
    >
      <DotGrid className="text-ai-icon" />
      <span className="ai-shimmer-text truncate" style={{ "--ai-shimmer-tone": "var(--ai-text)" } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

/** Solid AI accent dot that marks the active step (Generation Progress). Static: the dots beside it carry the motion. */
export function AiAccentDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx("size-2.5 shrink-0 rounded-full bg-ai-accent", className)} />
  );
}
