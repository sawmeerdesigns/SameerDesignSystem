"use client";

import { useContext, useMemo, useState, type ReactNode } from "react";
import {
  DateFormatter,
  endOfMonth,
  type CalendarDate,
} from "@internationalized/date";
import {
  Button,
  Calendar as AriaCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarMonthPicker,
  CalendarStateContext,
  DateInput,
  DatePicker as AriaDatePicker,
  DatePickerStateContext,
  DateSegment,
  Dialog,
  Group,
  Popover,
  Radio,
  RadioGroup,
  RangeCalendar as AriaRangeCalendar,
  RangeCalendarStateContext,
  TimeField as AriaTimeField,
  type CalendarProps,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  type RangeCalendarProps,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
  useLocale,
} from "react-aria-components";
import {
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiCalendarLine,
  RiTimeLine,
} from "@remixicon/react";
import { Time } from "@internationalized/date";
import { cx } from "@/utils/cx";
import { Select, SelectItem, type SelectProps } from "@/components/base/select/select";
import {
  FieldLabel,
  FieldMessage,
  fieldStyles,
  type FieldMessageProps,
  type FieldSize,
} from "@/components/base/input/field";

/**
 * Figma: Date & Time Picker (966:2).
 *   Picker card   — Surface/Raised · Border/Subtle · Radius/Large · Shadow/White/3 · p 16 · gap 12
 *   Header        — month/year Heading-4 Semibold Text/Primary + expand_more (18) disclosure → Month & Year view;
 *                   chevron_left/right (24) page the month (the year in month view)
 *   Weekday row   — Sun…Sat · Caption-1 Medium (Figma: SUN…SAT Caption-2 Semibold uppercase; 8px is under the a11y floor) · Text/Secondary · 48 wide
 *   Day Cell      — 48×44, rows 2 apart; number Label-2 Medium in a 36 circle (Radius/Full).
 *                   Default Text/Primary · Today Surface/Primary/Selected circle · Selected Action/Primary + Text/Button/Primary
 *                   Muted (adjacent month) Text/Tertiary · Disabled Text/Disabled
 *                   Range-Start/In/End: Surface/Primary/Selected band (half cell at the ends) under the filled circle
 *   Month Cell    — 3×4 grid, 44 tall, gap 8; Label-2 Medium Text/Primary; Selected Surface/Primary/Selected · Radius/Default;
 *                   Muted Text/Disabled
 *   Time row      — Border/Subtle divider, 44 row: "Time" Label-1 Medium + Time Selector
 *   Time Selector — Sized to the day cells (40 tall, Label-1 Medium) so it doesn't read as an afterthought next to the grid.
 *                   Collapsed: 40 pill Surface/Primary/Selected · Radius/Default · px 16.
 *                   Expanded: HH / MM segments (40, min 40 wide, Surface/Primary/Hover, Radius/Default, px 12), ":" Text/Secondary,
 *                   AM/PM toggle (Surface/Raised, p 4, gap 2, 32 options; selected Surface/Primary/Selected + Text/Primary, else Text/Secondary)
 */

const segment =
  "rounded-sm px-0.5 tabular-nums outline-none data-placeholder:text-text-secondary data-focused:bg-surface-primary-selected data-focused:text-text-primary data-disabled:text-text-disabled";

const navButton =
  "flex size-8 cursor-pointer items-center justify-center rounded-default text-icon-primary outline-none hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled";

/** Picker card (Surface/Raised · Radius/Large · Shadow/White/3 · p 16). Use it to frame an inline Calendar. */
export const pickerCard =
  "rounded-large border border-border-subtle bg-surface-raised p-4 shadow-white-3";

function useDateFormatter(options: Intl.DateTimeFormatOptions) {
  const { locale } = useLocale();
  const key = JSON.stringify(options);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => new DateFormatter(locale, options), [locale, key]);
}

/* ---------- Calendar chrome shared by Calendar and RangeCalendar ---------- */

