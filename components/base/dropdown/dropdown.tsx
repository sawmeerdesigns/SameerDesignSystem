"use client";

import type { ComponentType, ReactNode } from "react";
import {
  Button,
  Header,
  Keyboard,
  Menu,
  MenuItem,
  MenuSection,
  MenuTrigger,
  Popover,
  Separator,
  Text,
  type MenuItemProps,
  type MenuProps,
  type MenuTriggerProps,
} from "react-aria-components";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: Dropdown (418:33) — set 418:100 (State = Closed / Open) + Dropdown Option (418:67).
 * Trigger (DropdownTrigger): Surface/Primary · Border/Default · Radius/Default · px 12 · py 8 · Body-2,
 *   value Text/Primary (placeholder Text/Secondary), chevron expand_more 16 Icon/Secondary.
 *   Open: Surface/Raised + Shadow/White/2, chevron rotated 180°.
 * Menu (Option List): 4px below the trigger, trigger width · Surface/Raised · Border/Default · Radius/Default ·
 *   Shadow/White/2, rows flush (no inset).
 * Option: px 12 · py 8 · gap 8 · Body-2 Text/Primary, optional 16px leading/trailing icon Icon/Secondary,
 *   16px check when selected. Description, shortcut, sections and destructive rows are code extras.
 * Any trigger works (Button, IconButton); Escape closes and focus returns to the trigger (React Aria).
 */

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export interface DropdownProps<T extends object> extends Omit<MenuTriggerProps, "children" | "trigger">, Omit<MenuProps<T>, "className" | "children"> {
  /** The trigger, e.g. <Button>. */
  trigger: ReactNode;
  placement?: "bottom start" | "bottom end" | "top start" | "top end";
  className?: string;
  children: ReactNode | ((item: T) => ReactNode);
}

export function Dropdown<T extends object>({ trigger, placement = "bottom start", isOpen, defaultOpen, onOpenChange, className, children, ...menuProps }: DropdownProps<T>) {
  return (
    <MenuTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      <Popover
        placement={placement}
        offset={4}
        className="min-w-(--trigger-width) overflow-auto rounded-default border border-border-default bg-surface-raised shadow-white-3 outline-none transition-opacity duration-120 ease-standard data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none"
      >
        <Menu {...menuProps} className={cx("max-h-[inherit] outline-none", className)}>
          {children}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

/** The Figma closed/open control. Pass the current value as children; empty shows the placeholder. */
export function DropdownTrigger({ children, placeholder = "Select an option", className, ...props }: { children?: ReactNode; placeholder?: string; className?: string; isDisabled?: boolean; "aria-label"?: string }) {
  return (
    <Button
      {...props}
      className={cx(
        "group flex w-60 cursor-pointer items-center justify-between gap-2 rounded-default border border-border-default bg-surface-primary px-3 py-2 text-start text-body-2-regular text-text-primary outline-none",
        "transition-[background-color,box-shadow] duration-120 ease-standard motion-reduce:transition-none",
        "data-hovered:bg-surface-primary-hover data-pressed:bg-surface-raised data-pressed:shadow-white-3",
        "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary",
        "data-disabled:cursor-not-allowed data-disabled:border-border-disabled data-disabled:bg-surface-disabled data-disabled:text-text-disabled",
        className,
      )}
    >
      <span className={cx("min-w-0 truncate", !children && "text-text-secondary")}>{children || placeholder}</span>
      <RiArrowDownSLine aria-hidden className="size-4 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled transition-transform duration-120 ease-standard group-data-pressed:rotate-180 motion-reduce:transition-none" />
    </Button>
  );
}

export interface DropdownItemProps extends Omit<MenuItemProps, "className" | "children"> {
  icon?: Icon;
  trailingIcon?: Icon;
  description?: ReactNode;
  shortcut?: string;
  isDestructive?: boolean;
  className?: string;
  children: ReactNode;
}

export function DropdownItem({ icon: ItemIcon, trailingIcon: TrailingIcon, description, shortcut, isDestructive, className, children, ...props }: DropdownItemProps) {
  return (
    <MenuItem
      textValue={typeof children === "string" ? children : undefined}
      {...props}
      className={cx(
        "group flex cursor-pointer items-center gap-2 px-3 py-2 text-body-2-regular text-text-primary outline-none",
        "data-focused:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
        isDestructive && "text-text-destructive",
        "data-disabled:cursor-not-allowed data-disabled:text-text-disabled",
        className,
      )}
    >
      {({ isSelected, selectionMode }) => (
        <>
          {ItemIcon && (
            <ItemIcon
              aria-hidden
              className={cx("size-4 shrink-0 text-icon-secondary", isDestructive && "text-icon-destructive", "group-data-disabled:text-icon-disabled")}
            />
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <Text slot="label" className="truncate">
              {children}
            </Text>
            {description && (
              <Text slot="description" className="text-body-3-regular text-text-secondary">
                {description}
              </Text>
            )}
          </span>
          {TrailingIcon && <TrailingIcon aria-hidden className="size-4 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled" />}
          {shortcut && (
            <Keyboard className="flex shrink-0 gap-1">
              {(shortcut.includes("+") ? shortcut.split("+") : (shortcut.replace(/\s+/g, "").match(/[⌘⇧⌥⌃]|[^⌘⇧⌥⌃]+/g) ?? [])).map((key, i) => (
                <kbd
                  key={i}
                  className="flex h-5 min-w-5 items-center justify-center rounded-small border border-border-subtle bg-surface-primary px-1 font-sans text-caption-1-medium text-text-secondary"
                >
                  {key}
                </kbd>
              ))}
            </Keyboard>
          )}
          {selectionMode !== "none" && isSelected && <RiCheckLine aria-hidden className="size-4 shrink-0 text-icon-brand" />}
        </>
      )}
    </MenuItem>
  );
}

export function DropdownSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <MenuSection>
      {title && <Header className="px-3 pt-2 pb-1 text-label-3-medium text-text-tertiary">{title}</Header>}
      {children}
    </MenuSection>
  );
}

export function DropdownSeparator() {
  return <Separator className="my-1 h-px bg-border-subtle" />;
}
