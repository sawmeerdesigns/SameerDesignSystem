"use client";

import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RiArrowDownLine, RiCloseLine, RiEditBoxLine, RiHistoryLine, RiSparklingLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";

/**
 * Chat Container (Figma 1319:2). The assistant surface: fixed Chat Header, scrolling messages in a reading
 * column, docked Prompt Input. Contexts: full page (720 reading column, centred) · side panel (400) · mobile
 * (full bleed). Side panel can close to a 56 rail. Messages are a polite live log.
 * States are driven by what you pass: empty (children = greeting + <SuggestedPrompts/>), with conversation,
 * generating (composer shows Stop), scrolled up (`showJumpToLatest`).
 */
export type ChatContext = "full-page" | "side-panel" | "mobile";

export interface ChatContainerProps {
  context?: ChatContext;
  title?: string;
  /** Conversation title under the assistant name. */
  subtitle?: string;
  onOpenHistory?: () => void;
  onNewChat?: () => void;
  /** Side panel only: close to the rail. */
  onClose?: () => void;
  /** Side panel only: render the closed 56 rail. */
  isClosed?: boolean;
  onOpen?: () => void;
  /** Messages, date dividers, or the empty state. */
  children: ReactNode;
  /** The docked <PromptInput/>. */
  composer: ReactNode;
  showJumpToLatest?: boolean;
  onJumpToLatest?: () => void;
  className?: string;
}

export function ChatContainer({
  context = "full-page",
  title = "AI Assistant",
  subtitle,
  onOpenHistory,
  onNewChat,
  onClose,
  isClosed,
  onOpen,
  children,
  composer,
  showJumpToLatest,
  onJumpToLatest,
  className,
}: ChatContainerProps) {
  const reduce = useReducedMotion();

  if (context === "side-panel" && isClosed) {
    return (
      <aside aria-label={title} className={cx("flex h-full w-14 flex-col items-center border-s border-border-subtle bg-surface-secondary py-3", className)}>
        <Button
          aria-label={`Open ${title}`}
          onPress={onOpen}
          className="flex size-8 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none transition-colors duration-120 ease-standard hover:bg-surface-secondary-hover hover:text-icon-primary focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none"
        >
          <RiSparklingLine aria-hidden className="size-4" />
        </Button>
      </aside>
    );
  }

  const column = context === "full-page" ? "mx-auto w-full max-w-180" : "w-full";
  const gutter = context === "full-page" ? "px-6" : "px-4";

  return (
    <section
      aria-label={title}
      className={cx(
        "flex h-full min-h-0 flex-col overflow-hidden bg-surface-primary",
        context === "full-page" && "rounded-large border border-border-subtle",
        context === "side-panel" && "w-100 border-s border-border-subtle",
        className,
      )}
    >
      <header className={cx("flex h-14 shrink-0 items-center gap-3 border-b border-border-subtle", gutter)}>
        <span className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-label-1-medium text-text-primary">{title}</h2>
          {subtitle && <span className="truncate text-caption-1-medium text-text-tertiary">{subtitle}</span>}
        </span>
        <span className="flex items-center gap-1">
          {onOpenHistory && <IconButton icon={RiHistoryLine} label="Conversation history" size="sm" onPress={onOpenHistory} />}
          {onNewChat && <IconButton icon={RiEditBoxLine} label="New chat" size="sm" onPress={onNewChat} />}
          {context === "side-panel" && onClose && <IconButton icon={RiCloseLine} label={`Close ${title}`} size="sm" onPress={onClose} />}
        </span>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div role="log" aria-live="polite" className={cx("min-h-0 flex-1 overflow-y-auto py-4", gutter)}>
          <div className={cx("flex flex-col gap-4", column)}>{children}</div>
        </div>
        <AnimatePresence>
          {showJumpToLatest && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center"
            >
              <JumpToLatest onPress={onJumpToLatest} className="pointer-events-auto" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className={cx("shrink-0 border-t border-border-subtle pt-2 pb-3", gutter)}>
        <div className={column}>{composer}</div>
      </footer>
    </section>
  );
}

/** Jump To Latest (Figma 1319:85): inverse pill that scrolls back to the newest message. */
export function JumpToLatest({ onPress, isDisabled, className }: { onPress?: () => void; isDisabled?: boolean; className?: string }) {
  return (
    <Button
      onPress={onPress}
      isDisabled={isDisabled}
      className={cx(
        "group inline-flex h-6 cursor-pointer items-center gap-1 rounded-full bg-surface-inverse px-3 text-label-2-medium text-text-inverse shadow-ai-2 outline-none transition-colors duration-120 ease-standard hover:bg-action-neutral-hover data-pressed:bg-action-neutral-pressed focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary motion-reduce:transition-none",
        "disabled:cursor-not-allowed disabled:bg-action-neutral-disabled disabled:text-text-disabled",
        className,
      )}
    >
      <RiArrowDownLine aria-hidden className="size-3.5 text-icon-inverse group-disabled:text-icon-disabled" />
      Jump to latest
    </Button>
  );
}

/** Date Divider (Figma 1319:84): Border/Default rules either side of a Caption day label. */
export function DateDivider({ label, className }: { label: string; className?: string }) {
  return (
    <div role="separator" aria-label={label} className={cx("flex items-center gap-3", className)}>
      <span aria-hidden className="h-px flex-1 bg-border-default" />
      <span aria-hidden className="text-caption-1-medium text-text-tertiary">{label}</span>
      <span aria-hidden className="h-px flex-1 bg-border-default" />
    </div>
  );
}
