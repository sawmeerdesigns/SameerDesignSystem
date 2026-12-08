"use client";

import { parseDate } from "@internationalized/date";
import { BrandLink } from "@/app/gallery/brand-link";
import { AgentLog } from "@/components/ai/agent-log";
import { MetricCard } from "@/components/application/cards/metric-card";
import { MiniChartCard } from "@/components/application/cards/mini-chart-card";
import { PipelineBoard } from "@/components/application/pipeline-board/pipeline-board";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Card } from "@/components/base/card/card";
import { Calendar } from "@/components/base/date-picker/date-picker";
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
    <MetricCard key="m" label="Open pipeline" value="$1,284,000" trend="8%" compareText="vs last month" sparkline />,
    <Card key="l" className="gap-2">
      <AgentLog
        title="Steps"
        steps={[
          { id: "1", label: "Searched open deals", detail: "42 deals", status: "done" },
          { id: "2", label: "Grouped by stage", status: "done" },
          { id: "3", label: "Checked last activity", status: "running" },
        ]}
      />
    </Card>,
    <Card key="d" className="p-2">
      <Calendar aria-label="Close date" defaultValue={parseDate("2026-12-18")} />
    </Card>,
    <PipelineBoard
      key="p"
      stages={["Proposal"]}
      deals={[{ id: "d", company: "Halden Logistics", name: "Fleet rollout", value: 74000, owner: "Liam Patel", ownerAvatar: AVATAR_IMAGES[1], closeDate: "8 Jan", stage: "Proposal" }]}
      onMove={() => {}}
      className="overflow-visible pb-0 [&_section]:w-full"
    />,
    <MiniChartCard key="c" title="Closed revenue" value="$248,600" trend="18%" compareText="vs last month" />,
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
      { label: "Before and after", href: "/compare" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Case study", href: "/case-study" },
      { label: "GitHub", href: REPO },
      { label: "Changelog", href: `${REPO}/blob/main/CHANGELOG.md` },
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
