"use client";

import type { ReactNode } from "react";
import { Button as AriaButton, DropZone, FileTrigger, type DropItem } from "react-aria-components";
import { RiCheckboxCircleLine, RiCloseLine, RiDeleteBinLine, RiErrorWarningLine, RiFileTextLine, RiUploadLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: File Upload Dropzone (797:2). 360×160 target · dashed Border/Default · Surface/Primary · Radius/Large · p 24 · gap 8,
 * centred: upload icon (32, Icon/Primary, optional) · heading Text/Primary 16 · subheading Text/Secondary 14.
 *   Hover    → Surface/Primary/Hover + Border/Strong
 *   Dragging → Surface/Primary/Hover + Border/Focus
 *   Disabled → 40% opacity
 *   Error    → Status/Error/Border (+ a message below, so the error is not colour-only)
 * Figma sets the copy in Inter 16/14; code uses Label-1 Medium heading + Body-2 hint, grouped 2px apart.
 * The whole zone is a FileTrigger button, so keyboard and screen-reader users can browse for files.
 */
export interface FileUploadProps {
  onFiles: (files: File[]) => void;
  /** MIME types / extensions, e.g. ["image/png", ".pdf"]. */
  acceptedFileTypes?: string[];
  allowsMultiple?: boolean;
  /** @default "Drag and drop files here" */
  heading?: ReactNode;
  /** Subheading. @default "or click to browse" */
  hint?: ReactNode;
  showIcon?: boolean;
  error?: ReactNode;
  isDisabled?: boolean;
  className?: string;
}

async function toFiles(items: DropItem[]) {
  const files = items.filter((i) => i.kind === "file");
  return Promise.all(files.map((f) => f.getFile()));
}

export function FileUpload({
  onFiles,
  acceptedFileTypes,
  allowsMultiple = true,
  heading = "Drag and drop files here",
  hint = "or click to browse",
  showIcon = true,
  error,
  isDisabled,
  className,
}: FileUploadProps) {
  return (
    <div className={cx("flex w-full flex-col gap-1.5", className)}>
      <DropZone
        isDisabled={isDisabled}
        getDropOperation={(types) =>
          !acceptedFileTypes || acceptedFileTypes.some((t) => types.has(t)) ? "copy" : "cancel"
        }
        onDrop={async (e) => {
          const files = await toFiles(e.items);
          onFiles(allowsMultiple ? files : files.slice(0, 1));
        }}
        className={cx(
          "flex min-h-40 w-full rounded-large border border-dashed border-border-default bg-surface-primary outline-none",
          "transition-colors duration-120 ease-standard motion-reduce:transition-none",
          "data-hovered:border-border-strong data-hovered:bg-surface-primary-hover",
          "data-drop-target:border-border-focus data-drop-target:bg-surface-primary-hover",
          "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary",
          "data-disabled:cursor-not-allowed data-disabled:border-border-disabled data-disabled:bg-surface-disabled data-disabled:[&_span]:text-text-disabled data-disabled:[&_svg]:text-icon-disabled",
          error && "border-status-error-border data-hovered:border-status-error-border",
        )}
      >
        <FileTrigger
          acceptedFileTypes={acceptedFileTypes}
          allowsMultiple={allowsMultiple}
          onSelect={(list) => list && onFiles(Array.from(list))}
        >
          <AriaButton
            isDisabled={isDisabled}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-large p-6 text-center outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed"
          >
            {showIcon && <RiUploadLine aria-hidden className="size-8 text-icon-primary" />}
            <span className="flex flex-col items-center gap-0.5">
              <span className="text-label-1-medium text-text-primary">{heading}</span>
              {hint && <span className="text-body-2-regular text-text-secondary">{hint}</span>}
            </span>
          </AriaButton>
        </FileTrigger>
      </DropZone>
      {error && (
        <p role="alert" className="text-label-3-medium text-text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * A file row under the dropzone: name, size, and its upload state.
 *   uploading → "1.8 MB of 2.8 MB · 64%" + progress bar; trailing X cancels (`onCancel`)
 *   complete  → check after the name; trailing bin removes (`onRemove`)
 *   failed    → error tile + Status/Error border, message + Retry (`onRetry`); trailing X removes
 * `status` defaults from the legacy props: `error` → failed, `progress` → uploading, otherwise plain.
 */
export interface FileUploadItemProps {
  name: string;
  size: number;
  status?: "uploading" | "complete" | "failed";
  /** 0–100 while uploading. */
  progress?: number;
  /** Failure message. @default "Upload failed" when status is "failed" */
  error?: ReactNode;
  onRemove?: () => void;
  /** Shows a cancel button while uploading. */
  onCancel?: () => void;
  /** Shows Retry next to the failure message. */
  onRetry?: () => void;
}

const formatSize = (bytes: number) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1024 ** 2 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1024 ** 2).toFixed(1)} MB`;

const iconButton =
  "-m-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring";

export function FileUploadItem({ name, size, status: statusProp, progress, error, onRemove, onCancel, onRetry }: FileUploadItemProps) {
  const status = statusProp ?? (error ? "failed" : progress !== undefined ? "uploading" : undefined);
  const failed = status === "failed";
  const uploading = status === "uploading";
  const pct = Math.round(progress ?? 0);
  return (
    <div className={cx("flex w-full items-start gap-3 rounded-large border border-border-subtle bg-surface-raised p-3", failed && "border-border-destructive")}>
      <span
        className={cx(
          "flex size-9 shrink-0 items-center justify-center rounded-default",
          failed ? "bg-status-error-surface text-status-error-icon" : "bg-surface-icon text-icon-secondary",
        )}
      >
        {failed ? <RiErrorWarningLine aria-hidden className="size-5" /> : <RiFileTextLine aria-hidden className="size-5" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-label-1-medium text-text-primary">{name}</span>
          {status === "complete" && <RiCheckboxCircleLine role="img" aria-label="Uploaded" className="size-4 shrink-0 text-icon-success" />}
        </span>
        <span className="text-body-3-regular text-text-secondary tabular-nums">
          {uploading ? `${formatSize((size * pct) / 100)} of ${formatSize(size)} · ${pct}%` : formatSize(size)}
        </span>
        {uploading && (
          <div
            role="progressbar"
            aria-label={`Uploading ${name}`}
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 w-full overflow-hidden rounded-full bg-surface-tertiary"
          >
            <div
              className="h-full w-full rounded-full bg-action-primary transition-transform duration-200 ease-standard motion-reduce:transition-none rtl:scale-x-[-1]"
              style={{ transform: `translateX(${pct - 100}%)` }}
            />
          </div>
        )}
        {failed && (
          <span role="alert" className="flex flex-wrap items-center gap-1.5 text-label-3-medium text-text-destructive">
            {error ?? "Upload failed"}
            {onRetry && (
              <AriaButton
                onPress={onRetry}
                className="cursor-pointer rounded-small text-label-3-medium text-text-primary underline underline-offset-2 outline-none hover:text-text-secondary focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                Retry
              </AriaButton>
            )}
          </span>
        )}
      </div>
      {uploading && onCancel ? (
        <AriaButton aria-label={`Cancel upload of ${name}`} onPress={onCancel} className={iconButton}>
          <RiCloseLine aria-hidden className="size-5" />
        </AriaButton>
      ) : (
        onRemove && (
          <AriaButton aria-label={`Remove ${name}`} onPress={onRemove} className={iconButton}>
            {status === "complete" ? <RiDeleteBinLine aria-hidden className="size-5" /> : <RiCloseLine aria-hidden className="size-5" />}
          </AriaButton>
        )
      )}
    </div>
  );
}
