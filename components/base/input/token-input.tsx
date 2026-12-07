"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Group, Input, TextField } from "react-aria-components";
import { cx } from "@/utils/cx";
import { Tag } from "@/components/base/label/tag";
import { FieldLabel, FieldMessage, fieldStyles, type FieldMessageProps } from "./field";

/**
 * Token Input. Several values in one field: email recipients, tags, owners.
 * States: Default · Focus · Filled · Disabled · Error (field error, or tokens that fail `validate` turn red).
 * Enter or comma adds the typed value; Backspace on an empty input removes the last token; each token has its own ✕.
 * Optional `suggestions` open a listbox under the field (Arrow Up / Down to move, Enter to pick, Escape to close).
 */
export interface TokenInputProps extends FieldMessageProps {
  label?: ReactNode;
  placeholder?: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Values offered while typing; already-added ones are hidden. */
  suggestions?: string[];
  /** Return false to mark a token invalid (red). */
  validate?: (token: string) => boolean;
  /** Shown when some tokens fail `validate` and no `error` is set. @default "Check the highlighted values" */
  invalidMessage?: ReactNode;
  isDisabled?: boolean;
  isRequired?: boolean;
  className?: string;
}

export function TokenInput({
  label,
  placeholder,
  value,
  defaultValue = [],
  onChange,
  suggestions,
  validate,
  invalidMessage = "Check the highlighted values",
  hint,
  error,
  success,
  warning,
  isDisabled,
  isRequired,
  className,
}: TokenInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const tokens = value ?? inner;
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const set = (next: string[]) => {
    setInner(next);
    onChange?.(next);
  };
  const add = (raw: string) => {
    const t = raw.trim().replace(/,$/, "").trim();
    if (t && !tokens.includes(t)) set([...tokens, t]);
    setDraft("");
    setActive(0);
  };

  const q = draft.trim().toLowerCase();
  const matches = (suggestions ?? []).filter((s) => !tokens.includes(s) && s.toLowerCase().includes(q)).slice(0, 6);
  const showList = open && matches.length > 0;
  const invalidCount = validate ? tokens.filter((t) => !validate(t)).length : 0;
  const fieldError = error ?? (invalidCount > 0 ? invalidMessage : undefined);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (showList && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
    } else if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(showList && matches[active] ? matches[active] : draft);
    } else if (e.key === "Backspace" && draft === "" && tokens.length) {
      set(tokens.slice(0, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key.length === 1 || e.key === "ArrowDown") {
      setOpen(true);
    }
  };

  return (
    <TextField
      value={draft}
      onChange={(v) => {
        setDraft(v);
        setActive(0);
        setOpen(true);
      }}
      isDisabled={isDisabled}
      isRequired={isRequired && tokens.length === 0}
      isInvalid={!!fieldError}
      className={cx(fieldStyles.root, "relative", className)}
    >
      {label && <FieldLabel isRequired={isRequired}>{label}</FieldLabel>}
      <Group
        isDisabled={isDisabled}
        isInvalid={!!fieldError}
        onClick={() => inputRef.current?.focus()}
        className={cx(fieldStyles.shell, "min-h-9 flex-wrap gap-1 px-1.5 py-1", success && !fieldError && fieldStyles.success)}
      >
        {tokens.map((t) => (
          <Tag
            key={t}
            size="sm"
            color={validate && !validate(t) ? "red" : "neutral"}
            isDisabled={isDisabled}
            onRemove={() => {
              set(tokens.filter((x) => x !== t));
              inputRef.current?.focus();
            }}
          >
            {t}
          </Tag>
        ))}
        <Input
          ref={inputRef}
          placeholder={tokens.length ? undefined : placeholder}
          onKeyDown={onKeyDown}
          onBlur={() => {
            setOpen(false);
            if (draft.trim()) add(draft);
          }}
          role={suggestions ? "combobox" : undefined}
          aria-autocomplete={suggestions ? "list" : undefined}
          aria-expanded={suggestions ? showList : undefined}
          aria-controls={showList ? listId : undefined}
          aria-activedescendant={showList ? `${listId}-${active}` : undefined}
          className={cx(fieldStyles.input, "h-6 min-w-24 px-1.5")}
        />
      </Group>
      <FieldMessage hint={hint} error={fieldError} success={success} warning={warning} />
      {showList && (
        <ul id={listId} role="listbox" className={cx(fieldStyles.popover, "absolute inset-x-0 top-full z-10 mt-2 max-h-72")}>
          {matches.map((m, i) => (
            <li
              key={m}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              data-focused={i === active || undefined}
              // Keep focus in the input so the blur handler doesn't run before the pick.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => add(m)}
              onMouseEnter={() => setActive(i)}
              className={fieldStyles.option}
            >
              {m}
            </li>
          ))}
        </ul>
      )}
    </TextField>
  );
}
