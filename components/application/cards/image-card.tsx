"use client";

import { RiArrowRightLine, RiEyeLine, RiImageLine } from "@remixicon/react";
import { useState } from "react";

import { Card, CardText } from "@/components/base/card/card";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";

/**
 * Card with Image (Figma 1512:31394): 160px media on top (Surface/Secondary + image glyph placeholder when no
 * `src`), then label-1 title, body-2 description and a footer with views count and a link cue.
 * Pass `href`/`onPress` to make the whole card the link (hover Border/Strong + Shadow/White/2, focus ring).
 * The media area pulses until the image has loaded; `isLoading` also swaps the text for skeleton lines.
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
  isLoading,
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
  /** Content still loading: skeleton media and text in the same layout. */
  isLoading?: boolean;
  className?: string;
}) {
  // Settled = loaded or failed; keyed by src so a new src pulses again.
  const [settledSrc, setSettledSrc] = useState<string>();
  const mediaPending = src !== undefined && settledSrc !== src;
  const settle = () => setSettledSrc(src);

  if (isLoading) {
    return (
      <Card aria-busy="true" className={cx("gap-3 overflow-hidden p-0", className)}>
        <span className="sr-only">Loading</span>
        <SkeletonBlock className="h-40 rounded-none" />
        <div className="flex w-full flex-col gap-3 px-4 pt-0 pb-4">
          <div className="flex flex-col gap-1">
            <SkeletonBlock className="my-1 h-3 w-2/3" />
            <SkeletonBlock className="my-1 h-3" />
          </div>
          <SkeletonBlock className="my-px h-3 w-20" />
        </div>
      </Card>
    );
  }

  return (
    <Card href={href} onPress={onPress} isDisabled={isDisabled} className={cx("gap-3 overflow-hidden p-0", className)}>
      <div
        aria-busy={mediaPending || undefined}
        className={cx("flex h-40 w-full items-center justify-center bg-surface-secondary", mediaPending && "motion-safe:animate-pulse")}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- consumer-supplied URL, any host
          <img
            key={src}
            src={src}
            alt={alt}
            // A cached image can finish before hydration attaches onLoad; catch it on mount.
            ref={(el) => {
              if (el?.complete && settledSrc !== src) settle();
            }}
            onLoad={settle}
            onError={settle}
            className={cx("size-full object-cover transition-opacity duration-200 motion-reduce:transition-none", mediaPending && "opacity-0")}
          />
        ) : (
          <RiImageLine aria-hidden className="size-8 text-icon-tertiary" />
        )}
      </div>
      <div className="flex w-full flex-col gap-3 px-4 pt-0 pb-4">
        <CardText title={title} description={description} />
        {(views || linkLabel) && (
          <div className="flex w-full items-center justify-between gap-2">
            {views ? (
              <span className="inline-flex items-center gap-1 text-label-3-medium text-text-tertiary">
                <RiEyeLine aria-hidden className="size-3.5 shrink-0 text-icon-tertiary" />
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
