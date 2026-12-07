"use client";

import type { ReactNode } from "react";
import {
  Button,
  Calendar as AriaCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  DateInput,
  DatePicker as AriaDatePicker,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Popover,
  TimeField as AriaTimeField,
  type CalendarProps,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
} from "react-aria-components";
import { RiArrowLeftSLine, RiArrowRightSLine, RiCalendarLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "@/components/base/input/field";

/**
 * Figma: Date & Time Picker (966:2). Segmented date / time entry in the shared field shell, calendar in a
 * Surface/Raised popover. Day cells: 36 square, Radius/Default; today Text/Brand; selected Action/Primary
 * with Text/Button/Primary; outside-month / unavailable Text/Disabled. Arrow keys move days, Page Up/Down months.
 */

const segment =
  "rounded-sm px-0.5 tabular-nums outline-none data-placeholder:text-text-secondary data-focused:bg-surface-primary-selected data-focused:text-text-primary data-disabled:text-text-disabled";

const navButton =
  "flex size-8 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:text-icon-disabled";

export function Calendar<T extends DateValue>({ className, ...props }: Omit<CalendarProps<T>, "className"> & { className?: string }) {
  return (
    <AriaCalendar {...props} className={cx("w-fit", className)}>
      <header className="mb-2 flex items-center justify-between gap-2">
        <Button slot="previous" className={navButton}>
          <RiArrowLeftSLine aria-hidden className="size-5 rtl:rotate-180" />
        </Button>
        <Heading className="text-label-1-medium text-text-primary" />
        <Button slot="next" className={navButton}>
          <RiArrowRightSLine aria-hidden className="size-5 rtl:rotate-180" />
        </Button>
      </header>
      <CalendarGrid className="border-separate border-spacing-0.5">
        <CalendarGridHeader>
          {(day) => <CalendarHeaderCell className="size-9 text-label-3-medium text-text-tertiary">{day}</CalendarHeaderCell>}
        </CalendarGridHeader>
        <CalendarGridBody>
          {(date) => (
            <CalendarCell
              date={date}
              className={cx(
                "flex size-9 cursor-pointer items-center justify-center rounded-default text-body-2-regular text-text-primary outline-none",
                "hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
                "data-today:font-semibold data-today:text-text-brand",
                "data-selected:bg-action-primary data-selected:text-text-button-primary data-selected:hover:bg-action-primary-hover",
                "data-outside-month:hidden data-disabled:cursor-not-allowed data-disabled:text-text-disabled data-unavailable:text-text-disabled data-unavailable:line-through",
                "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-1 data-focus-visible:ring-offset-surface-raised",
              )}
            />
          )}
        </CalendarGridBody>
      </CalendarGrid>
    </AriaCalendar>
  );
}

export interface DatePickerProps<T extends DateValue> extends Omit<AriaDatePickerProps<T>, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  size?: FieldSize;
  className?: string;
}

export function DatePicker<T extends DateValue>({ label, hint, error, success, warning, size = "md", isInvalid, className, ...props }: DatePickerProps<T>) {
  return (
    <AriaDatePicker {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], "pe-1", success && !error && fieldStyles.success)}>
        <DateInput className="flex min-w-0 flex-1 text-body-2-regular text-text-primary">
          {(seg) => <DateSegment segment={seg} className={segment} />}
        </DateInput>
        <Button aria-label="Open calendar" className={cx(navButton, "size-7")}>
          <RiCalendarLine aria-hidden className="size-5" />
        </Button>
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
      <Popover offset={8} placement="bottom start" className={cx(fieldStyles.popover, "p-3")}>
        <Dialog className="outline-none">
          <Calendar />
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}

export interface TimeFieldProps<T extends TimeValue> extends Omit<AriaTimeFieldProps<T>, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  size?: FieldSize;
  className?: string;
}

export function TimeField<T extends TimeValue>({ label, hint, error, success, warning, size = "md", isInvalid, className, ...props }: TimeFieldProps<T>) {
  return (
    <AriaTimeField {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <DateInput
        className={cx(
          fieldStyles.shell,
          fieldStyles.size[size],
          "gap-0 text-body-2-regular data-focus-within:border-border-focus",
          success && !error && fieldStyles.success,
        )}
      >
        {(seg) => <DateSegment segment={seg} className={segment} />}
      </DateInput>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
    </AriaTimeField>
  );
}

