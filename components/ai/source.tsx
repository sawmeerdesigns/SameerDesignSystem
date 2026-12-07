import type { ReactNode } from "react";
import { RiExternalLinkLine, RiFileTextLine, RiMailLine, RiPhoneLine, RiShakeHandsLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Sources (Assistant Message part, Figma 1306:890) + inline Citation.
 * A quiet numbered list: one 32px line per source — index · type icon · title (Body-2) · meta (Caption) · external link,
 * all in text-role colours, no card per row. Hover Surface/Secondary/Hover. Types: Email, Deal, Call, Document.
 * Citations are small superscript numbers in Text/Secondary that link to their row.
 */
export type SourceType = "email" | "deal" | "call" | "document";

const typeIcon = { email: RiMailLine, deal: RiShakeHandsLine, call: RiPhoneLine, document: RiFileTextLine } as const;

export interface SourceItem {
  title: string;
  /** e.g. "Email · 24 Aug". */
  meta?: string;
  type?: SourceType;
  href: string;
  /** Record unavailable: the row stays listed but is not a link. */
  isDisabled?: boolean;
}

export function SourceList({ sources, className }: { sources: SourceItem[]; className?: string }) {
  return (
    <section aria-label="Sources" className={cx("flex flex-col gap-1 border-t border-border-subtle pt-3", className)}>
      <h4 className="text-label-2-medium text-text-secondary">Sources</h4>
      <ol className="-mx-2 flex list-none! flex-col ps-0!">
        {sources.map((s, i) => {
          const Icon = typeIcon[s.type ?? "document"];
          return (
            <li key={s.href + i}>
              <a
                id={`source-${i + 1}`}
                href={s.isDisabled ? undefined : s.href}
                aria-disabled={s.isDisabled || undefined}
                target="_blank"
                rel="noreferrer"
                className="group/source flex h-8 items-center gap-2 rounded-small px-2 outline-none transition-colors duration-120 ease-standard hover:bg-surface-secondary-hover focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none aria-disabled:cursor-not-allowed aria-disabled:bg-transparent"
              >
                <span className="w-4 shrink-0 text-end text-label-2-medium text-text-tertiary tabular-nums">{i + 1}</span>
                <Icon aria-hidden className="size-4 shrink-0 text-icon-secondary group-aria-disabled/source:text-icon-disabled" />
                <span className="flex min-w-0 flex-1 items-baseline gap-2">
                  <span className="truncate text-body-2-regular text-text-primary group-aria-disabled/source:text-text-disabled">{s.title}</span>
                  {s.meta && <span className="shrink-0 text-caption-1-medium text-text-tertiary tabular-nums">{s.meta}</span>}
                </span>
                <RiExternalLinkLine aria-hidden className="size-4 shrink-0 text-icon-tertiary group-hover/source:text-icon-secondary group-aria-disabled/source:text-icon-disabled" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Inline citation marker: a small superscript number linking to its source row. */
export function Citation({ index, children }: { index: number; children?: ReactNode }) {
  return (
    <a
      href={`#source-${index}`}
      aria-label={`Source ${index}`}
      className="ms-0.5 rounded-sm align-super text-caption-1-medium text-text-secondary tabular-nums no-underline outline-none hover:text-text-brand focus-visible:ring-2 focus-visible:ring-focus-ring"
    >
      {children ?? index}
    </a>
  );
}

/** Inline code span inside answer text (Code-1, Text/Primary on Surface/Secondary). */
export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code dir="ltr" className="rounded-small bg-surface-secondary px-1 text-code-1-regular text-text-primary">
      {children}
    </code>
  );
}
