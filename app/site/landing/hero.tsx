"use client";

import { RiArrowRightSLine } from "@remixicon/react";
import { COMPONENT_COUNT } from "@/app/site/nav";
import { Mosaic } from "./mosaic";
import { container, linkButton } from "./shared";

const STACK = [
  ["React", "19"],
  ["Tailwind CSS", "v4"],
  ["React Aria", "1.17"],
  ["TanStack Table", "8.21"],
  ["Recharts", "3.9"],
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-20 lg:pt-28">
      <div className={`${container} flex flex-col items-center text-center`}>
        <a
          href="/components"
          className="group inline-flex h-8 items-center gap-1 rounded-full border border-border-subtle bg-surface-raised ps-3 pe-2 text-label-2-medium text-text-secondary shadow-white-1 outline-none transition-colors duration-120 ease-standard hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none"
        >
          <span className="tabular-nums">{COMPONENT_COUNT} components, 31 of them for AI</span>
          <RiArrowRightSLine aria-hidden className="size-4 text-icon-tertiary rtl:rotate-180" />
        </a>
        <h1
          id="hero-title"
          className="mt-6 max-w-200 text-balance font-sans text-[2.75rem] leading-[1.05] font-semibold tracking-[-0.035em] text-text-primary md:text-[3.5rem] lg:text-[4rem]"
        >
          The design system for your interface
        </h1>
        <p className="mt-5 max-w-140 text-pretty text-body-1-regular text-text-secondary md:text-heading-3-regular">
          Forms, data tables, charts, navigation and an AI assistant that cites its sources. React components built from Figma, in light, dark and RTL.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/docs/installation" className={linkButton.primary}>
            Get started
          </a>
          <a href="/components" className={linkButton.secondary}>
            Browse components
          </a>
        </div>
        <ul aria-label="Built on" className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {STACK.map(([name, version]) => (
            <li key={name} className="flex items-baseline gap-1.5">
              <span className="text-label-1-medium text-text-secondary">{name}</span>
              <span className="text-label-3-medium text-text-tertiary tabular-nums">{version}</span>
            </li>
          ))}
        </ul>
      </div>
      <Mosaic />
    </section>
  );
}
