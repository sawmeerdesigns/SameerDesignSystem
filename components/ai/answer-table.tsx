import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Answer Table (Assistant Message part, Figma 1309:16086). Compact data table inside an answer.
 * Header Label-2 Text/Secondary on Surface/Secondary; rows Body-2 Text/Primary; Border/Subtle rules; Radius/Large.
 * Scrolls horizontally on narrow columns.
 */
export interface AnswerTableProps {
  caption?: string;
  columns: string[];
  rows: ReactNode[][];
  className?: string;
}

export function AnswerTable({ caption, columns, rows, className }: AnswerTableProps) {
  return (
    <div className={cx("relative overflow-x-auto rounded-large border border-border-subtle", className)}>
      <table className="w-full min-w-120 border-collapse text-start">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-surface-secondary">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="h-8 px-4 text-start text-label-2-medium text-text-secondary">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-border-subtle">
              {row.map((cell, c) => (
                <td key={c} className="h-9.5 px-4 text-body-2-regular text-text-primary">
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
