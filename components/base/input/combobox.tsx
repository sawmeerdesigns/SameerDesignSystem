"use client";

import type { ReactNode } from "react";
import {
  Button,
  ComboBox as AriaComboBox,
  Group,
  Input,
  ListBox,
  ListBoxItem,
  Popover,
  type ComboBoxProps as AriaComboBoxProps,
  type ListBoxItemProps,
} from "react-aria-components";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "./field";

/** Figma: Inputs and Fields → Combobox (190:79). Type to filter a long list; option rows 35 tall, Body-2. */
export interface ComboboxProps<T extends object>
  extends Omit<AriaComboBoxProps<T>, "className" | "children">,
    FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  size?: FieldSize;
  className?: string;
  children: ReactNode | ((item: T) => ReactNode);
}

export function Combobox<T extends object>({
  label,
  placeholder,
  hint,
  error,
  success,
  warning,
  size = "md",
  isInvalid,
  className,
  children,
  ...props
}: ComboboxProps<T>) {
  return (
    <AriaComboBox {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], "pe-1", success && !error && fieldStyles.success)}>
        <Input placeholder={placeholder} className={fieldStyles.input} />
        <Button className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:text-icon-primary disabled:text-icon-disabled">
          <RiArrowDownSLine aria-hidden className="size-5" />
        </Button>
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
      <Popover className={cx(fieldStyles.popover, "max-h-72")} offset={8}>
        <ListBox className="outline-none">{children}</ListBox>
      </Popover>
    </AriaComboBox>
  );
}

/** Option row shared by Combobox and Select: check mark on the selected row. */
export function ComboboxItem({ className, children, ...props }: Omit<ListBoxItemProps, "className" | "children"> & { className?: string; children: ReactNode }) {
  return (
    <ListBoxItem
      textValue={typeof children === "string" ? children : undefined}
      {...props}
      className={cx(fieldStyles.option, className)}
    >
      {({ isSelected }) => (
        <>
          <span className="min-w-0 flex-1 truncate">{children}</span>
          {isSelected && <RiCheckLine aria-hidden className="size-4 shrink-0 text-icon-brand" />}
        </>
      )}
    </ListBoxItem>
  );
}
