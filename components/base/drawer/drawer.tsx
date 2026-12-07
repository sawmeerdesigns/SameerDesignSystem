"use client";

import type { ReactNode } from "react";
import {
  Button as AriaButton,
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
} from "react-aria-components";
import type { ModalOverlayProps } from "react-aria-components";
import { RiCloseLine } from "@remixicon/react";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * Drawer (Figma 657:2). An edge panel over Surface/Scrim for a focused task while the page stays
 * in view. Panel: 400px, Surface/Raised, full height. Header: Heading-3 title + close (Icon/Primary),
 * 16/20 padding. Content: scrollable, 16 padding, 12 gap, Body-2 Text/Primary. Footer (optional):
 * Border/Default top rule, 24 / 16-20 padding, 12 gap, end-aligned.
 *
 *   <DrawerTrigger>
 *     <Button>Edit</Button>
 *     <Drawer title="Edit contact" footer={<Button>Save</Button>}>…</Drawer>
 *   </DrawerTrigger>
 *
 * `side` is logical (`end` = Figma Right in LTR, flips in RTL).
 */

export type DrawerSide = "start" | "end";

export interface DrawerContentProps {
  title?: ReactNode;
  children?: ReactNode;
  /** Footer actions. Omit to hide the footer (Figma Show Footer = false). */
  footer?: ReactNode;
  showClose?: boolean;
  "aria-label"?: string;
  className?: string;
}

/** The panel. Rendered by `Drawer`; also usable inline. */
export function DrawerContent({ title, children, footer, showClose = true, "aria-label": ariaLabel, className }: DrawerContentProps) {
  return (
    <AriaDialog aria-label={ariaLabel} className={cx("flex h-full w-[400px] max-w-full flex-col bg-surface-raised outline-none", className)}>
      {({ close }) => (
        <>
          <div className="flex items-center justify-between gap-3 px-4 py-5">
            {title && (
              <AriaHeading slot="title" className="min-w-0 truncate text-heading-3-semibold text-text-primary">
                {title}
              </AriaHeading>
            )}
            {showClose && (
              <AriaButton
                aria-label="Close"
                onPress={close}
                className="-m-2 ms-auto flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-icon-primary outline-none transition-colors duration-120 hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <RiCloseLine aria-hidden className="size-6" />
              </AriaButton>
            )}
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4 text-body-2-regular text-text-primary">
            {children}
          </div>
          {footer && (
            <div className="flex items-center justify-end gap-3 border-t border-border-default px-6 pt-4 pb-5">{footer}</div>
          )}
        </>
      )}
    </AriaDialog>
  );
}

export interface DrawerProps
  extends DrawerContentProps,
    Pick<ModalOverlayProps, "isOpen" | "defaultOpen" | "onOpenChange" | "isDismissable"> {
  side?: DrawerSide;
}

const slide: Record<DrawerSide, string> = {
  end: "justify-end [--from:100%] rtl:[--from:-100%]",
  start: "justify-start [--from:-100%] rtl:[--from:100%]",
};

export function Drawer({ side = "end", isOpen, defaultOpen, onOpenChange, isDismissable = true, ...content }: DrawerProps) {
  const direction = useDirection();
  return (
    <AriaModalOverlay
      dir={direction}
      isOpen={isOpen}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      className={cx(
        "fixed inset-0 z-100 flex bg-surface-scrim",
        "transition-opacity duration-320 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0",
        slide[side],
      )}
    >
      <AriaModal className="h-full max-w-full outline-none transition-transform duration-320 ease-emphasized motion-safe:data-[entering]:translate-x-(--from) motion-safe:data-[exiting]:translate-x-(--from)">
        <DrawerContent {...content} />
      </AriaModal>
    </AriaModalOverlay>
  );
}

export const DrawerTrigger = AriaDialogTrigger;
