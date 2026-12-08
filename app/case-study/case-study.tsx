"use client";

import { useState, type ReactNode } from "react";
import { RiCheckLine } from "@remixicon/react";
import { SiteHeader } from "@/app/site/site-header";
import { SiteFooter } from "@/app/site/landing/footer";
import { Mosaic } from "@/app/site/landing/mosaic";
import { container, linkButton } from "@/app/site/landing/shared";
import { CodeBlock, TextTabs } from "@/app/site/code-block";
import { REPO, SITE } from "@/app/site/nav";
import { OnlySection } from "@/app/gallery/section";
import FoundationsGallery from "@/app/gallery/foundations";
import FormsGallery from "@/app/gallery/forms";
import { Anatomy } from "@/app/anatomy/anatomy";
import { ANATOMY } from "@/app/anatomy";
import { USAGE } from "@/app/usage";
import { cx } from "@/utils/cx";

const USAGE_ID = "data-display-data-table-select-rows-for-the-bulk-toolbar-below-md-it-becomes-a-list";

const FIGURES = [
  ["128", "components, 31 for AI"],
  ["133", "installable registry items"],
  ["134", "documented pages, each checked"],
  ["250", "colour tokens, light and dark"],
  ["0", "raw hex values in components"],
] as const;

const DAYS = [
  {
    day: "7 December",
    note: "Build and polish",
    rows: [
      ["Foundations", "Tokens, type scale and components coded from the Figma file"],
      ["Polish", "Unslop pass on every component, with a before/after page"],
      ["AI colour", "AI family moved from violet-teal gradients to the gold ramp"],
      ["Gaps", "High-priority missing components and states built"],
      ["Shadows", "Neumorphic inner shadows replaced by an outer elevation scale"],
    ],
  },
  {
    day: "8 December",
    note: "Document and ship",
    rows: [
      ["Shadows v3", "Radix Themes' recipe adopted; Sonner-style toast stack"],
      ["Gaps", "12 gap components in code, then added to Figma"],
      ["Hierarchy", "Spacing, proximity, optical alignment, skeletons"],
      ["Docs", "Component pages, anatomy, npx install, README"],
      ["Usage", "Usage screens, four states on every clickable, coloured shadows"],
      ["Website", "New docs site in BoardUI's layout, built from the library"],
    ],
  },
] as const;

const NEXT = [
  ["Heading levels", "Record header and page header always render an h1; they should take a level."],
  ["Missing charts", "Ring, heatmap and funnel charts, which the website currently builds from simpler parts."],
  ["Display type", "A type style above 40px, so headlines stop using one-off sizes."],
  ["Figma states", "Hover, focus and disabled variants, usage screens and anatomy in the Figma file."],
] as const;

const PMS = ["npm", "pnpm", "yarn", "bun"] as const;
const RUNNER: Record<(typeof PMS)[number], string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" };

/* ---------- Building blocks ---------- */

function Band({ id, title, children, className }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={cx("scroll-mt-20 border-t border-border-subtle py-16 lg:py-24", className)}>
      <div className={container}>
        <h2 id={id} className="max-w-160 text-balance text-title-1-semibold text-text-primary">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

const Text = ({ children }: { children: ReactNode }) => <p className="text-body-1-regular text-text-secondary">{children}</p>;
const Strong = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-text-primary">{children}</strong>;

function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((t) => (
        <li key={t} className="flex gap-3 border-b border-border-subtle py-3 text-body-2-regular text-text-secondary last:border-0">
          <RiCheckLine aria-hidden className="mt-0.5 size-4 shrink-0 text-icon-brand" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** A screenshot of a whole page, in a browser frame with its path. */
function Shot({ src, alt, path, caption, w = 2160, h = 1350 }: { src: string; alt: string; path?: string; caption?: string; w?: number; h?: number }) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-raised shadow-white-2">
        {path && (
          <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-border-subtle bg-surface-secondary px-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-border-default" />
            ))}
            <span className="ms-2 truncate text-code-2-regular text-text-tertiary">{path}</span>
          </div>
        )}
        <img src={src} alt={alt} width={w} height={h} loading="lazy" className="block h-auto w-full" />
      </div>
      {caption && <figcaption className="text-body-3-regular text-text-tertiary">{caption}</figcaption>}
    </figure>
  );
}

