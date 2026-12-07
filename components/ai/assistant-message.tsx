import type { ReactNode } from "react";
import { cx } from "@/utils/cx";
import { MessageActions, type MessageActionsProps } from "./message-actions";
import { ReasoningStatus } from "./reasoning-status";
import { AI_DISCLAIMER } from "./response-completion";
import { ResponseError, type ResponseErrorProps } from "./response-error";
import { ResponseInterruption } from "./response-interruption";
import { StreamingResponse } from "./streaming-response";

/**
 * Assistant Message (Figma 1296:2). The assistant's answer: no bubble, full reading column.
 * Status: complete · streaming · error · stopped · regenerating. `thinking` (a <Thinking/>) sits above the answer.
 * Answer content is composed from children: headings, paragraphs, lists, <InlineCode/>, <Citation/>,
 * <CodeBlock/>, <AnswerTable/>, <ActionCard/>, <SourceList/>. Message Actions + disclaimer show only when complete.
 */
export type AssistantMessageStatus = "complete" | "streaming" | "error" | "stopped" | "regenerating";

export interface AssistantMessageProps {
  status?: AssistantMessageStatus;
  children?: ReactNode;
  thinking?: ReactNode;
  /** Status line while streaming. */
  streamingStatus?: string;
  error?: ResponseErrorProps;
  onContinue?: () => void;
  onRegenerate?: () => void;
  actions?: MessageActionsProps;
  disclaimer?: ReactNode;
  className?: string;
}

const answerStyles = [
  "flex flex-col gap-3 text-body-1-regular text-text-primary",
  "[&_h3]:text-heading-3-semibold [&_h3]:text-text-primary [&_strong]:font-semibold",
  "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1 [&_ul]:ps-5 [&_ul_ul]:mt-1",
  "[&_ol]:list-decimal [&_ol]:ps-5",
].join(" ");

export function AssistantMessage({
  status = "complete",
  children,
  thinking,
  streamingStatus,
  error,
  onContinue,
  onRegenerate,
  actions,
  disclaimer = AI_DISCLAIMER,
  className,
}: AssistantMessageProps) {
  return (
    <article aria-label="Assistant message" aria-busy={status === "streaming" || status === "regenerating"} className={cx("group/message flex w-full flex-col gap-4", className)}>
      {thinking}
      {status === "streaming" && <StreamingResponse status={streamingStatus} showCursor={!!children}>{children}</StreamingResponse>}
      {status === "regenerating" && <ReasoningStatus>Regenerating…</ReasoningStatus>}
      {status === "error" && <ResponseError {...error} />}
      {status === "stopped" && (
        <ResponseInterruption onContinue={onContinue} onRegenerate={onRegenerate}>
          {children}
        </ResponseInterruption>
      )}
      {status === "complete" && (
        <>
          <div className={answerStyles}>{children}</div>
          <div className="flex flex-col gap-3">
            <MessageActions onRegenerate={onRegenerate} {...actions} />
            {disclaimer && <p className="text-caption-1-medium text-text-tertiary">{disclaimer}</p>}
          </div>
        </>
      )}
    </article>
  );
}
