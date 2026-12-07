"use client";

import { useState } from "react";
import { Button, Input, TextField } from "react-aria-components";
import { RiChat1Line, RiDeleteBinLine, RiMoreLine, RiPencilLine, RiPushpinLine, RiShareLine, RiUnpinLine } from "@remixicon/react";
import { Menu, MenuItem, MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { cx } from "@/utils/cx";

/**
 * Conversation History (Figma 1348:2). The list inside the expanded Side Panel: Pinned, then Recent —
 * flat, no date grouping, title-only one-line rows. Search lives in the Side Panel, not here.
 * Row (Figma 1348:23313): Default (Text/Secondary) · Hover (Surface/Secondary/Hover + overflow)
 *   · Active (Surface/Secondary, Text/Primary, aria-current) · Focus (gold ring) · Renaming (inline field).
 * Overflow menu: Rename · Pin/Unpin · Share · Delete.
 */
export interface Conversation {
  id: string;
  title: string;
  isDisabled?: boolean;
}

export interface ConversationHistoryProps {
  pinned?: Conversation[];
  recent: Conversation[];
  activeId?: string;
  onSelect: (id: string) => void;
  onRename?: (id: string, title: string) => void;
  onTogglePin?: (id: string) => void;
  onShare?: (id: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

export function ConversationHistory({ pinned = [], recent, className, ...rowProps }: ConversationHistoryProps) {
  if (!pinned.length && !recent.length) {
    return (
      <div className={cx("flex flex-col items-center gap-1 px-4 py-10 text-center", className)}>
        <RiChat1Line aria-hidden className="mb-1 size-5 text-icon-secondary" />
        <p className="text-label-2-medium text-text-primary">No conversations yet</p>
        <p className="text-caption-1-medium text-text-tertiary">Start a new chat to see it here</p>
      </div>
    );
  }
  return (
    <nav aria-label="Conversation history" className={cx("flex flex-col gap-1", className)}>
      {pinned.length > 0 && <Group label="Pinned" items={pinned} isPinned {...rowProps} />}
      {recent.length > 0 && <Group label="Recent" items={recent} {...rowProps} />}
    </nav>
  );
}

type RowHandlers = Omit<ConversationHistoryProps, "pinned" | "recent" | "className">;

function Group({ label, items, isPinned, ...props }: RowHandlers & { label: string; items: Conversation[]; isPinned?: boolean }) {
  return (
    <section className="flex flex-col gap-0.5">
      <h3 className="px-2 pt-2 pb-1 text-caption-1-medium text-text-tertiary">{label}</h3>
      <ul className="flex flex-col gap-0.5">
        {items.map((c) => (
          <li key={c.id}>
            <ConversationRow conversation={c} isPinned={isPinned} {...props} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export interface ConversationRowProps extends RowHandlers {
  conversation: Conversation;
  isPinned?: boolean;
}

export function ConversationRow({ conversation: c, isPinned, activeId, onSelect, onRename, onTogglePin, onShare, onDelete }: ConversationRowProps) {
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(c.title);
  const active = c.id === activeId;
  const hasMenu = onRename || onTogglePin || onShare || onDelete;

  if (renaming) {
    const commit = () => {
      const title = draft.trim();
      if (title && title !== c.title) onRename?.(c.id, title);
      setRenaming(false);
    };
    return (
      <TextField aria-label="Conversation title" value={draft} onChange={setDraft} autoFocus className="flex">
        <Input
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit();
            if (e.key === "Escape") {
              setDraft(c.title);
              setRenaming(false);
            }
          }}
          className="h-8 w-full rounded-small border border-border-focus bg-surface-primary px-2 text-label-2-medium text-text-primary outline-none ring-1 ring-border-focus"
        />
      </TextField>
    );
  }

  return (
    <div
      className={cx(
        "group/row relative flex h-8 items-center rounded-small transition-colors duration-120 ease-standard motion-reduce:transition-none",
        active ? "bg-surface-secondary" : !c.isDisabled && "hover:bg-surface-secondary-hover",
        "has-[[data-focus-visible]]:ring-2 has-[[data-focus-visible]]:ring-focus-ring",
      )}
    >
      <Button
        aria-current={active ? "page" : undefined}
        onPress={() => onSelect(c.id)}
        isDisabled={c.isDisabled}
        className={cx(
          "flex h-full min-w-0 flex-1 cursor-pointer items-center px-2 text-start text-label-2-medium outline-none disabled:cursor-not-allowed disabled:text-text-disabled",
          active ? "text-text-primary" : cx("text-text-secondary", !c.isDisabled && "group-hover/row:text-text-primary"),
        )}
      >
        <span className="truncate">{c.title}</span>
      </Button>
      {hasMenu && !c.isDisabled && (
        <MenuTrigger>
          <Button
            aria-label={`More options for ${c.title}`}
            className={cx(
              "me-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-small text-icon-secondary outline-none hover:bg-surface-secondary-pressed hover:text-icon-primary data-pressed:bg-surface-secondary-pressed",
              !active && "opacity-0 group-hover/row:opacity-100 group-has-[[data-focus-visible]]/row:opacity-100 data-pressed:opacity-100 aria-expanded:opacity-100",
            )}
          >
            <RiMoreLine aria-hidden className="size-4" />
          </Button>
          <MenuPopover placement="bottom end">
            <Menu
              aria-label={`${c.title} options`}
              className="w-50"
              onAction={(key) => {
                if (key === "rename") {
                  setDraft(c.title);
                  setRenaming(true);
                } else if (key === "pin") onTogglePin?.(c.id);
                else if (key === "share") onShare?.(c.id);
                else if (key === "delete") onDelete?.(c.id);
              }}
            >
              {onRename && <MenuItem id="rename" leadingIcon={RiPencilLine}>Rename</MenuItem>}
              {onTogglePin && (
                <MenuItem id="pin" leadingIcon={isPinned ? RiUnpinLine : RiPushpinLine}>
                  {isPinned ? "Unpin" : "Pin"}
                </MenuItem>
              )}
              {onShare && <MenuItem id="share" leadingIcon={RiShareLine}>Share</MenuItem>}
              {onDelete && (
                <MenuItem id="delete" leadingIcon={RiDeleteBinLine} className="text-text-destructive">
                  Delete
                </MenuItem>
              )}
            </Menu>
          </MenuPopover>
        </MenuTrigger>
      )}
    </div>
  );
}
