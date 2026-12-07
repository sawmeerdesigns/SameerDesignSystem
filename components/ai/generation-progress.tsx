import { RiCheckLine } from "@remixicon/react";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";
import { AiAccentDot } from "./reasoning-status";

/**
 * Generation Progress (Figma 1400:2). Named stages for a longer generation.
 * Done = success check · Active = AI accent + dots (AI/Text label) · Pending = quiet ring.
 * `activeIndex` equal to `steps.length` means complete. The AI accent marks the active step only.
 */
export interface GenerationProgressProps {
  steps?: string[];
  activeIndex: number;
  className?: string;
}

export function GenerationProgress({
  steps = ["Analyzing", "Searching", "Drafting", "Formatting"],
  activeIndex,
  className,
}: GenerationProgressProps) {
  return (
    <ol
      aria-label="Generation progress"
      className={cx("flex flex-col gap-1 rounded-large border border-border-subtle bg-surface-secondary p-4", className)}
    >
      {steps.map((step, i) => {
        const state = i < activeIndex ? "done" : i === activeIndex ? "active" : "pending";
        return (
          <li
            key={step}
            aria-current={state === "active" ? "step" : undefined}
            className={cx(
              "flex h-6.5 items-center gap-2 text-body-2-regular",
              state === "active" ? "text-ai-text" : "text-text-secondary",
            )}
          >
            <span className="flex size-4 shrink-0 items-center justify-center">
              {state === "done" && (
                <span className="flex size-4 items-center justify-center rounded-full bg-status-success-surface">
                  <RiCheckLine aria-hidden className="size-3 text-status-success-icon" />
                </span>
              )}
              {state === "active" && <AiAccentDot />}
              {state === "pending" && <span aria-hidden className="size-3.5 rounded-full border-[1.5px] border-border-strong" />}
            </span>
            {step}
            {state === "active" && <LoadingDots label={null} className="w-5 gap-1 text-ai-icon" />}
            <span className="sr-only">{state === "done" ? "(done)" : state === "active" ? "(in progress)" : "(pending)"}</span>
          </li>
        );
      })}
    </ol>
  );
}
