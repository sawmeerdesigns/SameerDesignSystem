"use client";

import type { ReactNode } from "react";
import { Tooltip as AriaTooltip, TooltipTrigger as AriaTooltipTrigger } from "react-aria-components";
import type { TooltipProps as AriaTooltipProps } from "react-aria-components";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * Tooltip (Figma 280:2). Brief supplementary explanation on hover AND keyboard focus; Escape
 * dismisses; wired to the trigger via aria-describedby (React Aria). Surface/Raised, Border/Default,
 * Radius/Default, Shadow/White/2, 4/2 padding, Body-3 Text/Primary, wraps at 240px. No arrow (V0.1).
 *
 *   <Tooltip content="Archive this deal">
 *     <IconButton icon={RiArchiveLine} label="Archive" />
 *   </Tooltip>
 *
 * The child must be focusable and React Aria-pressable (Button, IconButton, react-aria Link…).
 * Never put essential content in a tooltip; icon-only controls still need their own aria-label.
 */

export interface TooltipProps extends Pick<AriaTooltipProps, "placement" | "offset" | "isOpen" | "defaultOpen" | "onOpenChange"> {
  content: ReactNode;
  children: ReactNode;
  /** Hover delay in ms before opening. Default 400 (focus opens immediately). */
  delay?: number;
  isDisabled?: boolean;
  className?: string;
}

export function Tooltip({ content, children, delay = 400, isDisabled, isOpen, defaultOpen, onOpenChange, placement = "top", offset = 6, className }: TooltipProps) {
  const direction = useDirection();
  return (
    <AriaTooltipTrigger delay={delay} closeDelay={0} isDisabled={isDisabled} isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children}
      <AriaTooltip
        dir={direction}
        placement={placement}
        offset={offset}
        className={cx(
          "pointer-events-none max-w-60 rounded-default border border-border-default bg-surface-raised px-1 py-0.5 text-body-3-regular text-text-primary shadow-white-2",
          "transition-[opacity,translate] duration-120 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0",
        "motion-safe:data-[entering]:data-[placement=bottom]:-translate-y-0.5 motion-safe:data-[entering]:data-[placement=top]:translate-y-0.5",
          className,
        )}
      >
        {content}
      </AriaTooltip>
    </AriaTooltipTrigger>
  );
}
