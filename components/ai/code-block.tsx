"use client";

import { useEffect, useState } from "react";
import { Button } from "react-aria-components";
import { RiCheckLine, RiFileCopyLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Code Block (Assistant Message part, Figma 1306:813). Language label + Copy header on Surface/Secondary,
 * code on Surface/Tertiary in Code-1, Radius/Large, Border/Subtle. Copy → "Copied" for 2s.
 * Code is always LTR. `onCopy` defaults to the clipboard.
 */
export interface CodeBlockProps {
  code: string;
  language?: string;
  onCopy?: (code: string) => void;
  className?: string;
}

export function CodeBlock({ code, language, onCopy, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <figure className={cx("overflow-hidden rounded-large border border-border-subtle", className)}>
      <figcaption className="flex h-6 items-center justify-between bg-surface-secondary px-4">
        <span className="text-caption-1-medium text-text-secondary">{language}</span>
        <Button
          onPress={() => {
            (onCopy ?? ((c) => navigator.clipboard?.writeText(c)))(code);
            setCopied(true);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-small text-caption-1-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {copied ? <RiCheckLine aria-hidden className="size-3.5 text-icon-success" /> : <RiFileCopyLine aria-hidden className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </figcaption>
      <pre dir="ltr" className="overflow-x-auto bg-surface-tertiary p-4 text-code-1-regular text-text-primary">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
