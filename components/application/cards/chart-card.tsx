"use client";

import {
  RiArrowDownSLine,
  RiArrowRightLine,
  RiBarChartLine,
  RiCalendarLine,
  RiErrorWarningLine,
  RiInformationLine,
  RiMoreLine,
  RiRefreshLine,
} from "@remixicon/react";
import { useId } from "react";
import { Button as AriaButton, Link } from "react-aria-components";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Card } from "@/components/base/card/card";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { Tooltip } from "@/components/base/tooltip/tooltip";
import { cx } from "@/utils/cx";
import { TrendBadge, type TrendTone } from "./trend-badge";

/**
 * Chart Card (v2): full-size dashboard chart card — 6 desktop columns, full width on mobile.
 * One accent per chart: Bar compares current vs previous period in neutral steps (previous = ghost) and
 * paints only the latest period gold. Stacked Bar, Line and Donut plot up to three series: the lead series
 * in gold (Data/Categorical/1), the rest in neutral steps (Data/Neutral, Border/Default). Muted horizontal
 * grid, tertiary tabular axis labels. The card itself has no interaction states; the nested period /
 * chart-type button, menu and See details link own theirs.
 * `state` swaps only the plot for a skeleton, empty or error message of the same height; the header stays.
 */
export type ChartCardType = "bar" | "line" | "stacked-bar" | "donut";

export type ChartSeries = { key: string; label: string };
export type ChartRow = { label: string } & Record<string, string | number>;
export type ChartMetric = {
  value: string;
  label: string;
  trend?: string;
  tone?: TrendTone;
};

/** Lead series gold, the rest neutral steps. Raw vars so Recharts' SVG attributes resolve them (light + dark). */
const SERIES_COLORS = [
  "var(--data-categorical-1)",
  "var(--data-neutral)",
  "var(--border-default)",
];
const GRID = <CartesianGrid vertical={false} stroke="var(--border-subtle)" />;
const AXIS_TICK = { fill: "var(--text-tertiary)", fontSize: 11 };
const TOOLTIP_PROPS = {
  cursor: { fill: "var(--surface-raised-hover)" },
  contentStyle: {
    background: "var(--surface-inverse)",
    border: "none",
    borderRadius: 8,
    color: "var(--text-inverse)",
    fontSize: 12,
  },
  itemStyle: { color: "var(--text-inverse)" },
  labelStyle: { color: "var(--text-inverse)" },
};

type ChartCardProps = {
  type: ChartCardType;
  title: string;
  /** Rows keyed by `label` (x-axis / slice name). Bar uses `current` + `previous`; Donut uses `value`. */
  data: ChartRow[];
  /** Line / Stacked Bar series (max 3). */
  series?: ChartSeries[];
  /** Line / Stacked Bar / Donut summary. */
  value?: string;
  unit?: string;
  dateRange?: string;
  /** Bar KPI row (1–2 metrics). */
  metrics?: ChartMetric[];
  /** Bar: info tooltip next to the title. */
  info?: string;
  /** Bar: period button label, e.g. "This month". Others: chart-type button label, e.g. "Bar chart". */
  selectLabel?: string;
  onSelectPress?: () => void;
  /** Line / Stacked Bar / Donut: more_horiz menu. */
  onMenuPress?: () => void;
  /** Bar: footer "See Details" link. */
  detailsHref?: string;
  detailsLabel?: string;
  showLegend?: boolean;
  /** Replaces the plot, same height. Omit when the data is ready. */
  state?: "loading" | "empty" | "error";
  /** Empty state copy, e.g. "No deals closed in this period". */
  emptyMessage?: string;
  /** Error copy. Defaults to "Couldn't load {title}". */
  errorMessage?: string;
  /** Error state: shows a Retry button. */
  onRetry?: () => void;
  className?: string;
};

