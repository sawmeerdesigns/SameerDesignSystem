"use client";

import type { ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiCheckboxCircleFill,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiMailLine,
  RiTimeLine,
  RiUserLine,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Action Card (Assistant Message part, Figma 1308:1437). A CRM change the assistant proposes.
 * Types: Update deal · Create task · Draft email · Schedule meeting · Update contact.
 * States: pending (Approve / Edit / Dismiss) · running (Applying…) · done (Applied + Undo)
 *         · dismissed (muted, Restore) · failed (Status/Error edge, Retry).
 * Surface/Raised · Border/Subtle · Radius/Large · Shadow/White/1 · 420 max.
 */
export type ActionCardType = "update-deal" | "create-task" | "draft-email" | "schedule-meeting" | "update-contact";
export type ActionCardState = "pending" | "running" | "done" | "dismissed" | "failed";

const types: Record<ActionCardType, { title: string; icon: typeof RiMailLine }> = {
  "update-deal": { title: "Update deal", icon: RiArrowRightUpLine },
  "create-task": { title: "Create task", icon: RiCheckboxCircleLine },
  "draft-email": { title: "Draft email", icon: RiMailLine },
  "schedule-meeting": { title: "Schedule meeting", icon: RiTimeLine },
  "update-contact": { title: "Update contact", icon: RiUserLine },
};

export interface ActionCardProps {
  type: ActionCardType;
  state?: ActionCardState;
  /** Overrides the type's default title. */
  title?: string;
  children: ReactNode;
  onApprove?: () => void;
  onEdit?: () => void;
  onDismiss?: () => void;
  onUndo?: () => void;
  onRestore?: () => void;
  onRetry?: () => void;
  className?: string;
}

const linkClass =
  "cursor-pointer rounded-small text-label-2-medium text-text-link outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring";

export function ActionCard({
  type,
  state = "pending",
  title,
  children,
  onApprove,
  onEdit,
  onDismiss,
  onUndo,
  onRestore,
  onRetry,
  className,
}: ActionCardProps) {
  const { title: defaultTitle, icon: Icon } = types[type];
  const dismissed = state === "dismissed";
  return (
    <article
      aria-label={title ?? defaultTitle}
      className={cx(
        "flex w-full max-w-105 flex-col rounded-large border bg-surface-raised shadow-white-1",
        state === "failed" ? "border-status-error-border" : "border-border-subtle",
        dismissed && "bg-surface-disabled",
        className,
      )}
    >
      <div className={cx("flex flex-col gap-3 p-4", dismissed && "opacity-60")}>
        <header className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-default bg-surface-icon">
            <Icon aria-hidden className="size-4 text-icon-brand" />
          </span>
          <span className="flex flex-col">
            <span className="text-label-1-medium text-text-primary">{title ?? defaultTitle}</span>
            <span className="text-caption-1-medium text-text-tertiary">Proposed by AI Assistant</span>
          </span>
        </header>
        <div className="text-body-2-regular text-text-primary">{children}</div>
      </div>
      <footer aria-live="polite" className="flex min-h-10 items-center justify-between gap-2 border-t border-border-subtle px-4 py-2">
        {state === "pending" && (
          <>
            <span className="flex gap-1.5">
              <Button size="sm" onPress={onApprove}>
                Approve
              </Button>
              <Button size="sm" variant="secondary" onPress={onEdit}>
                Edit
              </Button>
            </span>
            <Button size="sm" variant="ghost" onPress={onDismiss}>
              Dismiss
            </Button>
          </>
        )}
        {state === "running" && (
          <span className="flex items-center gap-1 text-label-2-medium text-text-secondary">
            <LoadingDots label={null} className="w-5 gap-1" />
            Applying…
          </span>
        )}
        {state === "done" && (
          <>
            <span className="flex items-center gap-1 text-label-2-medium text-status-success-text">
              <RiCheckboxCircleFill aria-hidden className="size-4 text-status-success-icon" />
              Applied
            </span>
            {onUndo && <AriaButton onPress={onUndo} className={linkClass}>Undo</AriaButton>}
          </>
        )}
        {dismissed && (
          <>
            <span className="text-label-2-medium text-text-secondary">Dismissed</span>
            {onRestore && <AriaButton onPress={onRestore} className={linkClass}>Restore</AriaButton>}
          </>
        )}
        {state === "failed" && (
          <>
            <span className="flex items-center gap-1 text-label-2-medium text-status-error-text">
              <RiErrorWarningLine aria-hidden className="size-4 text-status-error-icon" />
              Couldn’t apply this change.
            </span>
            {onRetry && <AriaButton onPress={onRetry} className={linkClass}>Retry</AriaButton>}
          </>
        )}
      </footer>
    </article>
  );
}

/** "Stage  Proposal → Negotiation" change line for Update deal / Update contact cards. */
export function ActionCardChange({ label, from, to }: { label: string; from: ReactNode; to: ReactNode }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-2-regular">
      <span className="text-text-primary">{label}</span>
      <span className="text-text-secondary">{from}</span>
      <RiArrowRightLine aria-label="to" className="size-4 text-icon-secondary rtl:rotate-180" />
      <span className="text-text-brand">{to}</span>
    </p>
  );
}
