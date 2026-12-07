"use client";

import type { ReactNode } from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
} from "react-aria-components";
import type { DialogRenderProps, ModalOverlayProps } from "react-aria-components";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * Bottom Sheet (Figma 719:2). The Phone presentation of Modal content: Modal on Tablet/Desktop,
 * Bottom Sheet on Phone. Surface/Raised, Radius/Large top corners, Shadow/White/4, 12/20/24 padding,
 * 16 gap. Grabber 40x4 Border/Strong; title Heading-4; text Body-2 Text/Secondary; actions = up to
 * three full-width large Buttons stacked with 8px gap.
 *
 *   <BottomSheetTrigger>
 *     <Button>Options</Button>
 *     <BottomSheet title="Sheet title" description="…"
 *       actions={({ close }) => <Button size="lg" onPress={close}>Confirm</Button>} />
 *   </BottomSheetTrigger>
 *
 * Dismisses on scrim tap and Escape; focus is trapped and returned. Swipe-to-dismiss is not built.
 */

export interface BottomSheetContentProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Extra content between the text and the actions. */
  children?: ReactNode;
  /** Stacked action buttons (stretched to full width). A function receives `close`. */
  actions?: ReactNode | ((renderProps: DialogRenderProps) => ReactNode);
  "aria-label"?: string;
  className?: string;
}

export function BottomSheetContent({ title, description, children, actions, "aria-label": ariaLabel, className }: BottomSheetContentProps) {
  return (
    <AriaDialog
      aria-label={ariaLabel}
      className={cx(
        "flex w-full flex-col items-center gap-4 rounded-t-large bg-surface-raised px-5 pt-3 pb-6 shadow-white-4 outline-none",
        className,
      )}
    >
      {(renderProps) => (
        <>
          <div aria-hidden className="h-1 w-10 rounded-full bg-border-strong" />
          {title && (
            <AriaHeading slot="title" className="w-full text-heading-4-semibold text-text-primary">
              {title}
            </AriaHeading>
          )}
          {description && <p className="w-full text-body-2-regular text-text-secondary">{description}</p>}
          {children && <div className="w-full">{children}</div>}
          {actions && (
            <div className="flex w-full flex-col gap-2 *:w-full">
              {typeof actions === "function" ? actions(renderProps) : actions}
            </div>
          )}
        </>
      )}
    </AriaDialog>
  );
}

export interface BottomSheetProps
  extends BottomSheetContentProps,
    Pick<ModalOverlayProps, "isOpen" | "defaultOpen" | "onOpenChange" | "isDismissable"> {}

export function BottomSheet({ isOpen, defaultOpen, onOpenChange, isDismissable = true, ...content }: BottomSheetProps) {
  const direction = useDirection();
  return (
    <AriaModalOverlay
      dir={direction}
      isOpen={isOpen}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      className="fixed inset-0 z-100 flex items-end justify-center bg-surface-scrim transition-opacity duration-320 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0"
    >
      <AriaModal className="max-h-[90%] w-full max-w-[480px] overflow-y-auto outline-none transition-transform duration-320 ease-emphasized motion-safe:data-[entering]:translate-y-full motion-safe:data-[exiting]:translate-y-full">
        <BottomSheetContent {...content} />
      </AriaModal>
    </AriaModalOverlay>
  );
}

export const BottomSheetTrigger = AriaDialogTrigger;
