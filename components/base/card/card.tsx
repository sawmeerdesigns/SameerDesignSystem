"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { Link as AriaLink, type LinkProps as AriaLinkProps } from "react-aria-components";

import { cx } from "@/utils/cx";

/**
 * Card shell (Figma "Card" family). Surface/Raised, Border/Subtle, Radius/Large, Shadow/White/1.
 *
 * `tone` is the "Variants by Tone" style (Alert Style=Card): the status surface, border and shadow family
 * replace the neutral ones. Pass `href` or `onPress` to make the whole card one link/press target
 * (Interactive Card); hover steps the border (and the neutral surface) without lifting the shadow,
 * focus shows the gold ring.
 */
export type CardTone = "neutral" | "info" | "success" | "warning" | "error";

const toneStyles: Record<CardTone, string> = {
  neutral: "bg-surface-raised border-border-subtle shadow-white-1",
  info: "bg-status-info-surface border-status-info-border shadow-info-1",
  success: "bg-status-success-surface border-status-success-border shadow-success-1",
  warning: "bg-status-warning-surface border-status-warning-border shadow-warning-1",
  error: "bg-status-error-surface border-status-error-border shadow-error-1",
};

const base = "relative flex flex-col gap-1 rounded-large border p-4 text-start";

type CommonProps = {
  tone?: CardTone;
  /** Figma Disabled state: whole card at 50% opacity, not interactive. */
  isDisabled?: boolean;
  className?: string;
  children?: ReactNode;
};

type StaticCardProps = CommonProps & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children"> & {
  href?: undefined;
  onPress?: undefined;
};

type PressableCardProps = CommonProps &
  Omit<AriaLinkProps, "className" | "children" | "isDisabled"> & {
    /** Accessible name for the whole card when its text alone is not enough. */
    "aria-label"?: string;
  };

export type CardProps = StaticCardProps | PressableCardProps;

export function Card(props: CardProps) {
  const { tone = "neutral", isDisabled, className, children } = props;
  const classes = cx(base, toneStyles[tone], isDisabled && "opacity-50", className);

  if (props.href !== undefined || props.onPress !== undefined) {
    const { tone: _t, isDisabled: _d, className: _c, children: _ch, ...linkProps } = props as PressableCardProps;
    return (
      <AriaLink
        {...linkProps}
        isDisabled={isDisabled}
        className={cx(
          classes,
          "cursor-pointer no-underline outline-none transition-colors duration-120 ease-standard motion-reduce:transition-none",
          "data-hovered:border-border-strong",
          tone === "neutral" && "data-hovered:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
          "data-focus-visible:border-border-focus data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary",
          "data-disabled:cursor-not-allowed",
          className,
        )}
      >
        {children}
      </AriaLink>
    );
  }

  const { tone: _t, isDisabled: _d, className: _c, children: _ch, href: _h, onPress: _p, ...divProps } = props as StaticCardProps;
  return (
    <div {...divProps} aria-disabled={isDisabled || undefined} className={classes}>
      {children}
    </div>
  );
}

/** Title row: label-1 title, optional trailing slot (menu, toggle, chevron). */
export function CardHeader({
  title,
  action,
  className,
  children,
}: {
  title?: ReactNode;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx("flex w-full items-start gap-1", className)}>
      {title !== undefined && <h3 className="min-w-0 flex-1 text-label-1-medium text-text-primary">{title}</h3>}
      {children}
      {action}
    </div>
  );
}

/**
 * Title + optional description as one proximity group (4px apart), so the card's larger gaps (12–16px) only
 * separate unrelated groups. `leading` (icon tile) and `action` (menu, chevron, tag) sit in the title row.
 */
export function CardText({
  title,
  description,
  leading,
  action,
  titleClassName,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  leading?: ReactNode;
  action?: ReactNode;
  /** Overrides the title style, e.g. a tone colour or a larger heading. */
  titleClassName?: string;
  className?: string;
}) {
  const heading = <h3 className={cx("min-w-0 flex-1 text-label-1-medium text-text-primary", titleClassName)}>{title}</h3>;
  return (
    <div className={cx("flex w-full min-w-0 flex-col gap-1", className)}>
      {leading || action ? (
        <div className="flex w-full items-center gap-2">
          {leading}
          {heading}
          {action}
        </div>
      ) : (
        heading
      )}
      {description && <p className="w-full text-body-2-regular text-text-secondary">{description}</p>}
    </div>
  );
}

export function CardBody({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={cx("w-full text-body-2-regular text-text-secondary", className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={cx("flex w-full flex-wrap items-center gap-2", className)}>{children}</div>;
}
