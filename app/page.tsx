"use client";

import { useEffect, useRef } from "react";
import { GalleryShell } from "./gallery/shell";
import { GROUPS } from "./gallery/groups";
import { slug } from "./gallery/section";

/** The long gallery: every group, every component. Each component also has its own page at /components/[id]. */
export default function GalleryPage() {
  const mainRef = useRef<HTMLDivElement>(null);

  // Anchor ids on each component heading (`{group}-{slug(title)}`), used by links and the /compare screenshots.
  useEffect(() => {
    for (const { id } of GROUPS) {
      const headings = mainRef.current?.querySelectorAll<HTMLHeadingElement>(`#${id} section > h2:first-child`) ?? [];
      headings.forEach((h, i) => {
        const base = `${id}-${slug(h.textContent ?? "")}`;
        h.id ||= document.getElementById(base) ? `${base}-${i}` : base;
        h.classList.add("scroll-mt-6");
      });
    }
  }, []);

  return (
    <GalleryShell>
      <div ref={mainRef} className="mx-auto flex max-w-300 flex-col gap-20 p-6 md:p-10">
        {GROUPS.map(({ id, title, Gallery }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-6 flex-col gap-8">
            <h1 id={`${id}-title`} className="border-b border-border-default pb-3 text-title-2-semibold text-text-primary">
              {title}
            </h1>
            <Gallery />
          </section>
        ))}
      </div>
    </GalleryShell>
  );
}
