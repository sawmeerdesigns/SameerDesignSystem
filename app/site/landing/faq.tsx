"use client";

import { RiQuestionAnswerLine } from "@remixicon/react";
import { IconCard } from "@/components/application/cards/icon-card";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import { REPO } from "@/app/site/nav";
import { FAQ } from "./faq-data";
import { container, SectionIntro, sectionSpace } from "./shared";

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
