"use client";

import type { RemixiconComponentType } from "@remixicon/react";
import { RadioCard, RadioCardGroup, type RadioCardGroupProps } from "@/components/base/radio-card/radio-card";

export type SelectionOption = {
  value: string;
  title: string;
  description?: string;
  icon?: RemixiconComponentType;
  isDisabled?: boolean;
};

/**
 * Selection Card: per the Usage guide it is not a separate component but the Radio Card "Selection" variant.
 * This is a data-driven convenience wrapper over RadioCardGroup + RadioCard variant="selection".
 */
export function SelectionCardGroup({
  options,
  orientation = "horizontal",
  ...props
}: Omit<RadioCardGroupProps, "children"> & { options: SelectionOption[] }) {
  return (
    <RadioCardGroup orientation={orientation} {...props}>
      {options.map(({ value, ...option }) => (
        <RadioCard key={value} value={value} variant="selection" layout="vertical" {...option} />
      ))}
    </RadioCardGroup>
  );
}
