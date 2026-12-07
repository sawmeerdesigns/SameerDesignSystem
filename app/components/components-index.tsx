"use client";

import { NAV } from "@/app/gallery/groups";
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

/** Live, static preview of a component: its default-state anatomy example, scaled to fit the tile. */
function Preview({ id }: { id: string }) {
  const example = ANATOMY[id]?.example;
  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-t-large border-b border-border-subtle bg-surface-primary">
      {example ? (
        <div inert aria-hidden className="pointer-events-none origin-center scale-[0.85]">
          {example}
        </div>
      ) : (
        <span className="text-title-3-semibold text-text-tertiary">Aa</span>
      )}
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
                <li key={i.id} className="group relative flex h-full flex-col rounded-large border border-border-subtle bg-surface-raised shadow-white-1 transition-colors focus-within:ring-2 focus-within:ring-focus-ring hover:border-border-default hover:bg-surface-raised-hover">
                  <Preview id={i.id} />
                  <span className="flex flex-col gap-1 p-4">
                    {/* Stretched link: the preview holds real links/buttons, so it can't sit inside the <a>. */}
                    <a href={`/components/${i.id}`} className="text-label-1-medium text-text-primary outline-none after:absolute after:inset-0 after:rounded-large">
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
