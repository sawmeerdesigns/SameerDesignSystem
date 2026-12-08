"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SiteHeader } from "@/app/site/site-header";
import { SiteFooter } from "@/app/site/landing/footer";
import { Mosaic } from "@/app/site/landing/mosaic";
import { REPO } from "@/app/site/nav";
import { OnlySection } from "@/app/gallery/section";
import FoundationsGallery from "@/app/gallery/foundations";
import FormsGallery from "@/app/gallery/forms";
import { Anatomy } from "@/app/anatomy/anatomy";
import { ANATOMY } from "@/app/anatomy";
import { USAGE } from "@/app/usage";
import { Installation } from "@/app/components/[id]/component-page";
import { cx } from "@/utils/cx";

/*
 * Spacing and placement follow the Figma frame "Website CaseStudy Detail Page" (Portfolio file, 39:274):
 * content 1112 wide inside a 1240 container with 64 gutters, sections 89.6 top and bottom with a hairline above,
 * text column 5fr beside a 7fr figure with a 51.2 gap. Colours are the site's semantic tokens.
 */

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

/* ---------- Layout pieces (values from the Figma frame) ---------- */

const wrap = "mx-auto w-full max-w-310 px-4 sm:px-8 lg:px-16";
const two = "grid items-start gap-[clamp(24px,4vw,51.2px)] min-[901px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]";
const pair = "grid gap-5 min-[601px]:grid-cols-2";
const caption = "mt-2.5 text-[14px] leading-[22.4px] text-text-tertiary";
const link = "text-text-brand underline underline-offset-[3px] hover:no-underline";

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-18 border-t border-border-subtle py-[clamp(48px,7vw,89.6px)]">
      <div className={wrap}>{children}</div>
    </section>
  );
}

const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={`${id}-title`} className="mb-4 text-balance text-[clamp(26px,3vw,36px)] leading-[1.1] font-semibold tracking-[-0.02em] text-text-primary">
    {children}
  </h2>
);

const P = ({ children }: { children: ReactNode }) => <p className="mb-3.5 max-w-[36em] text-[16px] leading-[25.6px] text-text-secondary">{children}</p>;
const Strong = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-text-primary">{children}</strong>;

