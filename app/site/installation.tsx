"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CodeBlock, TextTabs } from "@/app/site/code-block";
import { SITE } from "@/app/site/nav";

export type RegistryItem = { files: { path: string; content: string }[]; dependencies?: string[]; registryDependencies?: string[] };

const PMS = ["npm", "pnpm", "yarn", "bun"] as const;
const RUNNER: Record<(typeof PMS)[number], string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" };

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-heading-2-semibold text-text-primary">
      {children}
    </h2>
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
