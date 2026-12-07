"use client";

import type { ReactNode } from "react";
import { Link as AriaLink, type LinkProps as AriaLinkProps } from "react-aria-components";
import { cx } from "@/utils/cx";
import { directionalIconClass } from "@/utils/directional-icon";
import type { IconComponent } from "./button";

/**
 * Figma: Buttons → Link (105:62). Text/Brand · Body-2 Regular · underline on hover,
 * optional trailing 16px icon (e.g. external link). Disabled → Text/Disabled.
 */
export interface LinkProps extends Omit<AriaLinkProps, "children" | "className"> {
  icon?: IconComponent;
  className?: string;
  children: ReactNode;
}

export function Link({ icon: Icon, className, children, ...props }: LinkProps) {
  return (
    <AriaLink
      {...props}
      className={cx(
        "inline-flex cursor-pointer items-center gap-1 rounded-small text-body-2-regular text-text-brand underline-offset-2",
        "outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
        "data-disabled:cursor-not-allowed data-disabled:text-text-disabled data-disabled:no-underline",
        className,
      )}
    >
      {children}
      {Icon && <Icon aria-hidden className={cx("size-4 shrink-0", directionalIconClass(Icon))} />}
    </AriaLink>
  );
}
