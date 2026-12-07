"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { Logo } from "@/components/foundations/brand/logo";
import { IconButton } from "@/components/base/buttons/icon-button";
import { SearchInput } from "@/components/base/input/search-input";
import FoundationsGallery from "./gallery/foundations";
import FormsGallery from "./gallery/forms";
import NavigationGallery from "./gallery/navigation";
import OverlaysFeedbackGallery from "./gallery/overlays-feedback";
import DataDisplayGallery from "./gallery/data-display";
import CardsGallery from "./gallery/cards";
import AiGallery from "./gallery/ai";
import GapsGallery from "./gallery/gaps";
import NewGallery from "./gallery/new";

const GROUPS: { id: string; title: string; Gallery: ComponentType }[] = [
  { id: "foundations", title: "Foundations", Gallery: FoundationsGallery },
  { id: "forms", title: "Forms & inputs", Gallery: FormsGallery },
  { id: "navigation", title: "Navigation", Gallery: NavigationGallery },
  { id: "overlays-feedback", title: "Overlays & feedback", Gallery: OverlaysFeedbackGallery },
  { id: "data-display", title: "Data display", Gallery: DataDisplayGallery },
  { id: "cards", title: "Cards", Gallery: CardsGallery },
  { id: "ai", title: "AI", Gallery: AiGallery },
  { id: "new", title: "New components (from gaps)", Gallery: NewGallery },
  { id: "gaps", title: "Gaps: missing components and states", Gallery: GapsGallery },
];

type NavEntry = { id: string; title: string; items: { id: string; title: string }[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function GalleryPage() {
  const mainRef = useRef<HTMLElement>(null);
  const [nav, setNav] = useState<NavEntry[]>(GROUPS.map(({ id, title }) => ({ id, title, items: [] })));
  const [dark, setDark] = useState(false);
  const [hash, setHash] = useState("");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  // A group stays with all its items when its own title matches; otherwise only matching items show.
  const shown = q
    ? nav
        .map((g) => (g.title.toLowerCase().includes(q) ? g : { ...g, items: g.items.filter((i) => i.title.toLowerCase().includes(q)) }))
        .filter((g) => g.title.toLowerCase().includes(q) || g.items.length > 0)
    : nav;
  const firstMatch = shown[0]?.items[0]?.id ?? shown[0]?.id;

  // Mark the nav entry last jumped to (click or back/forward).
  useEffect(() => {
    const sync = () => setHash(location.hash.slice(1));
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  // Each gallery renders one <section><h2> per component (other h2s belong to demo components); give them anchor ids and list them in the side nav.
  useEffect(() => {
    setNav(
      GROUPS.map(({ id, title }) => {
        const headings = mainRef.current?.querySelectorAll<HTMLHeadingElement>(`#${id} section > h2:first-child`) ?? [];
        const items = Array.from(headings, (h, i) => {
          const base = `${id}-${slug(h.textContent ?? "")}`;
          h.id ||= document.getElementById(base) ? `${base}-${i}` : base;
          h.classList.add("scroll-mt-6");
          return { id: h.id, title: h.textContent ?? "" };
        });
        return { id, title, items };
      }),
    );
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };

  return (
    <div className="flex min-h-screen">
      <a
        href="#content"
        className="sr-only z-50 rounded-default bg-surface-raised px-3 py-2 text-label-1-medium text-text-primary shadow-white-2 focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:ring-2 focus:ring-focus-ring"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-border-subtle bg-surface-raised md:flex">
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle p-4">
          <Logo type="wordmark" />
          <IconButton icon={dark ? RiSunLine : RiMoonLine} label={dark ? "Switch to light mode" : "Switch to dark mode"} onPress={toggleTheme} />
        </div>
        <a href="/compare" className="mx-3 mt-3 rounded-default border border-border-subtle px-3 py-2 text-label-2-medium text-text-secondary outline-none transition-colors hover:bg-surface-raised-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring">
          Before and after
        </a>
        <div className="px-3 pt-3">
          <SearchInput
            size="sm"
            placeholder="Search components"
            value={query}
            onChange={setQuery}
            onSubmit={() => firstMatch && (window.location.hash = firstMatch)}
          />
        </div>
        <nav aria-label="Components" className="flex-1 overflow-y-auto p-3">
          {shown.length === 0 && <p className="px-2 py-1.5 text-body-3-regular text-text-tertiary">No components match &ldquo;{query.trim()}&rdquo;</p>}
          <ul className="flex flex-col gap-6">
            {shown.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  aria-current={hash === group.id ? "location" : undefined}
                  className="flex h-6 items-center rounded-small px-2 text-label-2-medium text-text-tertiary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-[current=location]:text-text-primary"
                >
                  {group.title}
                </a>
                <ul className="mt-1 flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={hash === item.id ? "location" : undefined}
                        className="block truncate rounded-small px-2 py-1.5 text-body-3-regular text-text-secondary outline-none transition-colors hover:bg-surface-raised-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-[current=location]:bg-surface-raised-selected aria-[current=location]:text-text-primary"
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

      <main ref={mainRef} id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-subtle bg-surface-raised p-3 md:hidden">
          <Logo type="wordmark" />
          <IconButton icon={dark ? RiSunLine : RiMoonLine} label={dark ? "Switch to light mode" : "Switch to dark mode"} onPress={toggleTheme} />
        </div>
        <div className="mx-auto flex max-w-300 flex-col gap-20 p-6 md:p-10">
          {GROUPS.map(({ id, title, Gallery }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-6 flex-col gap-8">
              <h1 id={`${id}-title`} className="border-b border-border-default pb-3 text-title-2-semibold text-text-primary">
                {title}
              </h1>
              <Gallery />
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
