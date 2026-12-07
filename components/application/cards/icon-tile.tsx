import type { RemixiconComponentType } from "@remixicon/react";

import { cx } from "@/utils/cx";

/** Icon Tile used across the card family: Surface/Icon square, Icon/Secondary glyph (Figma: Icon/Brand). */
export function IconTile({
  icon: Icon,
  size = "md",
  className,
}: {
  icon: RemixiconComponentType;
  /** md = 40px tile / 20px glyph (Action, With Icon); sm = 32px / 16px (Compact). */
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "flex shrink-0 items-center justify-center bg-surface-icon text-icon-secondary",
        size === "md" ? "size-10 rounded-default" : "size-8 rounded-small",
        className,
      )}
    >
      <Icon aria-hidden className={size === "md" ? "size-5" : "size-4"} />
    </span>
  );
}
