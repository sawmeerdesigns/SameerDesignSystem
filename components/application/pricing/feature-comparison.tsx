"use client";

import { Fragment } from "react";
import { RiCheckLine, RiSubtractLine } from "@remixicon/react";
import { PopularTag } from "@/components/application/pricing/pricing-card";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

/**
 * Figma: Feature Comparison (1551:8223). Surface/Raised table, 1px Border/Subtle, Radius/Large.
 * Header: plan name Label-1 (+ quiet "Recommended" text on the highlighted plan), price Heading-3 + Body-3 tertiary suffix, full-width CTA (primary on the
 * highlighted plan, secondary otherwise). Highlighted column: Surface/Icon header and 2px Border/Focus sides.
 * Rows: Border/Subtle top divider, feature label Body-2 secondary (180 wide), cells centred:
 * text Label-2 primary · included = Status/Success check · not included = Icon/Tertiary dash.
 * Scrolls horizontally on narrow screens instead of squashing columns.
 * Spacing (grouped): plan header = name + price as one group (4px), CTA apart (16px); features with a `group`
 * sit under a group heading row (Label-2 primary, 24px above it), rows are 12px tall-padded.
 */

export interface ComparisonPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  highlighted?: boolean;
  highlightLabel?: string;
  ctaLabel?: string;
}

export interface ComparisonFeature {
  label: string;
  /** Section heading the feature sits under (e.g. "Pipeline", "Security"); consecutive features share it. */
  group?: string;
  /** Keyed by plan id: text, or true / false for included / not included. */
  values: Record<string, string | boolean>;
}

function Value({ value }: { value: string | boolean | undefined }) {
  if (typeof value === "string") return <span className="text-label-2-medium text-text-primary tabular-nums">{value}</span>;
  return value ? (
    <>
      <RiCheckLine aria-hidden className="mx-auto size-4.5 text-icon-success" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <RiSubtractLine aria-hidden className="mx-auto size-4.5 text-icon-tertiary" />
      <span className="sr-only">Not included</span>
    </>
  );
}

export function FeatureComparison({
  plans,
  features,
  onSelectPlan,
  className,
}: {
  plans: ComparisonPlan[];
  features: ComparisonFeature[];
  onSelectPlan?: (planId: string) => void;
  className?: string;
}) {
  const highlightSides = (plan: ComparisonPlan) => plan.highlighted && "border-x-2 border-x-border-focus";

  return (
    <div className={cx("relative overflow-x-auto rounded-large border border-border-subtle bg-surface-raised", className)}>
      <table className="w-full min-w-max border-collapse">
        <caption className="sr-only">Plan feature comparison</caption>
        <thead>
          <tr>
            <td className="w-45" />
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={cx(
                  "w-44 px-4 pt-4 pb-5 text-start align-top font-normal",
                  plan.highlighted && "border-t-2 border-t-border-focus bg-surface-icon",
                  highlightSides(plan),
                )}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-1-medium text-text-primary">{plan.name}</span>
                      {plan.highlighted && <PopularTag>{plan.highlightLabel ?? "Recommended"}</PopularTag>}
                    </div>
                    <p className="flex items-baseline gap-0.5">
                      <span className="text-heading-3-semibold text-text-primary tabular-nums">{plan.price}</span>
                      <span className="text-body-3-regular text-text-tertiary">{plan.period ?? "/month"}</span>
                    </p>
                  </div>
                  <Button
                    variant={plan.highlighted ? "primary" : "secondary"}
                    onPress={() => onSelectPlan?.(plan.id)}
                    aria-label={`${plan.ctaLabel ?? "Get started"}: ${plan.name}`}
                    className="w-full"
                  >
                    {plan.ctaLabel ?? "Get started"}
                  </Button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, i) => {
            const startsGroup = feature.group && feature.group !== features[i - 1]?.group;
            return (
              <Fragment key={feature.label}>
                {startsGroup && (
                  <tr className="border-t border-border-subtle">
                    <th scope="rowgroup" className="px-4 pt-6 pb-2 text-start text-label-2-medium font-medium text-text-primary">
                      {feature.group}
                    </th>
                    {/* Empty cells keep the highlighted column's side borders continuous. */}
                    {plans.map((plan) => (
                      <td key={plan.id} className={cx(highlightSides(plan))} />
                    ))}
                  </tr>
                )}
                <tr className={cx(!startsGroup && "border-t border-border-subtle")}>
                  <th scope="row" className="py-3 ps-4 pe-2 text-start text-body-2-regular font-normal text-text-secondary">
                    {feature.label}
                  </th>
                  {plans.map((plan) => (
                    <td key={plan.id} className={cx("py-3 text-center", highlightSides(plan))}>
                      <Value value={feature.values[plan.id]} />
                    </td>
                  ))}
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
