"use client";

import { useEffect, type ComponentType, type ReactNode } from "react";
import {
  Autocomplete as AriaAutocomplete,
  Button as AriaButton,
  Dialog as AriaDialog,
  Input as AriaInput,
  Keyboard as AriaKeyboard,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  SearchField as AriaSearchField,
  useFilter,
  type MenuItemProps as AriaMenuItemProps,
} from "react-aria-components";
import { RiSearchLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/**
 * Figma: Command Menu (1674:39845, Desktop 340 / Mobile 390) + Command Item (487:822).
 *   Panel   p 8 · gap 2 · Surface/Raised · Radius/Large · Shadow/White/4
 *   Search  Surface/Primary · 1px Border/Default · Radius/Default · px 12 py 8 · search 16 Icon/Secondary
 *           Mobile adds a "Cancel" text action (Text/Link, Label-2 Medium)
 *   Item    px 10 · py 8 · gap 8 · Radius/Small · Body-3 Regular Text/Primary
 *           shortcut as keycaps: one 20px cap per key, 1px Border/Subtle, Caption-1 Text/Secondary
 *           (Figma: plain Text/Secondary 12 string)
 *           Hover/Active = Surface/Primary/Hover · Disabled = Text/Secondary
 *
 * React Aria Autocomplete + Menu: focus stays in the search input while arrows move a
 * virtual highlight, Enter runs the item, items filter by text (contains, case-insensitive).
 * <CommandMenu> is the ⌘K / Ctrl+K modal; <CommandMenuPanel> is the bare panel.
 */
export interface CommandMenuPanelProps {
  children: ReactNode;
  placeholder?: string;
  "aria-label"?: string;
  /** Renders a "Cancel" action next to the search field below the md breakpoint. */
  onCancel?: () => void;
  className?: string;
}

export function CommandMenuPanel({
  children,
  placeholder = "Search",
  "aria-label": ariaLabel = "Commands",
  onCancel,
  className,
}: CommandMenuPanelProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  return (
    <div
      className={cx(
        "flex w-full flex-col gap-0.5 rounded-large bg-surface-raised p-2 shadow-white-4 md:w-85",
        className,
      )}
    >
      <AriaAutocomplete filter={contains}>
        <div className="flex items-center gap-3">
          <AriaSearchField aria-label={ariaLabel} autoFocus className="min-w-0 flex-1">
            <div
              className={cx(
                "flex items-center gap-1 rounded-default border border-border-default bg-surface-primary px-3 py-2",
                "focus-within:ring-2 focus-within:ring-focus-ring",
              )}
            >
              <RiSearchLine className="size-4 shrink-0 text-icon-secondary" aria-hidden />
              <AriaInput
                placeholder={placeholder}
                className="min-w-0 flex-1 bg-transparent text-body-2-regular text-text-primary outline-none placeholder:text-text-secondary [&::-webkit-search-cancel-button]:hidden"
              />
            </div>
          </AriaSearchField>
          {onCancel && (
            <AriaButton
              onPress={onCancel}
              className="cursor-pointer rounded-sm text-label-2-medium text-text-link underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring md:hidden"
            >
              Cancel
            </AriaButton>
          )}
        </div>
        <AriaMenu
          aria-label={ariaLabel}
          className="flex max-h-80 flex-col gap-0.5 overflow-y-auto outline-none"
          renderEmptyState={() => <p className="px-2.5 py-2 text-body-3-regular text-text-secondary">No results</p>}
        >
          {children}
        </AriaMenu>
      </AriaAutocomplete>
    </div>
  );
}

export interface CommandItemProps extends Omit<AriaMenuItemProps, "children" | "className"> {
  children: string;
  icon?: IconComponent;
  /** Keyboard shortcut hint, e.g. "⌘S" or "Ctrl+S"; each key renders as a keycap. Display only; bind the key yourself. */
  shortcut?: string;
  className?: string;
}

export function CommandItem({ children, icon: Icon, shortcut, className, ...props }: CommandItemProps) {
  return (
    <AriaMenuItem
      {...props}
      textValue={children}
      className={({ isFocused, isFocusVisible, isDisabled }) =>
        cx(
          "group flex cursor-pointer items-center gap-2 rounded-small px-2.5 py-2 outline-none",
          isFocused && "bg-surface-primary-hover",
          isFocusVisible && "ring-2 ring-focus-ring ring-inset",
          isDisabled ? "cursor-not-allowed text-text-disabled" : "text-text-primary",
          className,
        )
      }
    >
      {Icon && <Icon className="size-4 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled" aria-hidden />}
      <span className="min-w-0 flex-1 truncate text-body-3-regular">{children}</span>
      {shortcut && (
        <AriaKeyboard className="flex shrink-0 gap-1">
          {(shortcut.includes("+") ? shortcut.split("+") : [...shortcut.replace(/\s+/g, "")]).map((key, i) => (
            <kbd
              key={i}
              className="flex h-5 min-w-5 items-center justify-center rounded-small border border-border-subtle bg-surface-primary px-1 font-sans text-caption-1-medium text-text-secondary"
            >
              {key}
            </kbd>
          ))}
        </AriaKeyboard>
      )}
    </AriaMenuItem>
  );
}

export interface CommandMenuProps extends Omit<CommandMenuPanelProps, "onCancel" | "className"> {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

/** Modal command menu, toggled with ⌘K / Ctrl+K. Escape closes; focus returns to the trigger. */
export function CommandMenu({ isOpen, onOpenChange, ...panelProps }: CommandMenuProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        onOpenChange(!isOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onOpenChange]);

  return (
    <AriaModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable
      className="fixed inset-0 z-50 flex items-start justify-center bg-surface-scrim px-4 pt-[12vh] transition-opacity duration-200 ease-standard data-[entering]:opacity-0 data-[exiting]:opacity-0 motion-reduce:transition-none"
    >
      <AriaModal className="w-full md:w-auto">
        <AriaDialog aria-label={panelProps["aria-label"] ?? "Commands"} className="outline-none">
          {({ close }) => <CommandMenuPanel {...panelProps} onCancel={close} />}
        </AriaDialog>
      </AriaModal>
    </AriaModalOverlay>
  );
}
