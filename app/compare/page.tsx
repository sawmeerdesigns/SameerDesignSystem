"use client";

import { useState } from "react";
import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";
import manifest from "./manifest.json";
import hierarchy from "./hierarchy.json";

// `after` is the matching section id after the pass (a renamed heading changes the id).
// `new` is the AI colour pass (neutral at rest, gold only for the AI action and live states); `before: false` = not in Figma.
type Shot = { id: string; title: string; group: string; after?: string | null; new?: string; before?: false };
type When = "before" | "after" | "new";
const CAPTION: Record<When, string> = { before: "Before · Figma", after: "After · unslop (gold AI)", new: "After new · neutral AI" };
type Theme = "light" | "dark";

const GROUPS: Record<string, string> = {
  foundations: "Foundations",
  forms: "Forms & Inputs",
  navigation: "Navigation",
  "overlays-feedback": "Overlays & Feedback",
  "data-display": "Data Display",
  cards: "Cards",
  ai: "AI",
};

const shots = manifest as Shot[];

/** Hierarchy pass (2026-12-08, commit dff8c71): both columns are screenshots of the coded gallery, before = the commit before. */
type HierarchyShot = { id: string; title: string; group: string; note: string };
const hierarchyShots = hierarchy as HierarchyShot[];
type Pass = "hierarchy" | "unslop";
const GROUP_TITLES: Record<string, string> = { new: "New components" };

function Toggle<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-0.5 rounded-default border border-border-default bg-surface-primary p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            "rounded-small px-3 py-1 text-label-2-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring",
            value === o.value ? "bg-surface-primary-selected text-text-primary" : "text-text-secondary hover:text-text-primary",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function ComparePage() {
  const [theme, setTheme] = useState<Theme>("light");
  const [group, setGroup] = useState<string>("all");
  const [pass, setPass] = useState<Pass>("hierarchy");
  const source: { id: string; group: string }[] = pass === "hierarchy" ? hierarchyShots : shots;
  const list = group === "all" ? shots : shots.filter((s) => s.group === group);
  const hList = group === "all" ? hierarchyShots : hierarchyShots.filter((s) => s.group === group);
  const groupIds = [...new Set(source.map((s) => s.group))];

  return (
    <div className="min-h-screen bg-surface-primary">
      <header className="sticky top-0 z-10 border-b border-border-subtle bg-surface-raised">
        <div className="mx-auto flex max-w-360 flex-wrap items-center gap-4 px-6 py-3">
          <Logo type="wordmark" />
          <Toggle
            label="Pass"
            value={pass}
            onChange={(p) => {
              setPass(p);
              setGroup("all");
            }}
            options={[
              { value: "hierarchy", label: "Hierarchy pass" },
              { value: "unslop", label: "Figma → code" },
            ]}
          />
          <div className="ms-auto flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-label-2-medium text-text-secondary">
              Group
              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="rounded-default border border-border-default bg-surface-primary px-2 py-1 text-body-3-regular text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <option value="all">All ({source.length})</option>
                {groupIds.map((id) => (
                  <option key={id} value={id}>
                    {GROUPS[id] ?? GROUP_TITLES[id] ?? id} ({source.filter((s) => s.group === id).length})
                  </option>
                ))}
              </select>
            </label>
            <Toggle label="Theme" value={theme} onChange={setTheme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
            <a href="/" className="rounded-small text-label-2-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring">
              Open gallery
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-360 flex-col gap-12 px-6 py-8">
        {pass === "hierarchy" && (
          <p className="max-w-180 text-body-2-regular text-text-secondary">
            Hierarchy pass: related items grouped 4px apart with 12–16px between groups, labels small and muted, one primary button,
            less padding on the icon side, tabular numbers, and loading skeletons. Both columns are the coded gallery: before is the
            commit just before the pass.
          </p>
        )}
        {pass === "hierarchy" &&
          hList.map((s) => (
            <section key={s.id} aria-labelledby={`h-${s.id}`} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-baseline gap-3">
                  <h2 id={`h-${s.id}`} className="text-heading-4-semibold text-text-primary">
                    {s.title}
                  </h2>
                  <span className="text-body-3-regular text-text-tertiary">{GROUPS[s.group] ?? GROUP_TITLES[s.group] ?? s.group}</span>
                </div>
                <p className="text-body-2-regular text-text-secondary">{s.note}</p>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {(["before", "after"] as const).map((when) => (
                  <figure key={when} className="flex flex-col gap-2">
                    <figcaption className="text-label-2-medium text-text-secondary">{when === "before" ? "Before" : "After"}</figcaption>
                    <div className={cx("overflow-auto rounded-large border border-border-subtle bg-surface-primary p-4", theme === "dark" && "dark")}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static screenshots, no optimisation needed */}
                      <img src={`/compare/hierarchy/${when}/${theme}/${s.id}.webp`} alt={`${s.title}, ${when}, ${theme} mode`} loading="lazy" className="h-auto max-w-full" />
                    </div>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        {pass === "unslop" && list.map((s) => (
          <section key={s.id} aria-labelledby={`c-${s.id}`} className="flex flex-col gap-3">
            <div className="flex items-baseline gap-3">
              <h2 id={`c-${s.id}`} className="text-heading-4-semibold text-text-primary">
                {s.title}
              </h2>
              <span className="text-body-3-regular text-text-tertiary">{GROUPS[s.group] ?? s.group}</span>
            </div>
            <div className={cx("grid gap-4", s.new ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
              {(s.new ? (["before", "after", "new"] as const) : (["before", "after"] as const)).map((when: When) => (
                <figure key={when} className="flex flex-col gap-2">
                  <figcaption className="text-label-2-medium text-text-secondary">{s.new ? CAPTION[when] : when === "before" ? "Before" : "After"}</figcaption>
                  {/* The .dark class flips the semantic tokens for this frame only, so it matches the screenshot's page ground. */}
                  <div className={cx("overflow-auto rounded-large border border-border-subtle bg-surface-primary p-4", theme === "dark" && "dark")}>
                    {when === "before" && s.before === false ? (
                      <p className="text-body-3-regular text-text-tertiary">Not in Figma: added with the live AI layer</p>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element -- static screenshots, no optimisation needed
                      <img src={`/compare/${when}/${theme}/${when === "before" ? s.id : when === "new" ? s.new : s.after ?? s.id}.webp`} alt={`${s.title}, ${CAPTION[when]}, ${theme} mode`} loading="lazy" className="h-auto max-w-full" />
                    )}
                  </div>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
