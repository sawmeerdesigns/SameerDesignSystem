import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Figma: Page Header (1640:38189) — Breakpoint Desktop/Mobile.
 *   p 16 · heading Heading-1 Semibold Text/Primary · subheading Body-2 Regular Text/Secondary (gap 2)
 *   Desktop  actions to the right of the title block, gap 8 (Figma 4)
 *   Mobile   stacked (gap 12), actions full-width and equal
 * Responds to its own width (container query at 768px), not the viewport.
 * Actions are Buttons, e.g. secondary "Export" + primary "New report".
 */
export interface PageHeaderProps {
  heading: ReactNode;
  subheading?: ReactNode;
  actions?: ReactNode;
  /** Level of the title element. Keep 1 when this is the page's title; use 2 or 3 when the header sits inside another page. */
  headingLevel?: 1 | 2 | 3;
  className?: string;
}

export function PageHeader({ heading, subheading, actions, headingLevel = 1, className }: PageHeaderProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className={cx("@container w-full", className)}>
      <header className="flex flex-col gap-3 p-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <div className="flex min-w-0 flex-col gap-0.5">
          <H className="text-heading-1-semibold text-text-primary">{heading}</H>
          {subheading && <p className="text-body-2-regular text-text-secondary tabular-nums">{subheading}</p>}
        </div>
        {actions && (
          <div className="flex w-full items-center gap-2 *:flex-1 @3xl:w-auto @3xl:*:flex-none">{actions}</div>
        )}
      </header>
    </div>
  );
}
