"use client";

import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { RiRefreshLine } from "@remixicon/react";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Retry Response (Figma 1363:2). Compact inline control that re-runs a failed request.
 * Refresh icon + "Retry" / "Try again" in Text/Link; hover/pressed tint + underline; gold focus ring.
 * Retrying swaps to dots + "Retrying…" and blocks presses. Breakpoint agnostic.
 */
export interface RetryButtonProps extends Omit<AriaButtonProps, "children" | "className"> {
  label?: string;
  isRetrying?: boolean;
  className?: string;
}

export function RetryButton({ label = "Retry", isRetrying = false, className, ...props }: RetryButtonProps) {
  return (
    <AriaButton
      {...props}
      isPending={isRetrying}
      className={cx(
        "inline-flex h-6 w-fit cursor-pointer items-center gap-1 rounded-small px-1 text-label-1-medium text-text-link outline-none",
        "transition-colors duration-120 ease-standard motion-reduce:transition-none",
        "hover:bg-surface-secondary-hover hover:underline data-pressed:bg-surface-secondary-pressed data-pressed:underline",
        "focus-visible:underline focus-visible:ring-2 focus-visible:ring-focus-ring",
        "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled disabled:no-underline",
        "data-pending:cursor-default data-pending:bg-transparent data-pending:text-text-secondary data-pending:no-underline",
        className,
      )}
    >
      {isRetrying ? (
        <>
          <LoadingDots label={null} className="w-5 gap-1" />
          Retrying…
        </>
      ) : (
        <>
          <RiRefreshLine aria-hidden className="size-4" />
          {label}
        </>
      )}
    </AriaButton>
  );
}
