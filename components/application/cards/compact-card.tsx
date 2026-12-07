"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiMore2Line } from "@remixicon/react";

import { IconButton } from "@/components/base/buttons/icon-button";
import { Card } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

/**
 * Figma: Card: Compact (1520:33951). One dense row: 32px icon tile, Label-2 title, Label-3 meta pair
 * separated by a 3px dot, more_vert menu. Radius/Default, MD (8px) padding and gap.
 * Pass `href` / `onPress` to make the row pressable: Hover = Border/Strong (shadow stays White/1),
 * Focus = Border/Focus ring, Pressed = Default. The menu sits outside the link so it is not nested.
 */
export function CompactCard({
  icon,
  title,
  meta,
  href,
  onPress,
  onMenuPress,
  isDisabled,
  isLoading,
  className,
}: {
  icon: RemixiconComponentType;
  title: string;
  /** Up to two short meta values (Figma metaLeft · metaRight). They do not wrap; keep them short. */
  meta: [string] | [string, string];
  href?: string;
  onPress?: () => void;
  onMenuPress?: () => void;
  isDisabled?: boolean;
  /** Row still loading: tile and two text lines in the same layout. */
  isLoading?: boolean;
  className?: string;
}) {
  const pressable = href !== undefined || onPress !== undefined;
  if (isLoading) {
    return (
      <Card aria-busy="true" className={cx("flex-row items-center gap-2 rounded-default p-2", className)}>
        <span className="sr-only">Loading</span>
        <SkeletonBlock className="size-8 shrink-0 rounded-small" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <SkeletonBlock className="my-0.5 h-3 w-1/2" />
          <SkeletonBlock className="my-px h-3 w-1/3" />
        </div>
      </Card>
    );
  }
  return (
    <div className={cx("relative", className)}>
      <Card
        {...(pressable ? { href, onPress } : {})}
        isDisabled={isDisabled}
        className={cx("w-full flex-row items-center gap-2 rounded-default p-2 data-hovered:shadow-white-1", onMenuPress && "pe-10")}
      >
        <IconTile icon={icon} size="sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 className="truncate text-label-2-medium text-text-primary">{title}</h3>
          <p className="flex min-w-0 items-center gap-1 text-label-3-medium whitespace-nowrap text-text-tertiary">
            <span className="truncate">{meta[0]}</span>
            {meta[1] && (
              <>
                <span aria-hidden className="size-0.75 shrink-0 rounded-full bg-icon-tertiary" />
                <span className="sr-only">, </span>
                <span className="truncate">{meta[1]}</span>
              </>
            )}
          </p>
        </div>
      </Card>
      {onMenuPress && (
        <IconButton
          icon={RiMore2Line}
          label={`More actions for ${title}`}
          variant="ghost"
          size="sm"
          isDisabled={isDisabled}
          onPress={onMenuPress}
          className="absolute end-2 top-1/2 -translate-y-1/2"
        />
      )}
    </div>
  );
}
