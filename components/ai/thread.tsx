"use client";

import type { ReactNode } from "react";
import { Button, Disclosure, DisclosurePanel } from "react-aria-components";
import { RiArrowDownSLine, RiGitBranchLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { VersionSwitcher } from "./regenerate";

/**
 * Thread (Figma 1387:2). Groups the alternate versions of a regenerated answer. Use only with > 1 version.
 * Header: branch icon + "N versions", Version Switcher, collapse toggle. Collapsed is a slim bar;
 * expanded reveals the active version behind a thin AI accent connector (no tinted surface).
 * The answer itself is the existing <AssistantMessage/> passed as children.
 */
export interface ThreadProps {
  /** 1-based active version. */
  current: number;
  total: number;
  onVersionChange: (version: number) => void;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  children: ReactNode;
  className?: string;
}

export function Thread({ current, total, onVersionChange, isExpanded, defaultExpanded, onExpandedChange, children, className }: ThreadProps) {
  return (
    <Disclosure
      isExpanded={isExpanded}
      defaultExpanded={defaultExpanded}
      onExpandedChange={onExpandedChange}
      className={cx("group flex w-full flex-col gap-2", className)}
    >
      <div className="flex h-8 items-center gap-2 rounded-default bg-surface-secondary ps-3 pe-1">
        <RiGitBranchLine aria-hidden className="size-4 text-icon-secondary" />
        <span className="flex-1 text-label-2-medium text-text-primary">{total} versions</span>
        <VersionSwitcher current={current} total={total} onChange={onVersionChange} />
        <Button
          slot="trigger"
          aria-label="Show version"
          className="flex size-6 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:bg-surface-secondary-hover hover:text-icon-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <RiArrowDownSLine
            aria-hidden
            className="size-4 transition-transform duration-200 ease-standard group-data-expanded:rotate-180 motion-reduce:transition-none"
          />
        </Button>
      </div>
      <DisclosurePanel className="border-s-2 border-ai-border">
        <div className="flex flex-col gap-2 ps-4 py-1">
          <p className="text-caption-1-medium text-text-tertiary tabular-nums">Version {current} · active</p>
          {children}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
