"use client";

import type { ReactNode } from "react";
import { Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Popover as AriaPopover } from "react-aria-components";
import type { DialogRenderProps, PopoverProps as AriaPopoverProps } from "react-aria-components";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * Popover (Figma 661:2). The lightest overlay: anchored to a trigger, dismissed on outside press
 * or Escape, focus returns to the trigger. Surface/Raised, Border/Default, Radius/Default,
 * Shadow/White/2, 12px padding, Body-2 Text/Primary; 280px wide by default. Content is a slot.
 *
 *   <PopoverTrigger>
 *     <Button variant="secondary">Details</Button>
 *     <Popover>Arbitrary content…</Popover>
 *   </PopoverTrigger>
 */

export interface PopoverProps extends Omit<AriaPopoverProps, "children" | "className"> {
  children: ReactNode | ((renderProps: DialogRenderProps) => ReactNode);
  /** Accessible name when the content has no heading. */
  "aria-label"?: string;
  className?: string;
}

export function Popover({ children, "aria-label": ariaLabel, className, offset = 8, ...props }: PopoverProps) {
  const direction = useDirection();
  return (
    <AriaPopover
      dir={direction}
      offset={offset}
      {...props}
      className={cx(
        "w-70 max-w-[calc(100vw-2rem)] rounded-default border border-border-default bg-surface-raised p-3 text-body-2-regular text-text-primary shadow-white-3",
        "transition-[opacity,translate] duration-120 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0",
        // Opens from the trigger: starts 4px toward it, then settles.
        "motion-safe:data-[entering]:data-[placement=bottom]:-translate-y-1 motion-safe:data-[entering]:data-[placement=top]:translate-y-1",
        "motion-safe:data-[entering]:data-[placement=left]:translate-x-1 motion-safe:data-[entering]:data-[placement=right]:-translate-x-1",
        className,
      )}
    >
      <AriaDialog aria-label={ariaLabel} className="outline-none">
        {children}
      </AriaDialog>
    </AriaPopover>
  );
}

export const PopoverTrigger = AriaDialogTrigger;