export function ChartCard({
  type,
  title,
  data,
  series = [],
  value,
  unit,
  dateRange,
  metrics = [],
  info,
  selectLabel,
  onSelectPress,
  onMenuPress,
  detailsHref,
  detailsLabel = "See details",
  showLegend = true,
  state,
  emptyMessage = "No data for this period",
  errorMessage,
  onRetry,
  className,
}: ChartCardProps) {
  const selectButton = selectLabel && (
    <Button
      variant="secondary"
      size="sm"
      trailingIcon={RiArrowDownSLine}
      onPress={onSelectPress}
    >
      {selectLabel}
    </Button>
  );

  return (
    <Card className={cx("gap-0 overflow-hidden p-0", className)}>
      <div className="flex w-full flex-col gap-4 p-4 md:gap-5 md:p-6">
        {type === "bar" ? (
          <>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <h3 className="text-label-1-medium text-text-primary">
                  {title}
                </h3>
                {info && (
                  <Tooltip content={info}>
                    <AriaButton
                      aria-label={`About ${title}`}
                      className="cursor-pointer rounded-full text-icon-tertiary outline-none data-hovered:text-icon-secondary data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
                    >
                      <RiInformationLine aria-hidden className="size-4" />
                    </AriaButton>
                  </Tooltip>
                )}
              </div>
              {selectButton}
            </div>
            {metrics.length > 0 && (
              <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center gap-2">
                    <span className="text-heading-2-semibold text-text-primary tabular-nums md:text-heading-1-semibold">
                      {metric.value}
                    </span>
                    <span className="text-label-3-medium text-text-tertiary">
                      {metric.label}
                    </span>
                    {metric.trend && (
                      <TrendBadge tone={metric.tone}>{metric.trend}</TrendBadge>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h3 className="text-label-2-medium text-text-secondary">
                  {title}
                </h3>
                {value && (
                  <p className="flex items-end gap-1">
                    <span className="text-heading-3-semibold text-text-primary tabular-nums">
                      {value}
                    </span>
                    {unit && (
                      <span className="text-label-2-medium text-text-tertiary">
                        {unit}
                      </span>
                    )}
                  </p>
                )}
                {dateRange && (
                  <p className="flex items-center gap-1 text-label-2-medium text-text-secondary tabular-nums">
                    <RiCalendarLine
                      aria-hidden
                      className="size-4 text-icon-tertiary"
                    />
                    {dateRange}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1">
                {selectButton}
                {onMenuPress && (
                  <IconButton
                    icon={RiMoreLine}
                    label={`More options for ${title}`}
                    variant="secondary"
                    size="sm"
                    onPress={onMenuPress}
                  />
                )}
              </div>
            </div>
            {showLegend && type !== "donut" && series.length > 0 && (
              <Legend series={series} />
            )}
          </>
        )}

        {state ? (
          <div aria-live="polite" className={cx("flex w-full items-center justify-center", STATE_HEIGHT[type])}>
            {state === "loading" && (
              <div role="status" className="flex size-full items-end gap-3 pb-6">
                <span className="sr-only">Loading {title.toLowerCase()}</span>
                {SKELETON_BARS.map((h, i) => (
                  <div key={i} className="flex-1" style={{ height: `${h}%` }}>
                    <SkeletonBlock className="h-full rounded-b-none" />
                  </div>
                ))}
              </div>
            )}
            {state === "empty" && <EmptyState icon={RiBarChartLine} title={emptyMessage} />}
            {state === "error" && (
              <div role="alert">
                <EmptyState
                  icon={RiErrorWarningLine}
                  title={errorMessage ?? `Couldn't load ${title.toLowerCase()}`}
                  action={
                    onRetry && (
                      <Button variant="secondary" size="sm" leadingIcon={RiRefreshLine} onPress={onRetry}>
                        Retry
                      </Button>
                    )
                  }
                />
              </div>
            )}
          </div>
        ) : (
          <figure className="m-0 w-full tabular-nums" aria-label={`${title} chart`}>
            {type === "bar" && <PeriodBarChart data={data} />}
            {type === "stacked-bar" && (
              <StackedBarChart data={data} series={series} />
            )}
            {type === "line" && <LineAreaChart data={data} series={series} />}
            {type === "donut" && (
              <DonutChart data={data} value={value} unit={unit} />
            )}
          </figure>
        )}
      </div>

      {type === "bar" && detailsHref && (
        <div className="flex w-full justify-center border-t border-border-default px-4 py-3 md:px-6">
          <Link
            href={detailsHref}
            className="inline-flex items-center gap-1 rounded-small text-body-2-regular text-text-brand outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
          >
            {detailsLabel}
            <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
          </Link>
        </div>
      )}
    </Card>
  );
}

function Legend({ series }: { series: ChartSeries[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Legend">
      {series.slice(0, 3).map((s, i) => (
        <li
          key={s.key}
          className="flex items-center gap-1 text-label-2-medium text-text-secondary"
        >
          <span
            aria-hidden
            className="size-2 rounded-xs"
            style={{ background: SERIES_COLORS[i] }}
          />
          {s.label}
        </li>
      ))}
    </ul>
  );
}

/** Plot heights per type, so a `state` swap doesn't move the layout. Donut = ring stacked over its 3-row list below md. */
const STATE_HEIGHT: Record<ChartCardType, string> = {
  bar: "h-48 md:h-56",
  "stacked-bar": "h-48 md:h-60",
  line: "h-48 md:h-57.5",
  donut: "h-66 md:h-44",
};
const SKELETON_BARS = [40, 65, 50, 80, 60, 90, 70];

/** Figma plot heights: Bar 224 (200 bars + labels), Line 230; Stacked Bar not re-measured. */
const PLOT_HEIGHT = "h-48 md:h-60";

function PeriodBarChart({ data }: { data: ChartRow[] }) {
  return (
    <div className="h-48 md:h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          barGap={-16}
          barSize={16}
          margin={{ top: 4, right: 0, bottom: 0, left: -24 }}
        >
          {GRID}
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={AXIS_TICK}
          />
          <YAxis tickLine={false} axisLine={false} tick={AXIS_TICK} />
          <ChartTooltip {...TOOLTIP_PROPS} />
          <Bar
            dataKey="previous"
            name="Previous period"
            fill="var(--data-neutral)"
            fillOpacity={0.24}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="current"
            name="Current period"
            fill="var(--data-neutral)"
            radius={[4, 4, 0, 0]}
          >
            {data.map((row, i) => (
              <Cell
                key={row.label}
                fill={i === data.length - 1 ? SERIES_COLORS[0] : "var(--data-neutral)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function StackedBarChart({
  data,
  series,
}: {
  data: ChartRow[];
  series: ChartSeries[];
}) {
  const visible = series.slice(0, 3);
  return (
    <div className={PLOT_HEIGHT}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          maxBarSize={36}
          margin={{ top: 4, right: 0, bottom: 0, left: -24 }}
        >
          {GRID}
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={AXIS_TICK}
          />
          <YAxis tickLine={false} axisLine={false} tick={AXIS_TICK} />
          <ChartTooltip {...TOOLTIP_PROPS} />
          {visible.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label}
              stackId="stack"
              fill={SERIES_COLORS[i]}
              stroke="var(--surface-raised)"
              strokeWidth={2}
              radius={i === visible.length - 1 ? [4, 4, 0, 0] : 0}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function LineAreaChart({
  data,
  series,
}: {
  data: ChartRow[];
  series: ChartSeries[];
}) {
  const gradientId = useId();
  const [first, ...rest] = series.slice(0, 3);
  return (
    <div className="h-48 md:h-57.5">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 4, right: 0, bottom: 0, left: -24 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={SERIES_COLORS[0]}
                stopOpacity={0.16}
              />
              <stop
                offset="100%"
                stopColor={SERIES_COLORS[0]}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          {GRID}
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={AXIS_TICK}
          />
          <YAxis tickLine={false} axisLine={false} tick={AXIS_TICK} />
          <ChartTooltip
            {...TOOLTIP_PROPS}
            cursor={{ stroke: "var(--border-strong)" }}
          />
          {first && (
            <Area
              type="monotone"
              dataKey={first.key}
              name={first.label}
              stroke={SERIES_COLORS[0]}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
            />
          )}
          {rest.map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={SERIES_COLORS[i + 1]}
              strokeWidth={1.5}
              strokeDasharray={i === 1 ? "4 4" : undefined}
              dot={false}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function DonutChart({
  data,
  value,
  unit,
}: {
  data: ChartRow[];
  value?: string;
  unit?: string;
}) {
  const rows = data.slice(0, 3);
  return (
    <div className="flex flex-col items-center gap-5 md:flex-row md:gap-6">
      <div className="relative size-40 shrink-0 md:size-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={rows}
              dataKey="value"
              nameKey="label"
              innerRadius="78%"
              outerRadius="100%"
              paddingAngle={2}
              stroke="none"
              startAngle={90}
              endAngle={-270}
            >
              {rows.map((row, i) => (
                <Cell key={row.label} fill={SERIES_COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {value && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-heading-2-semibold text-text-primary tabular-nums">
              {value}
            </span>
            {unit && (
              <span className="text-label-2-medium text-text-tertiary">
                {unit}
              </span>
            )}
          </div>
        )}
      </div>
      <ul className="flex w-full min-w-0 flex-1 flex-col gap-3">
        {rows.map((row, i) => (
          <li key={row.label} className="flex items-center gap-2">
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-xs"
              style={{ background: SERIES_COLORS[i] }}
            />
            <span className="min-w-0 flex-1 text-label-1-medium text-text-secondary">
              {row.label}
            </span>
            <span className="text-label-1-medium text-text-primary tabular-nums">
              {Number(row.value).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
