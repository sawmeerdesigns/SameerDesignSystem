"use client";

import { createContext, useContext, type ComponentType, type ReactNode } from "react";
import { Link as AriaLink } from "react-aria-components";
import { cx } from "@/utils/cx";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/** Set by <Sidebar>: collapsed rails render icon-only nav items. */
export const SidebarCollapsedContext = createContext(false);

/**
 * Figma: Nav Item (1636:186) — Selected On/Off × Default/Hover/Focus/Pressed/Disabled.
 *   Row       36 tall · px 8 · gap 8 · Radius/Small · icon 18 · Body-3 Regular
 *             (Figma: 44 tall · p 4 · gap 4; tightened to nav density)
 *   Default   Text/Secondary label
 *   Hover     Surface/Icon · Text/Primary          Pressed  Surface/Raised
 *   Selected  Surface/Icon · Text/Primary · 2px Action/Primary indicator · Icon/Primary icon
 *   Focus     focus ring · Disabled 50% (Text/Tertiary label)
 *   Count     quiet tabular text, Text/Tertiary (Figma: Status/Info badge)
 *   Collapsed (icon rail) 36×36 icon-only, same 18px icon, label becomes the accessible name.
 */
export interface NavItemProps {
  label: string;
  icon: IconComponent;
  href?: string;
  onPress?: () => void;
  /** Marks the current page (aria-current="page"). */
  isSelected?: boolean;
  isDisabled?: boolean;
  /** Optional trailing count, e.g. unread items. */
  badge?: ReactNode;
  className?: string;
}

export function NavItem({ label, icon: Icon, href, onPress, isSelected, isDisabled, badge, className }: NavItemProps) {
  const collapsed = useContext(SidebarCollapsedContext);
  return (
    <AriaLink
      href={href}
      onPress={onPress}
      isDisabled={isDisabled}
      aria-label={collapsed ? label : undefined}
      aria-current={isSelected ? "page" : undefined}
      className={({ isHovered, isPressed, isFocusVisible }) =>
        cx(
          "relative flex shrink-0 cursor-pointer items-center rounded-small outline-none transition-colors duration-120 ease-standard",
          collapsed ? "size-9 justify-center" : "h-9 w-full gap-2 px-2",
          isSelected || isHovered ? "bg-surface-icon" : undefined,
          isPressed && "bg-surface-raised",
          isFocusVisible && "ring-2 ring-focus-ring",
          isDisabled && "cursor-not-allowed opacity-50",
          className,
        )
      }
    >
      {({ isHovered }) => (
        <>
          {isSelected && !collapsed && (
            <span aria-hidden className="absolute start-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-action-primary" />
          )}
          <Icon
            aria-hidden
            className={cx(
              "size-4.5 shrink-0",
              isSelected || isHovered ? "text-icon-primary" : "text-icon-secondary",
            )}
          />
          {!collapsed && (
            <>
              <span
                className={cx(
                  "min-w-0 flex-1 truncate text-body-3-regular",
                  isSelected || isHovered ? "text-text-primary" : isDisabled ? "text-text-tertiary" : "text-text-secondary",
                )}
              >
                {label}
              </span>
              {badge != null && (
                <span className="shrink-0 text-caption-1-medium text-text-tertiary tabular-nums">{badge}</span>
              )}
            </>
          )}
        </>
      )}
    </AriaLink>
  );
}

/**
 * A labelled group of NavItems. Label sits 24 above / 8 below, counting the 2px row gap.
 * Collapsed rails hide the label and keep a 12px break. Not in Figma; nav density rule.
 */
export function NavSection({ label, children }: { label: string; children: ReactNode }) {
  const collapsed = useContext(SidebarCollapsedContext);
  return (
    <div role="group" aria-label={label} className={cx("flex flex-col gap-0.5", collapsed ? "mt-3 items-center" : "mt-5.5 w-full")}>
      {!collapsed && <span className="px-2 pb-1.5 text-caption-1-medium text-text-tertiary">{label}</span>}
      {children}
    </div>
  );
}
