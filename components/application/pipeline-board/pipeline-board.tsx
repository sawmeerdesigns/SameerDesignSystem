"use client";

import { useState } from "react";
import { RiCalendarLine, RiMore2Line } from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Dropdown, DropdownItem, DropdownSection } from "@/components/base/dropdown/dropdown";
import { cx } from "@/utils/cx";

/**
 * Pipeline board (kanban). Deal cards in stage columns; each header shows stage, count and total value.
 * Move a deal by dragging it (native HTML5 drag and drop) or with the card's "Move to" menu (keyboard).
 * States: card default · hover (border step) · dragging (faded) · column drop target (selected border + fill).
 * Columns are fixed width and scroll horizontally when the board is narrower than the stages.
 * Controlled: the board calls `onMove` and the parent updates `deals`.
 */

export interface PipelineDeal {
  id: string;
  company: string;
  name: string;
  value: number;
  owner: string;
  ownerAvatar?: string;
  /** Shown as written, e.g. "18 Dec". */
  closeDate: string;
  stage: string;
}

export interface PipelineBoardProps {
  stages: string[];
  deals: PipelineDeal[];
  onMove: (dealId: string, stage: string) => void;
  className?: string;
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PipelineBoard({ stages, deals, onMove, className }: PipelineBoardProps) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<string | null>(null);

  return (
    <div className={cx("flex gap-3 overflow-x-auto pb-2", className)}>
      {stages.map((stage) => {
        const items = deals.filter((d) => d.stage === stage);
        const total = items.reduce((sum, d) => sum + d.value, 0);
        const isOver = overStage === stage;
        return (
          <section
            key={stage}
            aria-label={stage}
            onDragOver={(e) => {
              if (!dragId) return;
              e.preventDefault();
              setOverStage(stage);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setOverStage(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragId) onMove(dragId, stage);
              setDragId(null);
              setOverStage(null);
            }}
            className={cx(
              "flex w-68 shrink-0 flex-col gap-2 rounded-large border bg-surface-secondary p-2 transition-colors duration-120 ease-standard motion-reduce:transition-none",
              isOver ? "border-border-selected bg-surface-primary-selected" : "border-transparent",
            )}
          >
            <header className="flex items-baseline justify-between gap-2 px-1 py-1">
              <h3 className="flex items-baseline gap-1.5 text-label-1-medium text-text-primary">
                {stage}
                <span className="text-label-2-medium text-text-tertiary tabular-nums">{items.length}</span>
              </h3>
              <span className="text-label-2-medium text-text-secondary tabular-nums">{money(total)}</span>
            </header>
            <ul className="flex min-h-24 flex-col gap-2">
              {items.map((deal) => (
                <li
                  key={deal.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", deal.id);
                    setDragId(deal.id);
                  }}
                  onDragEnd={() => {
                    setDragId(null);
                    setOverStage(null);
                  }}
                  className={cx(
                    "flex cursor-grab flex-col gap-3 rounded-default border border-border-subtle bg-surface-primary p-3 transition-colors duration-120 ease-standard hover:border-border-strong active:cursor-grabbing motion-reduce:transition-none",
                    dragId === deal.id && "opacity-50",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate text-caption-1-medium text-text-secondary">{deal.company}</span>
                      <span className="text-label-1-medium text-text-primary">{deal.name}</span>
                    </div>
                    <Dropdown
                      aria-label={`Move ${deal.name} to`}
                      placement="bottom end"
                      onAction={(key) => onMove(deal.id, String(key))}
                      trigger={<IconButton icon={RiMore2Line} label={`Move ${deal.name}`} size="sm" className="-me-1 -mt-1" />}
                    >
                      <DropdownSection title="Move to">
                        {stages
                          .filter((s) => s !== stage)
                          .map((s) => (
                            <DropdownItem key={s} id={s}>
                              {s}
                            </DropdownItem>
                          ))}
                      </DropdownSection>
                    </Dropdown>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-label-1-medium text-text-primary tabular-nums">{money(deal.value)}</span>
                    <span className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-caption-1-medium text-text-secondary tabular-nums">
                        <RiCalendarLine aria-hidden className="size-3.5 text-icon-tertiary" />
                        <span className="sr-only">Closes</span>
                        {deal.closeDate}
                      </span>
                      <Avatar name={deal.owner} src={deal.ownerAvatar} size="xs" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
