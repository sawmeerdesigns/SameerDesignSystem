"use client";

import type { ComponentType, ReactNode } from "react";
import { ToggleButton, ToggleButtonGroup, type Key, type ToggleButtonGroupProps } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * Segmented control: pick one of 2 to 5 views or modes. Track Surface/Secondary · Radius/Default · 2px inset;
 * selected segment Surface/Primary + Shadow/White/1, others Text/Secondary. Sizes sm 28 / md 32.
 * Built on React Aria ToggleButtonGroup (single selection, never empty, arrow keys move between segments).
 *
 *   <SegmentedControl aria-label="Deal view" items={[{ id: "list", label: "List", icon: RiListUnordered }, …]}
 *     selectedKey={view} onSelectionChange={setView} />
 *
 * Icon-only segments: set `iconOnly`; `label` becomes the accessible name.
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export interface SegmentedControlItem {
  id: Key;
  label: string;
  icon?: IconComponent;
  /** Show only the icon; `label` is used as aria-label. */
  iconOnly?: boolean;
  isDisabled?: boolean;
}

export interface SegmentedControlProps
  extends Omit<ToggleButtonGroupProps, "children" | "className" | "selectionMode" | "selectedKeys" | "defaultSelectedKeys" | "onSelectionChange" | "disallowEmptySelection"> {
  items: SegmentedControlItem[];
  selectedKey?: Key;
  defaultSelectedKey?: Key;
  onSelectionChange?: (key: Key) => void;
  size?: "sm" | "md";
  className?: string;
}

const sizes = {
  sm: { item: "h-7 px-2.5 text-label-3-medium", iconOnly: "size-7", icon: "size-3.5" },
  md: { item: "h-8 px-3 text-label-2-medium", iconOnly: "size-8", icon: "size-4" },
};

export function SegmentedControl({ items, selectedKey, defaultSelectedKey, onSelectionChange, size = "md", className, ...props }: SegmentedControlProps) {
  const s = sizes[size];
  return (
    <ToggleButtonGroup
      {...props}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={selectedKey !== undefined ? [selectedKey] : undefined}
      defaultSelectedKeys={defaultSelectedKey !== undefined ? [defaultSelectedKey] : undefined}
      onSelectionChange={(keys) => {
        const key = [...keys][0];
        if (key !== undefined) onSelectionChange?.(key);
      }}
      className={cx("inline-flex w-fit rounded-default bg-surface-secondary p-0.5", className)}
    >
      {items.map(({ id, label, icon: Icon, iconOnly, isDisabled }) => (
        <ToggleButton
          key={id}
          id={id}
          isDisabled={isDisabled}
          aria-label={iconOnly ? label : undefined}
          className={cx(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-small text-text-secondary outline-none",
            "transition-colors duration-120 ease-standard motion-reduce:transition-none",
            "hover:text-text-primary data-selected:bg-surface-primary data-selected:text-text-primary data-selected:shadow-white-1",
            "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
            "data-disabled:cursor-not-allowed data-disabled:text-text-disabled data-disabled:hover:text-text-disabled",
            iconOnly ? s.iconOnly : s.item,
          )}
        >
          {Icon && <Icon aria-hidden className={cx("shrink-0", s.icon)} />}
          {!iconOnly && label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
