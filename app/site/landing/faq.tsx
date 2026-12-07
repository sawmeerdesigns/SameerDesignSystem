"use client";

import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { SITE } from "@/app/site/nav";
import { container, sectionSpace } from "./shared";

const FAQ = [
  {
    q: "Do I own the code?",
    a: "Yes. The install command copies each component's source into your project, the way shadcn/ui does. There is no runtime package to keep up with; change anything you like.",
  },
  {
    q: "What is it built on?",
    a: "React 19 and Tailwind CSS v4, with React Aria for keyboard and screen-reader behaviour, TanStack Table for data tables, Recharts for charts and Remix Icon for glyphs.",
  },
  {
    q: "Does it support dark mode and RTL?",
    a: "Both. Every colour is a semantic token with a light and dark value; add the dark class to the html element. Layout uses logical properties, so components mirror under dir=\"rtl\".",
  },
  {
    q: "How do I install it?",
    a: `Run npx shadcn@latest add ${SITE}/r/<name>.json, or add the @sameer registry to components.json and run npx shadcn@latest add @sameer/<name>. Dependencies come along.`,
  },
  {
    q: "Is it in Figma?",
    a: "Yes. The components and tokens were built from a Figma file: colour, type, radius, spacing and shadow variables map one-to-one to the Tailwind utilities.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className={sectionSpace}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <div className="flex flex-col gap-3">
          <h2 id="faq-title" className="text-title-1-semibold text-text-primary">
            Questions
          </h2>
          <p className="text-body-1-regular text-text-secondary">
            More in the{" "}
            <a href="/docs/introduction" className="rounded-small text-text-link underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
              docs
            </a>
          </p>
        </div>
        <Accordion className="border-t border-border-subtle">
          {FAQ.map(({ q, a }) => (
            <AccordionItem key={q} title={<span className="py-3 text-body-1-medium">{q}</span>}>
              <p className="max-w-160 pb-4 text-body-2-regular text-text-secondary">{a}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
