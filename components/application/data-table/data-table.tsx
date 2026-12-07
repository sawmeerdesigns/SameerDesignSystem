"use client";

import { useState, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type Header,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { Button as AriaButton } from "react-aria-components";
import { RiAddLine, RiArrowDownLine, RiArrowUpDownLine, RiArrowUpLine, RiCloseLine, RiFilterLine, RiLockLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { SearchInput } from "@/components/base/input/search-input";
import { cx } from "@/utils/cx";

/**
 * Figma: Data Table (942:533 desktop · 1674:2722 mobile) = Table Toolbar (924:126) over a Select column
 * (950:899) + Table Columns (941:593) of Header Cells (930:370) and Table Cells (929:379).
 *   Container  Surface/Primary · 1px Border/Subtle · Radius/Large.
 *   Toolbar    56px Surface/Raised, bottom Border/Subtle. Default: Search + actions + Add.
 *              Selected: "N selected" + bulk actions + Clear.
 *   Header     48px Surface/Raised, bottom Border/Subtle, px 8, gap 6, Label-2 Text/Primary.
 *              Icons: Locked = lock (Icon/Primary, leading) · Filter Applied = filter (Icon/Primary; Figma: Icon/Info) · Sort = arrows.
 *   Cell       60px, px 8, gap 4, Border/Subtle row divider. Hover Surface/Primary/Hover · Selected
 *              Surface/Primary/Selected + 2px Border/Focus start bar · keyboard focus inside a row = Hover
 *              surface (plus the control's own ring). `meta.align: "end"` right-aligns a numeric column
 *              (header included) and sets tabular figures.
 *   Select     48px leading checkbox column; the header checkbox is select-all (indeterminate when partial).
 *   Mobile     below md the table becomes a list of stacked records via `renderMobileRow`.
 * TanStack owns sorting, global search filtering and row selection.
 */

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Header Cell "Column Locked" (pinned column): shows a lock glyph. */
    locked?: boolean;
    /** Header Cell "Filter Applied": shows the info-tinted filter glyph. */
    filtered?: boolean;
    /** Numeric columns: "end" right-aligns header and cells and sets tabular figures. */
    align?: "start" | "end";
    /** Extra classes for this column's header and body cells (e.g. width). */
    className?: string;
  }
}

