"use client";

import type { ComponentType, ReactNode } from "react";
import { Breadcrumb as AriaBreadcrumb, Breadcrumbs as AriaBreadcrumbs, Link as AriaLink } from "react-aria-components";
import { RiArrowRightSLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/**
 * Figma: Breadcrumbs (387:19) + Breadcrumb Item (386:464).
 *   Link item     Text/Secondary, hover Text/Primary + underline · Body-2 Regular · optional
 *                 leading/trailing icon 16 (gap 6)   (Figma: Text/Brand links, 24px icons)
 *   Separator     chevron · Icon/Tertiary · 16px · gap 8   (Figma: 24px Icon/Secondary)
 *   Current item  Text/Primary · plain, non-interactive (always the last crumb)
 *
 * Built on React Aria Breadcrumbs: the last item is automatically the current
 * page (aria-current="page", not a link). No truncation in V0.1; keep paths short.
 */
export interface BreadcrumbsProps {
  children: ReactNode;
  "aria-label"?: string;
  className?: string;
}

export function Breadcrumbs({ children, "aria-label": ariaLabel = "Breadcrumb", className }: BreadcrumbsProps) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <AriaBreadcrumbs className="flex flex-wrap items-center gap-2">{children}</AriaBreadcrumbs>
    </nav>
  );
}

export interface BreadcrumbItemProps {
  children: ReactNode;
  href?: string;
  onPress?: () => void;
  /** Hidden by default; use sparingly (e.g. a home icon on the first crumb). */
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  isDisabled?: boolean;
  className?: string;
}

export function BreadcrumbItem({ children, href, onPress, leadingIcon: Leading, trailingIcon: Trailing, isDisabled, className }: BreadcrumbItemProps) {
  return (
    <AriaBreadcrumb className="flex items-center gap-2">
      {({ isCurrent }) => (
        <>
          <AriaLink
            href={href}
            onPress={onPress}
            isDisabled={isDisabled}
            className={cx(
              "flex items-center gap-1.5 rounded-sm text-body-2-regular whitespace-nowrap outline-none",
              "focus-visible:ring-2 focus-visible:ring-focus-ring",
              isCurrent
                ? "text-text-primary"
                : isDisabled
                  ? "cursor-not-allowed text-text-disabled"
                  : "cursor-pointer text-text-secondary transition-colors hover:text-text-primary hover:underline",
              className,
            )}
          >
            {Leading && <Leading className="size-4 shrink-0" aria-hidden />}
            {children}
            {Trailing && <Trailing className="size-4 shrink-0" aria-hidden />}
          </AriaLink>
          {!isCurrent && <RiArrowRightSLine className="size-4 shrink-0 text-icon-tertiary rtl:rotate-180" aria-hidden />}
        </>
      )}
    </AriaBreadcrumb>
  );
}
