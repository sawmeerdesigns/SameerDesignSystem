"use client";

import type { ComponentType, ReactNode } from "react";
import {
  Button,
  ListBox,
  Popover,
  Select as AriaSelect,
  SelectValue,
  type SelectProps as AriaSelectProps,
} from "react-aria-components";
import { RiArrowDownSLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "@/components/base/input/field";

export { ComboboxItem as SelectItem } from "@/components/base/input/combobox";

/**
 * Figma: Select (263:200), set 183:182 — State = Default / Focus / Disabled / Error / Success.
 * Label Text/Secondary · Label-3 Medium, 8px gap to the field. Field Surface/Primary · Border/Default · Radius/Default ·
 * px 12 · Body-2. Focus (and open) = 2px Border/Focus + Shadow/White/2. Disabled = the whole field at 40% opacity
 * (colours unchanged). Error/Success swap border + helper to Status/*. Chevron expand_more 16 Icon/Secondary. Menu Surface/Raised ·
 * Radius/Large · shadow white-2, rows Body-2 with a brand check on the selected one.
 * For long lists people need to type into, use Combobox.
 */
export interface SelectProps<T extends object> extends Omit<AriaSelectProps<T>, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  leadingIcon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  size?: FieldSize;
  items?: Iterable<T>;
  className?: string;
  children: ReactNode | ((item: T) => ReactNode);
}

export function Select<T extends object>({
  label,
  placeholder = "Select an option",
  hint,
  error,
  success,
  warning,
  leadingIcon: Leading,
  size = "md",
  items,
  isInvalid,
  className,
  children,
  ...props
}: SelectProps<T>) {
  return (
    <AriaSelect {...props} placeholder={placeholder} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, "gap-2 data-disabled:opacity-40", className)}>
      {label && <FieldLabel isRequired={props.isRequired} className="group-data-disabled:text-text-secondary">{label}</FieldLabel>}
      <Button
        className={cx(
          fieldStyles.shell,
          fieldStyles.size[size],
          "cursor-pointer text-start outline-none",
          "data-focus-visible:border-border-focus data-focus-visible:ring-1 data-focus-visible:ring-border-focus data-focus-visible:shadow-white-2",
          "group-data-open:border-border-focus group-data-open:ring-1 group-data-open:ring-border-focus group-data-open:shadow-white-2",
          "group-data-invalid:border-status-error-border data-disabled:cursor-not-allowed data-disabled:border-border-default data-disabled:bg-surface-primary",
          success && !error && fieldStyles.success,
        )}
      >
        {Leading && <Leading aria-hidden className={fieldStyles.icon} />}
        <SelectValue className="min-w-0 flex-1 truncate text-body-2-regular text-text-primary data-placeholder:text-text-secondary " />
        <RiArrowDownSLine aria-hidden className={cx(fieldStyles.icon, "size-4 group-data-disabled:text-icon-secondary transition-transform duration-120 ease-standard group-data-open:rotate-180 motion-reduce:transition-none")} />
      </Button>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
      <Popover className={cx(fieldStyles.popover, "max-h-72")} offset={8}>
        <ListBox items={items} className="outline-none">
          {children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
