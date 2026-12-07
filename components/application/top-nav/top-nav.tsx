"use client";

import type { ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import { RiApps2Line, RiArrowDownSLine, RiMenuLine, RiNotification3Line, RiSearchLine } from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Input } from "@/components/base/input/input";
import { MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";

/**
 * Figma: Top Navigation Bar (1640:239) — Breakpoint Desktop/Mobile.
 *   Bar      64 tall · Surface/Raised · 1px Border/Subtle bottom · px 12
 *   Desktop  gap 20 · Logo + "Sameer CRM" (Label-1 Medium) · search field · notifications
 *            (with Status/Info count badge) · apps · user menu (avatar, name, role, chevron)
 *   Mobile   gap 8 · menu button · Logo + name (Label-2 Medium) · notifications · apps · avatar
 *   Deviations from Figma: bell / grid icons (Figma: mail / file), count is a 16px accent pill
 *   on the icon's corner (Figma: Status/Info badge covering the icon), search placeholder "Search".
 * Responds to its own width (container query at 768px), not the viewport.
 */
export interface TopNavProps {
  user: { name: string; role?: string; avatarSrc?: string };
  /** Unread count on the notifications button. */
  notificationCount?: number;
  onNotificationsPress?: () => void;
  onAppsPress?: () => void;
  /** Mobile: opens the navigation drawer. */
  onMenuPress?: () => void;
  onSearchChange?: (value: string) => void;
  /** A <Menu> shown when the user button is pressed. */
  userMenu?: ReactNode;
  className?: string;
}

export function TopNav({
  user,
  notificationCount,
  onNotificationsPress,
  onAppsPress,
  onMenuPress,
  onSearchChange,
  userMenu,
  className,
}: TopNavProps) {
  const userButton = (
    <AriaButton
      aria-label={`Account: ${user.name}`}
      className={({ isHovered, isPressed, isFocusVisible }) =>
        cx(
          "flex shrink-0 cursor-pointer items-center gap-1 rounded-small px-1 py-0.5 outline-none",
          isHovered && "bg-surface-raised-hover",
          isPressed && "bg-surface-raised-pressed",
          isFocusVisible && "ring-2 ring-focus-ring",
        )
      }
    >
      <Avatar name={user.name} src={user.avatarSrc} size="sm" />
      <span className="hidden flex-col items-start @3xl:flex">
        <span className="text-label-2-medium whitespace-nowrap text-text-primary">{user.name}</span>
        {user.role && <span className="text-caption-1-medium whitespace-nowrap text-text-tertiary">{user.role}</span>}
      </span>
      <RiArrowDownSLine aria-hidden className="hidden size-4 text-icon-secondary @3xl:block" />
    </AriaButton>
  );

  return (
    <div className={cx("@container w-full", className)}>
      <header className="flex h-16 items-center gap-2 border-b border-border-subtle bg-surface-raised px-3 @3xl:gap-5">
        <div className="flex shrink-0 items-center gap-1">
          {onMenuPress && (
            <span className="@3xl:hidden">
              <IconButton variant="ghost" icon={RiMenuLine} label="Open navigation" onPress={onMenuPress} />
            </span>
          )}
          <Logo />
          <span className="text-label-2-medium whitespace-nowrap text-text-primary @3xl:text-label-1-medium">Sameer CRM</span>
        </div>

        <div className="hidden min-w-0 flex-1 @3xl:block">
          <Input aria-label="Search" placeholder="Search" leadingIcon={RiSearchLine} onChange={onSearchChange} className="w-60" />
        </div>
        <div className="flex-1 @3xl:hidden" />

        <div className="flex shrink-0 items-center gap-1">
          <span className="relative">
            <IconButton
              variant="ghost"
              icon={RiNotification3Line}
              label={notificationCount ? `Notifications, ${notificationCount} unread` : "Notifications"}
              onPress={onNotificationsPress}
            />
            {!!notificationCount && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-action-primary px-1 text-caption-1-medium leading-none text-text-button-primary [text-box:trim-both_cap_alphabetic]"
              >
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>
            )}
          </span>
          <IconButton variant="ghost" icon={RiApps2Line} label="Apps" onPress={onAppsPress} />
          {userMenu ? (
            <MenuTrigger>
              {userButton}
              <MenuPopover placement="bottom end">{userMenu}</MenuPopover>
            </MenuTrigger>
          ) : (
            userButton
          )}
        </div>
      </header>
    </div>
  );
}
