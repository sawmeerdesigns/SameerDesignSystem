"use client";

import type { ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import { RiCheckLine, RiErrorWarningLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

/**
 * Stepper: numbered progress through a fixed sequence. Steps before `currentStep` are complete
 * (check), the current one is gold with aria-current="step", the rest are upcoming. `errorSteps`
 * marks steps that need attention. With `onStepPress`, complete and error steps become buttons.
 *
 * Wizard: Stepper + body + Back / Continue / Finish footer. Controlled through `currentStep`.
 */

export interface StepperStep {
  id: string;
  label: string;
  description?: string;
}

export type StepState = "complete" | "current" | "upcoming" | "error";

export interface StepperProps {
  steps: StepperStep[];
  /** Zero-based index of the current step. */
  currentStep: number;
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md";
  /** Ids of steps in an error state. */
  errorSteps?: string[];
  /** Makes complete and error steps pressable, e.g. to go back and fix them. */
  onStepPress?: (index: number, step: StepperStep) => void;
  "aria-label"?: string;
  className?: string;
}

const indicator = {
  base: "flex shrink-0 items-center justify-center rounded-full tabular-nums transition-colors duration-120 ease-standard",
  size: { sm: "size-6 text-label-3-medium", md: "size-8 text-label-2-medium" },
  icon: { sm: "size-3.5", md: "size-4" },
  state: {
    complete: "bg-surface-secondary text-icon-primary",
    current: "bg-action-primary text-text-button-primary",
    upcoming: "border border-border-default text-text-tertiary",
    error: "border border-status-error-border bg-status-error-surface text-status-error-icon",
  },
};

export function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  size = "md",
  errorSteps = [],
  onStepPress,
  "aria-label": ariaLabel = "Progress",
  className,
}: StepperProps) {
  const vertical = orientation === "vertical";
  return (
    <ol aria-label={ariaLabel} className={cx("flex", vertical ? "flex-col" : "items-start gap-2", className)}>
      {steps.map((step, i) => {
        const state: StepState = errorSteps.includes(step.id) ? "error" : i < currentStep ? "complete" : i === currentStep ? "current" : "upcoming";
        const isLast = i === steps.length - 1;
        const Icon = state === "complete" ? RiCheckLine : state === "error" ? RiErrorWarningLine : null;
        const stateText = state === "complete" ? "completed" : state === "error" ? "needs attention" : state === "upcoming" ? "not started" : undefined;
        const pressable = onStepPress && (state === "complete" || state === "error");

        const content = (
          <>
            <span className={cx(indicator.base, indicator.size[size], indicator.state[state])}>
              {Icon ? <Icon aria-hidden className={indicator.icon[size]} /> : i + 1}
            </span>
            <span className={cx("flex min-w-0 flex-col", size === "md" ? "pt-1.5" : "pt-0.5", vertical && "pb-5")}>
              <span
                className={cx(
                  "text-label-2-medium",
                  !vertical && "whitespace-nowrap",
                  state === "current" ? "text-text-primary" : state === "error" ? "text-status-error-text" : "text-text-secondary",
                  pressable && "group-hover:underline",
                )}
              >
                {step.label}
                {stateText && <span className="sr-only">, {stateText}</span>}
              </span>
              {step.description && <span className="text-caption-1-medium text-text-tertiary">{step.description}</span>}
            </span>
          </>
        );

        const rowClass = "flex items-start gap-2 rounded-small text-start";
        return (
          <li
            key={step.id}
            aria-current={state === "current" ? "step" : undefined}
            className={cx("relative flex", vertical ? "flex-col" : "min-w-0 flex-1 items-start gap-2 last:flex-none")}
          >
            {pressable ? (
              <AriaButton
                onPress={() => onStepPress(i, step)}
                className={cx(rowClass, "group cursor-pointer outline-none data-focus-visible:ring-2 data-focus-visible:ring-focus-ring")}
              >
                {content}
              </AriaButton>
            ) : (
              <div className={rowClass}>{content}</div>
            )}
            {!isLast &&
              (vertical ? (
                <span
                  aria-hidden
                  className={cx(
                    "absolute top-0 bottom-0 w-px -translate-x-1/2 rtl:translate-x-1/2",
                    size === "md" ? "start-4 mt-9 mb-1" : "start-3 mt-7 mb-1",
                    i < currentStep ? "bg-border-strong" : "bg-border-default",
                  )}
                />
              ) : (
                <span
                  aria-hidden
                  className={cx("h-px min-w-4 flex-1 self-start", size === "md" ? "mt-4" : "mt-3", i < currentStep ? "bg-border-strong" : "bg-border-default")}
                />
              ))}
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------------------------------------------------------- Wizard */

export interface WizardProps extends Pick<StepperProps, "steps" | "currentStep" | "errorSteps" | "size"> {
  /** Called with the new index on Back, Continue, or pressing a completed step. */
  onStepChange: (index: number) => void;
  onFinish?: () => void;
  children: ReactNode;
  backLabel?: string;
  nextLabel?: string;
  finishLabel?: string;
  isNextDisabled?: boolean;
  /** Spinner on Continue / Finish while async work runs. */
  isLoading?: boolean;
  showBack?: boolean;
  /** Let people jump back to completed steps from the stepper. */
  allowStepNavigation?: boolean;
  /** Left side of the footer, e.g. "4 of 5 columns mapped". */
  footerStart?: ReactNode;
  className?: string;
}

export function Wizard({
  steps,
  currentStep,
  errorSteps,
  size = "sm",
  onStepChange,
  onFinish,
  children,
  backLabel = "Back",
  nextLabel = "Continue",
  finishLabel = "Finish",
  isNextDisabled,
  isLoading,
  showBack = true,
  allowStepNavigation = true,
  footerStart,
  className,
}: WizardProps) {
  const isLast = currentStep === steps.length - 1;
  return (
    <div className={cx("flex flex-col rounded-large border border-border-subtle bg-surface-raised", className)}>
      <div className="border-b border-border-subtle px-4 py-3">
        <Stepper
          steps={steps}
          currentStep={currentStep}
          errorSteps={errorSteps}
          size={size}
          onStepPress={allowStepNavigation ? (i) => onStepChange(i) : undefined}
        />
      </div>
      <div className="flex flex-col gap-3 px-4 py-4">{children}</div>
      <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-4 py-2.5">
        <div className="min-w-0 text-caption-1-medium text-text-tertiary tabular-nums">{footerStart}</div>
        <div className="flex gap-2">
          {showBack && (
            <Button variant="secondary" isDisabled={currentStep === 0 || isLoading} onPress={() => onStepChange(currentStep - 1)}>
              {backLabel}
            </Button>
          )}
          <Button
            isDisabled={isNextDisabled}
            isLoading={isLoading}
            onPress={() => (isLast ? onFinish?.() : onStepChange(currentStep + 1))}
          >
            {isLast ? finishLabel : nextLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
