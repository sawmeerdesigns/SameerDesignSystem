"use client";

import { BrandLink } from "@/app/gallery/brand-link";
import { GithubLink } from "./github-link";
import { SiteSearch } from "./search";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { label: "Components", href: "/components" },
  { label: "Docs", href: "/docs/introduction" },
  { label: "Before and after", href: "/compare" },
  { label: "Case study", href: "/case-study" },
];

/** Top bar for the landing page: brand, primary links, ⌘K search, GitHub and theme. 64px tall. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-primary/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-300 items-center gap-6 px-6">
        <BrandLink />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-default px-3 py-2 text-label-2-medium text-text-secondary outline-none transition-colors hover:bg-surface-primary-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <SiteSearch className="hidden w-56 sm:flex" />
          <GithubLink />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
