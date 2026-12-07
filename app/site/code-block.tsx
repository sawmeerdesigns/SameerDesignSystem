"use client";

import { useState, type ReactNode } from "react";
import { RiCheckLine, RiFileCopyLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";

/** Monospace block with a copy button. `toolbar` sits on the start side of the header (e.g. npm / pnpm / yarn). */
export function CodeBlock({ code, toolbar, className, maxHeight }: { code: string; toolbar?: ReactNode; className?: string; maxHeight?: number }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className={cx("overflow-hidden rounded-large border border-border-subtle bg-surface-secondary", className)}>
      <div className="flex h-11 items-center gap-2 border-b border-border-subtle ps-3 pe-1.5">
        <div className="min-w-0 flex-1">{toolbar}</div>
        <IconButton size="sm" icon={copied ? RiCheckLine : RiFileCopyLine} label={copied ? "Copied" : "Copy"} onPress={copy} />
      </div>
      <pre className="overflow-auto p-4 text-code-2-regular leading-relaxed text-text-primary" style={maxHeight ? { maxHeight } : undefined}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Small text tabs for a code block header. */
export function TextTabs<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex items-center gap-1">
      {items.map((i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={value === i}
          onClick={() => onChange(i)}
          className="cursor-pointer rounded-small px-2 py-1 text-label-2-medium text-text-tertiary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-selected:bg-surface-raised aria-selected:text-text-primary aria-selected:shadow-white-1"
        >
          {i}
        </button>
      ))}
    </div>
  );
}
