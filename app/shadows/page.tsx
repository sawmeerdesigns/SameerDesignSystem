"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { parseDate } from "@internationalized/date";
import { Logo } from "@/components/foundations/brand/logo";
import { BasicCard } from "@/components/application/cards/basic-card";
import { AlertCard } from "@/components/application/cards/alert-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { Toast } from "@/components/base/toast/toast";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import { ModalContent } from "@/components/base/modal/modal";
import { Calendar, pickerCard } from "@/components/base/date-picker/date-picker";
import { cx } from "@/utils/cx";
import previous from "./previous.json";

/**
 * Shadow comparison: the same real components under three shadow systems, side by side.
 * Each column overrides --elevation-1…5 (which every shadow-white-* utility reads), so nothing is mocked:
 * Before = the Figma neumorphic recipe (inner shadow), Previous = the generated layered scale, After = Radix Themes' values.
 */
type Theme = "light" | "dark";
type SetId = "before" | "generated" | "after";

const SETS: { id: SetId; title: string; note: string }[] = [
  { id: "before", title: "Before · Figma", note: "Neumorphic 4 layers, 2 of them inset. Grey halo on every side, inner shadow on every surface" },
  { id: "generated", title: "Previous · generated", note: "Our own recipe from yesterday: doubling layers on Material heights. Correct maths, but reads flat and has no edge" },
  { id: "after", title: "After · Radix Themes", note: "Radix's recipe with its warm sand grey, values verbatim: a 1px ring for the edge, a wide soft layer and a tight negative-spread layer for depth" },
];

function columnVars(set: SetId, theme: Theme): CSSProperties | undefined {
  if (set === "after") return undefined; // the live tokens
  const values = previous[set][theme];
  return Object.fromEntries(values.map((v, i) => [`--elevation-${i + 1}`, v])) as CSSProperties;
}

function Row({ title, theme, children }: { title: string; theme: Theme; children: (set: SetId) => ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-heading-4-semibold text-text-primary">{title}</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {SETS.map((s) => (
          <ThemedColumn key={s.id} set={s.id} theme={theme}>
            {children(s.id)}
          </ThemedColumn>
        ))}
      </div>
    </section>
  );
}

function ThemedColumn({ set, theme, children }: { set: SetId; theme: Theme; children: ReactNode }) {
  return (
    <div
      className={cx("flex flex-col items-start gap-6 rounded-large bg-surface-primary p-6", theme === "dark" && "dark")}
      style={columnVars(set, theme)}
    >
      {children}
    </div>
  );
}

export default function ShadowsPage() {
  const [theme, setTheme] = useState<Theme>("light");
  const noop = () => {};

  return (
    <div className="min-h-screen bg-surface-primary">
      <header className="sticky top-0 z-10 border-b border-border-subtle bg-surface-raised">
        <div className="mx-auto flex max-w-360 flex-wrap items-center gap-4 px-6 py-3">
          <Logo type="wordmark" />
          <span className="text-body-2-regular text-text-secondary">Shadow system · before and after</span>
          <div className="ms-auto flex items-center gap-3">
            <div role="radiogroup" aria-label="Theme" className="flex gap-0.5 rounded-default border border-border-default bg-surface-primary p-0.5">
              {(["light", "dark"] as const).map((t) => (
                <button
                  key={t}
                  role="radio"
                  aria-checked={theme === t}
                  onClick={() => setTheme(t)}
                  className={cx(
                    "rounded-small px-3 py-1 text-label-2-medium capitalize outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                    theme === t ? "bg-surface-primary-selected text-text-primary" : "text-text-secondary hover:text-text-primary",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <a href="/" className="rounded-small text-label-2-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring">
              Open gallery
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-360 flex-col gap-12 px-6 py-8">
        <section className="grid gap-4 lg:grid-cols-3">
          {SETS.map((s) => (
            <div key={s.id} className="flex flex-col gap-1">
              <h1 className="text-heading-3-semibold text-text-primary">{s.title}</h1>
              <p className="text-body-2-regular text-text-secondary">{s.note}</p>
            </div>
          ))}
        </section>

        <Row theme={theme} title="Elevation 1 to 5">
          {() => (
            <div className="grid w-full grid-cols-5 gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={cx(
                    "flex aspect-square items-end rounded-default bg-surface-raised p-2 text-caption-1-medium text-text-tertiary tabular-nums",
                    ["shadow-white-1", "shadow-white-2", "shadow-white-3", "shadow-white-4", "shadow-white-5"][n - 1],
                  )}
                >
                  {n}
                </div>
              ))}
            </div>
          )}
        </Row>

        <Row theme={theme} title="Cards · elevation 1">
          {() => (
            <>
              <BasicCard title="Closed revenue" description="$248,600 across 31 deals this quarter" onMenuPress={noop} className="w-full" />
              <AlertCard tone="warning" title="Deal stalled" message="Halden Logistics has had no activity for 14 days" linkLabel="Review" href="#" className="w-full" />
              <MiniChartCard title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" href="#" onMenuPress={noop} className="w-full" />
            </>
          )}
        </Row>

        <Row theme={theme} title="Menu and toast · elevation 3">
          {() => (
            <>
              <Menu aria-label="Deal actions">
                <MenuItem id="open">Open deal</MenuItem>
                <MenuItem id="assign">Assign owner</MenuItem>
                <MenuItem id="move">Move to stage</MenuItem>
              </Menu>
              <Toast type="success" title="Deal moved to Won" message="Brightline Health · $240,000" onClose={noop} />
            </>
          )}
        </Row>

        <Row theme={theme} title="Calendar · elevation 3">
          {() => (
            <div className={pickerCard}>
              <Calendar aria-label="Close date" defaultValue={parseDate("2026-12-07")} />
            </div>
          )}
        </Row>

        <Row theme={theme} title="Modal · elevation 4">
          {() => (
            <ModalContent type="confirmation" icon title="Delete Acme Corp renewal?" cancelLabel="Cancel" confirmLabel="Delete">
              The deal and its 6 activities will be removed. This can&apos;t be undone.
            </ModalContent>
          )}
        </Row>
      </main>
    </div>
  );
}
