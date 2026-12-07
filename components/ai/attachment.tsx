"use client";

import { Button } from "react-aria-components";
import { RiCloseLine, RiErrorWarningLine, RiFileTextLine, RiImageLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Attachment (Prompt Input part, Figma 1275:127).
 *   File  — 232 × 44 row: file tile, name (Label-2), meta (size / Uploading N% + bar / error), remove X.
 *   Image — 56 square thumbnail with a corner remove badge (Read only: 160 × 120, no remove).
 * Status: ready · uploading · failed · too-large (Status/Error surface + border + message).
 */
export type AttachmentStatus = "ready" | "uploading" | "failed" | "too-large";

export interface AttachmentProps {
  kind?: "file" | "image";
  name: string;
  /** Size line for ready files, e.g. "48 KB"; for too-large the limit message. */
  meta?: string;
  status?: AttachmentStatus;
  /** 0–100 while uploading. */
  progress?: number;
  /** Image thumbnail URL. */
  src?: string;
  /** Shows the remove control (Editable mode). */
  onRemove?: () => void;
  isDisabled?: boolean;
  className?: string;
}

function RemoveButton({ name, onRemove, badge, isDisabled }: { name: string; onRemove: () => void; badge?: boolean; isDisabled?: boolean }) {
  return (
    <Button
      aria-label={`Remove ${name}`}
      onPress={onRemove}
      isDisabled={isDisabled}
      className={cx(
        "flex shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed",
        badge
          ? "absolute -end-1.5 -top-1.5 size-5 bg-action-neutral text-icon-button-neutral hover:bg-action-neutral-hover data-pressed:bg-action-neutral-pressed disabled:bg-action-neutral-disabled disabled:text-icon-disabled"
          : "size-6 text-icon-secondary hover:bg-surface-secondary-hover hover:text-icon-primary data-pressed:bg-surface-secondary-pressed disabled:bg-transparent disabled:text-icon-disabled",
      )}
    >
      <RiCloseLine aria-hidden className="size-3.5" />
    </Button>
  );
}

export function Attachment({ kind = "file", name, meta, status = "ready", progress = 0, src, onRemove, isDisabled, className }: AttachmentProps) {
  const error = status === "failed" || status === "too-large";

  if (kind === "image") {
    return (
      <span
        className={cx(
          "relative inline-flex shrink-0 items-center justify-center rounded-default border bg-surface-secondary",
          onRemove ? "size-14" : "h-30 w-40",
          error ? "border-status-error-border bg-status-error-surface" : "border-border-subtle",
          className,
        )}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- user-supplied preview, size is fixed by the tile
          <img src={src} alt={name} className={cx("size-full rounded-default object-cover", status === "uploading" && "opacity-50")} />
        ) : error ? (
          <RiErrorWarningLine role="img" aria-label={`${name}: upload failed`} className="size-5 text-status-error-icon" />
        ) : (
          <RiImageLine role="img" aria-label={name} className="size-5 text-icon-secondary" />
        )}
        {status === "uploading" && (
          <span role="progressbar" aria-label={`Uploading ${name}`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="absolute inset-x-2 bottom-2 h-1 overflow-hidden rounded-full bg-surface-tertiary">
            <span className="block h-full bg-action-primary" style={{ width: `${progress}%` }} />
          </span>
        )}
        {onRemove && <RemoveButton name={name} onRemove={onRemove} badge isDisabled={isDisabled} />}
      </span>
    );
  }

  const metaText = status === "uploading" ? `Uploading ${progress}%` : status === "failed" ? "Upload failed" : meta;
  return (
    <span
      className={cx(
        "inline-flex h-11 w-58 shrink-0 items-center gap-2 rounded-default border ps-2 pe-1",
        error ? "border-status-error-border bg-status-error-surface" : "border-border-subtle bg-surface-secondary",
        className,
      )}
    >
      <span className={cx("flex size-7 shrink-0 items-center justify-center rounded-small", error ? "" : "bg-surface-tertiary")}>
        {error ? (
          <RiErrorWarningLine aria-hidden className="size-4 text-status-error-icon" />
        ) : (
          <RiFileTextLine aria-hidden className="size-4 text-icon-secondary" />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-label-2-medium text-text-primary">{name}</span>
        {metaText && (
          <span className={cx("truncate text-caption-1-medium", error ? "text-status-error-text" : "text-text-tertiary")}>{metaText}</span>
        )}
        {status === "uploading" && (
          <span role="progressbar" aria-label={`Uploading ${name}`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-0.5 h-0.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
            <span className="block h-full origin-left bg-action-primary transition-transform duration-200 ease-standard motion-reduce:transition-none rtl:origin-right" style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
        )}
      </span>
      {onRemove && <RemoveButton name={name} onRemove={onRemove} isDisabled={isDisabled} />}
    </span>
  );
}
