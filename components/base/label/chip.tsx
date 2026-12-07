"use client";

import type { ComponentType, ReactNode } from "react";
import { Button, ToggleButton } from "react-aria-components";
import { RiCheckLine, RiCloseLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: Label System → Chip (896:98). Interactive, Radius/Full.
 *   Assist     — action with leading icon (Button)
 *   Filter     — toggles on/off; Selected fills with the accent + check (ToggleButton)
 *   Input      — a user-entered value with ✕ remove (Button + remove)
 *   Suggestion — plain text suggestion (Button)
 * Surface/Primary + Border/Default · Text/Primary · Body-2 Regular (14). State drives the surface.
 */

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

const base = [
  "inline-flex h-7.5 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-border-default bg-surface-primary px-3 text-body-2-regular text-text-primary",
  "transition-colors duration-120 ease-standard motion-reduce:transition-none",
  "outline-none hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed",
  "focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary",
  "data-selected:border-border-selected data-selected:bg-surface-primary-selected",
  "disabled:cursor-not-allowed disabled:border-border-disabled disabled:bg-surface-disabled disabled:text-text-disabled disabled:[&_svg]:text-icon-disabled",
].join(" ");

interface CommonProps {
  icon?: Icon;
  isDisabled?: boolean;
  className?: string;
  children: ReactNode;
}

export type ChipProps =
  | (CommonProps & { type?: "assist" | "suggestion"; onPress?: () => void })
  | (CommonProps & { type: "filter"; isSelected?: boolean; defaultSelected?: boolean; onChange?: (isSelected: boolean) => void })
  | (CommonProps & { type: "input"; onRemove: () => void; leading?: ReactNode });

export function Chip(props: ChipProps) {
  const { icon: LeadingIcon, isDisabled, className, children } = props;
  const leadingIcon = LeadingIcon && <LeadingIcon aria-hidden className="size-4 shrink-0 text-icon-secondary" />;
  // Optical: the leading-icon side gets one step less padding.
  const lead = LeadingIcon && "ps-2.5";

  if (props.type === "filter") {
    return (
      <ToggleButton
        isSelected={props.isSelected}
        defaultSelected={props.defaultSelected}
        onChange={props.onChange}
        isDisabled={isDisabled}
        className={({ isSelected }) => cx(base, (isSelected || LeadingIcon) && "ps-2.5", className)}
      >
        {({ isSelected }) => (
          <>
            {isSelected ? <RiCheckLine aria-hidden className="size-4 shrink-0 text-icon-brand" /> : leadingIcon}
            {children}
          </>
        )}
      </ToggleButton>
    );
  }

  if (props.type === "input") {
    return (
      <span className={cx(base, "cursor-default pe-1 hover:bg-surface-primary", (props.leading || LeadingIcon) && "ps-2.5", isDisabled && "border-border-disabled bg-surface-disabled text-text-disabled", className)}>
        {props.leading ?? leadingIcon}
        {children}
        <Button
          aria-label={`Remove ${typeof children === "string" ? children : ""}`.trim()}
          onPress={props.onRemove}
          isDisabled={isDisabled}
          className="flex size-5 cursor-pointer items-center justify-center rounded-full text-icon-secondary outline-none hover:bg-surface-primary-hover hover:text-icon-primary data-pressed:bg-surface-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-icon-disabled"
        >
          <RiCloseLine aria-hidden className="size-4" />
        </Button>
      </span>
    );
  }

  return (
    <Button onPress={props.onPress} isDisabled={isDisabled} className={cx(base, lead, className)}>
      {leadingIcon}
      {children}
    </Button>
  );
}
