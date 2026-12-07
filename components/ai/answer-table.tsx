import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Answer Table (Assistant Message part, Figma 1309:16086). Compact data table inside an answer.
 * Header Label-2 Text/Secondary on Surface/Secondary; rows Body-2 Text/Primary; Border/Subtle rules; Radius/Large.
 * Scrolls horizontally on narrow columns. Figures are tabular; pass `align` to right-align money/count columns.
 */
export interface AnswerTableProps {
  caption?: string;
  columns: string[];
  rows: ReactNode[][];
  /** Per-column alignment; use "end" for money and counts. Defaults to "start". */
  align?: ("start" | "end")[];
  className?: string;
}

export function AnswerTable({ caption, columns, rows, align = [], className }: AnswerTableProps) {
  return (
    <div className={cx("relative overflow-x-auto rounded-large border border-border-subtle", className)}>
      <table className="w-full min-w-120 border-collapse text-start tabular-nums">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-surface-secondary">
          <tr>
            {columns.map((c, i) => (
              <th key={c} scope="col" className={cx("h-8 px-4 text-label-2-medium text-text-secondary", align[i] === "end" ? "text-end" : "text-start")}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-border-subtle">
              {row.map((cell, c) => (
                <td key={c} className={cx("h-9.5 px-4 text-body-2-regular text-text-primary", align[c] === "end" && "text-end")}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
