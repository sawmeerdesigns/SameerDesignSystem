"use client";

import { Button } from "react-aria-components";
import { RiArrowRightLine, RiCloseLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Follow-up Suggestions (Figma 1345:2). Next questions under the latest answer only.
 * "Suggested next" label over two to three rows: leading arrow (marks a follow-up, never a CRM icon),
 * the question, and an X that dismisses just that row. Pressing a row asks it as a new turn.
 * Row: 36 tall · Surface/Secondary · Border/Subtle · Radius/Default · hover/pressed tint · gold focus.
 */
export interface FollowUpSuggestion {
  id: string;
  question: string;
  isDisabled?: boolean;
}

export interface FollowUpSuggestionsProps {
  suggestions: FollowUpSuggestion[];
  onSelect: (suggestion: FollowUpSuggestion) => void;
  onDismiss?: (suggestion: FollowUpSuggestion) => void;
  className?: string;
}

export function FollowUpSuggestions({ suggestions, onSelect, onDismiss, className }: FollowUpSuggestionsProps) {
  if (!suggestions.length) return null;
  return (
    <section aria-label="Suggested next" className={cx("flex w-full flex-col gap-1.5", className)}>
      <p className="text-caption-1-medium text-text-secondary">
        Suggested next
      </p>
      <ul className="flex flex-col gap-1.5">
        {suggestions.map((s) => (
          <li
            key={s.id}
            className={cx(
              "flex h-9 items-center rounded-default border border-border-subtle bg-surface-secondary transition-colors duration-120 ease-standard motion-reduce:transition-none",
              s.isDisabled
                ? "border-border-disabled bg-surface-disabled"
                : "has-[>button:first-child:hover]:bg-surface-secondary-hover has-[>button:first-child[data-pressed]]:bg-surface-secondary-pressed",
              "has-[>button:first-child[data-focus-visible]]:border-border-focus has-[>button:first-child[data-focus-visible]]:ring-1 has-[>button:first-child[data-focus-visible]]:ring-border-focus",
            )}
          >
            <Button
              onPress={() => onSelect(s)}
              isDisabled={s.isDisabled}
              className="group flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 ps-3 text-start text-body-2-regular text-text-primary outline-none disabled:cursor-not-allowed disabled:text-text-disabled"
            >
              <RiArrowRightLine aria-hidden className="size-4 shrink-0 text-icon-secondary group-disabled:text-icon-disabled rtl:rotate-180" />
              <span className="truncate">{s.question}</span>
            </Button>
            {onDismiss && (
              <Button
                aria-label={`Dismiss “${s.question}”`}
                onPress={() => onDismiss(s)}
                isDisabled={s.isDisabled}
                className="me-1.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-tertiary outline-none hover:text-icon-primary focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled"
              >
                <RiCloseLine aria-hidden className="size-4" />
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
