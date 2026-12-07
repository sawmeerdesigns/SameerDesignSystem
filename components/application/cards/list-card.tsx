"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-aria-components";

import { Avatar } from "@/components/base/avatar/avatar";
import { Card, CardHeader } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

export type ListRowItem = {
  id: string;
  title: string;
  description?: string;
  /** Right-aligned metadata, e.g. a relative timestamp. */
  meta?: string;
  /** Leading visual: a person (Avatar) or an icon tile. */
  avatar?: { name: string; src?: string };
  icon?: RemixiconComponentType;
};

/** List Row: leading visual, title + description, trailing meta. */
export function ListRow({ item }: { item: ListRowItem }) {
  return (
    <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
      {item.avatar ? (
        <Avatar name={item.avatar.name} src={item.avatar.src} size="sm" />
      ) : item.icon ? (
        <IconTile icon={item.icon} size="sm" />
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-label-1-medium text-text-primary">{item.title}</p>
        {item.description && <p className="truncate text-body-3-regular text-text-secondary">{item.description}</p>}
      </div>
      {item.meta && <span className="shrink-0 text-caption-1-medium text-text-tertiary">{item.meta}</span>}
    </li>
  );
}

/** List Card: a summary of several recent events built from List Row, with an optional "view all" link. */
export function ListCard({
  title,
  items,
  viewAllLabel = "View all",
  viewAllHref,
  className,
}: {
  title: string;
  items: ListRowItem[];
  viewAllLabel?: string;
  /** Shows the footer link when set. */
  viewAllHref?: string;
  className?: string;
}) {
  return (
    <Card className={cx("gap-3", className)}>
      <CardHeader title={title} />
      <ul className="flex w-full flex-col divide-y divide-border-subtle" aria-label={title}>
        {items.map((item) => (
          <ListRow key={item.id} item={item} />
        ))}
      </ul>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex w-fit items-center gap-1 rounded-small text-label-1-medium text-text-brand outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
        >
          {viewAllLabel}
          <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
        </Link>
      )}
    </Card>
  );
}
