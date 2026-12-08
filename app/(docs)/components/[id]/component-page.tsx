"use client";

import { useEffect, useState, type ReactNode } from "react";
import { RiArrowLeftLine, RiArrowRightLine, RiCodeLine, RiEyeLine } from "@remixicon/react";
import { GROUPS, ALL_ITEMS } from "@/app/gallery/groups";
import { OnlySection } from "@/app/gallery/section";
import { Anatomy } from "@/app/anatomy/anatomy";
import { ANATOMY } from "@/app/anatomy";
import { USAGE } from "@/app/usage";
import { componentMeta, relatedComponents } from "@/app/site/component-meta";
import install from "@/app/gallery/install.json";
import { DocsShell, type TocEntry } from "@/app/site/docs-shell";
import { CodeBlock, TextTabs } from "@/app/site/code-block";
import { SITE } from "@/app/site/nav";
import { cx } from "@/utils/cx";

type RegistryItem = { files: { path: string; content: string }[]; dependencies?: string[]; registryDependencies?: string[] };

const PMS = ["npm", "pnpm", "yarn", "bun"] as const;
const RUNNER: Record<(typeof PMS)[number], string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" };

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-heading-2-semibold text-text-primary">
      {children}
    </h2>
  );
}

/** Preview (the gallery section for this component) or Code (its real source from the registry). */
function PreviewCode({ preview, name }: { preview: ReactNode; name?: string }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [item, setItem] = useState<RegistryItem | null>(null);
  useEffect(() => {
    if (tab !== "code" || item || !name) return;
    fetch(`/r/${name}.json`).then((r) => r.json()).then(setItem).catch(() => setItem({ files: [] }));
  }, [tab, item, name]);
  const file = item?.files.find((f) => !f.path.startsWith("styles/")) ?? item?.files[0];

  return (
    <section aria-labelledby="preview" className="flex flex-col gap-3">
      <h2 id="preview" className="sr-only scroll-mt-24">
        Preview
      </h2>
      <div role="tablist" aria-label="Preview or code" className="flex w-fit gap-0.5 rounded-default bg-surface-secondary p-0.5">
        {(
          [
            ["preview", "Preview", RiEyeLine],
            ["code", "Code", RiCodeLine],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            disabled={key === "code" && !name}
            onClick={() => setTab(key)}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-small px-3 text-label-2-medium text-text-secondary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled aria-selected:bg-surface-raised aria-selected:text-text-primary aria-selected:shadow-white-1"
          >
            <Icon aria-hidden className="size-4" />
            {label}
          </button>
        ))}
      </div>
      {tab === "preview" ? (
        <div className="rounded-large border border-border-subtle bg-surface-primary p-6 md:p-8">{preview}</div>
      ) : file ? (
        <CodeBlock code={file.content} maxHeight={560} toolbar={<code className="truncate text-caption-1-medium text-text-secondary">{file.path}</code>} />
      ) : (
        <p className="rounded-large border border-border-subtle p-6 text-body-3-regular text-text-tertiary">Loading the source…</p>
      )}
    </section>
  );
}

export function Installation({ names }: { names: string[] }) {
  const [mode, setMode] = useState<"CLI" | "Manual">("CLI");
  const [pm, setPm] = useState<(typeof PMS)[number]>("npm");
  const main = names[names.length - 1];
  const [item, setItem] = useState<RegistryItem | null>(null);
  useEffect(() => {
    if (mode === "Manual" && !item) fetch(`/r/${main}.json`).then((r) => r.json()).then(setItem).catch(() => setItem({ files: [] }));
  }, [mode, item, main]);
  const urls = names.map((n) => `${SITE}/r/${n}.json`).join(" ");

  return (
    <section aria-labelledby="installation" className="flex flex-col gap-4">
      <H2 id="installation">Installation</H2>
      <p className="text-body-2-regular text-text-secondary">
        Copy the source into your project with the shadcn CLI. It also pulls every component this one builds on and adds the npm packages it needs.
        Install the theme once first; see{" "}
        <a href="/docs/installation" className="rounded-small text-text-link underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring">
          Installation
        </a>
        .
      </p>
      <div role="tablist" aria-label="Install method" className="flex gap-6 border-b border-border-subtle">
        {(["CLI", "Manual"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className="-mb-px cursor-pointer border-b-2 border-transparent pb-2 text-label-1-medium text-text-secondary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-selected:border-action-primary aria-selected:text-text-primary"
          >
            {m}
          </button>
        ))}
      </div>
      {mode === "CLI" ? (
        <CodeBlock code={`${RUNNER[pm]} shadcn@latest add ${urls}`} toolbar={<TextTabs items={PMS} value={pm} onChange={setPm} label="Package manager" />} />
      ) : (
        <div className="flex flex-col gap-4">
          {item?.dependencies?.length ? (
            <>
              <p className="text-body-2-regular text-text-secondary">1. Install the packages it uses.</p>
              <CodeBlock code={`npm install ${item.dependencies.join(" ")}`} />
            </>
          ) : null}
          <p className="text-body-2-regular text-text-secondary">{item?.dependencies?.length ? "2. " : ""}Copy the source into your project at the same path.</p>
          {item ? (
            item.files.map((f) => <CodeBlock key={f.path} code={f.content} maxHeight={360} toolbar={<code className="truncate text-caption-1-medium text-text-secondary">{f.path}</code>} />)
          ) : (
            <p className="text-body-3-regular text-text-tertiary">Loading the source…</p>
          )}
          {item?.registryDependencies?.length ? (
            <p className="text-body-3-regular text-text-tertiary">
              It also uses: {item.registryDependencies.map((u) => u.split("/").pop()?.replace(".json", "")).join(", ")}. Copy those the same way.
            </p>
          ) : null}
        </div>
      )}
    </section>
  );
}

