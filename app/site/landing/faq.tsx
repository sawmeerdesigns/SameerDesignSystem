"use client";

import { RiQuestionAnswerLine } from "@remixicon/react";
import { IconCard } from "@/components/application/cards/icon-card";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { REPO, SITE } from "@/app/site/nav";
import { container, SectionIntro, sectionSpace } from "./shared";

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
        <Accordion className="mt-10 max-w-180">
          {FAQ.map(({ q, a }) => (
            <AccordionItem key={q} title={q}>
              {a}
            </AccordionItem>
          ))}
        </Accordion>
        <IconCard
          icon={RiQuestionAnswerLine}
          title="Still have a question?"
          description="Questions are answered in the open, on GitHub."
          linkLabel="Open an issue"
          href={`${REPO}/issues`}
          className="mt-8 w-full max-w-180"
        />
      </div>
    </section>
  );
}
