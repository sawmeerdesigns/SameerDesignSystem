"use client";

import { RiCheckLine } from "@remixicon/react";
import { Badge } from "@/components/base/badge/badge";
import { Button, type IconComponent } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

/**
 * Figma: Pricing Card (1548:6505). Breakpoint × State (Default/Hover/Focus/Pressed/Disabled) × Highlighted.
 * Surface/Raised, Radius/Large, padding 16, gap 12. Off: 1px Border/Subtle + Shadow/White/1, secondary CTA.
 * On (recommended): 2px Border/Focus + Shadow/Brand/2, "Most popular" warning tag, primary CTA.
 * Hover → Border/Strong; keyboard focus inside → Border/Focus; Disabled → whole card dimmed, CTA disabled.
 * Plan name Heading-3, description Body-2 secondary, price Heading-1 + Body-2 tertiary suffix,
 * features Body-2 secondary with an 18px Status/Success check. Mobile is the same card at full width.
 */

/** Figma "Most popular" Tag (895:154): Status/Warning fill, Radius/Small, padding 4, Label-2. */
export function PopularTag({ children }: { children: string }) {
  return (
    <Badge color="warning" emphasis="subtle" className="rounded-small px-1 py-1 text-label-2-medium">
      {children}
    </Badge>
  );
}

export interface PricingCardProps {
  name: string;
  description?: string;
  price: string;
  /** e.g. "/month". */
  period?: string;
  features: string[];
  icon: IconComponent;
  highlighted?: boolean;
  /** Tag text on highlighted cards. */
  highlightLabel?: string;
  ctaLabel?: string;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}

export function PricingCard({
  name,
  description,
  price,
  period = "/month",
  features,
  icon: Icon,
  highlighted = false,
  highlightLabel = "Most popular",
  ctaLabel = "Get started",
  onPress,
  isDisabled = false,
  className,
}: PricingCardProps) {
  return (
    <article
      aria-label={`${name} plan`}
      aria-disabled={isDisabled || undefined}
      className={cx(
        "flex w-full flex-col items-start gap-3 rounded-large bg-surface-raised p-4 transition-colors duration-120 ease-standard motion-reduce:transition-none md:w-80",
        highlighted
          ? "border-2 border-border-focus shadow-brand-2"
          : "border border-border-subtle shadow-white-1 hover:border-border-strong has-focus-visible:border-border-focus",
        isDisabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <div className="flex w-full items-start justify-between">
        <span className="flex size-10 items-center justify-center rounded-default bg-surface-icon text-icon-brand">
          <Icon aria-hidden className="size-5" />
        </span>
        {highlighted && (
          <PopularTag>{highlightLabel}</PopularTag>
        )}
      </div>
      <h3 className="text-heading-3-semibold text-text-primary">{name}</h3>
      {description && <p className="text-body-2-regular text-text-secondary">{description}</p>}
      <p className="flex items-baseline gap-0.5">
        <span className="text-heading-1-semibold text-text-primary">{price}</span>
        <span className="text-body-2-regular text-text-tertiary">{period}</span>
      </p>
      <ul className="flex w-full flex-col gap-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-1 text-body-2-regular text-text-secondary">
            <RiCheckLine aria-hidden className="size-4.5 shrink-0 text-icon-success" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        variant={highlighted ? "primary" : "secondary"}
        onPress={onPress}
        isDisabled={isDisabled}
        aria-label={`${ctaLabel}: ${name}`}
        className="w-full"
      >
        {ctaLabel}
      </Button>
    </article>
  );
}
