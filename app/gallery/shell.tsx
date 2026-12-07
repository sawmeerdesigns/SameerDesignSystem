"use client";

import { useEffect, useState, type ReactNode } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { SearchInput } from "@/components/base/input/search-input";
import { BrandLink } from "./brand-link";
import { NAV } from "./groups";

/** Sidebar (brand, before/after, search, component list) + content area, shared by the gallery and component pages. */
export function GalleryShell({ activeId, children }: { activeId?: string; children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };

  const q = query.trim().toLowerCase();
  // A group stays with all its items when its own title matches; otherwise only matching items show.
  const shown = q
    ? NAV.map((g) => (g.title.toLowerCase().includes(q) ? g : { ...g, items: g.items.filter((i) => i.title.toLowerCase().includes(q)) })).filter(
        (g) => g.title.toLowerCase().includes(q) || g.items.length > 0,
      )
    : NAV;
  const firstMatch = shown[0]?.items[0]?.id;
  const themeButton = <IconButton icon={dark ? RiSunLine : RiMoonLine} label={dark ? "Switch to light mode" : "Switch to dark mode"} onPress={toggleTheme} />;

  return (
    <div className="flex min-h-screen">
      <a
        href="#content"
        className="sr-only z-50 rounded-default bg-surface-raised px-3 py-2 text-label-1-medium text-text-primary shadow-white-2 focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:ring-2 focus:ring-focus-ring"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-border-subtle bg-surface-raised md:flex">
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border-subtle px-4">
          <BrandLink />
          {themeButton}
        </div>
        <a
          href="/compare"
          className="mx-3 mt-3 rounded-default border border-border-subtle px-3 py-2 text-label-2-medium text-text-secondary outline-none transition-colors hover:bg-surface-raised-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          Before and after
        </a>
        <div className="px-3 pt-3">
          <SearchInput
            size="sm"
            placeholder="Search components"
            value={query}
            onChange={setQuery}
            onSubmit={() => firstMatch && (window.location.href = `/components/${firstMatch}`)}
          />
        </div>
        <nav aria-label="Components" className="flex-1 overflow-y-auto p-3">
          {shown.length === 0 && <p className="px-2 py-1.5 text-body-3-regular text-text-tertiary">No components match &ldquo;{query.trim()}&rdquo;</p>}
          <ul className="flex flex-col gap-6">
            {shown.map((group) => (
              <li key={group.id}>
                <a
                  href={`/#${group.id}`}
                  className="flex h-6 items-center rounded-small px-2 text-label-2-medium text-text-tertiary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  {group.title}
                </a>
                <ul className="mt-1 flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`/components/${item.id}`}
                        aria-current={activeId === item.id ? "page" : undefined}
                        className="block truncate rounded-small px-2 py-1.5 text-body-3-regular text-text-secondary outline-none transition-colors hover:bg-surface-raised-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-[current=page]:bg-surface-raised-selected aria-[current=page]:text-text-primary"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border-subtle bg-surface-raised px-4 md:hidden">
          <BrandLink />
          {themeButton}
        </div>
        {children}
      </main>
    </div>
  );
}
