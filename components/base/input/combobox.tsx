"use client";

import type { ReactNode } from "react";
import {
  Button,
  ComboBox as AriaComboBox,
  Group,
  Header,
  Input,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  Popover,
  type ComboBoxProps as AriaComboBoxProps,
  type ListBoxItemProps,
} from "react-aria-components";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { Spinner } from "@/components/base/spinner/spinner";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "./field";

/** Figma: Inputs and Fields → Combobox (190:79). Type to filter a long list; option rows 35 tall, Body-2. */
export interface ComboboxProps<T extends object>
  extends Omit<AriaComboBoxProps<T>, "className" | "children">,
    FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  size?: FieldSize;
  /** Options are being fetched: spinner in the field, `aria-busy` on the list. */
  isLoading?: boolean;
  /** Shown in the open list when nothing matches. */
  emptyLabel?: ReactNode;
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
  isLoading,
  emptyLabel = "No results",
  isInvalid,
  className,
  children,
  ...props
}: ComboboxProps<T>) {
  return (
    <AriaComboBox allowsEmptyCollection {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], "pe-1", success && !error && fieldStyles.success)}>
        <Input placeholder={placeholder} aria-busy={isLoading || undefined} className={fieldStyles.input} />
        {isLoading && <Spinner label="Loading options" />}
        <Button className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:text-icon-primary disabled:text-icon-disabled">
          <RiArrowDownSLine aria-hidden className="size-5" />
        </Button>
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
      <Popover className={cx(fieldStyles.popover, "max-h-72")} offset={8}>
        <ListBox
          aria-busy={isLoading || undefined}
          renderEmptyState={() => <ListEmptyState isLoading={isLoading}>{emptyLabel}</ListEmptyState>}
          className="outline-none"
        >
          {children}
        </ListBox>
      </Popover>
    </AriaComboBox>
  );
}

/** List body when there are no options: a spinner while loading, otherwise the empty label. Shared with Select. */
export function ListEmptyState({ isLoading, children }: { isLoading?: boolean; children: ReactNode }) {
  return (
    <div aria-live="polite" className="flex items-center gap-2 px-3 py-2 text-body-2-regular text-text-secondary">
      {isLoading ? (
        <>
          <Spinner label={null} />
          Loading
        </>
      ) : (
        children
      )}
    </div>
  );
}

/** Option row shared by Combobox and Select: check mark on the selected row; a checkbox in multi-select. */
export function ComboboxItem({ className, children, ...props }: Omit<ListBoxItemProps, "className" | "children"> & { className?: string; children: ReactNode }) {
  return (
    <ListBoxItem
      textValue={typeof children === "string" ? children : undefined}
      {...props}
      className={({ selectionMode }) =>
        // Multi-select: the checkbox is the one selection signal, so drop the selected fill.
        cx(fieldStyles.option, selectionMode === "multiple" && "data-selected:bg-transparent data-selected:data-focused:bg-surface-raised-hover", className)
      }
    >
      {({ isSelected, selectionMode }) =>
        selectionMode === "multiple" ? (
          <>
            <span
              aria-hidden
              className={cx(
                "flex size-5 shrink-0 items-center justify-center rounded-small border",
                isSelected ? "border-action-primary bg-action-primary text-icon-inverse" : "border-border-default bg-surface-primary",
              )}
            >
              {isSelected && <RiCheckLine className="size-3.5" />}
            </span>
            <span className="min-w-0 flex-1 truncate">{children}</span>
          </>
        ) : (
          <>
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {isSelected && <RiCheckLine aria-hidden className="size-4 shrink-0 text-icon-brand" />}
          </>
        )
      }
    </ListBoxItem>
  );
}

/** Option group with a heading, for Combobox and Select lists. */
export function ComboboxSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ListBoxSection className="not-first:mt-1 not-first:border-t not-first:border-border-subtle not-first:pt-1">
      <Header className="px-3 pt-2 pb-1 text-label-3-medium text-text-tertiary">{title}</Header>
      {children}
    </ListBoxSection>
  );
}
