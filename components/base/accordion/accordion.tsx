"use client";

import { useContext, type MouseEvent, type ReactNode } from "react";
import {
  Button as AriaButton,
  Disclosure as AriaDisclosure,
  DisclosureGroup as AriaDisclosureGroup,
  DisclosurePanel as AriaDisclosurePanel,
  DisclosureStateContext,
  Heading as AriaHeading,
  type DisclosureGroupProps,
  type DisclosureProps,
} from "react-aria-components";
import { RiArrowDownSLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: Accordion (379:469) + Accordion Item (379:445).
 *   Item     square, 1px Border/Subtle bottom rule, fills parent width
 *   Header   ps 16 · pe 12 (optical: the chevron side) · py 16 · Body-1 Medium (16px) Text/Primary · expand_more 20px Icon/Secondary (Figma Icon/Primary)
 *            Text sizes raised from Figma's 12px to 16px so questions and answers read comfortably.
 *            (flipped when expanded, no rotation animation in V0.1)
 *   Content  px 16 · pb 16 · Body-1 Regular (16px) Text/Secondary · Expanded only
 *   Hover    Surface/Primary Hover on the whole item (header and open content), Pressed while the header is pressed
 *   Click    the header toggles; clicking the open content also collapses it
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
      className={cx(
        // Hover and press shade the whole item, header and open content together.
        "group/item w-full border-b border-border-subtle transition-colors duration-120 ease-standard motion-reduce:transition-none",
        "hover:bg-surface-primary-hover has-[[slot=trigger][data-pressed]]:bg-surface-primary-pressed data-disabled:bg-transparent",
        className,
      )}
    >
      <AriaHeading level={headingLevel} className="flex">
        <AriaButton
          slot="trigger"
          className={cx(
            "flex w-full cursor-pointer items-center justify-between gap-3 ps-4 pe-3 py-4 text-start outline-none",
            "text-body-1-medium text-text-primary",
            "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled",
            "focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
          )}
        >
          {title}
          <RiArrowDownSLine aria-hidden className="size-5 shrink-0 text-icon-secondary group-data-[disabled]/item:text-icon-disabled group-data-[expanded]/item:rotate-180" />
        </AriaButton>
      </AriaHeading>
      {/* Padding sits on an inner box: a collapsed panel stays in the DOM (hidden="until-found"), so padding on the panel itself would leave a gap. */}
      <AriaDisclosurePanel>
        <PanelBody>{children}</PanelBody>
      </AriaDisclosurePanel>
    </AriaDisclosure>
  );
}

/**
 * The open content also collapses the item on click, so the whole expanded item behaves as one control.
 * Clicks on links or controls inside it, and clicks that end a text selection, are left alone.
 * Keyboard users collapse from the header button, which stays the accessible toggle.
 */
function PanelBody({ children }: { children: ReactNode }) {
  const state = useContext(DisclosureStateContext);
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button, input, select, textarea, [role=button], [tabindex]")) return;
    if (window.getSelection()?.toString()) return;
    state?.collapse();
  };
  return (
    // Mouse shortcut only: the header button is the keyboard and screen-reader toggle.
    <div onClick={onClick} className="cursor-pointer px-4 pb-4 text-body-1-regular text-text-secondary">
      {children}
    </div>
  );
}
