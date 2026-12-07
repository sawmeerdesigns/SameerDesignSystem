"use client";

import { Separator } from "react-aria-components";
import { cx } from "@/utils/cx";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * Figma: Divider (363:6). A 1px Border/Default rule that fills the parent's
 * width (horizontal) or height (vertical). No radius, no content.
 */
export function Divider({ orientation = "horizontal", className }: DividerProps) {
  return (
    <Separator
      orientation={orientation}
      className={cx(
        "shrink-0 border-0 bg-border-default",
        orientation === "vertical" ? "w-px self-stretch" : "h-px w-full",
        className,
      )}
    />
  );
}
