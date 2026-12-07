"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RiCheckboxCircleFill } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { MessageActions, type MessageActionsProps } from "./message-actions";

export const AI_DISCLAIMER = "AI Assistant can make mistakes. Check important details.";

/**
 * Response Completion (Figma 1403:2). The streaming → complete hand-off.
 *   completing — a brief "Done" check (fades; never keep it on screen).
 *   complete   — Message Actions settle in beneath the answer, with the disclaimer.
 * The parent flips `state` from "completing" to "complete" after a beat (~1s).
 */
export interface ResponseCompletionProps {
  state: "completing" | "complete";
  children?: ReactNode;
  actions?: MessageActionsProps;
  disclaimer?: ReactNode;
  className?: string;
}

export function ResponseCompletion({ state, children, actions, disclaimer = AI_DISCLAIMER, className }: ResponseCompletionProps) {
  const reduce = useReducedMotion();
  const fade = reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } };
  return (
    <div className={cx("flex flex-col gap-1.5", className)}>
      {children && <div className="flex flex-col gap-3 text-body-1-regular text-text-primary [&_strong]:font-semibold">{children}</div>}
      <AnimatePresence mode="wait" initial={false}>
        {state === "completing" ? (
          <motion.p key="done" {...fade} role="status" className="flex items-center gap-1 text-label-2-medium text-status-success-text">
            <RiCheckboxCircleFill aria-hidden className="size-4 text-status-success-icon" />
            Done
          </motion.p>
        ) : (
          <motion.div key="complete" {...fade} className="flex flex-col gap-2">
            <MessageActions {...actions} />
            {disclaimer && <p className="text-caption-1-medium text-text-tertiary">{disclaimer}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
