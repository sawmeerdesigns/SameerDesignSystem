import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";
import { pageMetadata } from "@/app/site/seo";
import { DocsShell } from "@/app/site/docs-shell";
import { A, C, H2, P } from "@/app/site/prose";
import { COMPONENT_COUNT, REPO } from "@/app/site/nav";

export const metadata = pageMetadata({
  title: "Introduction",
  description: `What the Sameer Design System is: ${COMPONENT_COUNT} React components, 31 for AI, copied into your project as source and styled by shared tokens. Why to use it and what it is built on.`,
  path: "/docs/introduction",
});

const FACTS = [
  ["Built from Figma", "Every component, token and state comes from the Sameer CRM Figma library, and the Figma file is kept in step with code."],
  ["Own the code", "Components install as source into your project. Change anything; there is no package to wait on."],
  ["Accessible by default", "React Aria handles focus, keyboard and screen readers. Every clickable thing has default, hover, focus and disabled states."],
  ["Light, dark and RTL", "Semantic tokens switch with the .dark class, and layouts use logical properties so right-to-left works."],
  ["Made for real data", "Tabular numbers everywhere, data tables, boards, record headers, charts and an AI assistant layer. The demos use CRM data; the components fit any product."],
  ["Documented in context", "Each component shows a real CRM screen, its anatomy and when not to use it."],
] as const;

export default function IntroductionPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Introduction", href: "/docs/introduction" }])} />
      <DocsShell
        crumbs={[{ label: "Docs", href: "/docs/introduction" }, { label: "Introduction" }]}
        toc={[
          { id: "what", label: "What it is" },
          { id: "why", label: "Why use it" },
          { id: "stack", label: "Built on" },
          { id: "next", label: "Next steps" },
        ]}
      >
        <div className="flex flex-col gap-6">
          <h1 className="text-title-2-semibold text-text-primary">Introduction</h1>
          <P>
            Sameer Design System is a component library for your interface, first built for Sameer CRM: {COMPONENT_COUNT} React components, 31 of them for AI, on one set of warm,
            neutral tokens with a gold accent.
          </P>
          <H2 id="what">What it is</H2>
          <P>
            A set of components you copy into your project with one command, not a package you depend on. Each one is a single file of React and
            Tailwind CSS that reads the shared tokens in <C>styles/theme.css</C>, so restyling the system means changing tokens, not components.
          </P>
          <H2 id="why">Why use it</H2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {FACTS.map(([t, d]) => (
              <li key={t} className="flex flex-col gap-1 rounded-large border border-border-subtle bg-surface-raised p-4 shadow-white-1">
                <span className="text-label-1-medium text-text-primary">{t}</span>
                <span className="text-body-3-regular text-text-secondary">{d}</span>
              </li>
            ))}
          </ul>
          <H2 id="stack">Built on</H2>
          <P>
            React 19 and Next.js, Tailwind CSS v4, React Aria Components, TanStack Table for data tables, Recharts for charts, Motion for the few
            animations, and Remix Icon in place of Figma&apos;s Material Symbols.
          </P>
          <H2 id="next">Next steps</H2>
          <P>
            Follow <A href="/docs/installation">Installation</A> to add the theme and your first component, browse the <A href="/components">components</A>, or
            read the source on <A href={REPO}>GitHub</A>.
          </P>
        </div>
      </DocsShell>
    </>
  );
}