function CalendarBody({ range }: { range?: boolean }) {
  const single = useContext(CalendarStateContext);
  const ranged = useContext(RangeCalendarStateContext);
  const state = (single ?? ranged)!;
  const [view, setView] = useState<"day" | "month">("day");
  const headingFormat = useDateFormatter(
    view === "day"
      ? { month: "long", year: "numeric", timeZone: state.timeZone }
      : { year: "numeric", timeZone: state.timeZone },
  );
  const heading = headingFormat.format(
    state.visibleRange.start.toDate(state.timeZone),
  );

  return (
    <div className="flex flex-col gap-3">
      <header className="flex h-7 items-center justify-between">
        <Button
          slot={null}
          aria-expanded={view === "month"}
          aria-label={`${heading}, ${view === "day" ? "choose month" : "back to days"}`}
          onPress={() => setView(view === "day" ? "month" : "day")}
          className="-ms-1 flex cursor-pointer items-center gap-1 rounded-default px-1 text-heading-4-semibold text-text-primary outline-none hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {heading}
          <RiArrowDownSLine
            aria-hidden
            className={cx(
              "size-4.5 text-icon-primary transition-transform duration-120 ease-standard motion-reduce:transition-none",
              view === "month" && "rotate-180",
            )}
          />
        </Button>
        <div className="-me-1 flex items-center gap-2">
          {view === "day" ? (
            <>
              <Button slot="previous" className={navButton}>
                <RiArrowLeftSLine
                  aria-hidden
                  className="size-6 rtl:rotate-180"
                />
              </Button>
              <Button slot="next" className={navButton}>
                <RiArrowRightSLine
                  aria-hidden
                  className="size-6 rtl:rotate-180"
                />
              </Button>
            </>
          ) : (
            <>
              <Button
                slot={null}
                aria-label="Previous year"
                onPress={() => state.focusPreviousSection(true)}
                className={navButton}
              >
                <RiArrowLeftSLine
                  aria-hidden
                  className="size-6 rtl:rotate-180"
                />
              </Button>
              <Button
                slot={null}
                aria-label="Next year"
                onPress={() => state.focusNextSection(true)}
                className={navButton}
              >
                <RiArrowRightSLine
                  aria-hidden
                  className="size-6 rtl:rotate-180"
                />
              </Button>
            </>
          )}
        </div>
      </header>

      {view === "day" ? (
        <CalendarGrid
          weekdayStyle="short"
          className="border-separate border-spacing-x-0 border-spacing-y-0.5"
        >
          <CalendarGridHeader>
            {(day) => (
              <CalendarHeaderCell className="w-10 pb-2.5 sm:w-12 text-center align-top text-caption-1-medium text-text-secondary">
                {day}
              </CalendarHeaderCell>
            )}
          </CalendarGridHeader>
          <CalendarGridBody>
            {(date) => <DayCell date={date} range={range} />}
          </CalendarGridBody>
        </CalendarGrid>
      ) : (
        <CalendarMonthPicker format="short">
          {({ items, value, onChange, "aria-label": ariaLabel }) => (
            <RadioGroup
              aria-label={ariaLabel}
              value={String(value)}
              onChange={(key) => {
                onChange(Number(key));
                setView("day");
              }}
              className="grid grid-cols-3 gap-2"
            >
              {items.map((item) => (
                <Radio
                  key={item.id}
                  value={String(item.id)}
                  isDisabled={isMonthOutOfRange(
                    item.date,
                    state.minValue,
                    state.maxValue,
                  )}
                  className={cx(
                    "flex h-11 cursor-pointer items-center justify-center rounded-default text-label-2-medium text-text-primary outline-none",
                    "hover:bg-surface-raised-hover data-selected:bg-surface-primary-selected",
                    "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-disabled:cursor-not-allowed data-disabled:text-text-disabled",
                  )}
                >
                  {item.formatted}
                </Radio>
              ))}
            </RadioGroup>
          )}
        </CalendarMonthPicker>
      )}
    </div>
  );
}

function isMonthOutOfRange(
  month: CalendarDate,
  min?: DateValue | null,
  max?: DateValue | null,
) {
  return (
    (!!min && endOfMonth(month).compare(min) < 0) ||
    (!!max && month.set({ day: 1 }).compare(max) > 0)
  );
}

