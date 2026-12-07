"use client";

import type { ReactNode } from "react";
import { RiArrowDownSLine } from "@remixicon/react";
import { Button, Disclosure, DisclosurePanel, Heading } from "react-aria-components";

import { cx } from "@/utils/cx";

/**
 * Expandable Card: header + toggle that shows/hides a content block. Header and toggle stay visible
 * when collapsed. The toggle glyph (expand_more / expand_less) flips with `isExpanded`.
 */
export function ExpandableCard({
  title,
  children,
  defaultExpanded = true,
  isExpanded,
  onExpandedChange,
  isDisabled,
  className,
}: {
  title: string;
  children: ReactNode;
  defaultExpanded?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Disclosure
      defaultExpanded={defaultExpanded}
      isExpanded={isExpanded}
      onExpandedChange={onExpandedChange}
      isDisabled={isDisabled}
      className={cx(
        "group/expandable flex flex-col rounded-large border border-border-subtle bg-surface-raised shadow-white-1 data-disabled:opacity-50",
        className,
      )}
    >
      <Heading level={3} className="m-0">
        <Button
          slot="trigger"
          className={cx(
            "flex w-full cursor-pointer items-center gap-1 rounded-large p-4 text-start text-label-1-medium text-text-primary outline-none",
            "data-hovered:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed data-disabled:cursor-not-allowed",
            "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary",
          )}
        >
          <span className="min-w-0 flex-1">{title}</span>
          <RiArrowDownSLine
            aria-hidden
            className="size-6 shrink-0 text-icon-tertiary transition-transform duration-200 ease-standard group-data-expanded/expandable:rotate-180 motion-reduce:transition-none"
          />
        </Button>
      </Heading>
      <DisclosurePanel className="px-4 pb-4 text-body-2-regular text-text-secondary">{children}</DisclosurePanel>
    </Disclosure>
  );
}
