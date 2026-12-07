"use client";

import { Button } from "react-aria-components";
import type { IconComponent } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

/**
 * Suggested Prompts (Figma 1340:2). Starter suggestions in the assistant empty state, before the first message.
 *   Chip — compact pill with a leading icon; wraps freely (use on mobile / tight space).
 *   Card — icon tile + prompt title + short hint; four across on desktop, three on mobile.
 * Pressing fires the prompt immediately, so there is no selected state. Keep to four starters.
 */
export interface SuggestedPrompt {
  id: string;
  icon: IconComponent;
  prompt: string;
  hint?: string;
}

export interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  variant?: "chip" | "card";
  onSelect: (prompt: SuggestedPrompt) => void;
  className?: string;
}

const interactive =
  "cursor-pointer outline-none transition-colors duration-120 ease-standard hover:bg-surface-secondary-hover data-pressed:bg-surface-secondary-pressed focus-visible:border-border-focus focus-visible:ring-1 focus-visible:ring-border-focus motion-reduce:transition-none";

export function SuggestedPrompts({ prompts, variant = "card", onSelect, className }: SuggestedPromptsProps) {
  return (
    <ul
      aria-label="Suggested prompts"
      className={cx(variant === "chip" ? "flex flex-wrap gap-2" : "grid grid-cols-3 gap-2 md:grid-cols-4", className)}
    >
      {prompts.map((p) => {
        const Icon = p.icon;
        return (
          <li key={p.id} className="flex">
            {variant === "chip" ? (
              <Button
                onPress={() => onSelect(p)}
                className={cx(
                  "inline-flex h-8 items-center gap-1.5 rounded-full border border-border-default bg-surface-secondary px-3 text-label-2-medium text-text-primary",
                  interactive,
                )}
              >
                <Icon aria-hidden className="size-4 shrink-0 text-icon-brand" />
                {p.prompt}
              </Button>
            ) : (
              <Button
                onPress={() => onSelect(p)}
                className={cx(
                  "flex w-full flex-col items-start gap-2 rounded-large border border-border-subtle bg-surface-secondary p-3 text-start shadow-white-1",
                  interactive,
                )}
              >
                <span className="flex size-6 items-center justify-center rounded-small bg-surface-icon">
                  <Icon aria-hidden className="size-4 text-icon-brand" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-body-2-medium text-text-primary">{p.prompt}</span>
                  {p.hint && <span className="text-caption-1-medium text-text-tertiary">{p.hint}</span>}
                </span>
              </Button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
