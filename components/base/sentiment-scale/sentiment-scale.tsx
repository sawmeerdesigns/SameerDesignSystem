"use client";

import type { ReactNode } from "react";
import { Radio, RadioGroup, type RadioGroupProps } from "react-aria-components";
import {
  RiEmotionHappyLine,
  RiEmotionLaughLine,
  RiEmotionNormalLine,
  RiEmotionSadLine,
  RiEmotionUnhappyLine,
} from "@remixicon/react";
import { cx } from "@/utils/cx";
import { FieldLabel } from "@/components/base/input/field";

/**
 * Figma: Sentiment Scale (798:2). Five Sentiment Items, gap 8 (Material sentiment_* → Remix emotion icons).
 * Sentiment Item: 48×48 round target, 28px face.
 *   Default — Icon/Secondary
 *   Hover   — Surface/Primary/Hover circle + Icon/Primary
 *   Focus   — 2px Border/Focus ring (= focus-ring, inset) + Icon/Primary
 *   Active (selected) — 2px Action/Primary ring + Icon/Primary
 * Every option has a text name (never icon-only). Optional end captions (not in Figma) Label-3 Text/Secondary.
 * A single-choice radio group: arrow keys move between faces.
 */

const OPTIONS = [
  { value: "1", label: "Very dissatisfied", icon: RiEmotionUnhappyLine },
  { value: "2", label: "Dissatisfied", icon: RiEmotionSadLine },
  { value: "3", label: "Neutral", icon: RiEmotionNormalLine },
  { value: "4", label: "Satisfied", icon: RiEmotionHappyLine },
  { value: "5", label: "Very satisfied", icon: RiEmotionLaughLine },
] as const;

export type Sentiment = (typeof OPTIONS)[number]["value"];

export interface SentimentScaleProps extends Omit<RadioGroupProps, "className" | "children" | "orientation"> {
  label?: ReactNode;
  /** End captions under the first and last face. */
  minLabel?: string;
  maxLabel?: string;
  className?: string;
}

export function SentimentScale({ label, minLabel, maxLabel, className, ...props }: SentimentScaleProps) {
  return (
    <RadioGroup {...props} orientation="horizontal" className={cx("flex w-fit flex-col gap-2", className)}>
      {label && <FieldLabel className="mb-0">{label}</FieldLabel>}
      <div className="flex gap-2">
        {OPTIONS.map(({ value, label: name, icon: Icon }) => (
          <Radio
            key={value}
            value={value}
            aria-label={name}
            className={cx(
              "flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-transparent text-icon-secondary outline-none",
              "transition-colors duration-120 ease-standard motion-reduce:transition-none",
              "data-hovered:bg-surface-primary-hover data-hovered:text-icon-primary data-pressed:bg-surface-primary-pressed",
              "data-focus-visible:ring-2 data-focus-visible:ring-inset data-focus-visible:ring-focus-ring data-focus-visible:text-icon-primary",
              "data-selected:border-action-primary data-selected:text-icon-primary",
              "data-disabled:cursor-not-allowed data-disabled:bg-transparent data-disabled:text-icon-disabled",
            )}
          >
            <Icon aria-hidden className="size-7" />
          </Radio>
        ))}
      </div>
      {(minLabel || maxLabel) && (
        <div aria-hidden className="flex justify-between text-label-3-medium text-text-secondary">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </RadioGroup>
  );
}
