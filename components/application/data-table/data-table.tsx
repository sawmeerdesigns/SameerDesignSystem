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
  type VisibilityState,
} from "@tanstack/react-table";
import { Button as AriaButton } from "react-aria-components";
import {
  RiAddLine,
  RiArrowDownLine,
  RiArrowUpDownLine,
  RiArrowUpLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiFilterLine,
  RiLockLine,
  RiMoreLine,
  RiRefreshLine,
  RiSortAsc,
  RiSortDesc,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Dropdown, DropdownItem } from "@/components/base/dropdown/dropdown";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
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
 *   States     `isLoading` = 5 skeleton rows + aria-busy · `error` = one row with message + Retry ·
 *              `emptyState` = shown when `data` is empty (search misses still say "No results").
 *   Header     `columnMenu` adds a more button per column: Sort ascending / descending, Hide column.
 *              `maxHeight` caps the body height and sticks the header.
 * TanStack owns sorting, column visibility, global search filtering and row selection.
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
  /** Toolbar action buttons shown before Add: Icon Buttons or `variant="secondary"` / ghost Buttons. Add is the toolbar's only primary. */
  toolbarActions?: ReactNode;
  addLabel?: string;
  onAdd?: () => void;
  /** Bulk actions shown in the Selected toolbar state. At most one primary; Clear is ghost. */
  bulkActions?: (selected: T[]) => ReactNode;
  /** Record layout used below the md breakpoint. Without it the table scrolls horizontally on phones. */
  renderMobileRow?: (row: T) => ReactNode;
  /** Shows skeleton rows and marks the table busy. */
  isLoading?: boolean;
  /** Load failure message, e.g. "Couldn't load deals". Shown as one row with Retry when `onRetry` is set. */
  error?: ReactNode;
  onRetry?: () => void;
  /** Shown when `data` is empty (not when a search filters everything out). Use <EmptyState>. */
  emptyState?: ReactNode;
  /** Adds a per-column menu: Sort ascending, Sort descending, Hide column. */
  columnMenu?: boolean;
  /** Caps the scroll area height (px) and makes the header sticky. */
  maxHeight?: number;
  className?: string;
}

const SKELETON_ROWS = 5;

