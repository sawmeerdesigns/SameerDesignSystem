"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type HTMLAttributes, type Ref } from "react";
import { RiUserFill } from "@remixicon/react";
import { cx, sortCx } from "@/utils/cx";
import { PRESENCE_LABELS, StatusDot, type Presence } from "@/components/base/status-dot/status-dot";

/**
 * Figma: Avatar (266:306). Content = Picture / Initials / Icon, Size = SM 24 · MD 32 · LG 40 · XL 48
 * (xs 20 is a code-only extra for dense rows). Circular; `shape="square"` (Radius/Default) is for company logos.
 * `presence` adds a status dot at the bottom-end, ringed in Surface/Primary, and appends it to the accessible name.
 * Container Surface/Secondary (Figma: Surface/Raised, which vanished on raised panels) · initials Text/Primary Manrope Medium · icon glyph Text/Primary.
 * Content resolves: `src` (falls back if it fails to load; shimmers on Surface/Secondary until loaded) → initials from `name` → person icon.
 */

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const styles = sortCx({
  base: "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-surface-secondary text-center text-text-primary",
  size: {
    xs: "size-5 text-caption-1-medium",
    sm: "size-6 text-label-3-medium",
    md: "size-8 text-label-2-medium",
    lg: "size-10 text-label-1-medium",
    xl: "size-12 text-label-1-medium",
  },
  // Figma glyph boxes: 14 / 19 / 24 / 29 in 24 / 32 / 40 / 48 containers.
  icon: { xs: "size-3", sm: "size-3.5", md: "size-5", lg: "size-6", xl: "size-7" },
  // Square avatars get a smaller radius at the small sizes so they stay square-looking.
  shape: { xs: "rounded-sm", sm: "rounded-small", md: "rounded-small", lg: "rounded-default", xl: "rounded-default" },
  dot: { xs: "sm", sm: "md", md: "md", lg: "lg", xl: "lg" },
} as const);

/** The 25 illustrated Avatar/Image styles from Figma (366:2): 01–10 photos, 11–25 gradients. */
export const AVATAR_IMAGES = Array.from({ length: 25 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return `/avatars/${n}.${i < 10 ? "png" : "svg"}`;
});

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Person or account name: used for initials and the accessible name. */
  name: string;
  src?: string;
  size?: AvatarSize;
  /** Hide from assistive tech when the name is already printed next to it. */
  decorative?: boolean;
  /** Presence dot at the bottom-end corner. */
  presence?: Presence;
  /** `square` for company and account logos. */
  shape?: "circle" | "square";
  ref?: Ref<HTMLSpanElement>;
}

export function Avatar({ name, src, size = "md", decorative = false, presence, shape = "circle", className, ref, ...props }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const showImage = src && failedSrc !== src;
  // Until the image decodes, the container shows its shimmer placeholder; the img is absolutely placed so nothing shifts.
  const loading = showImage && loadedSrc !== src;
  const initials = getInitials(name);

  const label = (name || "Unknown user") + (presence ? `, ${PRESENCE_LABELS[presence].toLowerCase()}` : "");

  const avatar = (
    <span
      ref={presence ? undefined : ref}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className={cx(styles.base, styles.size[size], shape === "square" ? styles.shape[size] : "rounded-full", loading && "skeleton-shimmer", !presence && className)}
      {...(presence ? {} : props)}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          // Cached images can finish before hydration attaches onLoad; `complete` catches those.
          ref={(img) => {
            if (img?.complete && img.naturalWidth > 0 && loadedSrc !== src) setLoadedSrc(src);
          }}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={cx("absolute inset-0 size-full object-cover transition-opacity duration-120 ease-standard motion-reduce:transition-none", loading && "opacity-0")}
        />
      ) : initials ? (
        <span aria-hidden>{initials}</span>
      ) : (
        <RiUserFill aria-hidden className={styles.icon[size]} />
      )}
    </span>
  );

  if (!presence) return avatar;
  return (
    <span ref={ref} className={cx("relative inline-flex shrink-0", className)} {...props}>
      {avatar}
      <StatusDot
        status={presence}
        size={styles.dot[size]}
        aria-hidden
        role={undefined}
        aria-label={undefined}
        className="absolute -end-0.5 -bottom-0.5 ring-2 ring-surface-primary"
      />
    </span>
  );
}
