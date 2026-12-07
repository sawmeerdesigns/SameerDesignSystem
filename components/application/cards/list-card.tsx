"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowRightSLine } from "@remixicon/react";
import { Fragment } from "react";
import { Link } from "react-aria-components";

import { Card } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";

/** Icon Circle tone. Default neutral; reserve the status tones for rows that report a status (Figma tints every row). */
export type ListRowTone = "success" | "info" | "warning" | "error" | "neutral";

const toneStyles: Record<ListRowTone, string> = {
  success: "bg-status-success-surface text-status-success-icon",
  info: "bg-status-info-surface text-status-info-icon",
  warning: "bg-status-warning-surface text-status-warning-icon",
  error: "bg-status-error-surface text-status-error-icon",
  neutral: "bg-surface-icon text-icon-secondary",
};

export type ListRowItem = {
  id: string;
  title: string;
  /** Meta parts (who, when), joined by dots. */
  meta?: string[];
  icon: RemixiconComponentType;
  tone?: ListRowTone;
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
};

/**
 * List Row (Figma 1515:2213): 36px Icon Circle, label-2 title, label-3 meta, trailing chevron.
 * Interactive when `href`/`onPress` is set: hover/pressed Surface/Secondary, focus ring, disabled 50%.
 */
export function ListRow({ item, inDisabledCard }: { item: ListRowItem; /** Card already fades to 50%; avoid double fading. */ inDisabledCard?: boolean }) {
  const { icon: Icon, tone = "neutral", meta = [] } = item;
  const interactive = item.href !== undefined || item.onPress !== undefined;
  const content = (
    <>
      <span className={cx("flex size-9 shrink-0 items-center justify-center rounded-full", toneStyles[tone])}>
        <Icon aria-hidden className="size-4.5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-label-2-medium text-text-primary">{item.title}</span>
        {meta.length > 0 && (
          <span className="flex min-w-0 items-center gap-1 text-label-3-medium text-text-tertiary">
            {meta.map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <span aria-hidden className="size-0.75 shrink-0 rounded-full bg-icon-tertiary" />}
                <span className="truncate">{part}</span>
              </Fragment>
            ))}
          </span>
        )}
      </span>
      {interactive && <RiArrowRightSLine aria-hidden className="size-4.5 shrink-0 text-icon-tertiary rtl:-scale-x-100" />}
    </>
  );
  const base = "flex w-full items-center gap-2 rounded-default p-0.5 sm:p-1";

  if (!interactive) return <div className={cx(base, item.isDisabled && !inDisabledCard && "opacity-50")}>{content}</div>;
  return (
    <Link
      href={item.href}
      onPress={item.onPress}
      isDisabled={item.isDisabled || inDisabledCard}
      className={cx(
        base,
        "cursor-pointer no-underline outline-none transition-colors duration-120 ease-standard motion-reduce:transition-none",
        "data-hovered:bg-surface-secondary data-pressed:bg-surface-secondary",
        "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
        "data-disabled:cursor-not-allowed",
        item.isDisabled && !inDisabledCard && "opacity-50",
      )}
    >
      {content}
    </Link>
  );
}

/** List Row placeholder: icon circle + title and meta lines, same geometry as ListRow. */
export function ListRowSkeleton() {
  return (
    <div aria-hidden className="flex w-full items-center gap-2 p-0.5 sm:p-1">
      <SkeletonBlock className="size-9 shrink-0 rounded-full" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <SkeletonBlock className="my-0.5 h-3 w-3/5" />
        <SkeletonBlock className="my-px h-3 w-2/5" />
      </span>
    </div>
  );
}

/** List Card (Figma 1516:2693): header (title + "View all" link) over a stack of List Rows. */
export function ListCard({
  title,
  items,
  viewAllLabel = "View all",
  viewAllHref,
  onViewAll,
  isDisabled,
  isLoading,
  loadingRows = 3,
  className,
}: {
  title: string;
  items: ListRowItem[];
  viewAllLabel?: string;
  /** Shows the header link when either is set. */
  viewAllHref?: string;
  onViewAll?: () => void;
  isDisabled?: boolean;
  /** Rows still loading: shows `loadingRows` row skeletons under the real header. */
  isLoading?: boolean;
  loadingRows?: number;
  className?: string;
}) {
  return (
    <Card isDisabled={isDisabled} aria-busy={isLoading || undefined} className={cx("gap-2", className)}>
      <div className="flex w-full items-center justify-between gap-1">
        <h3 className="min-w-0 truncate text-label-1-medium text-text-primary">{title}</h3>
        {(viewAllHref !== undefined || onViewAll) && (
          <Link
            href={viewAllHref}
            onPress={onViewAll}
            isDisabled={isDisabled}
            className="shrink-0 rounded-small text-label-2-medium text-text-link no-underline outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
          >
            {viewAllLabel}
          </Link>
        )}
      </div>
      <ul className="flex w-full flex-col gap-0.5" aria-label={title}>
        {isLoading
          ? Array.from({ length: loadingRows }, (_, i) => (
              <li key={i}>
                <ListRowSkeleton />
              </li>
            ))
          : items.map((item) => (
              <li key={item.id}>
                <ListRow item={item} inDisabledCard={isDisabled} />
              </li>
            ))}
      </ul>
    </Card>
  );
}
