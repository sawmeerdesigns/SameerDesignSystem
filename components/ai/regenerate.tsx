"use client";

import { RiArrowLeftSLine, RiArrowRightSLine, RiRefreshLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Regenerate Response (Figma 1367:2). Default = regenerate icon button; Regenerating disables it and
 * shows dots + "Regenerating…"; once versions exist the Version Switcher sits alongside.
 * Message Actions nests this in its With versions state.
 */
export interface RegenerateButtonProps {
  onPress?: () => void;
  isRegenerating?: boolean;
  className?: string;
}

export function RegenerateButton({ onPress, isRegenerating = false, className }: RegenerateButtonProps) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)}>
      <IconButton icon={RiRefreshLine} label="Regenerate" size="sm" onPress={onPress} isDisabled={isRegenerating} />
      {isRegenerating && (
        <span role="status" className="inline-flex items-center gap-1 text-label-2-medium text-text-secondary">
          <LoadingDots label={null} className="w-5 gap-1" />
          Regenerating…
        </span>
      )}
    </span>
  );
}

/** Version Switcher (Figma 1289:37): ‹ 2 of 3 ›. Previous is disabled on the first version, Next on the last. */
export interface VersionSwitcherProps {
  /** 1-based. */
  current: number;
  total: number;
  onChange: (version: number) => void;
  className?: string;
}

export function VersionSwitcher({ current, total, onChange, className }: VersionSwitcherProps) {
  return (
    <span role="group" aria-label="Answer versions" className={cx("inline-flex items-center gap-0.5", className)}>
      <IconButton icon={RiArrowLeftSLine} label="Previous version" size="sm" isDisabled={current <= 1} onPress={() => onChange(current - 1)} />
      <span aria-live="polite" className="min-w-9 text-center text-caption-1-medium text-text-primary tabular-nums">
        {current} of {total}
      </span>
      <IconButton icon={RiArrowRightSLine} label="Next version" size="sm" isDisabled={current >= total} onPress={() => onChange(current + 1)} />
    </span>
  );
}
