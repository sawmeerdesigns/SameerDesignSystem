"use client";

import type { ReactNode } from "react";
import {
  Button as AriaButton,
  Disclosure as AriaDisclosure,
  DisclosureGroup as AriaDisclosureGroup,
  DisclosurePanel as AriaDisclosurePanel,
  Heading as AriaHeading,
  type DisclosureGroupProps,
  type DisclosureProps,
} from "react-aria-components";
import { RiArrowDownSLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: Accordion (379:469) + Accordion Item (379:445).
 *   Item     square, 1px Border/Subtle bottom rule, fills parent width
 *   Header   ps 12 · pe 8 (optical: the chevron side) · py 8 · Label-2 Medium Text/Primary · expand_more 20px Icon/Secondary (Figma Icon/Primary)
 *            (flipped when expanded, no rotation animation in V0.1)
 *   Content  px 12 · pb 8 · Body-3 Regular Text/Secondary · Expanded only
 * At most one item is expanded (React Aria DisclosureGroup default).
 */
export interface AccordionProps extends Omit<DisclosureGroupProps, "className" | "children"> {
  children: ReactNode;
  className?: string;
}

export function Accordion({ children, className, ...props }: AccordionProps) {
  return (
    <AriaDisclosureGroup {...props} className={cx("flex w-full flex-col", className)}>
      {children}
    </AriaDisclosureGroup>
  );
}

export interface AccordionItemProps extends Omit<DisclosureProps, "className" | "children"> {
  title: ReactNode;
  children: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export function AccordionItem({ title, children, headingLevel = 3, className, ...props }: AccordionItemProps) {
  return (
    <AriaDisclosure
      {...props}
      className={cx("group/item w-full border-b border-border-subtle", className)}
    >
      <AriaHeading level={headingLevel} className="flex">
        <AriaButton
          slot="trigger"
          className={cx(
            "flex w-full cursor-pointer items-center justify-between gap-2 ps-3 pe-2 py-2 text-start outline-none",
            "text-label-2-medium text-text-primary transition-colors duration-120 ease-standard motion-reduce:transition-none",
            "hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed",
            "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled",
            "focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
          )}
        >
          {title}
          <RiArrowDownSLine aria-hidden className="size-5 shrink-0 text-icon-secondary group-data-[disabled]/item:text-icon-disabled group-data-[expanded]/item:rotate-180" />
        </AriaButton>
      </AriaHeading>
      <AriaDisclosurePanel className="px-3 pb-2 text-body-3-regular text-text-secondary">{children}</AriaDisclosurePanel>
    </AriaDisclosure>
  );
}
