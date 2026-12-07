"use client";

import type { ReactNode } from "react";
import { Button as AriaButton, DropZone, FileTrigger, type DropItem } from "react-aria-components";
import { RiCloseLine, RiFileTextLine, RiUploadLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: File Upload Dropzone (797:2). 360×160 target · dashed Border/Default · Surface/Primary · Radius/Large · p 24 · gap 8,
 * centred: upload icon (32, Icon/Primary, optional) · heading Text/Primary 16 · subheading Text/Secondary 14.
 *   Hover    → Surface/Primary/Hover + Border/Strong
 *   Dragging → Surface/Primary/Hover + Border/Focus
 *   Disabled → 40% opacity
 *   Error    → Status/Error/Border (+ a message below, so the error is not colour-only)
 * Figma sets the copy in Inter 16/14; code uses the system font (Body-1 / Body-2 Regular).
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
          "data-disabled:cursor-not-allowed data-disabled:opacity-40",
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
            <span className="text-body-1-regular text-text-primary">{heading}</span>
            {hint && (
              <span className="text-body-2-regular text-text-secondary">{hint}</span>
            )}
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

/** A file row under the dropzone: name, size, optional progress and remove. */
export interface FileUploadItemProps {
  name: string;
  size: number;
  /** 0–100; omit when complete. */
  progress?: number;
  error?: ReactNode;
  onRemove?: () => void;
}

const formatSize = (bytes: number) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1024 ** 2 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1024 ** 2).toFixed(1)} MB`;

export function FileUploadItem({ name, size, progress, error, onRemove }: FileUploadItemProps) {
  return (
    <div className={cx("flex w-full items-start gap-3 rounded-large border border-border-subtle bg-surface-raised p-3", error && "border-border-destructive")}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-default bg-surface-icon text-icon-secondary">
        <RiFileTextLine aria-hidden className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-label-1-medium text-text-primary">{name}</span>
        <span className="text-body-3-regular text-text-secondary tabular-nums">
          {formatSize(size)}
          {progress !== undefined && ` · ${Math.round(progress)}%`}
        </span>
        {progress !== undefined && (
          <div
            role="progressbar"
            aria-label={`Uploading ${name}`}
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 w-full overflow-hidden rounded-full bg-surface-tertiary"
          >
            <div
              className="h-full w-full rounded-full bg-action-primary transition-transform duration-200 ease-standard motion-reduce:transition-none"
              style={{ transform: `translateX(${progress - 100}%)` }}
            />
          </div>
        )}
        {error && <span className="text-label-3-medium text-text-destructive">{error}</span>}
      </div>
      {onRemove && (
        <AriaButton
          aria-label={`Remove ${name}`}
          onPress={onRemove}
          className="-m-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-default text-icon-secondary outline-none hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <RiCloseLine aria-hidden className="size-5" />
        </AriaButton>
      )}
    </div>
  );
}
