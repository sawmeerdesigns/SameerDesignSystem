"use client";

import { createContext, useContext, type ReactNode } from "react";

/** Same slug the gallery uses for section anchors: `${groupId}-${slug(title)}`. */
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * On a component's own page (/components/[id]) the whole group gallery renders inside this context,
 * and every Section except the requested one renders nothing. Null = render all (the long gallery).
 */
export const OnlySection = createContext<string | null>(null);

export function Section({ title, children, bodyClassName }: { title: string; children: ReactNode; bodyClassName?: string }) {
  const only = useContext(OnlySection);
  if (only !== null && slug(title) !== only) return null;
  return (
    <section className="flex flex-col gap-4">
      {only === null && <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>}
      {/* A preview wider than a phone scrolls inside its own box instead of widening the page. The padding keeps focus rings visible. */}
      <div className="relative -m-1 overflow-x-auto p-1">{bodyClassName ? <div className={bodyClassName}>{children}</div> : children}</div>
    </section>
  );
}
