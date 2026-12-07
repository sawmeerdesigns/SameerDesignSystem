"use client";

import { useEffect, useState } from "react";
import {
  RiCheckLine,
  RiFileCopyLine,
  RiLinkM,
  RiMailLine,
  RiShareLine,
  RiChat1Line,
  RiStopFill,
  RiVolumeUpLine,
} from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Menu, MenuItem, MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { Spinner } from "@/components/base/spinner/spinner";
import { cx } from "@/utils/cx";
import { RegenerateButton, VersionSwitcher, type VersionSwitcherProps } from "./regenerate";

/**
 * Message Actions (Figma 1289:2). The row beneath a message.
 *   Assistant: timestamp · Copy · Regenerate · Share (menu: Copy link, Email, Slack) · Read aloud
 *   With versions: Version Switcher · Regenerate · timestamp
 *   User: Copy · timestamp (Copy revealed on hover / focus — put `group/message` on the message)
 * Copy flips to a success check for 2s. Read aloud: idle → loading spinner → playing (stop).
 * Hidden entirely while streaming (render nothing).
 */
export type ShareChannel = "link" | "email" | "slack";
export type ReadAloudState = "idle" | "loading" | "playing";

export interface MessageActionsProps {
  type?: "assistant" | "user";
  timestamp?: string;
  onCopy?: () => void;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
  versions?: Omit<VersionSwitcherProps, "className">;
  onShare?: (channel: ShareChannel) => void;
  readAloud?: ReadAloudState;
  onReadAloudChange?: (next: ReadAloudState) => void;
  /** Hide the buttons until the parent `group/message` is hovered or focused. Defaults on for user messages. */
  revealOnHover?: boolean;
  className?: string;
}

export function MessageActions({
  type = "assistant",
  timestamp,
  onCopy,
  onRegenerate,
  isRegenerating,
  versions,
  onShare,
  readAloud = "idle",
  onReadAloudChange,
  revealOnHover = type === "user",
  className,
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const reveal = revealOnHover && "opacity-0 transition-opacity duration-120 group-hover/message:opacity-100 focus-within:opacity-100 motion-reduce:transition-none";
  const time = timestamp && <span className="text-caption-1-medium text-text-tertiary">{timestamp}</span>;

  const copy = onCopy && (
    <IconButton
      icon={copied ? RiCheckLine : RiFileCopyLine}
      label={copied ? "Copied" : "Copy"}
      size="sm"
      className={cx(copied && "text-icon-success hover:text-icon-success")}
      onPress={() => {
        onCopy();
        setCopied(true);
      }}
    />
  );

  if (type === "user") {
    return (
      <div className={cx("flex items-center justify-end gap-1", className)}>
        <span className={cx("inline-flex", reveal, copied && "opacity-100")}>{copy}</span>
        {time}
      </div>
    );
  }

  if (versions) {
    return (
      <div className={cx("flex items-center gap-2", className)}>
        <VersionSwitcher {...versions} />
        {onRegenerate && <RegenerateButton onPress={onRegenerate} isRegenerating={isRegenerating} />}
        {time}
      </div>
    );
  }

  return (
    <div className={cx("flex items-center gap-2", className)}>
      {time}
      <span className={cx("inline-flex items-center gap-0.5", reveal)}>
        {copy}
        {onRegenerate && <RegenerateButton onPress={onRegenerate} isRegenerating={isRegenerating} />}
        {onShare && (
          <MenuTrigger>
            <IconButton icon={RiShareLine} label="Share" size="sm" className="data-pressed:bg-surface-secondary-pressed" />
            <MenuPopover>
              <Menu aria-label="Share" onAction={(key) => onShare(key as ShareChannel)} className="w-70">
                <MenuItem id="link" leadingIcon={RiLinkM}>
                  Copy link
                </MenuItem>
                <MenuItem id="email" leadingIcon={RiMailLine}>
                  Email
                </MenuItem>
                <MenuItem id="slack" leadingIcon={RiChat1Line}>
                  Slack
                </MenuItem>
              </Menu>
            </MenuPopover>
          </MenuTrigger>
        )}
        {onReadAloudChange &&
          (readAloud === "loading" ? (
            <span className="inline-flex size-6 items-center justify-center">
              <Spinner label="Preparing audio" />
            </span>
          ) : (
            <IconButton
              icon={readAloud === "playing" ? RiStopFill : RiVolumeUpLine}
              label={readAloud === "playing" ? "Stop reading aloud" : "Read aloud"}
              size="sm"
              className={cx(readAloud === "playing" && "bg-action-neutral text-icon-button-neutral hover:bg-action-neutral-hover hover:text-icon-button-neutral")}
              onPress={() => onReadAloudChange(readAloud === "playing" ? "idle" : "loading")}
            />
          ))}
      </span>
    </div>
  );
}
