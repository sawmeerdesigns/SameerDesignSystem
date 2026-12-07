"use client";

import type { ReactNode } from "react";
import { Button, Disclosure, DisclosurePanel } from "react-aria-components";
import { RiArrowDownSLine, RiBrainLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { AgentThinking } from "./agent-thinking";

/**
 * Thinking / Processing (Figma 1357:2). Sits above the answer.
 *   Processing — live: Agent Thinking (dot grid, shimmering status line, elapsed timer — BoardUI pattern).
 *   Done       — collapses to "Thought for N seconds"; expands to the reasoning behind a subtle start rule.
 * Collapsed by default. No gradient once done.
 */
export interface ThinkingProps {
  isProcessing?: boolean;
  /** Live status line while processing, e.g. "Reading the SOC 2 report…". */
  status?: string;
  /** Seconds spent thinking, shown once done. */
  duration?: number;
  /** The reasoning, revealed when expanded. */
  children?: ReactNode;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  className?: string;
}

export function Thinking({
  isProcessing = false,
  status = "Thinking",
  duration,
  children,
  isExpanded,
  defaultExpanded,
  onExpandedChange,
  className,
}: ThinkingProps) {
  if (isProcessing) return <AgentThinking label={status} tone="ai" className={className} />;

  return (
    <Disclosure
      isExpanded={isExpanded}
      defaultExpanded={defaultExpanded}
      onExpandedChange={onExpandedChange}
      className={cx("group flex flex-col gap-2", className)}
    >
      <Button
        slot="trigger"
        className="inline-flex w-fit cursor-pointer items-center gap-1 rounded-small text-label-2-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <RiBrainLine aria-hidden className="size-4 text-icon-secondary" />
        {duration === undefined ? "Thought" : `Thought for ${duration} second${duration === 1 ? "" : "s"}`}
        <RiArrowDownSLine
          aria-hidden
          className="size-4 text-icon-secondary transition-transform duration-200 ease-standard group-data-expanded:rotate-180 motion-reduce:transition-none"
        />
      </Button>
      <DisclosurePanel className="border-s-2 border-border-default ps-3 text-body-2-regular text-text-secondary [&_p+p]:mt-1">
        {children}
      </DisclosurePanel>
    </Disclosure>
  );
}
