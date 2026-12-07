"use client";

import type { ReactNode } from "react";
import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowDownSLine, RiBuildingLine, RiMailLine, RiPhoneLine } from "@remixicon/react";
import { Button, Disclosure, DisclosurePanel, Heading } from "react-aria-components";

import { cx } from "@/utils/cx";

/**
 * Figma: Card: Expandable (1524:4981). Header (Label-1 title + expand_less / expand_more toggle) stays
 * visible; the content block shows/hides. Card: Radius/Large, XL (16px) padding, LG (12px) gap, Shadow/White/1.
 * States apply to the whole card: Hover = Border/Strong, Focus = Border/Focus ring, Pressed = Default,
 * Disabled = 50% opacity. The header is the disclosure trigger.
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
        "group/expandable relative flex flex-col rounded-large border border-border-subtle bg-surface-raised p-4 shadow-white-1",
        "transition-[border-color] duration-120 ease-standard motion-reduce:transition-none",
        "has-[[data-hovered]]:border-border-strong data-disabled:opacity-50",
        "has-[[data-focus-visible]]:border-border-focus has-[[data-focus-visible]]:ring-2 has-[[data-focus-visible]]:ring-focus-ring has-[[data-focus-visible]]:ring-offset-2 has-[[data-focus-visible]]:ring-offset-surface-primary",
        className,
      )}
    >
      <Heading level={3} className="m-0">
        <Button
          slot="trigger"
          className={cx(
            // Stretched hit area: the whole card toggles, matching Figma's card-level states.
            "flex w-full cursor-pointer items-center justify-between gap-2 text-start text-label-1-medium text-text-primary outline-none",
            "after:absolute after:inset-0 after:rounded-large data-disabled:cursor-not-allowed",
            "group-data-expanded/expandable:after:bottom-auto group-data-expanded/expandable:after:h-14",
          )}
        >
          <span className="min-w-0 flex-1">{title}</span>
          <RiArrowDownSLine
            aria-hidden
            className="size-6 shrink-0 text-icon-tertiary transition-transform duration-200 ease-standard group-data-expanded/expandable:rotate-180 motion-reduce:transition-none"
          />
        </Button>
      </Heading>
      <DisclosurePanel className="text-body-2-regular text-text-secondary">
        <div className="pt-3">{children}</div>
      </DisclosurePanel>
    </Disclosure>
  );
}

/**
 * Figma Expandable Card content: 36px icon tile + Label-2 name, then Body-2 email / phone rows
 * with 16px Icon/Tertiary glyphs.
 */
export function ExpandableCardContact({
  name,
  email,
  phone,
  icon: Icon = RiBuildingLine,
}: {
  name: string;
  email?: string;
  phone?: string;
  icon?: RemixiconComponentType;
}) {
  const rows: [RemixiconComponentType, string, string | undefined][] = [
    [RiMailLine, "Email", email],
    [RiPhoneLine, "Phone", phone],
  ];
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-default bg-surface-icon text-icon-secondary">
          <Icon aria-hidden className="size-4.5" />
        </span>
        <p className="min-w-0 truncate text-label-2-medium text-text-primary">{name}</p>
      </div>
      <dl className="flex flex-col gap-1">
        {rows.map(
          ([RowIcon, label, value]) =>
            value && (
              <div key={label} className="flex items-center gap-0.5">
                <dt className="shrink-0">
                  <RowIcon aria-hidden className="size-4 text-icon-tertiary" />
                  <span className="sr-only">{label}</span>
                </dt>
                <dd className="m-0 min-w-0 truncate text-body-2-regular text-text-secondary">{value}</dd>
              </div>
            ),
        )}
      </dl>
    </div>
  );
}
