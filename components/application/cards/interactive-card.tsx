"use client";

import { RiArrowRightSLine, RiGroupLine } from "@remixicon/react";

import { Badge } from "@/components/base/badge/badge";
import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

type BadgeColor = "neutral" | "brand" | "success" | "warning" | "error" | "info";

/**
 * Interactive Card: the whole card is one link to a record (project, deal, document).
 * Hover lifts Shadow/White/1 to /2. Do not nest other interactive elements inside.
 */
export function InteractiveCard({
  title,
  description,
  memberCount,
  status,
  href,
  onPress,
  isDisabled,
  className,
}: {
  title: string;
  description: string;
  memberCount?: number;
  /** Status Tag: label + Badge colour. */
  status?: { label: string; color: BadgeColor };
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card href={href} onPress={onPress ?? (() => {})} isDisabled={isDisabled} className={cx("gap-3", className)}>
      <div className="flex w-full items-start gap-1">
        <h3 className="min-w-0 flex-1 text-label-1-medium text-text-primary">{title}</h3>
        <RiArrowRightSLine aria-hidden className="size-6 shrink-0 text-icon-tertiary rtl:-scale-x-100" />
      </div>
      <p className="text-body-2-regular text-text-secondary">{description}</p>
      {(memberCount !== undefined || status) && (
        <div className="flex w-full items-center justify-between gap-2">
          {memberCount !== undefined && (
            <span className="inline-flex items-center gap-1 text-label-2-medium text-text-secondary">
              <RiGroupLine aria-hidden className="size-4 text-icon-secondary" />
              {memberCount} {memberCount === 1 ? "member" : "members"}
            </span>
          )}
          {status && (
            <Badge color={status.color}>
              {status.label}
            </Badge>
          )}
        </div>
      )}
    </Card>
  );
}