/** Links to components this one is built with, used in, or (failing both) sits beside in its group. */
function Related({ id }: { id: string }) {
  const { builtWith, usedIn, group, groupTitle } = relatedComponents(id);
  const lists = [
    { label: "Built with", items: builtWith },
    { label: "Used in", items: usedIn },
    { label: `More in ${groupTitle}`, items: group },
  ].filter((l) => l.items.length);
  if (!lists.length) return null;
  return (
    <section aria-labelledby="related" className="flex flex-col gap-5">
      <H2 id="related">Related components</H2>
      {lists.map((l) => (
        <div key={l.label} className="flex flex-col gap-2">
          <h3 className="text-label-1-medium text-text-secondary">{l.label}</h3>
          <ul className="flex flex-wrap gap-2">
            {l.items.map((i) => (
              <li key={i.id}>
                <a
                  href={`/components/${i.id}`}
                  className="inline-flex rounded-default border border-border-subtle bg-surface-raised px-3 py-1.5 text-label-2-medium text-text-primary shadow-white-1 outline-none transition-colors hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  {i.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function PagerCard({ item, dir }: { item: (typeof ALL_ITEMS)[number]; dir: "prev" | "next" }) {
  return (
    <a
      href={`/components/${item.id}`}
      className={cx(
        "flex min-w-0 flex-1 flex-col gap-0.5 rounded-large border border-border-subtle bg-surface-raised px-4 py-3 shadow-white-1 outline-none transition-colors hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring sm:max-w-72",
        dir === "next" && "ms-auto items-end text-end",
      )}
    >
      <span className="flex items-center gap-1.5 text-label-1-medium text-text-primary">
        {dir === "prev" && <RiArrowLeftLine aria-hidden className="size-4 rtl:rotate-180" />}
        <span className="truncate">{item.title}</span>
        {dir === "next" && <RiArrowRightLine aria-hidden className="size-4 rtl:rotate-180" />}
      </span>
      <span className="text-body-3-regular text-text-tertiary">{item.groupTitle}</span>
    </a>
  );
}

/** One component: description, Preview / Code, Usage, Anatomy, Installation, then previous and next. */
export function ComponentPage({ id }: { id: string }) {
  const index = ALL_ITEMS.findIndex((i) => i.id === id);
  const item = ALL_ITEMS[index];
  const group = GROUPS.find((g) => g.id === item.group)!;
  const prev = ALL_ITEMS[index - 1];
  const next = ALL_ITEMS[index + 1];
  const names = (install as Record<string, string[]>)[id] ?? [];
  const main = names.filter((n) => n !== "theme").at(-1);
  // Same line as the meta description, so search snippets match what the page says.
  const { description } = componentMeta(id)!;
  const anatomy = ANATOMY[id];
  const usage = USAGE[id];
  const Gallery = group.Gallery;

  const toc: TocEntry[] = [
    { id: "preview", label: "Preview" },
    ...(usage ? [{ id: "usage", label: "Usage" }] : []),
    ...(anatomy ? [{ id: "anatomy", label: "Anatomy" }] : []),
    ...(names.length ? [{ id: "installation", label: "Installation" }] : []),
    { id: "related", label: "Related" },
  ];

  return (
    <DocsShell
      activeId={id}
      crumbs={[{ label: "Components", href: "/components" }, { label: item.groupTitle, href: `/components#${group.id}` }, { label: item.title }]}
      toc={toc}
    >
      <div className="flex flex-col gap-14">
        <header className="flex flex-col gap-3">
          <h1 className="text-title-2-semibold text-text-primary">{item.title}</h1>
          {description && <p className="max-w-160 text-body-1-regular text-text-secondary">{description}</p>}
        </header>

        <PreviewCode
          name={main}
          preview={
            <OnlySection.Provider value={id.slice(group.id.length + 1).replace(/-\d+$/, "")}>
              <Gallery />
            </OnlySection.Provider>
          }
        />

        {usage && (
          <section aria-labelledby="usage" className="flex flex-col gap-4">
            <H2 id="usage">Usage</H2>
            <figure className="flex flex-col gap-3">
              <div data-usage-screen className="relative overflow-x-auto overflow-y-hidden rounded-large border border-border-subtle bg-surface-primary">
                {usage.screen}
              </div>
              <figcaption className="text-body-3-regular text-text-tertiary">{usage.caption}</figcaption>
            </figure>
            <div className="grid gap-4 md:grid-cols-2">
              {(
                [
                  ["Use it for", usage.use, "border-t-border-success"],
                  ["Avoid it for", usage.avoid, "border-t-border-destructive"],
                ] as const
              ).map(([title, items, border]) => (
                <div key={title} className={cx("flex flex-col gap-2 rounded-large border border-t-2 border-border-subtle bg-surface-raised p-4", border)}>
                  <h3 className="text-label-1-medium text-text-primary">{title}</h3>
                  <ul className="flex list-disc flex-col gap-1 ps-5 text-body-3-regular text-text-secondary">
                    {items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {anatomy && (
          <section aria-labelledby="anatomy" className="flex flex-col gap-4">
            <H2 id="anatomy">Anatomy</H2>
            <Anatomy spec={anatomy} />
          </section>
        )}

        {names.length > 0 && <Installation names={names} />}

        <Related id={id} />

        <nav aria-label="Previous and next component" className="flex flex-col gap-3 border-t border-border-subtle pt-8 sm:flex-row">
          {prev && <PagerCard item={prev} dir="prev" />}
          {next && <PagerCard item={next} dir="next" />}
        </nav>
      </div>
    </DocsShell>
  );
}