/** A real component from the library, shown in a preview panel like the component pages. */
function Live({ caption, children, className }: { caption?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className={cx("flex min-w-0 flex-col gap-2.5", className)}>
      <div className="min-w-0 overflow-x-auto rounded-large border border-border-subtle bg-surface-primary p-5 md:p-6">{children}</div>
      {caption && <figcaption className="text-body-3-regular text-text-tertiary">{caption}</figcaption>}
    </figure>
  );
}

function InstallCommand() {
  const [pm, setPm] = useState<(typeof PMS)[number]>("npm");
  return <CodeBlock code={`${RUNNER[pm]} shadcn@latest add ${SITE}/r/button.json`} toolbar={<TextTabs items={PMS} value={pm} onChange={setPm} label="Package manager" />} />;
}

/* ---------- Page ---------- */

/** The case study: how the Figma library became this system. Real components wherever a component is shown; screenshots only for whole pages. */
export function CaseStudy() {
  const usage = USAGE[USAGE_ID];
  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <div className="[&>div]:mt-0">
          <Mosaic />
        </div>

        <header className={cx(container, "pt-12 lg:pt-16")}>
          <p className="text-label-2-medium text-text-brand">Case study</p>
          <h1 className="mt-3 max-w-200 text-balance text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.03em] text-text-primary md:text-[3.25rem]">
            From a Figma CRM library to a coded system anyone can install
          </h1>
          <div className="mt-8 grid gap-10 md:grid-cols-[1.2fr_1fr]">
            <p className="text-body-1-regular text-text-secondary md:text-heading-3-regular">
              The Sameer CRM Figma library became 128 React components, each with a usage screen, an anatomy diagram, four interaction states and a
              one-line install command, plus a docs site built entirely from them.
            </p>
            <dl className="grid h-fit grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-body-3-regular">
              {[
                ["Product", "Sameer CRM: deals, contacts, pipelines, revenue and an AI assistant"],
                ["Stack", "React 19, Next.js 16, Tailwind CSS v4, React Aria, TanStack Table, Recharts"],
                ["Timeline", "5 months, August to December 2026"],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-text-tertiary">{k}</dt>
                  <dd className="text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="mt-12 flex flex-col gap-2.5">
            <video
              src="/demo/sameer-design-system-demo.mp4"
              poster="/case/demo-poster.jpg"
              controls
              playsInline
              preload="metadata"
              width={1920}
              height={1080}
              aria-label="Narrated demo of the Sameer Design System, 28 seconds"
              className="block aspect-video h-auto w-full rounded-large border border-border-subtle bg-neutral-950 shadow-white-2"
            />
            <figcaption className="text-body-3-regular text-text-tertiary">
              The narrated demo: the home page, the AI components, a component&apos;s anatomy, and dark mode. The wall above is the home page&apos;s, live:
              every card is a real component with CRM data.
            </figcaption>
          </figure>

          <dl className="mt-12 grid grid-cols-2 border-t border-text-primary sm:grid-cols-3 lg:grid-cols-5">
            {FIGURES.map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse gap-1 border-b border-border-subtle py-4 pe-4">
                <dt className="text-body-3-regular text-text-secondary">{l}</dt>
                <dd className="text-[2.25rem] leading-none font-semibold tracking-[-0.02em] text-text-primary tabular-nums">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Band id="timeline" title="The final build, in sixteen changelog entries" className="mt-16 lg:mt-24">
          <p className="mt-4 max-w-160 text-body-1-regular text-text-secondary">
            Every batch was committed with a changelog entry saying what changed, where, and why, in code and in Figma.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {DAYS.map((d) => (
              <div key={d.day}>
                <h3 className="flex items-baseline justify-between border-b border-text-primary pb-2 text-heading-4-semibold text-text-primary">
                  {d.day} <span className="text-label-2-medium text-text-tertiary">{d.note}</span>
                </h3>
                <ol>
                  {d.rows.map(([k, v]) => (
                    <li key={k + v} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-border-subtle py-3 text-body-3-regular">
                      <span className="text-label-2-medium text-text-brand">{k}</span>
                      <span className="text-text-secondary">{v}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Band>

        <Band id="polish" title="Polish, not a redesign">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-6">
              <Text>
                The Figma file was already designed, so the gold brand, warm neutrals, Manrope and radius stayed. A polish pass removed only the marks of
                generic UI, with every component shown before and after, side by side, in light and dark.
              </Text>
              <Ticks
                items={[
                  "Tabular figures on every number, in one money format",
                  "One accent per chart: the current period in gold, the rest neutral",
                  "No 700 weights, no tracked uppercase labels, no exclamation marks",
                  "Plausible CRM data in every demo; comparisons say what they compare to",
                  "Card hover is a border step, not a lift",
                ]}
              />
            </div>
            <a href="/compare" className="rounded-large outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
              <Shot
                src="/case/compare.jpg"
                path="/compare"
                alt="The compare page: the first Figma version of each component on the left and the current version on the right"
                caption="The before-and-after page. Open it to compare every component."
              />
            </a>
          </div>
        </Band>

        <Band id="shadows" title="Shadows that read as edges, not halos">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[7fr_5fr]">
            <div className="flex flex-col gap-4">
              <Text>
                The Figma recipe was neumorphic: four layers, two of them inset, so every card had an inner shadow and a grey halo. Research across
                Tailwind, Radix, Polaris, Atlassian and Primer showed mature systems share three traits: a 1px ring for the edge, a faint wide layer, and a
                tight negative-spread layer.
              </Text>
              <Text>
                <Strong>Radix Themes&apos; values were adopted unchanged</Strong>, in five tiers. Status and AI surfaces get a coloured version: a ring in the
                component&apos;s own border colour plus a tinted layer, so a warning card glows warm and an error card glows red.
              </Text>
            </div>
            <dl className="grid grid-cols-2 overflow-hidden rounded-large border border-border-subtle bg-surface-raised shadow-white-1">
              <div className="flex flex-col gap-1.5 p-4">
                <dt className="text-label-2-medium text-text-destructive">Before</dt>
                <dd className="text-body-3-regular text-text-secondary">4 layers, 2 inset; grey halo; inner shadow on every surface</dd>
              </div>
              <div className="flex flex-col gap-1.5 border-s border-border-subtle p-4">
                <dt className="text-label-2-medium text-text-success">After</dt>
                <dd className="text-body-3-regular text-text-secondary">1px ring, ambient and contact layers; no inset anywhere</dd>
              </div>
            </dl>
          </div>
          <Live
            className="mt-10 lg:[&_section]:grid lg:[&_section]:grid-cols-2 [&_.gap-10]:gap-4 [&_.size-24]:size-18"
            caption={
              <>
                The shadow scale as it ships, from the{" "}
                <a href="/components/foundations-shadows" className="text-text-link underline underline-offset-2 hover:no-underline">
                  Shadows page
                </a>
                : five tiers of the base recipe on a dark surface, then the coloured versions for success, warning, error, info and AI.
              </>
            }
          >
            <OnlySection.Provider value="shadows">
              <FoundationsGallery />
            </OnlySection.Provider>
          </Live>
        </Band>

        <Band id="docs" title="Every component explains itself">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-4">
              <Text>
                Each of the 134 pages answers the same questions in the same order: what it looks like in a real CRM screen, when to use it and when not
                to, what its parts are called, and how to install it.
              </Text>
              <Text>
                <Strong>Anatomy callouts are routed, not hand-placed.</Strong> Each callout is a single straight horizontal or vertical line from the part to
                a numbered marker outside the example. Routes avoid text, icons, inputs and other callouts, smallest parts first, with markers at least 26px
                apart. A check across all 127 diagrams found no crossings.
              </Text>
              <Text>
                Every clickable thing, from buttons and cards to sidebar rows and pagination, has default, hover, focus and disabled states. The anatomy
                shows the default state only, and the examples show the rest.
              </Text>
            </div>
            <Live caption={<>The metric card&apos;s anatomy, from <a href="/components/cards-metric-card" className="text-text-link underline underline-offset-2 hover:no-underline">its page</a>.</>}>
              <Anatomy spec={ANATOMY["cards-metric-card"]} />
            </Live>
          </div>

          <div className="mt-10 flex flex-col gap-10">
            {usage && (
              <Live caption="Usage: the data table in a full CRM screen, with when to use it and when not to.">
                <div className="grid items-start gap-4 lg:grid-cols-[3fr_1fr]">
                  <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-primary">{usage.screen}</div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {(
                      [
                        ["Use it for", usage.use, "border-t-border-success"],
                        ["Avoid it for", usage.avoid, "border-t-border-destructive"],
                      ] as const
                    ).map(([t, items, border]) => (
                      <div key={t} className={cx("flex flex-col gap-2 rounded-large border border-t-2 border-border-subtle bg-surface-raised p-4", border)}>
                        <h3 className="text-label-1-medium text-text-primary">{t}</h3>
                        <ul className="flex list-disc flex-col gap-1 ps-5 text-body-3-regular text-text-secondary">
                          {items.map((i) => (
                            <li key={i}>{i}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </Live>
            )}
            <Live caption="The button preview from its component page: every variant and size. Hover, focus and press them.">
              <OnlySection.Provider value="button">
                <FormsGallery />
              </OnlySection.Provider>
            </Live>
          </div>
        </Band>

        <Band id="install" title="One command per component">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-4">
              <Text>
                The library is a shadcn registry. A component installs as source into any React and Tailwind v4 project, bringing the components it builds
                on and the npm packages it needs. There&apos;s no package to wait on: you own the code.
              </Text>
              <Text>
                With the registry entry in <code className="text-code-2-regular text-text-primary">components.json</code> the same line is{" "}
                <code className="text-code-2-regular text-text-primary">npx shadcn@latest add @sameer/button</code>. The theme installs once, and dark mode
                is one class on <code className="text-code-2-regular text-text-primary">&lt;html&gt;</code>.
              </Text>
            </div>
            <InstallCommand />
          </div>
        </Band>

        <Band id="site" title="A website built from the system it documents">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-6">
              <Text>
                The docs site follows the layout of a strong reference, BoardUI, section by section, but every visual on it is a component from this library
                with CRM data. The chat answers, the pipeline drags, and the charts show tooltips.
              </Text>
              <Ticks
                items={[
                  "⌘K search over every guide and component",
                  "A screens viewer with Desktop, Tablet and Mobile frames",
                  "Light, dark and right-to-left from the same tokens",
                  "One h1 per page, skip link, keyboard paths through React Aria",
                ]}
              />
            </div>
            <Shot src="/case/hero.jpg" path="ds-psi-six.vercel.app" alt="Home page hero: The design system for CRM interfaces, with Get started and Browse components buttons" />
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <Shot src="/case/tiles.jpg" alt="Install section with a typed command and a grid of component tiles with live previews" caption="Component tiles, each a live preview." />
            <Shot src="/case/screens.jpg" alt="Screens viewer showing a pipeline board screen with its code panel" caption="Composed screens with the code that builds them." />
            <Shot src="/case/spotlight.jpg" alt="The AI composer shown large in its working state, with a state switcher above it" caption="The AI composer in its Working state." />
            <Shot src="/case/dark-wall.jpg" alt="The dashboard wall in dark mode" caption="The same wall in dark mode; no component changes." />
          </div>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-2">
              <h3 className="text-heading-3-semibold text-text-primary">On a phone</h3>
              <Text>Tables turn into lists, the sidebar becomes a menu, and the wall scrolls sideways without widening the page.</Text>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:max-w-120">
              <Shot src="/case/mobile-hero.jpg" w={780} h={1688} alt="Home page on a phone" />
              <Shot src="/case/mobile-component.jpg" w={780} h={1688} alt="Pipeline board component page on a phone" />
            </div>
          </div>
        </Band>

        <Band id="quality" title="Checked by script, not by eye alone">
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[5fr_7fr]">
            <Text>Each batch ended with the same checks before it was pushed.</Text>
            <Ticks
              items={[
                "All 134 component pages load with usage, anatomy and install sections, no errors and no scroll jump",
                "Anatomy diagrams: no missing parts and no callout crossings",
                "Token audit: no hex, rgb or stock Tailwind colours in components; charts read CSS variables",
                "TypeScript and a production build pass before every push to the live site",
                "Figma kept in step: shadow styles edited in place, 133 layers re-pointed before old styles were removed",
              ]}
            />
          </div>
        </Band>

        <Band id="next" title="What comes next">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEXT.map(([t, d]) => (
              <div key={t} className="flex flex-col gap-1.5 border-t border-text-primary pt-4">
                <h3 className="text-heading-4-semibold text-text-primary">{t}</h3>
                <p className="text-body-3-regular text-text-secondary">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="/components" className={linkButton.primary}>
              Browse components
            </a>
            <a href={REPO} className={linkButton.secondary}>
              Source on GitHub
            </a>
          </div>
        </Band>
      </main>
      <SiteFooter />
    </>
  );
}
