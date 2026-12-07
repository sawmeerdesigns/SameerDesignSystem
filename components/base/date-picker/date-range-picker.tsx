"use client";

import { useContext, type ReactNode } from "react";
import { getLocalTimeZone, startOfMonth, today, type CalendarDate } from "@internationalized/date";
import {
  Button,
  DateInput,
  DateRangePicker as AriaDateRangePicker,
  DateRangePickerStateContext,
  DateSegment,
  Dialog,
  Group,
  Popover,
  type DateRangePickerProps as AriaDateRangePickerProps,
  type DateValue,
} from "react-aria-components";
import { RiCalendarLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps, type FieldSize } from "@/components/base/input/field";
import { pickerCard, RangeCalendar } from "./date-picker";

/**
 * Date Range Picker field. Start – End date segments on the shared field pattern; the calendar button opens
 * the existing RangeCalendar in a picker card, with optional preset ranges beside it.
 * States: Default · Focus · Filled · Disabled · Error · Success.
 */
export interface DateRangePickerProps<T extends DateValue> extends Omit<AriaDateRangePickerProps<T>, "className" | "children">, FieldMessageProps {
  label?: ReactNode;
  size?: FieldSize;
  /** Show Last 7 days / Last 30 days / This quarter beside the calendar. */
  showPresets?: boolean;
  className?: string;
}

const segment =
  "rounded-sm px-0.5 tabular-nums outline-none data-placeholder:text-text-secondary data-focused:bg-surface-primary-selected data-focused:text-text-primary data-disabled:text-text-disabled";

function presets(): { label: string; start: CalendarDate; end: CalendarDate }[] {
  const now = today(getLocalTimeZone());
  const quarterStart = startOfMonth(now.set({ month: Math.floor((now.month - 1) / 3) * 3 + 1 }));
  return [
    { label: "Last 7 days", start: now.subtract({ days: 6 }), end: now },
    { label: "Last 30 days", start: now.subtract({ days: 29 }), end: now },
    { label: "This quarter", start: quarterStart, end: quarterStart.add({ months: 3 }).subtract({ days: 1 }) },
  ];
}

function Presets() {
  const state = useContext(DateRangePickerStateContext)!;
  const v = state.value;
  return (
    <div role="group" aria-label="Preset ranges" className="flex flex-col gap-0.5 border-border-subtle sm:w-36 sm:border-e sm:pe-3">
      {presets().map((p) => {
        const isSelected = !!v?.start && !!v.end && v.start.compare(p.start) === 0 && v.end.compare(p.end) === 0;
        return (
          <Button
            key={p.label}
            slot={null}
            aria-pressed={isSelected}
            onPress={() => {
              state.setValue({ start: p.start, end: p.end });
              state.close();
            }}
            className={cx(fieldStyles.option, "whitespace-nowrap", isSelected && "bg-surface-raised-selected")}
          >
            {p.label}
          </Button>
        );
      })}
    </div>
  );
}

export function DateRangePicker<T extends DateValue>({
  label,
  hint,
  error,
  success,
  warning,
  size = "md",
  showPresets,
  isInvalid,
  className,
  ...props
}: DateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker {...props} isInvalid={isInvalid || !!error} className={cx(fieldStyles.root, className)}>
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={cx(fieldStyles.shell, fieldStyles.size[size], "pe-1", success && !error && fieldStyles.success)}>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 text-body-2-regular text-text-primary">
          <DateInput slot="start" className="flex">
            {(seg) => <DateSegment segment={seg} className={segment} />}
          </DateInput>
          <span aria-hidden className="text-text-secondary">
            –
          </span>
          <DateInput slot="end" className="flex">
            {(seg) => <DateSegment segment={seg} className={segment} />}
          </DateInput>
        </div>
        <Button
          aria-label="Open calendar"
          className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled"
        >
          <RiCalendarLine aria-hidden className="size-5" />
        </Button>
      </Group>
      <FieldMessage hint={hint} error={error} success={success} warning={warning} />
      <Popover offset={8} placement="bottom start" className={cx(fieldStyles.popover, pickerCard, "max-w-[calc(100vw-2rem)]")}>
        <Dialog className="flex flex-col gap-3 outline-none sm:flex-row">
          {showPresets && <Presets />}
          <RangeCalendar />
        </Dialog>
      </Popover>
    </AriaDateRangePicker>
  );
}
