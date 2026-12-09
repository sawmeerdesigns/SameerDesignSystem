"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { NAV } from "@/app/gallery/nav-data";
import { ICON_MAP } from "@/app/gallery/icon-map";
import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";
import { ANATOMY } from "@/app/anatomy";
import install from "@/app/gallery/install.json";
import descriptions from "@/scripts/registry-descriptions.json";
import { DocsShell } from "@/app/site/docs-shell";
import { COMPONENT_COUNT } from "@/app/site/nav";

const BLURB: Record<string, string> = {
  foundations: "The tokens everything else is built on.",
  forms: "Buttons, fields and every way to pick a value.",
  navigation: "Moving around the product.",
  "overlays-feedback": "Things that float over the page or report back.",
  "data-display": "Tables, charts, avatars and pricing.",
  cards: "Every card the CRM uses, from metrics to selection.",
  ai: "The assistant layer: composer, messages, thinking and actions.",
  new: "CRM blocks: pipeline board, record header, scheduler, filters and states.",
};

function describe(id: string) {
  const names = (install as Record<string, string[]>)[id]?.filter((n) => n !== "theme") ?? [];
  const name = names.at(-1);
  return name ? (descriptions as Record<string, string>)[name] : undefined;
}

/** Pictures for the foundation pages, which have no single component to show. */
const FOUNDATION: Record<string, ReactNode> = {
  "foundations-logo": <Logo type="wordmark" className="scale-150" />,
  "foundations-colour-semantic-tokens": (
    <div className="flex items-end gap-2">
      {[
        ["bg-action-primary-pressed", "bg-action-primary", "bg-action-primary-disabled"],
        ["bg-status-success-icon", "bg-status-success-border", "bg-status-success-surface"],
        ["bg-status-warning-icon", "bg-status-warning-border", "bg-status-warning-surface"],
        ["bg-status-error-icon", "bg-status-error-border", "bg-status-error-surface"],
        ["bg-status-info-icon", "bg-status-info-border", "bg-status-info-surface"],
        ["bg-ai-accent", "bg-ai-border", "bg-ai-surface"],
      ].map((col, i) => (
        <div key={i} className="flex w-8 flex-col overflow-hidden rounded-full" style={{ marginBottom: (i % 3) * 10 }}>
          {col.map((c) => (
            <span key={c} className={cx("h-9", c)} />
          ))}
        </div>
      ))}
    </div>
  ),
  "foundations-type-scale": (
    <div className="flex flex-col items-start gap-0.5">
      <span className="text-title-1-semibold text-text-primary">Display</span>
      <span className="text-heading-2-semibold text-text-primary">Title</span>
      <span className="text-body-1-regular text-text-secondary">Body regular</span>
      <span className="text-code-2-regular text-text-tertiary">Mono caption</span>
    </div>
  ),
  "foundations-radius": (
    <div className="flex items-end gap-3">
      {["rounded-small", "rounded-default", "rounded-large", "rounded-full"].map((r) => (
        <span key={r} className={cx("size-14 border-2 border-border-strong bg-surface-raised", r)} />
      ))}
    </div>
  ),
  "foundations-icons": (
    <div className="grid grid-cols-4 gap-2">
      {ICON_MAP.slice(0, 12).map(([name, , Icon]) => (
        <span key={name} className="flex size-10 items-center justify-center rounded-default bg-surface-raised shadow-white-1">
          <Icon aria-hidden className="size-5 text-icon-primary" />
        </span>
      ))}
    </div>
  ),
  "foundations-shadows": (
    <div className="flex items-center gap-4">
      {["shadow-white-1", "shadow-white-3", "shadow-white-5"].map((sh) => (
        <span key={sh} className={cx("size-16 rounded-large bg-surface-raised", sh)} />
      ))}
    </div>
  ),
};

/** Inset preview panel: the component's default-state anatomy example, scaled down (never up) to fit. */
function Preview({ id }: { id: string }) {
  const content = FOUNDATION[id] ?? ANATOMY[id]?.example;
  const panel = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => {
      if (!panel.current || !inner.current) return;
      const { offsetWidth: w, offsetHeight: h } = inner.current;
      setScale(Math.min(1, (panel.current.clientWidth - 24) / w, (panel.current.clientHeight - 24) / h));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(panel.current!);
    ro.observe(inner.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={panel} className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-surface-secondary dark:bg-surface-primary">
      <div ref={inner} inert aria-hidden className="pointer-events-none w-max shrink-0" style={{ transform: `scale(${scale})` }}>
        {content}
      </div>
    </div>
  );
}

/** /components: every component as a tile with a live preview, grouped like the sidebar. */
export function ComponentsIndex() {
  return (
    <DocsShell crumbs={[{ label: "Docs", href: "/docs/introduction" }, { label: "Components" }]} toc={NAV.map((g) => ({ id: g.id, label: g.title }))}>
      <div className="flex flex-col gap-14">
        <header className="flex flex-col gap-3">
          <h1 className="text-title-2-semibold text-text-primary">Components</h1>
          <p className="max-w-160 text-body-1-regular text-text-secondary">
            {COMPONENT_COUNT} components built from the Figma file in React, React Aria and Tailwind CSS. Each page shows the component in a real
            CRM screen, its anatomy and states, and the one command that installs it. They all share the same tokens.
          </p>
        </header>
        {NAV.map((g) => (
          <section key={g.id} aria-labelledby={g.id} className="flex flex-col gap-4">
            <div className="flex items-baseline gap-2">
              <h2 id={g.id} className="scroll-mt-24 text-heading-2-semibold text-text-primary">
                {g.title}
              </h2>
              <span className="text-label-2-medium text-text-tertiary tabular-nums">{g.items.length}</span>
              <span className="hidden text-body-3-regular text-text-tertiary sm:inline">{BLURB[g.id]}</span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((i) => (
                <li key={i.id} className="group relative flex h-full flex-col gap-1 rounded-3xl border border-border-subtle bg-surface-raised p-2 transition-colors focus-within:ring-2 focus-within:ring-focus-ring hover:border-border-default">
                  <Preview id={i.id} />
                  <span className="flex flex-col gap-1 px-3 pt-2 pb-3">
                    {/* Stretched link: the preview holds real links/buttons, so it can't sit inside the <a>. */}
                    <a href={`/components/${i.id}`} className="text-label-1-medium text-text-primary outline-none after:absolute after:inset-0 after:rounded-3xl">
                      {i.title}
                    </a>
                    {describe(i.id) && <span className="line-clamp-2 text-body-3-regular text-text-secondary">{describe(i.id)}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsShell>
  );
}
