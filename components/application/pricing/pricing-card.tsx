"use client";

import { RiCheckLine } from "@remixicon/react";
import { Button, type IconComponent } from "@/components/base/buttons/button";
import { CardText } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/**
 * Figma: Pricing Card (1548:6505). Breakpoint × State (Default/Hover/Focus/Pressed/Disabled) × Highlighted.
 * Surface/Raised, Radius/Large, padding 16. Groups (name + description, price, features, CTA) sit 16px apart;
 * name and description 4px apart. Off: 1px Border/Subtle + Shadow/White/1, secondary CTA.
 * On (recommended): 2px Border/Focus + Shadow/Brand/2, a quiet "Recommended" label, primary CTA.
 * Hover → Border/Strong; keyboard focus inside → Border/Focus; Disabled → whole card dimmed, CTA disabled.
 * Plan name Heading-3, description Body-2 secondary, price Heading-1 + Body-2 tertiary suffix,
 * features Body-2 secondary with an 18px Icon/Secondary check. Mobile is the same card at full width.
 * Unslop deviations from Figma: the warning-fill "Most popular" tag is quiet Label-2 tertiary text reading
 * "Recommended"; the plan icon tile is optional (off in demos) with an Icon/Secondary glyph; checks are muted.
 */

/** Highlighted-plan label. Figma (895:154) draws a Status/Warning tag; here it is quiet text. */
export function PopularTag({ children }: { children: string }) {
  return <span className="shrink-0 text-label-2-medium text-text-tertiary">{children}</span>;
}

export interface PricingCardProps {
  name: string;
  description?: string;
  price: string;
  /** e.g. "/month". */
  period?: string;
  features: string[];
  /** Optional plan glyph in a neutral tile. */
  icon?: IconComponent;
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
  highlightLabel = "Recommended",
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
        "flex w-full flex-col items-start gap-4 rounded-large bg-surface-raised p-4 transition-colors duration-120 ease-standard motion-reduce:transition-none md:w-80",
        highlighted
          ? "border-2 border-border-focus shadow-brand-2"
          : "border border-border-subtle shadow-white-1 hover:border-border-strong has-focus-visible:border-border-focus",
        isDisabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      {Icon && (
        <span className="flex size-10 items-center justify-center rounded-default bg-surface-icon text-icon-secondary">
          <Icon aria-hidden className="size-5" />
        </span>
      )}
      <CardText
        title={name}
        titleClassName="text-heading-3-semibold"
        action={highlighted && <PopularTag>{highlightLabel}</PopularTag>}
        description={description}
      />
      <p className="flex items-baseline gap-0.5">
        <span className="text-heading-1-semibold text-text-primary tabular-nums">{price}</span>
        <span className="text-body-2-regular text-text-tertiary">{period}</span>
      </p>
      <ul className="flex w-full flex-col gap-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-1 text-body-2-regular text-text-secondary">
            <RiCheckLine aria-hidden className="size-4.5 shrink-0 text-icon-secondary" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        variant={highlighted ? "primary" : "secondary"}
        onPress={onPress}
        isDisabled={isDisabled}
        aria-label={`${ctaLabel}: ${name}`}
        className="mt-1 w-full"
      >
        {ctaLabel}
      </Button>
    </article>
  );
}
