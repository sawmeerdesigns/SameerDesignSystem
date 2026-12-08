"use client";

import { BrandLink } from "@/app/gallery/brand-link";
import { AgentThinking } from "@/components/ai/agent-thinking";
import { GenerationProgress } from "@/components/ai/generation-progress";
import { StreamingResponse } from "@/components/ai/streaming-response";
import { Thinking } from "@/components/ai/thinking";
import { Card } from "@/components/base/card/card";
import { Combobox, ComboboxItem } from "@/components/base/input/combobox";
import { PhoneInput } from "@/components/base/input/phone-input";
import { cx } from "@/utils/cx";
import { REPO } from "@/app/site/nav";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

/* Outer cards sit lowest and furthest out; the middle one is on top */
const FAN = [
  "z-0 -translate-x-[125%] translate-y-6 -rotate-12",
  "z-10 -translate-x-[68%] -translate-y-2 -rotate-6",
  "z-20",
  "z-10 translate-x-[68%] -translate-y-2 rotate-6",
  "z-0 translate-x-[125%] translate-y-6 rotate-12",
];

/** Five real cards fanned out behind each other, like a hand of cards. Decorative. */
function Fan() {
  const cards = [
    <Card key="c" className="gap-2">
      <Combobox label="Company" placeholder="Search companies" defaultInputValue="Acme Corp">
        <ComboboxItem id="acme">Acme Corp</ComboboxItem>
        <ComboboxItem id="northwind">Northwind Traders</ComboboxItem>
      </Combobox>
    </Card>,
    <Card key="t" className="gap-3">
      <AgentThinking label="Reading emails" tone="ai" />
      <Thinking isProcessing status="Checking the last three emails…" />
    </Card>,
    <Card key="g">
      <GenerationProgress activeIndex={2} steps={["Reading the deal record", "Searching emails", "Drafting the summary", "Formatting"]} />
    </Card>,
    <Card key="s">
      <StreamingResponse status="Writing…" showCursor>
        Acme is in Negotiation at $48,000. The last touchpoint
      </StreamingResponse>
    </Card>,
    <Card key="p">
      <PhoneInput label="Phone" defaultCountry="US" defaultValue="415 555 0132" />
    </Card>,
  ];
  return (
    <div inert aria-hidden className="relative mx-auto mb-14 flex h-44 w-full max-w-240 origin-bottom scale-[0.45] items-start justify-center sm:h-72 sm:scale-75 lg:h-88 lg:scale-90">
      {cards.map((card, i) => (
        <div key={i} className={cx("absolute bottom-0 w-88 origin-bottom rounded-large shadow-white-3", FAN[i])}>
          {card}
        </div>
      ))}
    </div>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className={`${sectionSpace} overflow-x-clip pb-24 lg:pb-32`}>
      <div className={container}>
        <Fan />
        <SectionIntro
          id="cta-title"
          title="Start with one component"
          actions={
            <>
              <a href="/docs/installation" className={linkButton.primary}>
                Get started
              </a>
              <a href={REPO} className={linkButton.secondary}>
                View on GitHub
              </a>
            </>
          }
        >
          Add the button, the data table or the whole AI panel. Each one arrives as code you can read and change.
        </SectionIntro>
      </div>
    </section>
  );
}

const COLUMNS = [
  {
    title: "Docs",
    links: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", href: "/docs/installation" },
    ],
  },
  {
    title: "Components",
    links: [
      { label: "All components", href: "/components" },
      { label: "AI chat", href: "/components/ai-ai-chat-interactive" },
      { label: "Shadows", href: "/shadows" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Case study", href: "/case-study" },
      { label: "GitHub", href: REPO },
      { label: "Changelog", href: "/changelog" },
      { label: "Portfolio", href: "https://sameeracharya.com.np" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle">
      <div className={`${container} grid grid-cols-3 gap-x-6 gap-y-10 py-12 md:grid-cols-[2fr_repeat(3,1fr)]`}>
        <div className="col-span-3 flex flex-col items-start gap-3 md:col-span-1">
          <BrandLink />
          <p className="max-w-72 text-body-3-regular text-text-secondary">A React design system for your interface, built from Figma.</p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-labelledby={`footer-${col.title}`} className="flex flex-col gap-3">
            <h2 id={`footer-${col.title}`} className="text-label-2-medium text-text-primary">
              {col.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-small text-body-3-regular text-text-secondary outline-none transition-colors duration-120 ease-standard hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
