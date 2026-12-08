"use client";

import type { ReactNode } from "react";
import { Button, DropZone, TextArea, TextField, type DropItem, type FileDropItem } from "react-aria-components";
import {
  RiAddLine,
  RiAlertLine,
  RiArrowUpLine,
  RiAtLine,
  RiAttachment2,
  RiCameraLine,
  RiErrorWarningLine,
  RiMicLine,
  RiStopFill,
  RiUploadLine,
} from "@remixicon/react";
import { cx } from "@/utils/cx";
import { StopGenerationButton } from "./stop-generation";
import { VoiceIndicator } from "./voice-indicator";
import { ComposerRim } from "./composer-rim";

/**
 * Prompt Input (Figma 1275:3). The chat composer. Controlled: the parent owns value, files and state.
 *   Base       Default · Hover · Focus (Border/Focus) · Typing · Max height (scrolls) · Disabled
 *   Context    Context Chips and Attachments above the text (pass <ContextChip/> / <Attachment/>)
 *   Drag over  dashed Border/Focus drop target (files via onDropFiles)
 *   Voice      Listening (waveform + stop recording) · Transcribing (chip beside send)
 *   Responding Generating: Send becomes Stop (Esc also stops); a ComposerRim segment travels the border while busy
 *   Errors     send-failed (Try again) · too-large · offline · rate-limited (send disabled)
 * Wide composers (container ≥ 448) show attach / mention / camera; narrower ones (side panel, mobile) collapse them
 * into one + button. Container query, not viewport, so a side panel on desktop collapses too.
 * Enter sends, Shift + Enter adds a line.
 */
export type PromptInputError =
  | { type: "send-failed"; message?: string; onRetry?: () => void }
  | { type: "too-large"; message: string }
  | { type: "offline" | "rate-limited"; message?: string };

export interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  placeholder?: string;
  /** Context chips row (Editable <ContextChip/>s). */
  context?: ReactNode;
  /** Attachments row (Editable <Attachment/>s). */
  attachments?: ReactNode;
  isGenerating?: boolean;
  onStop?: () => void;
  isDisabled?: boolean;
  voice?: "listening" | "transcribing";
  voiceElapsed?: string;
  onMicPress?: () => void;
  onStopRecording?: () => void;
  onAttach?: () => void;
  onMention?: () => void;
  onCamera?: () => void;
  onDropFiles?: (files: File[]) => void;
  error?: PromptInputError;
  /** Helper line under the field; defaults per state. Pass null to hide. */
  hint?: ReactNode;
  className?: string;
}

const toolClass =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none transition-colors duration-120 ease-standard hover:bg-surface-secondary-hover hover:text-icon-primary data-pressed:bg-surface-secondary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-icon-disabled disabled:hover:bg-transparent motion-reduce:transition-none";

const errorCopy = {
  "send-failed": "Message not sent",
  offline: "You are offline. Sending is paused until you reconnect.",
  "rate-limited": "You have reached the message limit. Try again in 2 minutes.",
} as const;

