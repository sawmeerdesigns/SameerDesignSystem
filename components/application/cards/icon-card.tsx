"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RiArrowRightLine } from "@remixicon/react";
import type { ReactNode } from "react";
import { Link } from "react-aria-components";

import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

const linkText = "inline-flex w-fit items-center gap-0.5 text-label-2-medium text-text-link";

/**
 * Card with Icon (Figma 1506:515): 40px Icon Tile + label-1 title + optional menu, body-2 description,
 * optional "View details →" link. With `href`/`onPress` and no `menu`, the whole card is the link
 * (hover Border/Strong, focus ring) and the link row is its visual cue. With a `menu`, the card stays static
 * and the link row becomes its own link, so no interactive element is nested in another.
 */
export function IconCard({
  icon,
  title,
  description,
  linkLabel,
  href,
  onPress,
  menu,
  isDisabled,
  className,
}: {
  icon: RemixiconComponentType;
  title: string;
  description?: string;
  /** Link row text, e.g. "View details". Shown when set. */
  linkLabel?: string;
  href?: string;
  onPress?: () => void;
  /** Trailing header slot, e.g. a Dropdown with a more_vert icon button. */
  menu?: ReactNode;
  isDisabled?: boolean;
  className?: string;
}) {
  const wholeCard = !menu;
  const arrow = <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />;
  return (
    <Card
      href={wholeCard ? href : undefined}
      onPress={wholeCard ? onPress : undefined}
      isDisabled={isDisabled}
      className={cx("gap-3", className)}
    >
      <div className="flex w-full items-center gap-2">
        <IconTile icon={icon} />
        <h3 className="min-w-0 flex-1 text-label-1-medium text-text-primary">{title}</h3>
        {menu}
      </div>
      {description && <p className="w-full text-body-2-regular text-text-secondary">{description}</p>}
      {linkLabel &&
        (wholeCard ? (
          <span className={linkText}>
            {linkLabel}
            {arrow}
          </span>
        ) : (
          <Link
            href={href}
            onPress={onPress}
            isDisabled={isDisabled}
            className={cx(
              linkText,
              "rounded-small no-underline outline-none data-hovered:underline data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
            )}
          >
            {linkLabel}
            {arrow}
          </Link>
        ))}
    </Card>
  );
}
