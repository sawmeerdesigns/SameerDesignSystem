"use client";

import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  type TabListProps as AriaTabListProps,
  type TabPanelProps,
  type TabProps as AriaTabProps,
  type TabsProps,
} from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Figma: Tab Item (306:38) + Tab Group (306:56). Horizontal, text-only tabs.
 *   Tab       pt 8 · px 12 · pb 4 · Label-2 Medium · 30px tall incl. 2px indicator
 *   Default   Text/Secondary, no indicator           (Figma: Text/Primary)
 *   Hover     Text/Primary + Border/Default indicator (Figma: same as Selected; kept apart so
 *             hover never reads as the current tab)
 *   Selected  Text/Brand + Action/Primary indicator
 *   Focus     focus ring (Border/Focus) on top of any state
 *   Disabled  Text/Disabled, no hover
 * React Aria handles roving focus, arrow keys and tab/panel wiring.
 */
export function Tabs({ className, ...props }: TabsProps) {
  return <AriaTabs {...props} className={cx("flex flex-col gap-4", className as string)} />;
}

export function TabList<T extends object>({ className, ...props }: AriaTabListProps<T>) {
  return <AriaTabList {...props} className={cx("flex items-start overflow-x-auto", className as string)} />;
}

export interface TabProps extends Omit<AriaTabProps, "children" | "className"> {
  children: ReactNode;
  className?: string;
}

export function Tab({ children, className, ...props }: TabProps) {
  return (
    <AriaTab
      {...props}
      className={({ isFocusVisible, isDisabled }) =>
        cx(
          "flex shrink-0 cursor-pointer flex-col rounded-sm outline-none",
          isFocusVisible && "ring-2 ring-focus-ring ring-inset",
          isDisabled && "cursor-not-allowed",
          className,
        )
      }
    >
      {({ isSelected, isHovered, isDisabled }) => {
        const hovered = isHovered && !isDisabled && !isSelected;
        return (
          <>
            <span
              className={cx(
                "px-3 pt-2 pb-1 text-label-2-medium whitespace-nowrap transition-colors",
                isDisabled ? "text-text-disabled" : isSelected ? "text-text-brand" : hovered ? "text-text-primary" : "text-text-secondary",
              )}
            >
              {children}
            </span>
            <span aria-hidden className={cx("h-0.5 w-full transition-colors", isSelected ? "bg-action-primary" : hovered && "bg-border-default")} />
          </>
        );
      }}
    </AriaTab>
  );
}

export function TabPanel({ className, ...props }: TabPanelProps) {
  return (
    <AriaTabPanel
      {...props}
      className={cx("rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-focus-ring", className as string)}
    />
  );
}
