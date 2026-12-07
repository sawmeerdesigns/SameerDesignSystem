"use client";

import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { RiStopLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Response Interruption (Figma 1403:76). The person stopped mid-stream: the partial answer stays visible,
 * followed by "You stopped this answer" with Continue (resume) and Regenerate (start over).
 */
export interface ResponseInterruptionProps {
  /** The preserved partial answer. */
  children?: ReactNode;
  onContinue?: () => void;
  onRegenerate?: () => void;
  isDisabled?: boolean;
  className?: string;
}

const linkClass =
  "cursor-pointer rounded-small text-body-2-regular text-text-link underline underline-offset-2 outline-none hover:text-text-brand focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled";

export function ResponseInterruption({ children, onContinue, onRegenerate, isDisabled, className }: ResponseInterruptionProps) {
  return (
    <div className={cx("flex flex-col gap-4", className)}>
      {children && <div className="flex flex-col gap-3 text-body-1-regular text-text-primary [&_strong]:font-semibold">{children}</div>}
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-2-regular text-text-secondary">
        <span className="inline-flex items-center gap-1.5">
          <RiStopLine aria-hidden className="size-3.5 text-icon-secondary" />
          You stopped this answer
        </span>
        <span className="inline-flex items-center gap-2">
          {onContinue && (
            <Button onPress={onContinue} isDisabled={isDisabled} className={linkClass}>
              Continue
            </Button>
          )}
          {onRegenerate && (
            <Button onPress={onRegenerate} isDisabled={isDisabled} className={linkClass}>
              Regenerate
            </Button>
          )}
        </span>
      </p>
    </div>
  );
}
