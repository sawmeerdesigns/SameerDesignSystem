"use client";

import { RiArrowLeftSLine, RiArrowRightSLine, RiRefreshLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Regenerate Response (Figma 1367:2). Default = 24px ghost icon button, refresh 16px Icon/Secondary
 * (hover Icon/Primary on Surface/Primary/Hover, pressed Surface/Primary/Pressed, focus Border/Focus ring).
 * Regenerating disables it (Icon/Disabled) and shows dots + Label-2 Medium "Regenerating…" (Text/Secondary), gap 4;
 * With versions = Version Switcher then the regenerate button.
 * Message Actions nests this in its With versions state.
 */
/** Figma binds Icon/* (not Text/*) on these icon buttons. */
const iconTone = "text-icon-secondary hover:text-icon-primary disabled:text-icon-disabled";

export interface RegenerateButtonProps {
  onPress?: () => void;
  isRegenerating?: boolean;
  isDisabled?: boolean;
  className?: string;
}

export function RegenerateButton({ onPress, isRegenerating = false, isDisabled, className }: RegenerateButtonProps) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)}>
      <IconButton icon={RiRefreshLine} label="Regenerate" size="sm" className={iconTone} onPress={onPress} isDisabled={isDisabled || isRegenerating} />
      {isRegenerating && (
        <span role="status" className="inline-flex items-center gap-1 text-label-2-medium text-text-secondary">
          <LoadingDots label={null} />
          Regenerating…
        </span>
      )}
    </span>
  );
}

/** Version Switcher (Figma 1289:37): ‹ 2 of 3 ›, gap 2, Label-3 Medium Text/Secondary. Previous is disabled on the first version, Next on the last. */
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
      <IconButton icon={RiArrowLeftSLine} label="Previous version" size="sm" className={iconTone} isDisabled={current <= 1} onPress={() => onChange(current - 1)} />
      <span aria-live="polite" className="text-center text-label-3-medium text-text-secondary tabular-nums">
        {current} of {total}
      </span>
      <IconButton icon={RiArrowRightSLine} label="Next version" size="sm" className={iconTone} isDisabled={current >= total} onPress={() => onChange(current + 1)} />
    </span>
  );
}