function HeaderCell<T>({ header, menu, sticky }: { header: Header<T, unknown>; menu?: boolean; sticky?: boolean }) {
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

  const name = typeof column.columnDef.header === "string" ? column.columnDef.header : column.id;
  const canSort = column.getCanSort();

  return (
    <th
      scope="col"
      aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : canSort ? "none" : undefined}
      className={cx(
        "h-12 border-b border-border-subtle bg-surface-raised px-2 text-label-2-medium font-medium text-text-primary",
        canSort && "hover:bg-surface-raised-hover",
        // border-collapse borders scroll away with sticky cells, so the rule is drawn as an inset shadow.
        sticky && "sticky top-0 z-10 shadow-[inset_0_-1px_0_var(--border-subtle)]",
        meta?.className,
      )}
    >
      <div className={cx("flex items-center gap-1", end && "flex-row-reverse")}>
        {canSort ? (
          <AriaButton
            onPress={() => column.toggleSorting()}
            className={cx(
              "group flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded-sm outline-none data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
              end && "flex-row-reverse",
            )}
          >
            {content}
          </AriaButton>
        ) : (
          <div className={cx("flex min-w-0 flex-1 items-center gap-1.5", end && "flex-row-reverse")}>{content}</div>
        )}
        {menu && (
          <Dropdown
            aria-label={`${name} column options`}
            placement={end ? "bottom start" : "bottom end"}
            onAction={(key) => {
              if (key === "asc" || key === "desc") column.toggleSorting(key === "desc");
              if (key === "hide") column.toggleVisibility(false);
            }}
            disabledKeys={canSort ? [] : ["asc", "desc"]}
            trigger={<IconButton icon={RiMoreLine} label={`${name} column options`} size="sm" variant="ghost" />}
          >
            <DropdownItem id="asc" icon={RiSortAsc}>Sort ascending</DropdownItem>
            <DropdownItem id="desc" icon={RiSortDesc}>Sort descending</DropdownItem>
            <DropdownItem id="hide" icon={RiEyeOffLine}>Hide column</DropdownItem>
          </Dropdown>
        )}
      </div>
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
  isLoading,
  error,
  onRetry,
  emptyState,
  columnMenu,
  maxHeight,
  className,
}: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    getRowId,
    state: { sorting, rowSelection, globalFilter, columnVisibility },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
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
  const hiddenCount = table.getAllLeafColumns().length - table.getVisibleLeafColumns().length;

  // Loading > error > empty > rows. One status node feeds both the table row and the mobile list.
  const status: ReactNode = isLoading ? null : error ? (
    <div role="alert" className="flex flex-wrap items-center justify-center gap-3 py-6 text-body-2-regular text-text-primary">
      <RiErrorWarningLine aria-hidden className="size-5 shrink-0 text-icon-destructive" />
      {error}
      {onRetry && (
        <Button variant="secondary" size="sm" leadingIcon={RiRefreshLine} onPress={onRetry}>
          Retry
        </Button>
      )}
    </div>
  ) : rows.length > 0 ? null : data.length === 0 && emptyState ? (
    <div className="py-8">{emptyState}</div>
  ) : (
    <p className="text-center text-body-2-regular text-text-secondary">No results</p>
  );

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
              <Button variant="ghost" leadingIcon={RiCloseLine} onPress={() => table.resetRowSelection()}>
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
              {hiddenCount > 0 && (
                <Button variant="ghost" size="sm" leadingIcon={RiEyeLine} onPress={() => table.resetColumnVisibility()}>
                  <span className="tabular-nums">Show {hiddenCount} hidden</span>
                </Button>
              )}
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

      {isLoading && (
        <span role="status" className="sr-only">
          Loading {label.toLowerCase()}
        </span>
      )}

      {/* Desktop / tablet table */}
      <div
        className={cx("relative overflow-x-auto", maxHeight && "overflow-y-auto", renderMobileRow && "hidden md:block")}
        style={maxHeight ? { maxHeight } : undefined}
      >
        <table aria-label={label} aria-busy={isLoading || undefined} className="w-full border-collapse">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {selectable && (
                  <th
                    scope="col"
                    className={cx(
                      "h-12 w-12 border-b border-border-subtle bg-surface-raised",
                      maxHeight && "sticky top-0 z-10 shadow-[inset_0_-1px_0_var(--border-subtle)]",
                    )}
                  >
                    <div className="flex justify-center">
                      <Checkbox
                        aria-label="Select all rows"
                        isDisabled={isLoading || !!error || rows.length === 0}
                        isSelected={table.getIsAllRowsSelected()}
                        isIndeterminate={table.getIsSomeRowsSelected()}
                        onChange={(v) => table.toggleAllRowsSelected(v)}
                      />
                    </div>
                  </th>
                )}
                {group.headers.map((header) => (
                  <HeaderCell key={header.id} header={header} menu={columnMenu} sticky={!!maxHeight} />
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {isLoading &&
              Array.from({ length: SKELETON_ROWS }, (_, i) => (
                <tr key={i} aria-hidden className="border-b border-border-subtle last:border-b-0">
                  {selectable && (
                    <td className="h-15 w-12">
                      <SkeletonBlock className="mx-auto size-5" />
                    </td>
                  )}
                  {table.getVisibleLeafColumns().map((col) => (
                    <td key={col.id} className={cx("h-15 px-2", col.columnDef.meta?.className)}>
                      <SkeletonBlock className={cx(i % 2 ? "w-3/5" : "w-4/5", col.columnDef.meta?.align === "end" && "ms-auto")} />
                    </td>
                  ))}
                </tr>
              ))}
            {!isLoading && !error && rows.map((row) => {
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
                      : !disabled && "hover:bg-surface-primary-hover has-[[data-focus-visible]]:bg-surface-primary-hover",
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
            {status && (
              <tr>
                <td colSpan={colCount} className="h-15 px-4">
                  {status}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile record list */}
      {renderMobileRow && (
        <ul aria-label={label} aria-busy={isLoading || undefined} className="md:hidden">
          {isLoading &&
            Array.from({ length: SKELETON_ROWS }, (_, i) => (
              <li key={i} aria-hidden className="flex flex-col gap-2 border-b border-border-subtle px-4 py-3 last:border-b-0">
                <SkeletonBlock className="w-3/5" />
                <SkeletonBlock className="w-2/5" />
              </li>
            ))}
          {!isLoading && !error && rows.map((row) => (
            <li key={row.id} className="border-b border-border-subtle px-4 py-3 last:border-b-0">
              {renderMobileRow(row.original)}
            </li>
          ))}
          {status && <li className="px-4 py-3">{status}</li>}
        </ul>
      )}
    </div>
  );
}
