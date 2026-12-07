"use client";

import type { ComponentType, ReactNode } from "react";
import {
  Button as AriaButton,
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
} from "react-aria-components";
import type { ModalOverlayProps } from "react-aria-components";
import { RiCloseLine, RiDeleteBinLine, RiErrorWarningLine, RiInformationLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * Modal / Dialog (Figma "Modal/Dialog", 286:2). Blocks the page until the person responds.
 *
 *   <ModalTrigger>
 *     <Button>Delete</Button>
 *     <Modal type="confirmation" title="Delete this component?" cancelLabel="Cancel"
 *            confirmLabel="Delete" onConfirm={remove}>
 *       This can't be undone.
 *     </Modal>
 *   </ModalTrigger>
 *
 * Figma: 332px card, Surface/Raised, Radius/Large, Shadow/White/4, 16px padding, 12px gap.
 * Header = Heading-4 title + 28px round close; body = Body-2 Text/Secondary; footer = optional
 * Cancel link + Confirm button (Actions Dual = `cancelLabel` set, Single = omitted).
 * React Aria supplies focus trap, Escape, scrim-press dismissal and focus return.
 */

type IconComponent = ComponentType<{ className?: string }>;

export type ModalType = "confirmation" | "information" | "warning";

const typeIcons: Record<ModalType, { icon: IconComponent; className: string }> = {
  confirmation: { icon: RiDeleteBinLine, className: "text-icon-primary" },
  information: { icon: RiInformationLine, className: "text-icon-info" },
  warning: { icon: RiErrorWarningLine, className: "text-icon-warning" },
};

export interface ModalContentProps {
  /** Framing; only changes the default icon (delete / info / warning). Default `confirmation`. */
  type?: ModalType;
  title?: ReactNode;
  /** Body text (Text/Secondary) or any content. */
  children?: ReactNode;
  /** Show the top status icon. Pass a component to override the type's default glyph. */
  icon?: IconComponent | boolean;
  showCloseIcon?: boolean;
  /** Dual actions: the Cancel link. Omit for Single. */
  cancelLabel?: string;
  confirmLabel?: string;
  /** Destructive flows can pass `destructive`. Default `primary` (gold, as in Figma). */
  confirmVariant?: "primary" | "destructive";
  /** Called on Confirm; the modal then closes. Return `false` to keep it open. */
  onConfirm?: () => void | boolean;
  isConfirmLoading?: boolean;
  /** Hide the whole footer (e.g. a form supplies its own). */
  hideFooter?: boolean;
  "aria-label"?: string;
  className?: string;
}

/** The dialog card itself. Rendered by `Modal`; also usable inline (gallery, docs). */
export function ModalContent({
  type = "confirmation",
  title,
  children,
  icon = false,
  showCloseIcon = true,
  cancelLabel,
  confirmLabel = "Confirm",
  confirmVariant = "primary",
  onConfirm,
  isConfirmLoading,
  hideFooter,
  "aria-label": ariaLabel,
  className,
}: ModalContentProps) {
  const fallback = typeIcons[type];
  const Icon = typeof icon === "function" ? icon : icon ? fallback.icon : null;

  return (
    <AriaDialog
      aria-label={ariaLabel}
      role={type === "confirmation" ? "alertdialog" : "dialog"}
      className={cx(
        "relative flex w-[332px] max-w-full flex-col gap-3 rounded-large bg-surface-raised p-4 shadow-white-4 outline-none",
        className,
      )}
    >
      {({ close }) => (
        <>
          {Icon && (
            <div className="flex h-8 items-center justify-center">
              <Icon aria-hidden className={cx("size-6", fallback.className)} />
            </div>
          )}
          {(title || showCloseIcon) && (
            <div className="flex items-center justify-between gap-2">
              {title && (
                <AriaHeading slot="title" className="min-w-0 flex-1 text-heading-4-semibold text-text-primary">
                  {title}
                </AriaHeading>
              )}
              {showCloseIcon && (
                <AriaButton
                  aria-label="Close"
                  onPress={close}
                  className="ms-auto flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-icon-primary outline-none transition-colors duration-120 hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  <RiCloseLine aria-hidden className="size-5" />
                </AriaButton>
              )}
            </div>
          )}
          {children && <div className="text-body-2-regular text-text-secondary tabular-nums">{children}</div>}
          {!hideFooter && (
            <div className="flex items-center justify-end gap-2">
              {cancelLabel && (
                <AriaButton
                  onPress={close}
                  className="cursor-pointer rounded-small text-body-2-regular text-text-secondary outline-none transition-colors duration-120 hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  {cancelLabel}
                </AriaButton>
              )}
              <Button
                variant={confirmVariant}
                size="md"
                isLoading={isConfirmLoading}
                onPress={() => {
                  if (onConfirm?.() !== false) close();
                }}
              >
                {confirmLabel}
              </Button>
            </div>
          )}
        </>
      )}
    </AriaDialog>
  );
}

export interface ModalProps
  extends ModalContentProps,
    Pick<ModalOverlayProps, "isOpen" | "defaultOpen" | "onOpenChange" | "isDismissable" | "isKeyboardDismissDisabled"> {
  overlayClassName?: string;
}

/** Scrim + centred `ModalContent`. Put it inside `ModalTrigger`, or control it with `isOpen`. */
export function Modal({
  isOpen,
  defaultOpen,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled,
  overlayClassName,
  ...content
}: ModalProps) {
  const direction = useDirection();
  return (
    <AriaModalOverlay
      dir={direction}
      isOpen={isOpen}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      className={cx(
        "fixed inset-0 z-100 flex items-center justify-center bg-surface-scrim p-4",
        "transition-opacity duration-200 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0",
        overlayClassName,
      )}
    >
      <AriaModal className="outline-none transition-transform duration-200 ease-standard motion-safe:data-[entering]:scale-95 motion-safe:data-[exiting]:scale-95">
        <ModalContent {...content} />
      </AriaModal>
    </AriaModalOverlay>
  );
}

/** Wraps the trigger (a react-aria pressable, e.g. Button) and the `Modal`. */
export const ModalTrigger = AriaDialogTrigger;
