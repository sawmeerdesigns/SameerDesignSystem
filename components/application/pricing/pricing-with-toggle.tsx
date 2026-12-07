"use client";

import { useState } from "react";
import type { IconComponent } from "@/components/base/buttons/button";
import { BillingToggle, type BillingPeriod } from "@/components/application/pricing/billing-toggle";
import { PricingCard } from "@/components/application/pricing/pricing-card";
import { cx } from "@/utils/cx";

/**
 * Figma: Pricing with Toggle (1550:7581). Billing Toggle centred above the plan cards, gap 24;
 * cards side by side with gap 12 on desktop, stacked full width on mobile.
 */

export interface PricingPlan {
  id: string;
  name: string;
  description?: string;
  /** Optional plan glyph; off by default. */
  icon?: IconComponent;
  price: Record<BillingPeriod, string>;
  features: string[];
  highlighted?: boolean;
}

const PERIOD_SUFFIX: Record<BillingPeriod, string> = { monthly: "/month", yearly: "/year" };

export function PricingWithToggle({
  plans,
  defaultPeriod = "monthly",
  saveText,
  onSelectPlan,
  className,
}: {
  plans: PricingPlan[];
  defaultPeriod?: BillingPeriod;
  saveText?: string;
  onSelectPlan?: (planId: string, period: BillingPeriod) => void;
  className?: string;
}) {
  const [period, setPeriod] = useState<BillingPeriod>(defaultPeriod);
  return (
    <section aria-label="Pricing plans" className={cx("flex flex-col items-center gap-6", className)}>
      <BillingToggle value={period} onChange={setPeriod} saveText={saveText} />
      <div className="flex w-full flex-col gap-3 items-center lg:w-auto lg:flex-row lg:items-start">
        {plans.map((plan) => (
          <PricingCard
            key={plan.id}
            name={plan.name}
            description={plan.description}
            icon={plan.icon}
            price={plan.price[period]}
            period={PERIOD_SUFFIX[period]}
            features={plan.features}
            highlighted={plan.highlighted}
            onPress={() => onSelectPlan?.(plan.id, period)}
          />
        ))}
      </div>
    </section>
  );
}