export interface DataTableProps<T> {
  data: T[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[];
  /** Accessible table name. */
  label: string;
  getRowId?: (row: T, index: number) => string;
  /** Short per-row name used in checkbox labels, e.g. the deal name. */
  getRowLabel?: (row: T) => string;
  selectable?: boolean;
  isRowDisabled?: (row: T) => boolean;
  searchPlaceholder?: string;
  /** Toolbar action buttons (Icon Buttons) shown before Add. */
  toolbarActions?: ReactNode;
  addLabel?: string;
  onAdd?: () => void;
  /** Bulk actions shown in the Selected toolbar state. */
  bulkActions?: (selected: T[]) => ReactNode;
  /** Record layout used below the md breakpoint. Without it the table scrolls horizontally on phones. */
  renderMobileRow?: (row: T) => ReactNode;
  className?: string;
}

function HeaderCell<T>({ header }: { header: Header<T, unknown> }) {
  const { column } = header;
  const meta = column.columnDef.meta;
  const sorted = column.getIsSorted();
  const title = header.isPlaceholder ? null : flexRender(column.columnDef.header, header.getContext());
  const end = meta?.align === "end";
  const SortIcon = sorted === "asc" ? RiArrowUpLine : sorted === "desc" ? RiArrowDownLine : RiArrowUpDownLine;

  const content = (
    <>
      {meta?.locked && <RiLockLine aria-label="Locked column" className="size-4 shrink-0 text-icon-primary" />}
      <span className={cx("min-w-0 flex-1 truncate", end ? "text-end" : "text-start")}>{title}</span>
      {meta?.filtered && <RiFilterLine aria-label="Filter applied" className="size-4 shrink-0 text-icon-primary" />}
      {column.getCanSort() && (
        <SortIcon
          aria-hidden
          className={cx(
            "size-4 shrink-0",
            sorted ? "text-icon-primary" : "text-icon-tertiary opacity-0 group-hover:opacity-100 group-data-focus-visible:opacity-100",
          )}
        />
      )}
    </>
  );

  return (
    <th
      scope="col"
      aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
      className={cx(
        "h-12 border-b border-border-subtle bg-surface-raised px-2 text-label-2-medium font-medium text-text-primary",
        column.getCanSort() && "hover:bg-surface-raised-hover",
        meta?.className,
      )}
    >
      {column.getCanSort() ? (
        <AriaButton
          onPress={() => column.toggleSorting()}
          className={cx(
            "group flex w-full cursor-pointer items-center gap-1.5 rounded-sm outline-none data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
            end && "flex-row-reverse",
          )}
        >
          {content}
        </AriaButton>
      ) : (
        <div className={cx("flex items-center gap-1.5", end && "flex-row-reverse")}>{content}</div>
      )}
    </th>
  );
}

export function DataTable<T>({
  data,
  columns,
  label,
  getRowId,
  getRowLabel,
  selectable = true,
  isRowDisabled,
  searchPlaceholder = "Search",
  toolbarActions,
  addLabel = "Add",
  onAdd,
  bulkActions,
  renderMobileRow,
  className,
}: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    getRowId,
    state: { sorting, rowSelection, globalFilter },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    enableRowSelection: (row) => !isRowDisabled?.(row.original),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const rows = table.getRowModel().rows;
  const selected = table.getSelectedRowModel().rows.map((r) => r.original);
  const colCount = table.getVisibleLeafColumns().length + (selectable ? 1 : 0);

  return (
    <div className={cx("overflow-hidden rounded-large border border-border-subtle bg-surface-primary", className)}>
      {/* Table Toolbar */}
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-raised px-2 py-2">
        {selected.length > 0 ? (
          <>
            <p aria-live="polite" className="text-label-2-medium text-text-primary tabular-nums">
              {selected.length} selected
            </p>
            <div className="flex items-center gap-2">
              {bulkActions?.(selected)}
              <Button leadingIcon={RiCloseLine} onPress={() => table.resetRowSelection()}>
                Clear
              </Button>
            </div>
          </>
        ) : (
          <>
            <SearchInput
              aria-label={`Search ${label}`}
              placeholder={searchPlaceholder}
              value={globalFilter}
              onChange={setGlobalFilter}
              className="w-full md:w-75"
            />
            <div className="flex items-center gap-2">
              {toolbarActions}
              {onAdd && (
                <Button leadingIcon={RiAddLine} onPress={onAdd}>
                  {addLabel}
                </Button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Desktop / tablet table */}
      <div className={cx("relative overflow-x-auto", renderMobileRow && "hidden md:block")}>
        <table aria-label={label} className="w-full border-collapse">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {selectable && (
                  <th scope="col" className="h-12 w-12 border-b border-border-subtle bg-surface-raised">
                    <div className="flex justify-center">
                      <Checkbox
                        aria-label="Select all rows"
                        isSelected={table.getIsAllRowsSelected()}
                        isIndeterminate={table.getIsSomeRowsSelected()}
                        onChange={(v) => table.toggleAllRowsSelected(v)}
                      />
                    </div>
                  </th>
                )}
                {group.headers.map((header) => (
                  <HeaderCell key={header.id} header={header} />
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.map((row) => {
              const disabled = !row.getCanSelect();
              const isSelected = row.getIsSelected();
              return (
                <tr
                  key={row.id}
                  aria-selected={selectable ? isSelected : undefined}
                  aria-disabled={disabled || undefined}
                  className={cx(
                    "border-b border-border-subtle transition-colors duration-120 ease-standard last:border-b-0 motion-reduce:transition-none",
                    isSelected
                      ? "bg-surface-primary-selected"
                      : "hover:bg-surface-primary-hover has-[[data-focus-visible]]:bg-surface-primary-hover",
                    disabled && "opacity-50",
                  )}
                >
                  {selectable && (
                    <td
                      className={cx(
                        "relative h-15 w-12",
                        isSelected && "before:absolute before:inset-y-0 before:start-0 before:w-0.5 before:bg-border-focus",
                      )}
                    >
                      <div className="flex justify-center">
                        <Checkbox
                          aria-label={`Select ${getRowLabel?.(row.original) ?? `row ${row.index + 1}`}`}
                          isSelected={isSelected}
                          isDisabled={disabled}
                          onChange={(v) => row.toggleSelected(v)}
                        />
                      </div>
                    </td>
                  )}
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={cx("h-15 px-2", cell.column.columnDef.meta?.className)}>
                      <div
                        className={cx(
                          "flex items-center gap-1",
                          cell.column.columnDef.meta?.align === "end" && "justify-end text-end tabular-nums",
                        )}
                      >{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                    </td>
                  ))}
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={colCount} className="h-15 px-4 text-center text-body-2-regular text-text-secondary">
                  No results
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile record list */}
      {renderMobileRow && (
        <ul aria-label={label} className="md:hidden">
          {rows.map((row) => (
            <li key={row.id} className="border-b border-border-subtle px-4 py-3 last:border-b-0">
              {renderMobileRow(row.original)}
            </li>
          ))}
          {rows.length === 0 && <li className="px-4 py-3 text-body-2-regular text-text-secondary">No results</li>}
        </ul>
      )}
    </div>
  );
}
