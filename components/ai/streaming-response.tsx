import type { ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ReasoningStatus } from "./reasoning-status";
import { StreamedText } from "./streamed-text";

/**
 * Streaming Response (Figma 1354:2) + Partial Response (Figma 1402:2).
 *   Connecting — no text yet, only the status line.
 *   Generating — partial text streams in above the status line.
 *   `showCursor` adds the trailing AI cursor that marks the growing edge (Partial Response).
 * A string `children` streams through StreamedText (line-level blur-in, BoardUI pattern); nodes render as-is.
 * Breakpoint agnostic; fills the answer column. Text is a polite live region; hide Message Actions while streaming.
 */
export interface StreamingResponseProps {
  /** Partial answer so far. Omit while connecting. */
  children?: ReactNode;
  status?: string;
  showCursor?: boolean;
  className?: string;
}

export function StreamingResponse({ children, status = "Connecting…", showCursor = false, className }: StreamingResponseProps) {
  return (
    <div className={cx("flex flex-col gap-1", className)}>
      {typeof children === "string" ? (
        <StreamedText text={children} isStreaming={showCursor} />
      ) : children && (
        <p aria-live="polite" aria-busy="true" className="text-body-1-regular text-text-primary">
          {children}
          {showCursor && (
            <span
              aria-hidden
              className="ms-1 inline-block h-5 w-0.5 translate-y-1 rounded-full bg-ai-border motion-safe:animate-pulse"
            />
          )}
        </p>
      )}
      <ReasoningStatus>{status}</ReasoningStatus>
    </div>
  );
}
