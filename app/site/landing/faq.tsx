"use client";

import { RiQuestionAnswerLine } from "@remixicon/react";
import { IconCard } from "@/components/application/cards/icon-card";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { REPO, SITE } from "@/app/site/nav";
import { container, SectionIntro, sectionSpace } from "./shared";

const FAQ = [
  {
    q: "How do I install a component?",
    a: `Run npx shadcn@latest add ${SITE}/r/<name>.json in a React and Tailwind CSS v4 project. Install the theme once first. Or add the @sameer registry to components.json and run npx shadcn@latest add @sameer/<name>. The components it builds on and the npm packages it needs come along.`,
  },
  {
    q: "Is it free, or do I have to pay?",
    a: "It's free. There is no paid plan, no account and no licence key: every component installs from the public registry, and the source is on GitHub.",
  },
  {
    q: "Does it support dark mode?",
    a: "Yes, and the site opens in it. Every colour is a semantic token with a light and a dark value; add the dark class to the html element and every component switches. Right-to-left layouts work too.",
  },
  {
    q: "What is the design system built on?",
    a: "React 19 and Tailwind CSS v4, with React Aria for keyboard and screen-reader behaviour, TanStack Table for data tables, Recharts for charts and Remix Icon for glyphs. It was designed in Figma first.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. The install command copies each component's source into your project, the way shadcn/ui does. There is no runtime package to keep up with; change anything you like.",
  },
  {
    q: "Is it in Figma?",
    a: "Yes. The components and tokens were built from a Figma file: colour, type, radius, spacing and shadow variables map one-to-one to the Tailwind utilities.",
  },
  {
    q: "Are you open to feedback?",
    a: "Very. Open an issue on GitHub for a bug, a missing state or a component you need, or get in touch through the portfolio linked in the footer.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className={sectionSpace}>
      <div className={`${container} flex flex-col items-center`}>
        <SectionIntro id="faq-title" title="Frequently asked questions">
          Installing, pricing, dark mode and what it is built on. Anything else, ask on GitHub.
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
