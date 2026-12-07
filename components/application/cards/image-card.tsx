"use client";

import { RiArrowRightLine, RiEyeLine, RiImageLine } from "@remixicon/react";

import { Card } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Card with Image (Figma 1512:31394): 160px media on top (Surface/Secondary + image glyph placeholder when no
 * `src`), then label-1 title, body-2 description and a footer with views count and a link cue.
 * Pass `href`/`onPress` to make the whole card the link (hover Border/Strong + Shadow/White/2, focus ring).
 */
export function ImageCard({
  src,
  alt = "",
  title,
  description,
  views,
  linkLabel,
  href,
  onPress,
  isDisabled,
  className,
}: {
  /** Omit to show the placeholder. */
  src?: string;
  /** Describe the image; leave "" only when it is purely decorative. */
  alt?: string;
  title: string;
  description?: string;
  /** Views text, e.g. "1.2k views". */
  views?: string;
  /** Link cue text, e.g. "Open report". */
  linkLabel?: string;
  href?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card href={href} onPress={onPress} isDisabled={isDisabled} className={cx("gap-3 overflow-hidden p-0", className)}>
      <div className="flex h-40 w-full items-center justify-center bg-surface-secondary">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- consumer-supplied URL, any host
          <img src={src} alt={alt} className="size-full object-cover" />
        ) : (
          <RiImageLine aria-hidden className="size-8 text-icon-tertiary" />
        )}
      </div>
      <div className="flex w-full flex-col gap-1 px-4 pt-0 pb-4">
        <h3 className="text-label-1-medium text-text-primary">{title}</h3>
        {description && <p className="text-body-2-regular text-text-secondary">{description}</p>}
        {(views || linkLabel) && (
          <div className="flex w-full items-center justify-between gap-2">
            {views ? (
              <span className="inline-flex items-center gap-0.5 text-label-3-medium text-text-tertiary tabular-nums">
                <RiEyeLine aria-hidden className="size-4 text-icon-tertiary" />
                {views}
              </span>
            ) : (
              <span />
            )}
            {linkLabel && (
              <span className="inline-flex items-center gap-0.5 text-label-2-medium text-text-link">
                {linkLabel}
                <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
