"use client";

import { useEffect, useState } from "react";
import { Button as AriaButton, Radio, RadioGroup, ToggleButton, ToggleButtonGroup } from "react-aria-components";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";

/**
 * Scheduler: week or day time grid for meetings. Toolbar (Today, previous, next, Day/Week), hour rows,
 * a current-time line, and events as buttons laid out side by side when they overlap. Weeks start on
 * Monday. `view` and `date` are controlled or uncontrolled.
 *
 *   <Scheduler events={meetings} defaultDate={new Date()} onEventPress={(e) => open(e.id)} />
 *
 * SlotPicker: free slots grouped by day, one selectable (radio semantics).
 * Both take `isLoading`: event-shaped / slot-shaped skeletons in place of the data (aria-busy).
 */

export type SchedulerView = "week" | "day";
export type SchedulerTone = "default" | "brand" | "success" | "warning" | "error";

export interface SchedulerEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  tone?: SchedulerTone;
  description?: string;
  /** Shown but cannot be opened (e.g. a private or locked event). */
  isDisabled?: boolean;
}

export interface SchedulerProps {
  events: SchedulerEvent[];
  view?: SchedulerView;
  defaultView?: SchedulerView;
  onViewChange?: (view: SchedulerView) => void;
  /** Any date inside the visible day or week. */
  date?: Date;
  defaultDate?: Date;
  onDateChange?: (date: Date) => void;
  onEventPress?: (event: SchedulerEvent) => void;
  /** First hour shown, 0–23. */
  startHour?: number;
  /** Hour the grid ends at, 1–24. */
  endHour?: number;
  /** Show Saturday and Sunday in week view. */
  showWeekends?: boolean;
  showToolbar?: boolean;
  /** Pixel height of one hour row. */
  hourHeight?: number;
  /** Pin "now" (tests, demos, server render). Defaults to the live clock after mount. */
  now?: Date;
  locale?: string;
  isLoading?: boolean;
  className?: string;
}

const toneStyles: Record<SchedulerTone, string> = {
  default: "border-border-strong bg-surface-secondary",
  brand: "border-action-primary bg-surface-primary-selected",
  success: "border-status-success-icon bg-status-success-surface",
  warning: "border-status-warning-icon bg-status-warning-surface",
  error: "border-status-error-icon bg-status-error-surface",
};

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();
const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));
const hoursOf = (d: Date) => d.getHours() + d.getMinutes() / 60;

// Intl.DateTimeFormat is costly to build and the views format several dates per event per render: build each once.
const formatters = new Map<string, Intl.DateTimeFormat>();
function dateFormat(locale: string, options: Intl.DateTimeFormatOptions) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let f = formatters.get(key);
  if (!f) formatters.set(key, (f = new Intl.DateTimeFormat(locale, options)));
  return f;
}

function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (v: T) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  return [current, set] as const;
}

/** Column index + column count per event so overlapping events sit side by side. */
export function layoutDay(events: SchedulerEvent[]) {
  const sorted = [...events].sort((a, b) => a.start.getTime() - b.start.getTime() || b.end.getTime() - a.end.getTime());
  const out = new Map<string, { col: number; cols: number }>();
  let cluster: SchedulerEvent[] = [];
  let colEnds: number[] = [];
  let clusterEnd = -Infinity;
  const flush = () => {
    cluster.forEach((e) => (out.get(e.id)!.cols = colEnds.length));
    cluster = [];
    colEnds = [];
  };
  for (const e of sorted) {
    if (e.start.getTime() >= clusterEnd) flush();
    let col = colEnds.findIndex((end) => end <= e.start.getTime());
    if (col === -1) col = colEnds.push(0) - 1;
    colEnds[col] = e.end.getTime();
    out.set(e.id, { col, cols: 1 });
    cluster.push(e);
    clusterEnd = Math.max(clusterEnd, e.end.getTime());
  }
  flush();
  return out;
}

