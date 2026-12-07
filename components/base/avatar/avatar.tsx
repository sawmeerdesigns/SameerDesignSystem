"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type HTMLAttributes, type Ref } from "react";
import { RiUserFill } from "@remixicon/react";
import { cx, sortCx } from "@/utils/cx";

/**
 * Figma: Avatar (266:306). Content = Picture / Initials / Icon, Size = SM 24 · MD 32 · LG 40 · XL 48
 * (xs 20 is a code-only extra for dense rows). Always circular.
 * Container Surface/Secondary (Figma: Surface/Raised, which vanished on raised panels) · initials Text/Primary Manrope Medium · icon glyph Text/Primary.
 * Content resolves: `src` (falls back if it fails to load) → initials from `name` → person icon.
 */

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const styles = sortCx({
  base: "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-surface-secondary text-center text-text-primary",
  size: {
    xs: "size-5 text-caption-1-medium",
    sm: "size-6 text-label-3-medium",
    md: "size-8 text-label-2-medium",
    lg: "size-10 text-label-1-medium",
    xl: "size-12 text-label-1-medium",
  },
  // Figma glyph boxes: 14 / 19 / 24 / 29 in 24 / 32 / 40 / 48 containers.
  icon: { xs: "size-3", sm: "size-3.5", md: "size-5", lg: "size-6", xl: "size-7" },
});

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
  ref?: Ref<HTMLSpanElement>;
}

export function Avatar({ name, src, size = "md", decorative = false, className, ref, ...props }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src && failedSrc !== src;
  const initials = getInitials(name);

  return (
    <span
      ref={ref}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name || "Unknown user"}
      aria-hidden={decorative || undefined}
      className={cx(styles.base, styles.size[size], className)}
      {...props}
    >
      {showImage ? (
        <img src={src} alt="" onError={() => setFailedSrc(src)} className="size-full object-cover" />
      ) : initials ? (
        <span aria-hidden>{initials}</span>
      ) : (
        <RiUserFill aria-hidden className={styles.icon[size]} />
      )}
    </span>
  );
}
