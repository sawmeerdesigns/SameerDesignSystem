"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiMore2Line } from "@remixicon/react";

import { IconButton } from "@/components/base/buttons/icon-button";
import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

/**
 * Compact Card: one dense row — icon tile, title, meta line, overflow menu.
 * Tighter scale than the family: Radius/Default and MD (8px) padding. Meta does not wrap; keep it short.
 */
export function CompactCard({
  icon,
  title,
  meta,
  onMenuPress,
  isDisabled,
  className,
}: {
  icon: RemixiconComponentType;
  title: string;
  /** Up to two short meta values, joined with a middle dot. */
  meta: [string] | [string, string];
  onMenuPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card isDisabled={isDisabled} className={cx("flex-row items-center gap-2 rounded-default p-2", className)}>
      <IconTile icon={icon} size="sm" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="truncate text-label-1-medium text-text-primary">{title}</h3>
        <p className="truncate text-label-2-medium text-text-secondary">{meta.join(" · ")}</p>
      </div>
      {onMenuPress && (
        <IconButton icon={RiMore2Line} label={`More actions for ${title}`} variant="ghost" size="sm" onPress={onMenuPress} />
      )}
    </Card>
  );
}
