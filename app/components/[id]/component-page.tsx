"use client";

import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { GalleryShell } from "@/app/gallery/shell";
import { GROUPS, ALL_ITEMS } from "@/app/gallery/groups";
import { OnlySection } from "@/app/gallery/section";
import { Anatomy } from "@/app/anatomy/anatomy";
import { ANATOMY } from "@/app/anatomy";
import { USAGE } from "@/app/usage";
import install from "@/app/gallery/install.json";

const REGISTRY = "https://ds-psi-six.vercel.app/r";

/** One component on its own page: title, usage in a real screen, install command, anatomy, then the gallery examples for that section only. */
export function ComponentPage({ id }: { id: string }) {
  const index = ALL_ITEMS.findIndex((i) => i.id === id);
  const item = ALL_ITEMS[index];
  const group = GROUPS.find((g) => g.id === item.group)!;
  const prev = ALL_ITEMS[index - 1];
  const next = ALL_ITEMS[index + 1];
  const names = (install as Record<string, string[]>)[id] ?? [];
  const anatomy = ANATOMY[id];
  const usage = USAGE[id];
  const Gallery = group.Gallery;

  return (
    <GalleryShell activeId={id}>
      <div className="mx-auto flex max-w-300 flex-col gap-12 p-6 md:p-10">
        <header className="flex flex-col gap-2">
          <a href={`/#${group.id}`} className="w-fit rounded-small text-label-2-medium text-text-tertiary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring">
            {item.groupTitle}
          </a>
          <h1 className="text-title-2-semibold text-text-primary">{item.title}</h1>
        </header>

        {usage && (
          <section aria-labelledby="usage" className="flex flex-col gap-4">
            <h2 id="usage" className="text-heading-3-semibold text-text-primary">
              Usage
            </h2>
            <figure className="flex flex-col gap-3">
              <div data-usage-screen className="overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
                {usage.screen}
              </div>
              <figcaption className="text-body-3-regular text-text-tertiary">{usage.caption}</figcaption>
            </figure>
            <div className="grid gap-6 md:grid-cols-2">
              {([["Use it for", usage.use, "border-border-success"], ["Avoid it for", usage.avoid, "border-border-destructive"]] as const).map(([title, items, border]) => (
                <div key={title} className={`flex flex-col gap-2 border-t-2 pt-3 ${border}`}>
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

        {names.length > 0 && (
          <section aria-labelledby="install" className="flex flex-col gap-3">
            <h2 id="install" className="text-heading-3-semibold text-text-primary">
              Install
            </h2>
            <pre className="overflow-x-auto rounded-default border border-border-subtle bg-surface-secondary px-4 py-3 text-body-3-regular text-text-primary">
              <code>{names.map((n) => `npx shadcn@latest add ${REGISTRY}/${n}.json`).join("\n")}</code>
            </pre>
            <p className="text-body-3-regular text-text-tertiary">Copies the source and its dependencies into your project. Run the theme install once first (see the README).</p>
          </section>
        )}

        {anatomy && (
          <section aria-labelledby="anatomy" className="flex flex-col gap-4">
            <h2 id="anatomy" className="text-heading-3-semibold text-text-primary">
              Anatomy
            </h2>
            <Anatomy spec={anatomy} />
          </section>
        )}

        <section aria-labelledby="examples" className="flex flex-col gap-4">
          <h2 id="examples" className="text-heading-3-semibold text-text-primary">
            Examples
          </h2>
          <OnlySection.Provider value={id.slice(group.id.length + 1).replace(/-\d+$/, "")}>
            <Gallery />
          </OnlySection.Provider>
        </section>

        <nav aria-label="Previous and next component" className="flex justify-between gap-4 border-t border-border-subtle pt-6">
          {prev ? (
            <a href={`/components/${prev.id}`} className="flex items-center gap-2 rounded-small text-label-2-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring">
              <RiArrowLeftLine aria-hidden className="size-4 rtl:rotate-180" />
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`/components/${next.id}`} className="flex items-center gap-2 rounded-small text-label-2-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring">
              {next.title}
              <RiArrowRightLine aria-hidden className="size-4 rtl:rotate-180" />
            </a>
          )}
        </nav>
      </div>
    </GalleryShell>
  );
}
