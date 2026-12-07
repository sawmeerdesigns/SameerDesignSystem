"use client";

import type { ReactNode } from "react";
import { RiCheckboxCircleLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { AiActionButton } from "./ai-action-button";
import { ReasoningStatus } from "./reasoning-status";

/**
 * Autofill (Figma 1412:2). Form-level control that populates several AI-assisted Inputs at once from CRM
 * context. The trigger is an AI Action Button configuration; the orchestration is the new behaviour.
 *   Idle    — "Autofill from CRM"
 *   Filling — "Autofilling…" + Reasoning Status chip; the fields render their generating state
 *   Filled  — "Autofilled" (Filled appearance); fields show the suggestion, still editable
 * Pass the fields as children and drive their `status` from the same state.
 */
export type AutofillStatus = "idle" | "filling" | "filled";

export interface AutofillProps {
  title: string;
  status: AutofillStatus;
  onAutofill: () => void;
  fillingText?: string;
  children: ReactNode;
  isDisabled?: boolean;
  className?: string;
}

export function Autofill({ title, status, onAutofill, fillingText = "Filling from the deal record…", children, isDisabled, className }: AutofillProps) {
  return (
    <section aria-label={title} aria-busy={status === "filling"} className={cx("flex w-full flex-col gap-4", className)}>
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-heading-4-semibold text-text-primary">{title}</h3>
        <AiActionButton
          appearance={status === "filled" ? "filled" : "outline"}
          icon={status === "filled" ? RiCheckboxCircleLine : undefined}
          isLoading={status === "filling"}
          onPress={onAutofill}
          isDisabled={isDisabled}
        >
          {status === "idle" ? "Autofill from CRM" : status === "filling" ? "Autofilling…" : "Autofilled"}
        </AiActionButton>
      </header>
      {status === "filling" && <ReasoningStatus variant="chip" className="w-fit">{fillingText}</ReasoningStatus>}
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}
