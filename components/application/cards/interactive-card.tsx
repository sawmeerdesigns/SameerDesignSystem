"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowRightSLine, RiFileTextLine, RiGroupLine } from "@remixicon/react";

import { Card, CardText } from "@/components/base/card/card";
import { Tag, type TagColor } from "@/components/base/label/tag";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

/**
 * Figma: Card: Interactive (1511:1533). The whole card is one link to a record (project, deal, document).
 * Top: 40px icon tile + Label-1 title + 20px chevron (Icon/Tertiary). Body-2 description. Footer: members
 * (16px group icon + Label-3 Text/Tertiary) and a status Tag. Hover = Border/Strong + Surface/Raised/Hover,
 * Focus = Border/Focus ring, Pressed = Default. Do not nest other interactive elements inside.
 */
export function InteractiveCard({
  icon = RiFileTextLine,
  title,
  description,
  memberCount,
  status,
  href,
  onPress,
  isDisabled,
  className,
}: {
  icon?: RemixiconComponentType;
  title: string;
  description: string;
  memberCount?: number;
  /** Status Tag: label + Tag colour (Figma default: "In progress", info/blue). */
  status?: { label: string; color: TagColor };
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card href={href} onPress={onPress ?? (() => {})} isDisabled={isDisabled} className={cx("gap-4", className)}>
      <CardText
        leading={<IconTile icon={icon} />}
        title={title}
        action={<RiArrowRightSLine aria-hidden className="size-5 shrink-0 text-icon-tertiary rtl:-scale-x-100" />}
        description={description}
      />
      {(memberCount !== undefined || status) && (
        <div className="flex w-full items-center justify-between gap-2">
          {memberCount !== undefined && (
            <span className="inline-flex items-center gap-1 text-label-3-medium text-text-tertiary">
              <RiGroupLine aria-hidden className="size-3.5 shrink-0 text-icon-tertiary" />
              {memberCount} {memberCount === 1 ? "member" : "members"}
            </span>
          )}
          {status && (
            <Tag color={status.color} className="ms-auto">
              {status.label}
            </Tag>
          )}
        </div>
      )}
    </Card>
  );
}