function DayCell({ date, range }: { date: CalendarDate; range?: boolean }) {
  return (
    <CalendarCell
      date={date}
      className={cx(
        "group relative flex h-11 w-10 cursor-pointer sm:w-12 items-center justify-center text-label-2-medium text-text-primary tabular-nums outline-none",
        "data-outside-month:text-text-tertiary data-disabled:cursor-not-allowed data-disabled:text-text-disabled data-unavailable:text-text-disabled data-unavailable:line-through",
        // Range band: full cell for Range-In, half cell under the Range-Start / Range-End circle.
        range &&
          "data-selected:before:absolute data-selected:before:inset-0 data-selected:before:bg-surface-primary-selected data-selection-start:before:start-1/2 data-selection-end:before:end-1/2",
      )}
    >
      {({ formattedDate }) => (
        <span
          className={cx(
            "relative flex size-9 items-center justify-center rounded-full",
            "group-hover:bg-surface-raised-hover group-data-pressed:bg-surface-raised-pressed",
            "group-data-today:bg-surface-primary-selected",
            range
              ? "group-data-selection-start:bg-action-primary group-data-selection-start:text-text-button-primary group-data-selection-end:bg-action-primary group-data-selection-end:text-text-button-primary group-data-selected:group-hover:bg-transparent group-data-selection-start:group-hover:bg-action-primary-hover group-data-selection-end:group-hover:bg-action-primary-hover group-data-today:group-data-selection-start:bg-action-primary group-data-today:group-data-selection-end:bg-action-primary"
              : "group-data-selected:bg-action-primary group-data-selected:text-text-button-primary group-data-selected:group-hover:bg-action-primary-hover group-data-today:group-data-selected:bg-action-primary",
            "group-data-disabled:bg-transparent",
            "group-data-focus-visible:ring-2 group-data-focus-visible:ring-focus-ring",
          )}
        >
          {formattedDate}
        </span>
      )}
    </CalendarCell>
  );
}

export function Calendar<T extends DateValue>({
  className,
  ...props
}: Omit<CalendarProps<T>, "className" | "children"> & { className?: string }) {
  return (
    <AriaCalendar {...props} className={cx("w-fit", className)}>
      <CalendarBody />
    </AriaCalendar>
  );
}

/** Day Cell Range-Start / Range-In / Range-End states. */
export function RangeCalendar<T extends DateValue>({
  className,
  ...props
}: Omit<RangeCalendarProps<T>, "className" | "children"> & {
  className?: string;
}) {
  return (
    <AriaRangeCalendar {...props} className={cx("w-fit", className)}>
      <CalendarBody range />
    </AriaRangeCalendar>
  );
}

/* ---------- Time Selector ---------- */

export interface TimeSelectorProps {
  value?: TimeValue | null;
  defaultValue?: TimeValue | null;
  onChange?: (value: TimeValue) => void;
  /** Accessible name. @default "Time" */
  label?: string;
  isDisabled?: boolean;
  /** Start expanded (HH : MM + AM/PM). */
  defaultExpanded?: boolean;
}

