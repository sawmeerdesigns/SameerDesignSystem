"use client";

import { useState } from "react";
import { RiSearchLine } from "@remixicon/react";
import { Header as AriaHeader, MenuSection as AriaMenuSection } from "react-aria-components";
import { CommandItem, CommandMenu } from "@/components/base/command-menu/command-menu";
import { cx } from "@/utils/cx";
import { SECTIONS } from "./nav";

/** "Quick search ⌘K" pill that opens the command menu over every guide and component. */
export function SiteSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cx(
          "flex h-9 cursor-pointer items-center gap-2 rounded-default bg-surface-secondary ps-3 pe-1.5 text-body-3-regular text-text-tertiary outline-none transition-colors hover:bg-surface-secondary-hover dark:bg-surface-tertiary dark:hover:bg-surface-tertiary-hover focus-visible:ring-2 focus-visible:ring-focus-ring",
          className,
        )}
      >
        <RiSearchLine aria-hidden className="size-4 shrink-0 text-icon-secondary" />
        <span className="flex-1 text-start">Quick search</span>
        <kbd className="flex h-6 items-center rounded-small border border-border-subtle bg-surface-raised px-1.5 font-sans text-caption-1-medium text-text-secondary">⌘K</kbd>
      </button>
      <CommandMenu isOpen={open} onOpenChange={setOpen} placeholder="Search components and docs" aria-label="Search the docs">
        {SECTIONS.map((s) => (
          <AriaMenuSection key={s.id} id={s.id}>
            <AriaHeader className="px-2.5 pt-2 pb-1 text-caption-1-medium text-text-tertiary">{s.title}</AriaHeader>
            {s.items.map((i) => (
              <CommandItem key={i.id} id={i.id} href={i.href}>
                {i.title}
              </CommandItem>
            ))}
          </AriaMenuSection>
        ))}
      </CommandMenu>
    </>
  );
}
