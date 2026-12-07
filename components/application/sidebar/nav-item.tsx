"use client";

import { createContext, useContext, type ComponentType, type ReactNode } from "react";
import { Link as AriaLink } from "react-aria-components";
import { Badge } from "@/components/base/badge/badge";
import { cx } from "@/utils/cx";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/** Set by <Sidebar>: collapsed rails render icon-only nav items. */
export const SidebarCollapsedContext = createContext(false);

/**
 * Figma: Nav Item (1636:186) — Selected On/Off × Default/Hover/Focus/Pressed/Disabled.
 *   Row       44 tall · p 4 · gap 4 · Radius/Small · icon 18 · Body-3 Regular
 *   Default   Text/Secondary label
 *   Hover     Surface/Icon · Text/Primary          Pressed  Surface/Raised
 *   Selected  Surface/Icon · Text/Primary · 2px Action/Primary indicator · Action/Primary icon
 *   Focus     focus ring · Disabled 50% (Text/Tertiary label)
 *   Collapsed (icon rail) 40×40 icon-only, label becomes the accessible name.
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
          "relative flex shrink-0 cursor-pointer items-center rounded-small outline-none",
          collapsed ? "size-10 justify-center" : "h-11 w-full gap-1 p-1",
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
            <span aria-hidden className="absolute start-0 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded-full bg-action-primary" />
          )}
          <Icon
            aria-hidden
            className={cx(
              "shrink-0",
              collapsed ? "size-5" : "size-4.5",
              isSelected ? "text-action-primary" : "text-icon-secondary",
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
                <Badge color="info" size="sm">
                  {badge}
                </Badge>
              )}
            </>
          )}
        </>
      )}
    </AriaLink>
  );
}