export function Scheduler({
  events,
  view: viewProp,
  defaultView = "week",
  onViewChange,
  date: dateProp,
  defaultDate,
  onDateChange,
  onEventPress,
  startHour = 9,
  endHour = 17,
  showWeekends = false,
  showToolbar = true,
  hourHeight = 48,
  now: nowProp,
  locale = "en-US",
  isLoading,
  className,
}: SchedulerProps) {
  const [view, setView] = useControlled(viewProp, defaultView, onViewChange);
  const [date, setDate] = useControlled(dateProp, defaultDate ?? nowProp ?? new Date(), onDateChange);
  const [liveNow, setLiveNow] = useState<Date | null>(null);
  useEffect(() => {
    if (nowProp) return;
    setLiveNow(new Date());
    const t = setInterval(() => setLiveNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, [nowProp]);
  const now = nowProp ?? liveNow;

  const first = view === "week" ? startOfWeek(date) : startOfDay(date);
  const days = Array.from({ length: view === "week" ? (showWeekends ? 7 : 5) : 1 }, (_, i) => addDays(first, i));
  const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);
  const step = view === "week" ? 7 : 1;

  const fmt = (o: Intl.DateTimeFormatOptions, d: Date) => dateFormat(locale, o).format(d);
  const time = (d: Date) => fmt({ hour: "numeric", minute: "2-digit" }, d);
  const last = days[days.length - 1];
  const rangeLabel =
    view === "day"
      ? fmt({ weekday: "long", month: "short", day: "numeric", year: "numeric" }, first)
      : // Not formatRange: Node and browser ICU emit different spaces in it, which breaks hydration.
        `${fmt({ month: "short", day: "numeric" }, first)} – ${fmt({ month: "short", day: "numeric", year: "numeric" }, last)}`;
  const unit = view === "week" ? "week" : "day";
  const cols = { gridTemplateColumns: `3rem repeat(${days.length}, minmax(0, 1fr))` };

  return (
    <div aria-busy={isLoading || undefined} className={cx("flex min-w-0 flex-col rounded-large border border-border-subtle bg-surface-raised", className)}>
      {isLoading && (
        <span role="status" className="sr-only">
          Loading events
        </span>
      )}
      {showToolbar && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle px-3 py-2">
          <Button size="sm" variant="secondary" onPress={() => setDate(nowProp ?? new Date())}>
            Today
          </Button>
          <IconButton size="sm" icon={RiArrowLeftSLine} label={`Previous ${unit}`} onPress={() => setDate(addDays(date, -step))} />
          <IconButton size="sm" icon={RiArrowRightSLine} label={`Next ${unit}`} onPress={() => setDate(addDays(date, step))} />
          <span aria-live="polite" className="text-label-1-medium text-text-primary tabular-nums">
            {rangeLabel}
          </span>
          <ToggleButtonGroup
            aria-label="View"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[view]}
            onSelectionChange={(keys) => {
              const v = [...keys][0];
              if (v === "week" || v === "day") setView(v);
            }}
            className="ms-auto flex rounded-default border border-border-default p-0.5"
          >
            {(["day", "week"] as const).map((v) => (
              <ToggleButton
                key={v}
                id={v}
                className={cx(
                  "h-6 cursor-pointer rounded-small px-2.5 text-label-2-medium text-text-secondary outline-none",
                  "transition-colors duration-120 ease-standard motion-reduce:transition-none",
                  "hover:text-text-primary data-selected:bg-surface-secondary data-selected:text-text-primary",
                  "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
                )}
              >
                {v === "day" ? "Day" : "Week"}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </div>
      )}

      <div className="grid border-b border-border-subtle" style={cols}>
        <span />
        {days.map((d) => {
          const today = now && sameDay(d, now);
          return (
            <span
              key={d.getTime()}
              className={cx("py-1.5 text-center text-label-2-medium tabular-nums", today ? "text-text-brand" : "text-text-secondary")}
            >
              {fmt({ weekday: "short", day: "numeric" }, d)}
            </span>
          );
        })}
      </div>

      <div className="relative grid" style={cols}>
        <div className="flex flex-col">
          {hours.map((h) => (
            <span key={h} style={{ height: hourHeight }} className="pe-1.5 pt-0.5 text-end text-caption-1-medium text-text-tertiary tabular-nums">
              {fmt({ hour: "numeric" }, new Date(2000, 0, 1, h))}
            </span>
          ))}
        </div>
        {days.map((d, dayIndex) => {
          const dayStart = d.getTime() + startHour * 3_600_000;
          const dayEnd = d.getTime() + endHour * 3_600_000;
          const dayEvents = events.filter((e) => e.start.getTime() < dayEnd && e.end.getTime() > dayStart);
          const layout = layoutDay(dayEvents);
          const nowTop = now && sameDay(d, now) && hoursOf(now) >= startHour && hoursOf(now) <= endHour ? (hoursOf(now) - startHour) * hourHeight : null;
          return (
            <div key={d.getTime()} className="relative border-s border-border-subtle">
              {hours.map((h) => (
                <div key={h} style={{ height: hourHeight }} className="border-b border-border-subtle last:border-b-0" />
              ))}
              {isLoading &&
                // Two event-shaped blocks per day at staggered hours.
                [0, 1].map((i) => {
                  const startAt = ((dayIndex * 2 + i * 3) % Math.max(hours.length - 1, 1)) * hourHeight;
                  return (
                    <div
                      key={i}
                      aria-hidden
                      style={{ top: startAt + 1, height: hourHeight - 2 }}
                      className="absolute inset-x-0.5 flex flex-col gap-1 rounded-small border-s-2 border-border-default px-1.5 py-1"
                    >
                      <SkeletonBlock className="h-2.5 w-3/4" />
                      <SkeletonBlock className="h-2.5 w-1/2" />
                    </div>
                  );
                })}
              {!isLoading && dayEvents.map((e) => {
                const s = Math.max(e.start.getTime(), dayStart);
                const en = Math.min(e.end.getTime(), dayEnd);
                const top = ((s - dayStart) / 3_600_000) * hourHeight;
                const height = Math.max(((en - s) / 3_600_000) * hourHeight, 18);
                const { col, cols: n } = layout.get(e.id)!;
                const range = `${time(e.start)} – ${time(e.end)}`;
                return (
                  <AriaButton
                    key={e.id}
                    onPress={() => onEventPress?.(e)}
                    isDisabled={e.isDisabled}
                    aria-label={`${e.title}, ${fmt({ weekday: "long", month: "long", day: "numeric" }, e.start)}, ${range}`}
                    style={{ top: top + 1, height: height - 2, insetInlineStart: `calc(${(col / n) * 100}% + 2px)`, width: `calc(${100 / n}% - 4px)` }}
                    className={cx(
                      "group absolute flex cursor-pointer flex-col overflow-hidden rounded-small border-s-2 px-1.5 py-0.5 text-start outline-none",
                      "transition-colors duration-120 ease-standard data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
                      "data-disabled:cursor-not-allowed data-disabled:border-border-disabled",
                      toneStyles[e.tone ?? "default"],
                    )}
                  >
                    <span className="truncate text-label-3-medium text-text-primary underline-offset-2 group-data-hovered:underline group-data-disabled:text-text-disabled">{e.title}</span>
                    {height >= 36 && (
                      <span className="truncate text-caption-1-regular text-text-secondary tabular-nums group-data-disabled:text-text-disabled">{e.description ?? range}</span>
                    )}
                  </AriaButton>
                );
              })}
              {nowTop !== null && (
                <span aria-hidden style={{ top: nowTop }} className="pointer-events-none absolute inset-x-0 z-10 h-px bg-status-error-icon">
                  <span className="absolute -top-1 -start-1 size-2 rounded-full bg-status-error-icon" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Slot picker */

export interface Slot {
  start: Date;
  end?: Date;
  /** Shown but not bookable. */
  isDisabled?: boolean;
}

export interface SlotPickerProps {
  slots: Slot[];
  /** Start time of the selected slot. */
  value?: Date | null;
  defaultValue?: Date | null;
  onSelect?: (slot: Slot) => void;
  /** Accessible name and visible title. */
  label?: string;
  description?: string;
  locale?: string;
  isLoading?: boolean;
  className?: string;
}

export function SlotPicker({
  slots,
  value,
  defaultValue = null,
  onSelect,
  label = "Pick a time",
  description,
  locale = "en-US",
  isLoading,
  className,
}: SlotPickerProps) {
  const [selected, setSelected] = useState<Date | null>(defaultValue);
  const current = value !== undefined ? value : selected;
  const key = (d: Date) => String(d.getTime());
  const groups = new Map<number, Slot[]>();
  for (const s of [...slots].sort((a, b) => a.start.getTime() - b.start.getTime())) {
    const k = startOfDay(s.start).getTime();
    groups.set(k, [...(groups.get(k) ?? []), s]);
  }
  const dayFmt = dateFormat(locale, { weekday: "short", month: "short", day: "numeric" });
  const timeFmt = dateFormat(locale, { hour: "numeric", minute: "2-digit" });

  return (
    <RadioGroup
      aria-label={label}
      value={current ? key(current) : null}
      onChange={(k) => {
        const slot = slots.find((s) => key(s.start) === k);
        if (!slot) return;
        setSelected(slot.start);
        onSelect?.(slot);
      }}
      aria-busy={isLoading || undefined}
      className={cx("flex flex-col gap-4", className)}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-label-1-medium text-text-primary">{label}</span>
        {description && <span className="text-caption-1-medium text-text-tertiary">{description}</span>}
      </div>
      {isLoading && (
        <>
          <span role="status" className="sr-only">
            Loading slots
          </span>
          {[0, 1].map((g) => (
            <div key={g} className="flex flex-col gap-1">
              <SkeletonBlock className="h-3 w-20" />
              <div className="grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-1.5">
                {Array.from({ length: 4 }, (_, i) => (
                  <SkeletonBlock key={i} className="h-7.5 rounded-small" />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
      {!isLoading && groups.size === 0 && <p className="text-body-2-regular text-text-secondary">No free slots</p>}
      {!isLoading && [...groups].map(([day, items]) => (
        <div key={day} role="group" aria-label={dayFmt.format(new Date(day))} className="flex flex-col gap-1">
          <span className="text-caption-1-medium text-text-tertiary tabular-nums">{dayFmt.format(new Date(day))}</span>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-1.5">
            {items.map((s) => (
              <Radio
                key={key(s.start)}
                value={key(s.start)}
                isDisabled={s.isDisabled}
                aria-label={`${dayFmt.format(s.start)}, ${timeFmt.format(s.start)}${s.end ? ` – ${timeFmt.format(s.end)}` : ""}`}
                className={cx(
                  "cursor-pointer rounded-small border px-3 py-1.5 text-center text-label-2-medium tabular-nums outline-none",
                  "transition-colors duration-120 ease-standard data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
                  "border-border-default text-text-primary data-hovered:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed",
                  "data-selected:border-border-selected data-selected:bg-surface-primary-selected data-selected:text-text-brand",
                  "data-disabled:cursor-not-allowed data-disabled:border-border-disabled data-disabled:text-text-disabled",
                )}
              >
                {timeFmt.format(s.start)}
              </Radio>
            ))}
          </div>
        </div>
      ))}
    </RadioGroup>
  );
}
