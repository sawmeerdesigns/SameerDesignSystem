"use client";

import type { ComponentType, ReactNode } from "react";
import { Breadcrumb as AriaBreadcrumb, Breadcrumbs as AriaBreadcrumbs, Link as AriaLink } from "react-aria-components";
import { RiArrowRightSLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/**
 * Figma: Breadcrumbs (387:19) + Breadcrumb Item (386:464).
 *   Link item     Text/Brand · Body-2 Regular · optional leading/trailing icon (gap 6)
 *   Separator     expand_more rotated (chevron) · Icon/Secondary · 24px · gap 8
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
  className?: string;
}

export function BreadcrumbItem({ children, href, onPress, leadingIcon: Leading, trailingIcon: Trailing, className }: BreadcrumbItemProps) {
  return (
    <AriaBreadcrumb className="flex items-center gap-2">
      {({ isCurrent }) => (
        <>
          <AriaLink
            href={href}
            onPress={onPress}
            className={cx(
              "flex items-center gap-1.5 rounded-sm text-body-2-regular whitespace-nowrap outline-none",
              "focus-visible:ring-2 focus-visible:ring-focus-ring",
              isCurrent ? "text-text-primary" : "cursor-pointer text-text-brand hover:underline",
              className,
            )}
          >
            {Leading && <Leading className="size-6 shrink-0" aria-hidden />}
            {children}
            {Trailing && <Trailing className="size-6 shrink-0" aria-hidden />}
          </AriaLink>
          {!isCurrent && <RiArrowRightSLine className="size-6 shrink-0 text-icon-secondary rtl:rotate-180" aria-hidden />}
        </>
      )}
    </AriaBreadcrumb>
  );
}
