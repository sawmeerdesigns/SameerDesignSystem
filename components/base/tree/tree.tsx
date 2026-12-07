"use client";

import type { ComponentType } from "react";
import {
  Button,
  Collection,
  Tree as AriaTree,
  TreeItem,
  TreeItemContent,
  type Key,
  type TreeProps as AriaTreeProps,
  useLocale,
} from "react-aria-components";
import { RiArrowRightSLine } from "@remixicon/react";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";

/**
 * Tree view: nested, expandable rows (territories, folders, account hierarchies).
 * Row 32 tall · Radius/Small · Body-2 Text/Primary · 20px indent per level with Border/Subtle guide lines.
 * Chevron (16, Icon/Secondary) turns 90° when open and points the reading direction in RTL.
 * Optional 16px icon (Icon/Secondary) and a tabular count (Text/Tertiary) at the end.
 * Selected = Surface/Primary/Selected + Body-2 Medium; hover = Surface/Primary/Hover.
 * Built on React Aria Tree: arrow keys move and expand/collapse, typeahead, single selection by default.
 * `isLoading` shows indented row-shaped skeletons (aria-busy) instead of the tree.
 *
 *   <Tree aria-label="Territories" items={territories} defaultExpandedKeys={["emea"]} defaultSelectedKeys={["london"]} />
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export interface TreeNode {
  id: Key;
  label: string;
  icon?: IconComponent;
  count?: number;
  isDisabled?: boolean;
  children?: TreeNode[];
}

export interface TreeProps extends Omit<AriaTreeProps<TreeNode>, "items" | "children" | "className"> {
  items: TreeNode[];
  isLoading?: boolean;
  className?: string;
}

const INDENT = 20;

const LOADING_LEVELS = [1, 2, 2, 3, 1, 2];

export function Tree({ items, selectionMode = "single", disabledKeys, isLoading, className, ...props }: TreeProps) {
  const { locale } = useLocale();
  const numberFormat = new Intl.NumberFormat(locale);
  if (isLoading) {
    return (
      <div aria-busy="true" className={cx("flex flex-col", className)}>
        <span role="status" className="sr-only">
          Loading {props["aria-label"] ?? "tree"}
        </span>
        {LOADING_LEVELS.map((level, i) => (
          <div key={i} className="flex h-8 items-center gap-1.5 pe-2" style={{ paddingInlineStart: (level - 1) * INDENT + 6 }}>
            <SkeletonBlock className="size-4 shrink-0 rounded-sm" />
            <SkeletonBlock className={i % 2 ? "w-1/2" : "w-2/3"} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <AriaTree
      {...props}
      items={items}
      selectionMode={selectionMode}
      disabledKeys={[...(disabledKeys ?? []), ...collectDisabled(items)]}
      className={cx("flex flex-col outline-none", className)}
    >
      {function renderItem(node: TreeNode) {
        const Icon = node.icon;
        return (
          <TreeItem
            id={node.id}
            textValue={node.label}
            className={({ isSelected, isFocusVisible, isDisabled }) =>
              cx(
                "group relative flex h-8 cursor-pointer items-center rounded-small pe-2 text-body-2-regular text-text-primary outline-none",
                isSelected ? "bg-surface-primary-selected text-body-2-medium" : !isDisabled && "hover:bg-surface-primary-hover",
                isFocusVisible && "ring-2 ring-focus-ring ring-inset",
                isDisabled && "cursor-not-allowed text-text-disabled",
              )
            }
          >
            <TreeItemContent>
              {({ level, hasChildItems, isExpanded }) => (
                <>
                  {/* One guide per ancestor level; rows touch, so the lines read as continuous. */}
                  {Array.from({ length: level - 1 }, (_, i) => (
                    <span
                      key={i}
                      aria-hidden
                      className="absolute inset-y-0 w-px bg-border-subtle"
                      style={{ insetInlineStart: i * INDENT + 13 }}
                    />
                  ))}
                  <span className="flex min-w-0 flex-1 items-center gap-1.5" style={{ paddingInlineStart: (level - 1) * INDENT + 4 }}>
                    {hasChildItems ? (
                      <Button
                        slot="chevron"
                        className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-icon-secondary outline-none hover:bg-surface-primary-pressed data-focus-visible:ring-2 data-focus-visible:ring-focus-ring"
                      >
                        <RiArrowRightSLine
                          aria-hidden
                          className={cx(
                            "size-4 transition-transform duration-120 ease-standard motion-reduce:transition-none",
                            isExpanded ? "rotate-90" : "rtl:rotate-180",
                          )}
                        />
                      </Button>
                    ) : (
                      <span aria-hidden className="size-5 shrink-0" />
                    )}
                    {Icon && <Icon aria-hidden className="size-4 shrink-0 text-icon-secondary group-data-disabled:text-icon-disabled" />}
                    <span className="min-w-0 flex-1 truncate">{node.label}</span>
                    {node.count !== undefined && (
                      <span className="shrink-0 text-body-3-regular text-text-tertiary tabular-nums">{numberFormat.format(node.count)}</span>
                    )}
                  </span>
                </>
              )}
            </TreeItemContent>
            {node.children && <Collection items={node.children}>{renderItem}</Collection>}
          </TreeItem>
        );
      }}
    </AriaTree>
  );
}

function collectDisabled(nodes: TreeNode[], out: Key[] = []): Key[] {
  for (const n of nodes) {
    if (n.isDisabled) out.push(n.id);
    if (n.children) collectDisabled(n.children, out);
  }
  return out;
}
