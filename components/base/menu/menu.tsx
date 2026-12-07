"use client";

import type { ComponentType, ReactNode } from "react";
import {
  Button as AriaButton,
  Keyboard as AriaKeyboard,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  Popover as AriaPopover,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  type PopoverProps,
} from "react-aria-components";
import { RiArrowLeftLine, RiCheckLine, RiDraggable } from "@remixicon/react";
import { cx } from "@/utils/cx";

export { MenuTrigger } from "react-aria-components";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/**
 * Figma: Menu (920:28) + Menu Item (920:27).
 *   Panel    280 wide · Surface/Raised · 1px Border/Subtle · Radius/Large · Shadow/White/2
 *   Header   optional · 40 tall · back arrow (Icon/Primary) + title (Label-2 Medium) · bottom rule
 *   Item     36 tall · px 12 · gap 8 (Figma 4) · Radius/Small · Body-2 Regular Text/Primary
 *            Hover = Surface/Primary/Hover · Selected = Surface/Primary/Selected · Disabled = Text/Icon Disabled
 *            optional drag handle, checkbox, leading/trailing icon (16, Icon/Secondary), trailing check
 *   Footer   optional · 40 tall · actions end-aligned · top rule
 *
 * Built on React Aria Menu (role=menu, arrow keys, typeahead, selection).
 * Standalone, or inside <MenuTrigger> with <MenuPopover>.
 */
export interface MenuProps<T> extends Omit<AriaMenuProps<T>, "className"> {
  title?: ReactNode;
  /** Shows the back arrow in the header. */
  onBack?: () => void;
  footer?: ReactNode;
  className?: string;
}

export function Menu<T extends object>({ title, onBack, footer, className, ...props }: MenuProps<T>) {
  return (
    <div
      className={cx(
        "flex w-70 max-w-full flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-raised shadow-white-3",
        className,
      )}
    >
      {(title || onBack) && (
        <div className="flex h-10 shrink-0 items-center gap-1 border-b border-border-subtle px-2 py-1">
          {onBack && (
            <AriaButton
              aria-label="Back"
              onPress={onBack}
              className="flex size-6 cursor-pointer items-center justify-center rounded-sm text-icon-primary outline-none hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-icon-disabled"
            >
              <RiArrowLeftLine className="size-4 rtl:rotate-180" aria-hidden />
            </AriaButton>
          )}
          {title && <span className="text-label-2-medium text-text-primary">{title}</span>}
        </div>
      )}
      <AriaMenu {...props} className="flex max-h-80 flex-col gap-0.5 overflow-y-auto py-1 outline-none" />
      {footer && (
        <div className="flex h-10 shrink-0 items-center justify-end gap-2 border-t border-border-subtle px-2 py-1">{footer}</div>
      )}
    </div>
  );
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, "children" | "className"> {
  children: ReactNode;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  /** Drag handle before the row (for reorderable column menus). */
  showDrag?: boolean;
  /** Show selection as a checkbox instead of a trailing check (multi-select menus). */
  showCheckbox?: boolean;
  /** Keyboard shortcut hint, e.g. "⌘L" or "Ctrl+L"; each key renders as a keycap. Display only. */
  shortcut?: string;
  /** Text/Destructive label and icon, for delete and remove actions. */
  isDestructive?: boolean;
  className?: string;
}

export function MenuItem({ children, leadingIcon: Leading, trailingIcon: Trailing, showDrag, showCheckbox, shortcut, isDestructive, className, ...props }: MenuItemProps) {
  const textValue = props.textValue ?? (typeof children === "string" ? children : undefined);
  return (
    <AriaMenuItem
      {...props}
      textValue={textValue}
      className={({ isFocused, isSelected, isDisabled, isFocusVisible }) =>
        cx(
          "flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-small px-3 py-1 text-body-2-regular text-text-primary outline-none",
          isDestructive && "text-text-destructive",
          isSelected && !showCheckbox && "bg-surface-primary-selected",
          isFocused && "bg-surface-primary-hover",
          isFocusVisible && "ring-2 ring-focus-ring ring-inset",
          isDisabled && "cursor-not-allowed text-text-disabled",
          className,
        )
      }
    >
      {({ isSelected, selectionMode, isDisabled }) => (
        <>
          {showDrag && <RiDraggable className="size-4 shrink-0 text-icon-secondary" aria-hidden />}
          {showCheckbox && (
            <span className="flex size-7.5 shrink-0 items-center justify-center" aria-hidden>
              <span
                className={cx(
                  "flex size-6 items-center justify-center rounded-small border",
                  isSelected
                    ? "border-action-primary bg-action-primary text-icon-button-primary"
                    : "border-border-default bg-surface-primary",
                )}
              >
                {isSelected && <RiCheckLine className="size-4" />}
              </span>
            </span>
          )}
          {Leading && <Leading className={cx("size-4 shrink-0 text-icon-secondary", isDestructive && "text-icon-destructive", isDisabled && "text-icon-disabled")} aria-hidden />}
          <span className="min-w-0 flex-1 truncate">{children}</span>
          {selectionMode !== "none" && !showCheckbox && isSelected && (
            <RiCheckLine className="size-4 shrink-0 text-icon-brand" aria-hidden />
          )}
          {Trailing && <Trailing className={cx("size-4 shrink-0 text-icon-secondary", isDisabled && "text-icon-disabled")} aria-hidden />}
          {shortcut && (
            <AriaKeyboard className="flex shrink-0 gap-1">
              {(shortcut.includes("+") ? shortcut.split("+") : (shortcut.replace(/\s+/g, "").match(/[⌘⇧⌥⌃]|[^⌘⇧⌥⌃]+/g) ?? [])).map((key, i) => (
                <kbd
                  key={i}
                  className="flex h-5 min-w-5 items-center justify-center rounded-small border border-border-subtle bg-surface-primary px-1 font-sans text-caption-1-medium text-text-secondary"
                >
                  {key}
                </kbd>
              ))}
            </AriaKeyboard>
          )}
        </>
      )}
    </AriaMenuItem>
  );
}

/** Positions a <Menu> next to its <MenuTrigger> button. */
export function MenuPopover({ className, placement = "bottom start", offset = 4, ...props }: PopoverProps) {
  return (
    <AriaPopover
      {...props}
      placement={placement}
      offset={offset}
      className={cx(
        "outline-none transition-opacity duration-120 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0 motion-reduce:transition-none",
        className as string,
      )}
    />
  );
}
