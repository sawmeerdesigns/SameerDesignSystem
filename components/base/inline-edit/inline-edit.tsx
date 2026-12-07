"use client";

import { useEffect, useRef, useState } from "react";
import { Button as AriaButton } from "react-aria-components";
import { RiCheckLine, RiCloseLine, RiPencilLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Input } from "@/components/base/input/input";
import { Spinner } from "@/components/base/spinner/spinner";
import { cx } from "@/utils/cx";

/**
 * Inline edit field. Edit a value in place.
 * States: read · hover / focus (fill + pencil shows) · editing (input + save / cancel; Enter saves, Escape cancels)
 * · saving (spinner, input read-only) · error (message under the input, stays in editing).
 * `onSave` returns a promise; reject it with an Error to show its message. Status is announced via aria-live.
 */

export interface InlineEditProps {
  /** Accessible name of the field, e.g. "Close date". */
  label: string;
  value: string;
  onSave: (value: string) => Promise<void>;
  placeholder?: string;
  /** Read-only display: no hover, no pencil, not editable. */
  isDisabled?: boolean;
  className?: string;
}

export function InlineEdit({ label, value, onSave, placeholder = "Empty", isDisabled, className }: InlineEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState("");
  const readRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    if (!editing && returnFocus.current) {
      returnFocus.current = false;
      readRef.current?.focus();
    }
  }, [editing]);

  const close = () => {
    returnFocus.current = true;
    setEditing(false);
    setError(undefined);
  };

  const save = async () => {
    if (saving) return;
    if (draft === value) return close();
    setSaving(true);
    setError(undefined);
    setStatus("Saving");
    try {
      await onSave(draft);
      setStatus(`${label} saved`);
      close();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not save";
      setError(message);
      setStatus(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={cx("min-w-0", className)}>
      {editing ? (
        <div className="flex items-start gap-1">
          <Input
            aria-label={label}
            autoFocus
            size="sm"
            value={draft}
            onChange={setDraft}
            isReadOnly={saving}
            error={error}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape" && !saving) close();
            }}
            className="min-w-0 flex-1"
          />
          <div className="flex h-8 shrink-0 items-center gap-0.5">
            {saving ? (
              <Spinner label={null} className="mx-1" />
            ) : (
              <>
                <IconButton icon={RiCheckLine} label="Save" size="sm" onPress={save} />
                <IconButton icon={RiCloseLine} label="Cancel" size="sm" onPress={close} />
              </>
            )}
          </div>
        </div>
      ) : (
        <AriaButton
          ref={readRef}
          isDisabled={isDisabled}
          aria-label={`${label}: ${value || placeholder}. Edit`}
          onPress={() => {
            setDraft(value);
            setStatus("");
            setEditing(true);
          }}
          className={cx(
            "group -mx-2 flex h-8 w-[calc(100%+1rem)] cursor-pointer items-center justify-between gap-2 rounded-small px-2 text-start text-body-2-regular outline-none",
            "transition-colors duration-120 ease-standard hover:bg-surface-primary-hover data-pressed:bg-surface-primary-pressed focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:transition-none",
            value ? "text-text-primary" : "text-text-tertiary",
            "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled",
          )}
        >
          <span className="truncate">{value || placeholder}</span>
          <RiPencilLine aria-hidden className="size-4 shrink-0 text-icon-secondary opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-disabled:opacity-0" />
        </AriaButton>
      )}
      <span aria-live="polite" className="sr-only">
        {status}
      </span>
    </div>
  );
}
