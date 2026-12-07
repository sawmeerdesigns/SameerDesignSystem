"use client";

import { useId, useState, type ReactNode } from "react";
import { Button } from "react-aria-components";
import { RiArrowDownSLine, RiErrorWarningLine } from "@remixicon/react";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";
import { MessageActions } from "./message-actions";

/**
 * User Message (Figma 1282:2). The person's turn: an end-aligned Surface/Secondary bubble, Radius/Large,
 * Body-1 text, max 80% of the column. Read-only context chips / attachments sit above the text.
 *   Hover / Long press — Copy appears in the meta row (Message Actions, User)
 *   Collapsed / Expanded — long text clamps with a fade and Show more / Show less
 *   Sending (dots) · Failed (Not sent. Send again) · Copied (check)
 */
export interface UserMessageProps {
  children: ReactNode;
  timestamp?: string;
  /** Read-only <ContextChip/>s. */
  context?: ReactNode;
  /** Read-only <Attachment/>s. */
  attachments?: ReactNode;
  status?: "sent" | "sending" | "failed";
  onRetry?: () => void;
  onCopy?: () => void;
  /** Clamp long messages behind Show more. */
  isCollapsible?: boolean;
  className?: string;
}

export function UserMessage({
  children,
  timestamp,
  context,
  attachments,
  status = "sent",
  onRetry,
  onCopy,
  isCollapsible = false,
  className,
}: UserMessageProps) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();
  const clamped = isCollapsible && !expanded;

  return (
    <article aria-label="Your message" className={cx("group/message flex w-full flex-col items-end gap-1", className)}>
      <div className="flex max-w-[80%] flex-col gap-2 rounded-large bg-surface-secondary px-4 py-3">
        {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
        {context && <div className="flex flex-wrap gap-1.5">{context}</div>}
        <div
          id={bodyId}
          className={cx(
            "text-body-1-regular whitespace-pre-wrap text-text-primary",
            clamped && "line-clamp-6 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]",
          )}
        >
          {children}
        </div>
        {isCollapsible && (
          <Button
            aria-expanded={expanded}
            aria-controls={bodyId}
            onPress={() => setExpanded(!expanded)}
            className="inline-flex w-fit cursor-pointer items-center gap-0.5 rounded-small text-label-2-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            {expanded ? "Show less" : "Show more"}
            <RiArrowDownSLine aria-hidden className={cx("size-4", expanded && "rotate-180")} />
          </Button>
        )}
      </div>

      {status === "sending" && (
        <p role="status" className="flex items-center gap-1 text-caption-1-medium text-text-tertiary">
          <LoadingDots label={null} className="w-5 gap-1" />
          Sending
        </p>
      )}
      {status === "failed" && (
        <p role="alert" className="flex items-center gap-1.5 text-caption-1-medium text-status-error-text">
          <RiErrorWarningLine aria-hidden className="size-3.5 text-status-error-icon" />
          Not sent.
          {onRetry && (
            <Button
              onPress={onRetry}
              className="cursor-pointer rounded-small text-caption-1-medium text-text-link outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              Send again
            </Button>
          )}
        </p>
      )}
      {status === "sent" && <MessageActions type="user" timestamp={timestamp} onCopy={onCopy} />}
    </article>
  );
}

/** @mention inside message text (Text/Brand). */
export function Mention({ children }: { children: ReactNode }) {
  return <span className="text-text-brand">@{children}</span>;
}

