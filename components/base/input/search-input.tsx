"use client";

import type { ReactNode } from "react";
import { Button, Group, Input, SearchField, type SearchFieldProps } from "react-aria-components";
import { RiCloseLine, RiSearchLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "./field";

/** Figma: Inputs and Fields → Search (175:166). Leading search icon, clear button once there's a value, Escape clears. */
export interface SearchInputProps extends Omit<SearchFieldProps, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  size?: FieldSize;
  className?: string;
}

export function SearchInput({
  label,
  placeholder = "Search",
  hint,
  error,
  success,
  warning,
  size = "md",
  isInvalid,
  className,
  ...props
}: SearchInputProps) {
  return (
    <SearchField
      aria-label={label ? undefined : placeholder}
      {...props}
      isInvalid={isInvalid || !!error}
      className={cx(fieldStyles.root, "[&_input::-webkit-search-cancel-button]:hidden", className)}
    >
      {({ isEmpty }) => (
        <>
          {label && <FieldLabel>{label}</FieldLabel>}
          <Group className={cx(fieldStyles.shell, fieldStyles.size[size], success && !error && fieldStyles.success)}>
            <RiSearchLine aria-hidden className={fieldStyles.icon} />
            <Input placeholder={placeholder} className={fieldStyles.input} />
            {!isEmpty && (
              <Button className="-me-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:text-icon-primary focus-visible:ring-2 focus-visible:ring-focus-ring">
                <RiCloseLine aria-hidden className="size-4" />
              </Button>
            )}
          </Group>
          <FieldMessage hint={hint} error={error} success={success} warning={warning} />
        </>
      )}
    </SearchField>
  );
}