/** Figma Time Selector: collapsed value pill that expands to HH : MM segments + AM/PM toggle. */
export function TimeSelector({
  value,
  defaultValue = null,
  onChange,
  label = "Time",
  isDisabled,
  defaultExpanded = false,
}: TimeSelectorProps) {
  const [inner, setInner] = useState<TimeValue | null>(defaultValue);
  const [expanded, setExpanded] = useState(defaultExpanded);
  // Focus the segments only when the user opens it, not on mount (several defaultExpanded instances would fight over focus).
  const [userOpened, setUserOpened] = useState(false);
  const time = value !== undefined ? value : inner;
  const set = (t: TimeValue) => {
    setInner(t);
    onChange?.(t);
  };
  const format = useDateFormatter({ hour: "numeric", minute: "2-digit" });
  const formatted = time
    ? format.format(new Date(2000, 0, 1, time.hour, time.minute))
    : "--:--";

  if (!expanded) {
    return (
      <Button
        slot={null}
        aria-label={`${label}: ${time ? formatted : "not set"}`}
        aria-expanded={false}
        isDisabled={isDisabled}
        onPress={() => {
          setExpanded(true);
          setUserOpened(true);
        }}
        className="flex h-10 cursor-pointer items-center justify-center rounded-default bg-surface-primary-selected px-4 text-label-1-medium text-text-primary outline-none tabular-nums focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled"
      >
        {formatted}
      </Button>
    );
  }

  const isPm = !!time && time.hour >= 12;
  return (
    <div
      className="flex items-center gap-1.5"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setExpanded(false);
      }}
    >
      <AriaTimeField
        aria-label={label}
        value={time}
        onChange={(t) => t && set(t)}
        hourCycle={12}
        isDisabled={isDisabled}
        autoFocus={userOpened}
      >
        <DateInput className="flex items-center gap-1.5">
          {(seg) =>
            seg.type === "dayPeriod" ||
            (seg.type === "literal" && !seg.text.trim()) ? (
              <span hidden />
            ) : seg.type === "literal" ? (
              <DateSegment
                segment={seg}
                className="text-label-1-medium text-text-secondary"
              />
            ) : (
              <DateSegment
                segment={seg}
                className="flex h-10 min-w-10 items-center justify-center rounded-default bg-surface-primary-hover px-3 text-label-1-medium text-text-primary tabular-nums outline-none data-placeholder:text-text-secondary data-focused:ring-2 data-focused:ring-focus-ring data-disabled:text-text-disabled"
              />
            )
          }
        </DateInput>
      </AriaTimeField>
      <RadioGroup
        aria-label={`${label} period`}
        orientation="horizontal"
        isDisabled={isDisabled || !time}
        value={isPm ? "pm" : "am"}
        onChange={(p) =>
          time &&
          set(
            (time as Time).set({
              hour: (time.hour % 12) + (p === "pm" ? 12 : 0),
            }),
          )
        }
        className="flex h-10 items-center gap-0.5 rounded-default bg-surface-raised p-1"
      >
        {(["am", "pm"] as const).map((p) => (
          <Radio
            key={p}
            value={p}
            className="flex cursor-pointer items-center justify-center h-8 rounded-small px-3 text-label-1-medium text-text-secondary outline-none data-selected:bg-surface-primary-selected data-selected:text-text-primary data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-disabled:cursor-not-allowed data-disabled:text-text-disabled"
          >
            {p === "am" ? "AM" : "PM"}
          </Radio>
        ))}
      </RadioGroup>
    </div>
  );
}

/** Time row: Border/Subtle divider + "Time" label + Time Selector, synced with the enclosing DatePicker. */
function PickerTimeRow() {
  const state = useContext(DatePickerStateContext);
  if (!state) return null;
  return (
    <>
      <div className="h-px w-full bg-border-subtle" />
      <div className="flex min-h-14 items-center justify-between">
        <span className="text-label-1-medium text-text-primary">Time</span>
        <TimeSelector value={state.timeValue} onChange={state.setTimeValue} />
      </div>
    </>
  );
}

/* ---------- Date Picker field ---------- */

export interface DatePickerProps<T extends DateValue>
  extends
    Omit<AriaDatePickerProps<T>, "className" | "children">,
    FieldMessageProps {
  label?: ReactNode;
  size?: FieldSize;
  /** Adds the Time row (Time Selector) under the calendar; granularity defaults to "minute". */
  showTime?: boolean;
  className?: string;
}

