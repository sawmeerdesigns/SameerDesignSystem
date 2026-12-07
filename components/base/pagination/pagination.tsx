"use client";

import { Button as AriaButton } from "react-aria-components";
import { RiArrowDownSLine, RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Menu, MenuItem, MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { cx } from "@/utils/cx";

/**
 * Figma: Pagination 1/2/3 (822:26, 823:22, 823:1129) + Page Number (821:13).
 *   Page Number  36 round chip · Label-1 Medium · tabular figures
 *                Default  Surface/Primary + 1px Border/Subtle, Text/Primary
 *                Hover    Surface/Primary/Hover
 *                Selected Action/Primary, Text/Button/Primary
 *   variant "numbers"   Previous · page chips · Next              (Pagination 1)
 *   variant "select"    "Page N" menu · Previous + Next           (Pagination 2, compact)
 *   variant "load-more" ← chips … last · Load More · →            (Pagination 3)
 * Previous/Next/Load more/page select are secondary buttons so the selected chip is the only
 * accent (Figma: all primary). Previous/Next disable at the first/last page.
 */
export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  variant?: "numbers" | "select" | "load-more";
  /** Required for variant "load-more". */
  onLoadMore?: () => void;
  /** Page chips shown either side of the current page. Default 1. */
  siblingCount?: number;
  "aria-label"?: string;
  className?: string;
}

const DOTS = "dots" as const;

/** First, last, current ± siblings; gaps collapse to an ellipsis. */
export function pageRange(current: number, total: number, siblings = 1): (number | typeof DOTS)[] {
  const pages: (number | typeof DOTS)[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - current) <= siblings) pages.push(p);
    else if (pages[pages.length - 1] !== DOTS) pages.push(DOTS);
  }
  return pages;
}

export interface PageNumberProps {
  page: number;
  isSelected?: boolean;
  onPress?: () => void;
  isDisabled?: boolean;
}

export function PageNumber({ page, isSelected, onPress, isDisabled }: PageNumberProps) {
  return (
    <AriaButton
      onPress={onPress}
      isDisabled={isDisabled}
      aria-label={`Page ${page}`}
      aria-current={isSelected ? "page" : undefined}
      className={({ isHovered, isPressed, isFocusVisible, isDisabled }) =>
        cx(
          "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-label-1-medium tabular-nums outline-none transition-colors",
          isDisabled
            ? cx("cursor-not-allowed text-text-disabled", isSelected ? "bg-action-primary-disabled" : "border border-border-disabled bg-surface-primary")
            : isSelected
              ? cx("text-text-button-primary", isPressed ? "bg-action-primary-pressed" : isHovered ? "bg-action-primary-hover" : "bg-action-primary")
              : cx("border border-border-subtle text-text-primary", isPressed ? "bg-surface-primary-pressed" : isHovered ? "bg-surface-primary-hover" : "bg-surface-primary"),
          isFocusVisible && "ring-2 ring-focus-ring ring-offset-2 ring-offset-surface-primary",
        )
      }
    >
      {page}
    </AriaButton>
  );
}

function PageChips({ page, totalPages, siblingCount, onChange }: Pick<PaginationProps, "page" | "totalPages" | "siblingCount" | "onChange">) {
  return (
    <ul className="flex items-center gap-2">
      {pageRange(page, totalPages, siblingCount).map((item, i) =>
        item === DOTS ? (
          <li key={`dots-${i}`} aria-hidden className="text-label-1-medium text-text-secondary">
            …
          </li>
        ) : (
          <li key={item}>
            <PageNumber page={item} isSelected={item === page} onPress={() => onChange(item)} />
          </li>
        ),
      )}
    </ul>
  );
}

export function Pagination({
  page,
  totalPages,
  onChange,
  variant = "numbers",
  onLoadMore,
  siblingCount = 1,
  "aria-label": ariaLabel = "Pagination",
  className,
}: PaginationProps) {
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  const prev = () => onChange(page - 1);
  const next = () => onChange(page + 1);

  return (
    <nav aria-label={ariaLabel} className={cx("flex w-full flex-wrap items-center justify-between gap-2 px-2", className)}>
      {variant === "numbers" && (
        <>
          <Button variant="secondary" leadingIcon={RiArrowLeftLine} isDisabled={isFirst} onPress={prev}>
            Previous
          </Button>
          <PageChips page={page} totalPages={totalPages} siblingCount={siblingCount} onChange={onChange} />
          <Button variant="secondary" trailingIcon={RiArrowRightLine} isDisabled={isLast} onPress={next}>
            Next
          </Button>
        </>
      )}

      {variant === "select" && (
        <>
          <MenuTrigger>
            <Button variant="secondary" trailingIcon={RiArrowDownSLine} className="tabular-nums">{`Page ${page}`}</Button>
            <MenuPopover>
              <Menu
                aria-label="Go to page"
                selectionMode="single"
                selectedKeys={[page]}
                onAction={(key) => onChange(Number(key))}
                className="w-40"
              >
                {Array.from({ length: totalPages }, (_, i) => (
                  <MenuItem key={i + 1} id={i + 1}>{`Page ${i + 1}`}</MenuItem>
                ))}
              </Menu>
            </MenuPopover>
          </MenuTrigger>
          <div className="flex items-center gap-2">
            <Button variant="secondary" leadingIcon={RiArrowLeftLine} isDisabled={isFirst} onPress={prev}>
              Previous
            </Button>
            <Button variant="secondary" trailingIcon={RiArrowRightLine} isDisabled={isLast} onPress={next}>
              Next
            </Button>
          </div>
        </>
      )}

      {variant === "load-more" && (
        <>
          <div className="flex items-center gap-2">
            <IconButton variant="secondary" icon={RiArrowLeftLine} label="Previous page" isDisabled={isFirst} onPress={prev} />
            <PageChips page={page} totalPages={totalPages} siblingCount={siblingCount} onChange={onChange} />
          </div>
          {onLoadMore && !isLast && (
            <Button variant="secondary" trailingIcon={RiArrowRightLine} onPress={onLoadMore}>
              Load more
            </Button>
          )}
          <IconButton variant="secondary" icon={RiArrowRightLine} label="Next page" isDisabled={isLast} onPress={next} />
        </>
      )}
    </nav>
  );
}
