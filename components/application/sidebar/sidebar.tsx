"use client";

import type { ReactNode } from "react";
import { RiCloseLine, RiSidebarFoldLine, RiSidebarUnfoldLine } from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";
import { SidebarCollapsedContext } from "./nav-item";

export { NavItem, NavSection, type NavItemProps } from "./nav-item";

/**
 * Figma: Sidebar (1638:246) — Display Expanded/Collapsed × Breakpoint Desktop/Mobile.
 *   Panel     Surface/Raised · 1px Border/Subtle · py 12 · gap 20
 *   Expanded  260 (Desktop) / 300 (Mobile) · px 8 · brand row + nav + user footer
 *   Nav       rows 36 · 2 between · icons in one 18px column · <NavSection> label 24 above / 8 below
 *   Collapsed 72 icon rail · logo (+ expand toggle on Desktop) · icon nav · avatar
 *   Brand     Logo + "Sameer CRM" (Label-1 Medium) · optional workspace (Caption-1, Text/Secondary)
 *             and plan (Caption-2, Text/Tertiary) · collapse toggle (Desktop) or close (Mobile)
 *   User      top rule · avatar 24 · name Label-2 Medium Text/Primary · role Caption-1 Text/Tertiary
 * Pass <NavItem>s as children. Mobile is the slide-over drawer content; put it in a Drawer.
 */
export interface SidebarProps {
  children: ReactNode;
  collapsed?: boolean;
  /** Desktop only: shows the collapse / expand toggle. */
  onCollapsedChange?: (collapsed: boolean) => void;
  breakpoint?: "desktop" | "mobile";
  /** Mobile only: shows the close button. */
  onClose?: () => void;
  workspace?: string;
  plan?: string;
  user?: { name: string; role?: string; avatarSrc?: string };
  "aria-label"?: string;
  className?: string;
}

export function Sidebar({
  children,
  collapsed = false,
  onCollapsedChange,
  breakpoint = "desktop",
  onClose,
  workspace,
  plan,
  user,
  "aria-label": ariaLabel = "Main",
  className,
}: SidebarProps) {
  const isMobile = breakpoint === "mobile";
  const toggle = !isMobile && onCollapsedChange && (
    <IconButton
      variant="ghost"
      icon={collapsed ? RiSidebarUnfoldLine : RiSidebarFoldLine}
      label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      onPress={() => onCollapsedChange(!collapsed)}
    />
  );

  return (
    <SidebarCollapsedContext.Provider value={collapsed}>
      <aside
        className={cx(
          "flex h-full shrink-0 flex-col gap-5 border border-border-subtle bg-surface-raised py-3",
          collapsed ? "w-18 items-center" : cx("px-2", isMobile ? "w-75" : "w-65"),
          className,
        )}
      >
        {collapsed ? (
          <div className="flex flex-col items-center gap-1">
            <Logo />
            {toggle}
          </div>
        ) : (
          <div className="flex w-full items-center gap-2 ps-1 pb-3">
            <Logo />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-label-1-medium text-text-primary">Sameer CRM</span>
              {workspace && (
                <span className="flex flex-col">
                  <span className="truncate text-caption-1-medium text-text-secondary">{workspace}</span>
                  {plan && <span className="truncate text-caption-2-medium text-text-tertiary">{plan}</span>}
                </span>
              )}
            </div>
            {isMobile
              ? onClose && <IconButton variant="ghost" icon={RiCloseLine} label="Close navigation" onPress={onClose} />
              : toggle}
          </div>
        )}

        <nav aria-label={ariaLabel} className={cx("flex flex-col", collapsed ? "items-center gap-0.5" : "w-full gap-0.5")}>
          {children}
        </nav>

        <div className="flex-1" />

        {user &&
          (collapsed ? (
            <Avatar name={user.name} src={user.avatarSrc} size="sm" />
          ) : (
            <div className="flex w-full items-center gap-2 border-t border-border-subtle px-1 pt-2 pb-1">
              <Avatar name={user.name} src={user.avatarSrc} size="sm" />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-label-2-medium text-text-primary">{user.name}</span>
                {user.role && <span className="truncate text-caption-1-medium text-text-tertiary">{user.role}</span>}
              </div>
            </div>
          ))}
      </aside>
    </SidebarCollapsedContext.Provider>
  );
}
