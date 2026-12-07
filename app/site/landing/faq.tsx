"use client";

import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { REPO, SITE } from "@/app/site/nav";
import { cx } from "@/utils/cx";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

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
      <div className={`${container} flex flex-col items-center`}>
        <SectionIntro id="faq-title" title="Frequently asked questions">
          Owning the code, what it is built on and how to install it. Anything else, ask on GitHub.
        </SectionIntro>
        <Accordion className="mt-10 max-w-180 gap-2">
          {FAQ.map(({ q, a }) => (
            <AccordionItem key={q} title={<span className="py-1.5 text-body-1-medium">{q}</span>} className="overflow-hidden rounded-2xl border bg-surface-raised shadow-white-1 [&_button]:ps-5 [&_button]:pe-4">
              <p className="px-2 pb-4 text-body-2-regular text-text-secondary">{a}</p>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-6 flex w-full max-w-180 flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface-raised px-5 py-4">
          <div>
            <p className="text-body-1-medium text-text-primary">Still have a question?</p>
            <p className="text-body-3-regular text-text-secondary">Issues are answered in the open.</p>
          </div>
          <a href={`${REPO}/issues`} className={cx(linkButton.secondary, "h-9")}>
            Open an issue on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
