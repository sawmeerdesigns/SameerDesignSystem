"use client";

import type { ComponentType, ReactNode } from "react";
import {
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
import { RiCheckLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: Dropdown (418:33). An action menu anchored to a trigger (usually a Button or IconButton).
 * Menu: Surface/Raised · Border/Subtle · Radius/Large · shadow white-2 · 4px inset.
 * Item: Body-2 Text/Primary, optional 20px leading icon Icon/Secondary, description Body-3 Text/Secondary,
 * keyboard shortcut Caption, destructive items Text/Destructive. Section headers Label-3 Text/Tertiary.
 * Escape closes and focus returns to the trigger (React Aria).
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
        offset={8}
        className="min-w-48 overflow-auto rounded-large border border-border-subtle bg-surface-raised p-1 shadow-white-2 outline-none transition-opacity duration-120 data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none"
      >
        <Menu {...menuProps} className={cx("max-h-[inherit] outline-none", className)}>
          {children}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

export interface DropdownItemProps extends Omit<MenuItemProps, "className" | "children"> {
  icon?: Icon;
  description?: ReactNode;
  shortcut?: string;
  isDestructive?: boolean;
  className?: string;
  children: ReactNode;
}

export function DropdownItem({ icon: ItemIcon, description, shortcut, isDestructive, className, children, ...props }: DropdownItemProps) {
  return (
    <MenuItem
      textValue={typeof children === "string" ? children : undefined}
      {...props}
      className={cx(
        "group flex cursor-pointer items-center gap-2 rounded-small px-3 py-2 text-body-2-regular text-text-primary outline-none",
        "data-focused:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
        "data-disabled:cursor-not-allowed data-disabled:text-text-disabled",
        isDestructive && "text-text-destructive",
        className,
      )}
    >
      {({ isSelected, selectionMode }) => (
        <>
          {ItemIcon && (
            <ItemIcon
              aria-hidden
              className={cx("size-5 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled", isDestructive && "text-icon-destructive")}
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
          {shortcut && <Keyboard className="text-caption-1-medium text-text-tertiary">{shortcut}</Keyboard>}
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
  return <Separator className="mx-1 my-1 h-px bg-border-subtle" />;
}