function Ticks({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx("mt-4", className)}>
      {items.map((t) => (
        <li
          key={t}
          className="relative py-2.5 ps-6.5 text-[15px] leading-6 text-text-secondary before:absolute before:start-0.5 before:top-4.25 before:h-1.75 before:w-3 before:-rotate-45 before:border-b-2 before:border-s-2 before:border-text-brand"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/** The bordered "shot" frame: 1px border, 16 radius, raised surface, soft drop. */
const frame = "overflow-hidden rounded-2xl border border-border-default bg-surface-raised shadow-white-2";

function Shot({ src, alt, path, w = 2160, h = 1350, round = "rounded-2xl" }: { src: string; alt: string; path?: string; w?: number; h?: number; round?: string }) {
  return (
    <div className={cx(frame, round)}>
      {path && (
        <div aria-hidden className="flex h-8.5 items-center gap-1.5 border-b border-border-subtle bg-surface-secondary px-3.5">
          {[0, 1, 2].map((i) => (
            <i key={i} className="size-2.5 rounded-full bg-border-default" />
          ))}
          <span className="ms-2.5 truncate font-mono text-[12px] text-text-tertiary">{path}</span>
        </div>
      )}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" className="block h-auto w-full" />
    </div>
  );
}

/**
 * Shows a real component at its natural width, scaled down to fit the slot, like the Figma frame does.
 * Still interactive: hover, focus and clicks work through the transform.
 */
function Fit({ width, children, className }: { width: number; children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ s: 1, h: 0 });
  useEffect(() => {
    const fit = () => {
      if (!outer.current || !inner.current) return;
      const s = Math.min(1, outer.current.clientWidth / width);
      setBox({ s, h: Math.ceil(inner.current.offsetHeight * s) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(outer.current!);
    ro.observe(inner.current!);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className={cx("overflow-hidden", className)} style={{ height: box.h ? box.h + 2 : undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${box.s})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}

/** The one-line install with a Copy button: Figma's command box (sunken, 10 radius, 36px button). */
function Command({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Select and copy");
    }
    setTimeout(() => setLabel("Copy"), 1600);
  };
  return (
    <div className="mt-4.5 mb-3.5 flex items-center gap-2.5 rounded-[10px] border border-border-default bg-surface-secondary py-2.5 ps-3.5 pe-2.5">
      <code className="flex-1 font-mono text-[13px] [overflow-wrap:anywhere] text-text-primary">{text}</code>
      <button
        type="button"
        onClick={copy}
        className="h-9 flex-none cursor-pointer rounded-default border border-border-default bg-surface-raised px-3 text-[13px] font-medium text-text-primary outline-none hover:border-border-strong focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  );
}

/* ---------- Page ---------- */

/** Plays (muted, as browsers require) while at least half the video is on screen; pauses once it scrolls away. Off for reduced motion. */
function useAutoplay() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function CaseStudy() {
  const usage = USAGE[USAGE_ID];
  const video = useAutoplay();
  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip tabular-nums">
        {/* Full-bleed wall: the home page's live components, 730 tall with its rule */}
        <figure className="border-b border-border-default bg-surface-secondary [&>div]:mt-0 [&_.h-272]:h-[clamp(240px,50.6vw,729px)]">
          <Mosaic />
        </figure>

        <div className={wrap}>
          <div className="pt-[clamp(40px,6vw,76.8px)] pb-9">
            <h1 className="max-w-[15em] text-balance text-[clamp(34px,5vw,56px)] leading-[1.05] font-semibold tracking-[-0.03em] text-text-primary">
              From a Figma CRM library to a design system for your interface
            </h1>
            <div className="mt-7 grid items-start gap-10 min-[901px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <p className="max-w-[34em] text-[18px] leading-[28.8px] text-text-secondary">
                The Sameer CRM Figma library became 128 React components, each with a usage screen, an anatomy diagram, four interaction states and a
                one-line install command, plus a docs site built entirely from them. It began with a CRM; the components fit any product interface.
              </p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[14px] leading-[22.4px]">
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
          </div>

          <figure>
            <div className={frame}>
              <video
                ref={video}
                muted
                src="/demo/sameer-design-system-demo.mp4"
                poster="/case/demo-poster.jpg"
                controls
                playsInline
                preload="metadata"
                width={1920}
                height={1080}
                aria-label="Narrated demo of the Sameer Design System, 28 seconds"
                className="block aspect-[1112/640] w-full bg-neutral-950 object-cover"
              />
            </div>
            <figcaption className={cx(caption, "mt-[47px]")}>
              The narrated demo, 28 seconds: the home page, the AI components, a component&apos;s anatomy and dark mode. The wall above is live.
            </figcaption>
          </figure>

          <dl className="mt-10 grid grid-cols-1 min-[601px]:grid-cols-[repeat(auto-fit,minmax(10em,1fr))]">
            {FIGURES.map(([n, l]) => (
              <div
                key={l}
                className="flex flex-col-reverse pt-4.5 pe-4 pb-4"
              >
                <dt className="text-[14px] leading-[25.6px] text-text-secondary">{l}</dt>
                <dd className="text-[clamp(28px,3vw,38.4px)] leading-[1.1] font-semibold tracking-[-0.02em] text-text-primary">{n}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="timeline">
          <H2 id="timeline">The final build, in sixteen changelog entries</H2>
          <p className="max-w-[34em] text-[18px] leading-[28.8px] text-text-secondary">
            Every batch was committed with a changelog entry saying what changed, where, and why, in code and in Figma.
          </p>
          <div className="mt-7 grid gap-[clamp(20px,3vw,38.4px)] min-[601px]:grid-cols-2">
            {DAYS.map((d) => (
              <div key={d.day}>
                <h3 className="flex items-baseline justify-between border-b border-text-primary pb-2 text-[18px] leading-[28.8px] font-semibold text-text-primary">
                  {d.day} <small className="text-[14px] font-medium text-text-tertiary">{d.note}</small>
                </h3>
                <ol>
                  {d.rows.map(([k, v]) => (
                    <li key={k + v} className="grid gap-0.5 border-b border-border-subtle py-2.75 text-[15px] leading-6 min-[601px]:grid-cols-[7.5em_minmax(0,1fr)] min-[601px]:gap-3">
                      <em className="pt-0.5 text-[13px] leading-[20.8px] font-semibold text-text-brand not-italic">{k}</em>
                      <span className="text-text-secondary">{v}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        <Section id="polish">
          <div className={two}>
            <div>
              <H2 id="polish">Polish, not a redesign</H2>
              <P>
                The Figma file was already designed, so the gold brand, warm neutrals, Manrope and radius stayed. A polish pass removed only the marks of
                generic UI, with every component shown before and after, side by side, in light and dark.
              </P>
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
            <a href="/compare" aria-label="Open the before-and-after page" className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
              <Shot src="/case/compare.jpg" path="/compare" alt="The compare page: the first Figma version of each component on the left and the current version on the right" />
            </a>
          </div>
        </Section>

        <Section id="shadows">
          <div className={two}>
            <div>
              <H2 id="shadows">Shadows that read as edges, not halos</H2>
              <P>
                The Figma recipe was neumorphic: four layers, two of them inset, so every card had an inner shadow and a grey halo. Research across
                Tailwind, Radix, Polaris, Atlassian and Primer showed mature systems share three traits: a 1px ring for the edge, a faint wide layer, and a
                tight negative-spread layer.
              </P>
              <P>
                <Strong>Radix Themes&apos; values were adopted unchanged</Strong>, in five tiers. Status and AI surfaces get a coloured version: a ring in the
                component&apos;s own border colour plus a tinted layer, so a warning card glows warm and an error card glows red.
              </P>
            </div>
            <dl className="grid overflow-hidden rounded-xl border border-border-default bg-surface-raised min-[601px]:grid-cols-2">
              <div className="px-4.5 py-4">
                <dt className="mb-1.5 text-[13px] leading-[20.8px] font-semibold text-text-destructive">Before</dt>
                <dd className="text-[14px] leading-[22.4px] text-text-secondary">4 layers, 2 inset; grey halo; inner shadow on every surface</dd>
              </div>
              <div className="border-t border-border-subtle px-4.5 py-4 min-[601px]:border-t-0 min-[601px]:border-s">
                <dt className="mb-1.5 text-[13px] leading-[20.8px] font-semibold text-text-success">After</dt>
                <dd className="text-[14px] leading-[22.4px] text-text-secondary">1px ring, ambient and contact layers; no inset anywhere</dd>
              </div>
            </dl>
          </div>
          <figure className="mt-8">
            <div className="px-4 pt-2 pb-8 [&_.gap-10]:gap-4 [&_.size-24]:size-18 [&>div>div]:p-0 lg:[&_section]:grid lg:[&_section]:grid-cols-2">
              <OnlySection.Provider value="shadows">
                <FoundationsGallery />
              </OnlySection.Provider>
            </div>
            <figcaption className={caption}>
              The shadow scale as it ships, from the{" "}
              <a href="/components/foundations-shadows" className={link}>
                Shadows page
              </a>
              : five tiers of the base recipe on a dark surface, then the coloured versions for success, warning, error, info and AI.
            </figcaption>
          </figure>
        </Section>

        <Section id="docs">
          <div className={two}>
            <div>
              <H2 id="docs">Every component explains itself</H2>
              <P>
                Each of the 134 pages answers the same questions in the same order: what it looks like in a real CRM screen, when to use it and when not
                to, what its parts are called, and how to install it.
              </P>
              <P>
                <Strong>Anatomy callouts are routed, not hand-placed.</Strong> Each callout is a single straight horizontal or vertical line from the part to
                a numbered marker outside the example. Routes avoid text, icons, inputs and other callouts, smallest parts first, with markers at least 26px
                apart. A check across all 127 diagrams found no crossings.
              </P>
              <P>
                Every clickable thing, from buttons and cards to sidebar rows and pagination, has default, hover, focus and disabled states. The anatomy
                shows the default state only, and the examples show the rest.
              </P>
            </div>
            <Fit width={800} className="rounded-2xl border border-border-default bg-surface-raised">
              <div className="p-6">
                <Anatomy spec={ANATOMY["cards-metric-card"]} />
              </div>
            </Fit>
          </div>

          <div className={cx(pair, "mt-6 items-start")}>
            {usage && (
              <figure>
                <Fit width={800} className="rounded-2xl border border-border-default bg-surface-raised">
                  <div className="flex flex-col gap-3 p-6">
                    <div className="overflow-hidden rounded-large border border-border-subtle bg-surface-primary">{usage.screen}</div>
                    <p className="text-body-3-regular text-text-tertiary">{usage.caption}</p>
                    <div className="grid grid-cols-2 gap-4">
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
                </Fit>
                <figcaption className={caption}>Usage: the component in a full CRM screen, with when to use it and when not to.</figcaption>
              </figure>
            )}
            <figure>
              <Fit width={752} className="rounded-2xl border border-border-default bg-surface-raised">
                <div className="bg-surface-primary p-8">
                  <OnlySection.Provider value="button">
                    <FormsGallery />
                  </OnlySection.Provider>
                </div>
              </Fit>
              <figcaption className={caption}>The button preview from its component page: every variant and size, in each state.</figcaption>
            </figure>
          </div>
          <p className="mt-4 text-[13px] text-text-tertiary">These are the real components, rendered from the docs site&apos;s own markup and CSS rather than screenshots.</p>
        </Section>

        <Section id="install">
          <div className="grid items-start gap-[clamp(24px,4vw,51.2px)] min-[901px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="min-[901px]:order-2">
              <H2 id="install">One command per component</H2>
              <P>
                The library is a shadcn registry. A component installs as source into any React and Tailwind v4 project, bringing the components it builds
                on and the npm packages it needs. There&apos;s no package to wait on: you own the code.
              </P>
              <Command text="npx shadcn@latest add https://ds-psi-six.vercel.app/r/button.json" />
              <P>
                With the registry entry in <code className="font-mono text-[0.86em] text-text-primary">components.json</code> the same line is{" "}
                <code className="font-mono text-[0.86em] text-text-primary">npx shadcn@latest add @sameer/button</code>. The theme installs once, and dark
                mode is one class on <code className="font-mono text-[0.86em] text-text-primary">&lt;html&gt;</code>.
              </P>
            </div>
            <div className={cx(frame, "p-6")}>
              <Installation names={["button"]} />
            </div>
          </div>
        </Section>

        <Section id="site">
          <div className={two}>
            <div>
              <H2 id="site">A website built from the system it documents</H2>
              <P>
                The docs site follows the layout of a strong reference, BoardUI, section by section, but every visual on it is a component from this library
                with CRM data. The chat answers, the pipeline drags, and the charts show tooltips.
              </P>
              <Ticks
                items={[
                  "⌘K search over every guide and component",
                  "A screens viewer with Desktop, Tablet and Mobile frames",
                  "Light, dark and right-to-left from the same tokens",
                  "One h1 per page, skip link, keyboard paths through React Aria",
                ]}
              />
            </div>
            <Shot src="/case/hero.jpg" path="ds-psi-six.vercel.app" alt="Home page hero: The design system for your interface, with Get started and Browse components buttons" />
          </div>
          <div className="mt-6 grid gap-5">
            <div className={pair}>
              <figure>
                <Shot src="/case/tiles.jpg" alt="Install section with a typed command and a grid of component tiles with live previews" />
                <figcaption className={caption}>Component tiles, each a live preview.</figcaption>
              </figure>
              <figure>
                <Shot src="/case/screens.jpg" alt="Screens viewer showing a pipeline board screen with its code panel" />
                <figcaption className={caption}>Composed screens with the code that builds them.</figcaption>
              </figure>
            </div>
            <div className={pair}>
              <figure>
                <Shot src="/case/spotlight.jpg" alt="The AI composer shown large in its working state, with a state switcher above it" />
                <figcaption className={caption}>The AI composer in its Working state.</figcaption>
              </figure>
              <figure>
                <Shot src="/case/dark-wall.jpg" alt="The dashboard wall in dark mode" />
                <figcaption className={caption}>The same wall in dark mode; no component changes.</figcaption>
              </figure>
            </div>
            <div className={cx(two, "items-center")}>
              <div>
                <h3 className="mb-1.5 text-[18px] font-semibold text-text-primary">On a phone</h3>
                <P>Tables turn into lists, the sidebar becomes a menu, and the wall scrolls sideways without widening the page.</P>
              </div>
              <div className="grid grid-cols-[repeat(2,minmax(0,220px))] gap-5">
                <Shot src="/case/mobile-hero.jpg" w={780} h={1688} round="rounded-3xl" alt="Home page on a phone" />
                <Shot src="/case/mobile-component.jpg" w={780} h={1688} round="rounded-3xl" alt="Pipeline board component page on a phone" />
              </div>
            </div>
          </div>
        </Section>

        <Section id="quality">
          <div className={two}>
            <div>
              <H2 id="quality">Checked by script, not by eye alone</H2>
              <P>Each batch ended with the same checks before it was pushed.</P>
            </div>
            <Ticks
              className="mt-0"
              items={[
                "All 134 component pages load with usage, anatomy and install sections, no errors and no scroll jump",
                "Anatomy diagrams: no missing parts and no callout crossings",
                "Token audit: no hex, rgb or stock Tailwind colours in components; charts read CSS variables",
                "TypeScript and a production build pass before every push to the live site",
                "Figma kept in step: shadow styles edited in place, 133 layers re-pointed before old styles were removed",
              ]}
            />
          </div>
        </Section>

        <Section id="next">
          <H2 id="next">What comes next</H2>
          <div className="grid min-[601px]:grid-cols-[repeat(auto-fit,minmax(15em,1fr))]">
            {NEXT.map(([t, d]) => (
              <div key={t} className="py-4.5 pe-5">
                <h3 className="mb-1.5 text-[18px] font-semibold text-text-primary">{t}</h3>
                <p className="text-[15px] leading-6 text-text-secondary">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/components"
              className="inline-flex h-11 items-center rounded-default border border-action-primary bg-action-primary px-4.5 text-[15px] font-medium text-text-button-primary outline-none hover:bg-action-primary-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              Browse components
            </a>
            <a
              href={REPO}
              className="inline-flex h-11 items-center rounded-default border border-border-default bg-surface-raised px-4.5 text-[15px] font-medium text-text-primary outline-none hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              Source on GitHub
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
