"use client";

import { RiErrorWarningLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { RetryButton } from "./retry-button";

/**
 * Response Error (Figma 1358:23871). Inline in place of the answer, on Status/Error tokens, never the gradient.
 * Icon + message, optional guidance line, Retry beneath. Kept inline (not a card) so it reads as part of the flow.
 */
export type ResponseErrorType = "generation-failed" | "offline" | "rate-limited" | "content-filtered" | "too-long";

const copy: Record<ResponseErrorType, { message: string; detail?: string; retry: string }> = {
  "generation-failed": { message: "Something went wrong generating this answer.", retry: "Retry" },
  offline: { message: "You are offline. Check your connection and try again.", retry: "Retry" },
  "rate-limited": { message: "You have hit the rate limit.", detail: "Try again in 30 seconds.", retry: "Retry" },
  "content-filtered": { message: "This response was blocked by a content filter.", detail: "Rephrasing your request may help.", retry: "Try again" },
  "too-long": { message: "The answer was too long to finish.", detail: "Ask for a shorter or more specific answer.", retry: "Retry" },
};

export interface ResponseErrorProps {
  type?: ResponseErrorType;
  /** Overrides the type's default message / guidance (e.g. a live rate-limit countdown). */
  message?: string;
  detail?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
}

export function ResponseError({ type = "generation-failed", message, detail, onRetry, isRetrying, className }: ResponseErrorProps) {
  const c = copy[type];
  const guidance = detail ?? c.detail;
  return (
    <div role="alert" className={cx("flex flex-col gap-1", className)}>
      <p className="flex items-start gap-1.5 text-body-1-regular text-status-error-text">
        <RiErrorWarningLine aria-hidden className="mt-0.5 size-4.5 shrink-0 text-status-error-icon" />
        {message ?? c.message}
      </p>
      {guidance && <p className="ps-6 text-body-2-regular text-text-secondary">{guidance}</p>}
      {onRetry && <RetryButton label={c.retry} onPress={onRetry} isRetrying={isRetrying} className="ms-5" />}
    </div>
  );
}
