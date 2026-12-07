"use client";

import { useEffect, useRef, useState } from "react";
import { RiThumbDownLine, RiThumbUpLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/label/chip";
import { Textarea } from "@/components/base/input/textarea";
import { cx } from "@/utils/cx";

/**
 * Answer Feedback. Rates an assistant answer; neutral throughout (no AI accent, it isn't an AI action).
 * States: Idle (thumbs up / down) · Reasons (after thumbs down: reason chips, optional note, Submit / Cancel)
 *         · Thanks ("Thanks for the feedback" + Undo). Thumbs up goes straight to Thanks.
 * The thank-you line is announced through a polite live region; focus moves to Undo after a rating.
 */
export type FeedbackStep = "idle" | "reasons" | "thanks";

export interface AnswerFeedback {
  rating: "up" | "down";
  reasons?: string[];
  comment?: string;
}

export interface AnswerFeedbackProps {
  onFeedback?: (feedback: AnswerFeedback) => void;
  /** Called when Undo clears a submitted rating. */
  onUndo?: () => void;
  /** @default ["Wrong numbers", "Missing source", "Out of date", "Other"] */
  reasons?: string[];
  /** Starting step, for demos and restoring a saved rating. */
  defaultStep?: FeedbackStep;
  className?: string;
}

export function AnswerFeedback({
  onFeedback,
  onUndo,
  reasons = ["Wrong numbers", "Missing source", "Out of date", "Other"],
  defaultStep = "idle",
  className,
}: AnswerFeedbackProps) {
  const [step, setStep] = useState<FeedbackStep>(defaultStep);
  const [picked, setPicked] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const undoRef = useRef<HTMLButtonElement>(null);
  const acted = useRef(false);

  useEffect(() => {
    if (step === "thanks" && acted.current) undoRef.current?.focus();
  }, [step]);

  const finish = (feedback: AnswerFeedback) => {
    acted.current = true;
    onFeedback?.(feedback);
    setStep("thanks");
  };
  const reset = () => {
    setPicked([]);
    setComment("");
    setStep("idle");
  };

  return (
    <div className={cx("flex flex-col gap-3", className)}>
      <div className="flex min-h-6 items-center gap-0.5">
        {step === "thanks" ? (
          <span className="flex items-center gap-2 text-body-3-regular text-text-secondary">
            Thanks for the feedback
            <Button
              ref={undoRef}
              variant="ghost"
              size="sm"
              className="px-1.5"
              onPress={() => {
                onUndo?.();
                reset();
              }}
            >
              Undo
            </Button>
          </span>
        ) : (
          <>
            <IconButton icon={RiThumbUpLine} label="Good answer" size="sm" onPress={() => finish({ rating: "up" })} />
            <IconButton
              icon={RiThumbDownLine}
              label="Bad answer"
              size="sm"
              aria-expanded={step === "reasons"}
              className={cx(step === "reasons" && "bg-surface-primary-pressed text-text-primary")}
              onPress={() => (step === "reasons" ? reset() : setStep("reasons"))}
            />
          </>
        )}
      </div>

      {/* Polite live region: always mounted so the change is announced */}
      <span role="status" className="sr-only">
        {step === "thanks" ? "Thanks for the feedback" : ""}
      </span>

      {step === "reasons" && (
        <form
          aria-label="What went wrong"
          className="flex max-w-md flex-col gap-3 rounded-large border border-border-subtle bg-surface-primary p-3"
          onSubmit={(e) => {
            e.preventDefault();
            finish({ rating: "down", reasons: picked, comment: comment.trim() || undefined });
          }}
        >
          <p className="text-label-2-medium text-text-primary">What went wrong</p>
          <div role="group" aria-label="Reasons" className="flex flex-wrap gap-2">
            {reasons.map((r) => (
              <Chip
                key={r}
                type="filter"
                isSelected={picked.includes(r)}
                onChange={(on) => setPicked((p) => (on ? [...p, r] : p.filter((x) => x !== r)))}
              >
                {r}
              </Chip>
            ))}
          </div>
          <Textarea label="Anything else (optional)" placeholder="Q3 pipeline should be $1.2M, not $980K" rows={2} value={comment} onChange={setComment} />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onPress={reset}>
              Cancel
            </Button>
            <Button variant="neutral" size="sm" type="submit">
              Submit
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
