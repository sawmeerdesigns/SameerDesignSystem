"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Popover as AriaPopover } from "react-aria-components";
import { cx } from "@/utils/cx";
import { Menu, type MenuProps } from "@/components/base/menu/menu";

/**
 * Context menu: the regular <Menu> opened at the pointer on right-click, or at the focused element's
 * bottom-start corner on Shift+F10 / the ContextMenu key. Closes on select, Escape or outside click,
 * then returns focus to where it was.
 *
 *   <ContextMenu aria-label="Deal actions" onAction={run} menu={<>
 *     <MenuItem id="open" leadingIcon={RiExternalLinkLine} shortcut="↵">Open deal</MenuItem>
 *     <MenuItem id="delete" leadingIcon={RiDeleteBinLine} isDestructive>Delete</MenuItem>
 *   </>}>
 *     <DealRow />
 *   </ContextMenu>
 *
 * Make the wrapped content focusable (e.g. tabIndex={0} or a real row) so keyboard users can reach it.
 */
export interface ContextMenuProps<T> extends Omit<MenuProps<T>, "children" | "title" | "onBack" | "footer"> {
  /** The area that responds to right-click. */
  children: ReactNode;
  /** The menu items. */
  menu: MenuProps<T>["children"];
  /** Fires on open/close, e.g. to highlight the row the menu belongs to. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Class for the wrapper around `children` (defaults to `contents`, so layout is untouched). */
  wrapperClassName?: string;
  isDisabled?: boolean;
}

export function ContextMenu<T extends object>({ children, menu, onOpenChange, wrapperClassName, isDisabled, className, ...menuProps }: ContextMenuProps<T>) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = (x: number, y: number) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setPoint({ x, y });
    onOpenChange?.(true);
  };
  const close = () => {
    setPoint(null);
    onOpenChange?.(false);
    returnFocus.current?.focus();
  };

  const onContextMenu = (e: MouseEvent) => {
    // Events from the portaled menu bubble through React; only react to the wrapped area.
    if (isDisabled || !e.currentTarget.contains(e.target as Node)) return;
    e.preventDefault();
    // Keyboard-fired contextmenu events report 0,0; anchor those to the target instead.
    if (e.clientX || e.clientY) open(e.clientX, e.clientY);
    else {
      const r = (e.target as HTMLElement).getBoundingClientRect();
      open(r.left, r.bottom);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (isDisabled || !e.currentTarget.contains(e.target as Node)) return;
    if (!((e.shiftKey && e.key === "F10") || e.key === "ContextMenu")) return;
    e.preventDefault();
    const r = (e.target as HTMLElement).getBoundingClientRect();
    open(document.dir === "rtl" ? r.right : r.left, r.bottom);
  };

  return (
    <div className={wrapperClassName ?? "contents"} onContextMenu={onContextMenu} onKeyDown={onKeyDown}>
      {children}
      {point &&
        createPortal(
          // Zero-size fixed anchor at the pointer for the popover to position against.
          <span ref={anchorRef} aria-hidden className="pointer-events-none fixed size-0" style={{ left: point.x, top: point.y }} />,
          document.body,
        )}
      {point && (
        <AriaPopover
          triggerRef={anchorRef}
          isOpen
          onOpenChange={(isOpen) => !isOpen && close()}
          placement="bottom start"
          offset={2}
          className="outline-none transition-opacity duration-120 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0 motion-reduce:transition-none"
        >
          <Menu {...menuProps} autoFocus="first" onClose={close} className={cx("w-60", className)}>
            {menu}
          </Menu>
        </AriaPopover>
      )}
    </div>
  );
}