export function DatePicker<T extends DateValue>({
  label,
  hint,
  error,
  success,
  warning,
  size = "md",
  showTime,
  isInvalid,
  className,
  ...props
}: DatePickerProps<T>) {
  return (
    <AriaDatePicker
      granularity={showTime ? "minute" : undefined}
      {...props}
      isInvalid={isInvalid || !!error}
      className={cx(fieldStyles.root, className)}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group
        className={cx(
          fieldStyles.shell,
          fieldStyles.size[size],
          "pe-1",
          success && !error && fieldStyles.success,
        )}
      >
        <DateInput className="flex min-w-0 flex-1 text-body-2-regular text-text-primary">
          {(seg) => <DateSegment segment={seg} className={segment} />}
        </DateInput>
        <Button
          aria-label="Open calendar"
          className={cx(navButton, "size-7 text-icon-secondary")}
        >
          <RiCalendarLine aria-hidden className="size-5" />
        </Button>
      </Group>
      <FieldMessage
        hint={hint}
        error={error}
        success={success}
        warning={warning}
      />
      <Popover
        offset={8}
        placement="bottom start"
        className={cx(fieldStyles.popover, pickerCard)}
      >
        <Dialog className="flex flex-col gap-3 outline-none">
          <Calendar />
          {showTime && <PickerTimeRow />}
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}

export interface TimeFieldProps<T extends TimeValue>
  extends
    Omit<AriaTimeFieldProps<T>, "className" | "children">,
    FieldMessageProps {
  label?: ReactNode;
  size?: FieldSize;
  className?: string;
}

export function TimeField<T extends TimeValue>({
  label,
  hint,
  error,
  success,
  warning,
  size = "md",
  isInvalid,
  className,
  ...props
}: TimeFieldProps<T>) {
  return (
    <AriaTimeField
      {...props}
      isInvalid={isInvalid || !!error}
      className={cx(fieldStyles.root, className)}
    >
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
      <FieldMessage
        hint={hint}
        error={error}
        success={success}
        warning={warning}
      />
    </AriaTimeField>
  );
}

/* ---------- Time select ---------- */

export interface TimeSelectProps
  extends Omit<SelectProps<{ id: string; time: Time }>, "children" | "items" | "value" | "defaultValue" | "onChange" | "selectionMode"> {
  value?: Time | null;
  defaultValue?: Time | null;
  onChange?: (value: Time | null) => void;
  /** Minutes between options. Default 15. */
  interval?: number;
  /** First option (inclusive). Default 00:00. */
  minTime?: Time;
  /** Last option (inclusive). Default 23:59. */
  maxTime?: Time;
}

const timeKey = (t: Time) => `${t.hour}:${t.minute}`;

/**
 * Time select: a Select of fixed time slots (meeting starts, reminders) when typing a time is overkill.
 * Same field chrome as <Select>; options are formatted in the user's locale (9:30 AM / 09:30).
 * Use <TimeField> when any minute is valid.
 *
 *   <TimeSelect label="Meeting time" interval={30} minTime={new Time(8)} maxTime={new Time(18)} />
 */
export function TimeSelect({
  value,
  defaultValue,
  onChange,
  interval = 15,
  minTime = new Time(0, 0),
  maxTime = new Time(23, 59),
  placeholder = "Select a time",
  leadingIcon = RiTimeLine,
  ...props
}: TimeSelectProps) {
  const format = useDateFormatter({ hour: "numeric", minute: "2-digit" });
  const minKey = timeKey(minTime);
  const maxKey = timeKey(maxTime);
  const slots = useMemo(() => {
    const out: { id: string; time: Time }[] = [];
    const step = Math.max(1, interval);
    for (let m = minTime.hour * 60 + minTime.minute; m <= maxTime.hour * 60 + maxTime.minute; m += step) {
      const time = new Time(Math.floor(m / 60), m % 60);
      out.push({ id: timeKey(time), time });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interval, minKey, maxKey]);

  const toKey = (t: Time | null | undefined) => (t === undefined ? undefined : t && timeKey(t));

  return (
    <Select
      {...props}
      placeholder={placeholder}
      leadingIcon={leadingIcon}
      items={slots}
      value={toKey(value)}
      defaultValue={toKey(defaultValue)}
      onChange={(key) => onChange?.(slots.find((s) => s.id === key)?.time ?? null)}
    >
      {(slot) => (
        <SelectItem id={slot.id} textValue={format.format(new Date(2000, 0, 1, slot.time.hour, slot.time.minute))}>
          <span className="tabular-nums">{format.format(new Date(2000, 0, 1, slot.time.hour, slot.time.minute))}</span>
        </SelectItem>
      )}
    </Select>
  );
}
