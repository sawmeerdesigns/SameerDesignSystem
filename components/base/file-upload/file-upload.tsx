"use client";

import type { ReactNode } from "react";
import { Button as AriaButton, DropZone, FileTrigger, Text, type DropItem } from "react-aria-components";
import { RiCloseLine, RiFileTextLine, RiUploadLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Figma: File Upload Dropzone (797:2). Dashed Border/Default · Surface/Secondary · Radius/Large; upload icon in a
 * Surface/Icon tile; "Click to upload or drag and drop" with the brand action in Text/Brand; hint Body-3
 * Text/Secondary. Drop target → Border/Focus + Surface/Primary/Selected. Error → Border/Destructive + message.
 * Keyboard and screen-reader users pick files through the "Click to upload" button (FileTrigger).
 */
export interface FileUploadProps {
  onFiles: (files: File[]) => void;
  /** MIME types / extensions, e.g. ["image/png", ".pdf"]. */
  acceptedFileTypes?: string[];
  allowsMultiple?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  isDisabled?: boolean;
  className?: string;
}

async function toFiles(items: DropItem[]) {
  const files = items.filter((i) => i.kind === "file");
  return Promise.all(files.map((f) => f.getFile()));
}

export function FileUpload({ onFiles, acceptedFileTypes, allowsMultiple = true, hint, error, isDisabled, className }: FileUploadProps) {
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
          "flex w-full flex-col items-center gap-3 rounded-large border border-dashed border-border-default bg-surface-secondary px-6 py-8 text-center",
          "transition-colors duration-120 ease-standard motion-reduce:transition-none",
          "data-hovered:border-border-strong data-drop-target:border-solid data-drop-target:border-border-focus data-drop-target:bg-surface-primary-selected",
          "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-surface-primary outline-none",
          "data-disabled:cursor-not-allowed data-disabled:border-border-disabled data-disabled:bg-surface-disabled",
          error && "border-border-destructive",
        )}
      >
        <span className="flex size-10 items-center justify-center rounded-default bg-surface-icon text-icon-secondary">
          <RiUploadLine aria-hidden className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-body-2-regular text-text-secondary">
            <FileTrigger
              acceptedFileTypes={acceptedFileTypes}
              allowsMultiple={allowsMultiple}
              onSelect={(list) => list && onFiles(Array.from(list))}
            >
              <AriaButton
                isDisabled={isDisabled}
                className="cursor-pointer rounded-small text-label-1-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled disabled:no-underline"
              >
                Click to upload
              </AriaButton>
            </FileTrigger>{" "}
            or drag and drop
          </p>
          {hint && (
            <Text slot="label" className="text-body-3-regular text-text-secondary">
              {hint}
            </Text>
          )}
        </div>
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
        <span className="text-body-3-regular text-text-secondary">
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
            <div className="h-full rounded-full bg-action-primary transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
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