export function PromptInput({
  value,
  onChange,
  onSubmit,
  placeholder = "Ask about a deal, contact, or your pipeline",
  context,
  attachments,
  isGenerating = false,
  onStop,
  isDisabled = false,
  voice,
  voiceElapsed,
  onMicPress,
  onStopRecording,
  onAttach,
  onMention,
  onCamera,
  onDropFiles,
  error,
  hint,
  className,
}: PromptInputProps) {
  const blocked = isDisabled || error?.type === "offline" || error?.type === "rate-limited" || error?.type === "too-large";
  const canSend = !blocked && !isGenerating && value.trim().length > 0;
  const send = () => canSend && onSubmit(value);
  const defaultHint = isGenerating ? "Press Esc to stop the answer" : "Press Enter to send, Shift + Enter for a new line";
  const helper = hint === undefined ? (isDisabled || error ? null : defaultHint) : hint;

  const errorLine = error && (
    <div role="alert" className="flex items-start justify-between gap-3 px-1">
      <p
        className={cx(
          "flex items-start gap-1 text-label-2-medium",
          error.type === "offline" || error.type === "rate-limited" ? "text-status-warning-text" : "text-status-error-text",
        )}
      >
        {error.type === "offline" || error.type === "rate-limited" ? (
          <RiAlertLine aria-hidden className="mt-px size-3.5 shrink-0 text-status-warning-icon" />
        ) : (
          <RiErrorWarningLine aria-hidden className="mt-px size-3.5 shrink-0 text-status-error-icon" />
        )}
        {error.message ?? (error.type !== "too-large" ? errorCopy[error.type] : null)}
      </p>
      {error.type === "send-failed" && error.onRetry && (
        <Button
          onPress={error.onRetry}
          className="shrink-0 cursor-pointer rounded-small text-label-2-medium text-text-link underline underline-offset-2 outline-none hover:text-text-brand focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          Try again
        </Button>
      )}
    </div>
  );

  return (
    <div className={cx("flex w-full flex-col gap-2", className)}>
      <DropZone
        isDisabled={isDisabled || !onDropFiles}
        onDrop={async (e) => {
          const files = await Promise.all(
            e.items.filter((i: DropItem): i is FileDropItem => i.kind === "file").map((i) => i.getFile()),
          );
          if (files.length) onDropFiles?.(files);
        }}
        className={({ isDropTarget }) =>
          cx(
            "group/composer @container relative flex flex-col gap-2 rounded-large border bg-surface-raised p-3 transition-colors duration-120 ease-standard motion-reduce:transition-none",
            "border-border-default hover:border-border-strong focus-within:border-border-focus focus-within:hover:border-border-focus",
            isDisabled && "border-border-disabled bg-surface-disabled hover:border-border-disabled",
            isDropTarget && "border-dashed border-border-focus",
          )
        }
      >
        {({ isDropTarget }) =>
          isDropTarget ? (
            <div className="flex min-h-32 flex-col items-center justify-center gap-1 text-center">
              <RiUploadLine aria-hidden className="size-5 text-icon-secondary" />
              <p className="text-label-1-medium text-text-primary">Drop files to attach</p>
              <p className="text-caption-1-medium text-text-tertiary">Documents, images and spreadsheets up to 25 MB</p>
            </div>
          ) : (
            <>
              {(context || attachments) && (
                <div className="flex flex-col gap-2 px-1 pt-1">
                  {context && <div className="flex flex-wrap gap-1.5">{context}</div>}
                  {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
                </div>
              )}
              <div className="flex items-end gap-2">
                <div className="hidden items-center gap-0.5 @md:flex">
                  <Button aria-label="Attach files" onPress={onAttach} isDisabled={isDisabled} className={toolClass}>
                    <RiAttachment2 aria-hidden className="size-5" />
                  </Button>
                  <Button aria-label="Mention a record" onPress={onMention} isDisabled={isDisabled} className={toolClass}>
                    <RiAtLine aria-hidden className="size-5" />
                  </Button>
                  <Button aria-label="Add a photo" onPress={onCamera} isDisabled={isDisabled} className={toolClass}>
                    <RiCameraLine aria-hidden className="size-5" />
                  </Button>
                </div>
                <Button aria-label="Add attachment" onPress={onAttach} isDisabled={isDisabled} className={cx(toolClass, "@md:hidden")}>
                  <RiAddLine aria-hidden className="size-5" />
                </Button>

                {voice === "listening" ? (
                  <VoiceIndicator status="listening" elapsed={voiceElapsed} className="min-w-0 flex-1 px-2" />
                ) : (
                  <TextField aria-label="Message" value={value} onChange={onChange} isDisabled={isDisabled} className="grid min-w-0 flex-1">
                    {/* Sizes the field to its text, or to the placeholder when empty, in every browser (Safari has no field-sizing). */}
                    <span aria-hidden className="invisible max-h-40 overflow-hidden py-1.5 text-body-1-regular break-words whitespace-pre-wrap [grid-area:1/1]">
                      {(value || (isDisabled ? "Assistant is unavailable right now" : placeholder)) + "\u200b"}
                    </span>
                    <TextArea
                      rows={1}
                      placeholder={isDisabled ? "Assistant is unavailable right now" : placeholder}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          send();
                        } else if (e.key === "Escape" && isGenerating) {
                          onStop?.();
                        }
                      }}
                      className="h-full min-h-9 w-full resize-none overflow-y-auto bg-transparent py-1.5 text-body-1-regular text-text-primary outline-none [grid-area:1/1] placeholder:text-text-tertiary disabled:cursor-not-allowed disabled:text-text-disabled disabled:placeholder:text-text-disabled"
                    />
                  </TextField>
                )}

                {voice === "transcribing" && <VoiceIndicator status="transcribing" className="mb-1.5" />}
                {voice !== "listening" && (
                  <Button aria-label="Dictate" onPress={onMicPress} isDisabled={isDisabled || isGenerating} className={toolClass}>
                    <RiMicLine aria-hidden className="size-5" />
                  </Button>
                )}

                {isGenerating ? (
                  <StopGenerationButton iconOnly onPress={onStop} />
                ) : voice === "listening" ? (
                  <Button
                    aria-label="Stop recording"
                    onPress={onStopRecording}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-default bg-action-primary text-icon-button-primary outline-none hover:bg-action-primary-hover data-pressed:bg-action-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
                  >
                    <RiStopFill aria-hidden className="size-4" />
                  </Button>
                ) : (
                  <Button
                    aria-label="Send message"
                    onPress={send}
                    isDisabled={!canSend}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-default bg-action-primary text-icon-button-primary outline-none transition-colors duration-120 ease-standard hover:bg-action-primary-hover data-pressed:bg-action-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised disabled:cursor-not-allowed disabled:bg-action-primary-disabled disabled:text-icon-disabled motion-reduce:transition-none"
                  >
                    <RiArrowUpLine aria-hidden className="size-5" />
                  </Button>
                )}
              </div>
              <ComposerRim active={isGenerating} radius={12} />
            </>
          )
        }
      </DropZone>
      {errorLine}
      {helper && <p className="text-body-3-regular text-text-tertiary">{helper}</p>}
    </div>
  );
}
