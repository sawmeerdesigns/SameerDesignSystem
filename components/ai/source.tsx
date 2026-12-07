import type { ReactNode } from "react";
import { RiExternalLinkLine, RiFileTextLine, RiMailLine, RiPhoneLine, RiShakeHandsLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Sources (Assistant Message part, Figma 1306:890) + inline Citation.
 * Source row: index · type icon · title (Body-2 Medium) + meta (Caption) · external link.
 * Surface/Raised, Border/Subtle, Radius/Default; hover Surface/Raised/Hover. Types: Email, Deal, Call, Document.
 */
export type SourceType = "email" | "deal" | "call" | "document";

const typeIcon = { email: RiMailLine, deal: RiShakeHandsLine, call: RiPhoneLine, document: RiFileTextLine } as const;

export interface SourceItem {
  title: string;
  /** e.g. "Email · 24 Aug". */
  meta?: string;
  type?: SourceType;
  href: string;
}

export function SourceList({ sources, className }: { sources: SourceItem[]; className?: string }) {
  return (
    <section aria-label="Sources" className={cx("flex flex-col gap-1.5", className)}>
      <h4 className="text-label-2-medium text-text-secondary">Sources</h4>
      <ol className="flex list-none! flex-col gap-1.5 ps-0!">
        {sources.map((s, i) => {
          const Icon = typeIcon[s.type ?? "document"];
          return (
            <li key={s.href + i}>
              <a
                id={`source-${i + 1}`}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-default border border-border-subtle bg-surface-raised px-4 py-2 outline-none transition-colors duration-120 ease-standard hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none"
              >
                <span className="w-3 text-label-2-medium text-text-secondary tabular-nums">{i + 1}</span>
                <Icon aria-hidden className="size-4 shrink-0 text-icon-secondary" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body-2-medium text-text-primary">{s.title}</span>
                  {s.meta && <span className="text-caption-1-medium text-text-tertiary">{s.meta}</span>}
                </span>
                <RiExternalLinkLine aria-hidden className="size-4 shrink-0 text-icon-secondary" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Inline citation marker, e.g. [1], linking to its source row. */
export function Citation({ index, children }: { index: number; children?: ReactNode }) {
  return (
    <a
      href={`#source-${index}`}
      aria-label={`Source ${index}`}
      className="rounded-sm text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring"
    >
      {children ?? `[${index}]`}
    </a>
  );
}

/** Inline code span inside answer text (Code-2, Text/Brand). */
export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code dir="ltr" className="text-code-1-regular text-text-brand">
      {children}
    </code>
  );
}
