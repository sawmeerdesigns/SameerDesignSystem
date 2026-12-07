"use client";

import type { ComponentType, ReactNode } from "react";
import { Label, Radio, RadioGroup, Text, type RadioGroupProps, type RadioProps } from "react-aria-components";
import { RiCheckboxCircleFill, RiInformationLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { RadioIndicator } from "@/components/base/radio/radio";
import { FieldMessage, type FieldMessageProps } from "@/components/base/input/field";

/**
 * Figma: Radio Card (1236:2). A selectable card backed by a radio; the whole card is the target.
 *   Variant  Radio Right (settings list) · Radio Left (form field) · Selection Card (no radio, check on select)
 *   Layout   Horizontal — radio beside content, padding 20, gap 16 · Vertical — radio + help on top row, gap 12
 *   Card     Surface/Primary · Radius/Large · border by state: Default → Border/Default, Hover/Pressed →
 *            Border/Strong, Selected → Border/Selected (2px), Error → Border/Destructive, Disabled → layer opacity.
 *   Focus    2px Border/Focus ring OUTSIDE the card with a gap; the inner radio keeps its Enabled look.
 *   Content  Eyebrow Text/Secondary (sentence case in code; Figma sets it uppercase) · leading icon Icon/Primary · title Text/Primary ·
 *            description Text/Secondary · help icon Icon/Secondary.
 */

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export interface RadioCardProps extends Omit<RadioProps, "children" | "className"> {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  icon?: Icon;
  /** Extra explanation; shown as a help icon and read to screen readers as part of the description. */
  help?: string;
  variant?: "radio-end" | "radio-start" | "selection";
  layout?: "horizontal" | "vertical";
  className?: string;
}

export function RadioCard({ title, description, eyebrow, icon: Icon, help, variant = "radio-end", layout = "horizontal", className, ...props }: RadioCardProps) {
  const vertical = layout === "vertical";
  const control =
    variant === "selection" ? (
      <RiCheckboxCircleFill aria-hidden className="size-6 shrink-0 text-icon-brand opacity-0 transition-opacity duration-120 group-data-selected:opacity-100" />
    ) : (
      <RadioIndicator />
    );
  const helpIcon = help && <RiInformationLine aria-hidden className="size-5 shrink-0 text-icon-secondary" />;

  return (
    <Radio
      {...props}
      className={cx(
        "group relative flex cursor-pointer rounded-large border border-border-default bg-surface-primary text-start",
        "transition-[background-color,border-color] duration-120 ease-standard motion-reduce:transition-none",
        "outline-none data-hovered:border-border-strong data-hovered:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed",
        "data-selected:border-border-selected data-selected:ring-1 data-selected:ring-inset data-selected:ring-border-selected",
        "data-invalid:border-border-destructive data-invalid:ring-border-destructive",
        "data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        vertical ? "w-60 flex-col gap-3 p-4" : "w-full max-w-85 flex-row items-start gap-4 p-5",
        className,
      )}
    >
      {vertical ? (
        <div className={cx("flex items-start justify-between gap-3", variant === "radio-start" && "flex-row-reverse")}>
          {Icon ? <Icon aria-hidden className="size-6 shrink-0 text-icon-primary" /> : <span />}
          <div className="flex items-center gap-2">
            {variant === "radio-start" ? <>{control}{helpIcon}</> : <>{helpIcon}{control}</>}
          </div>
        </div>
      ) : (
        variant === "radio-start" && control
      )}
      <div className="flex min-w-0 flex-1 gap-3">
        {!vertical && Icon && <Icon aria-hidden className="size-6 shrink-0 text-icon-primary" />}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {eyebrow && <span className="text-label-3-medium text-text-secondary">{eyebrow}</span>}
          <span className="text-heading-4-semibold text-text-primary">{title}</span>
          {description && (
            <Text slot="description" className="text-body-3-regular text-text-secondary">
              {description}
            </Text>
          )}
          {help && <span className="sr-only">{help}</span>}
        </div>
      </div>
      {!vertical && (
        <div className="flex shrink-0 items-center gap-2">
          {helpIcon}
          {variant !== "radio-start" && control}
        </div>
      )}
    </Radio>
  );
}

export interface RadioCardGroupProps extends Omit<RadioGroupProps, "children" | "className">, Pick<FieldMessageProps, "hint" | "error"> {
  label?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Exactly one card selected per group; vertical cards sit side by side, horizontal cards stack. */
export function RadioCardGroup({ label, hint, error, isInvalid, orientation = "vertical", className, children, ...props }: RadioCardGroupProps) {
  return (
    <RadioGroup {...props} orientation={orientation} isInvalid={isInvalid || !!error} className={cx("flex flex-col gap-2", className)}>
      {label && <Label className="text-label-2-medium text-text-primary">{label}</Label>}
      <div className={cx("flex gap-3", orientation === "horizontal" ? "flex-row flex-wrap" : "flex-col")}>{children}</div>
      <FieldMessage hint={hint} error={error} />
    </RadioGroup>
  );
}
