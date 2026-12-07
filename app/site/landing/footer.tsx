"use client";

import { BrandLink } from "@/app/gallery/brand-link";
import { REPO } from "@/app/site/nav";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className={`${sectionSpace} pb-24 lg:pb-32`}>
      <div className={container}>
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
      { label: "GitHub", href: REPO },
      { label: "Changelog", href: `${REPO}/blob/main/CHANGELOG.md` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle">
      <div className={`${container} grid grid-cols-3 gap-x-6 gap-y-10 py-12 md:grid-cols-[2fr_repeat(3,1fr)]`}>
        <div className="col-span-3 flex flex-col items-start gap-3 md:col-span-1">
          <BrandLink />
          <p className="max-w-72 text-body-3-regular text-text-secondary">A React design system for CRM interfaces, built from Figma.</p>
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
