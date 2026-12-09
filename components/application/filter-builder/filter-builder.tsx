"use client";

import { useId, useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components";
import { RiAddLine, RiCloseLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Input } from "@/components/base/input/input";
import { Select, SelectItem } from "@/components/base/select/select";
import { cx } from "@/utils/cx";

/**
 * Filter builder + saved views. Rows of field / operator / value joined by And or Or, add and remove rows,
 * "Save as view" with a name, and a row of saved views to switch between (the view matching the current
 * filter shows as pressed). Controlled: the parent owns `filter` and `views` and filters its rows with
 * `applyFilter`. Rules with an empty value are ignored.
 */

export type FilterOperator = "contains" | "is" | "is_not" | "gt" | "lt";

export interface FilterField {
  id: string;
  label: string;
  type: "text" | "number" | "option";
  /** Values to pick from when type is "option". */
  options?: string[];
}

export interface FilterRule {
  id: string;
  field: string;
  op: FilterOperator;
  value: string;
}

export interface Filter {
  join: "and" | "or";
  rules: FilterRule[];
}

export interface SavedView {
  name: string;
  filter: Filter;
}

export interface FilterBuilderProps {
  fields: FilterField[];
  filter: Filter;
  onChange: (filter: Filter) => void;
  views: SavedView[];
  onSaveView: (name: string) => void;
  className?: string;
}

const OPERATORS: Record<FilterField["type"], { id: FilterOperator; label: string }[]> = {
  text: [
    { id: "contains", label: "contains" },
    { id: "is", label: "is" },
    { id: "is_not", label: "is not" },
  ],
  number: [
    { id: "gt", label: "greater than" },
    { id: "lt", label: "less than" },
    { id: "is", label: "equals" },
  ],
  option: [
    { id: "is", label: "is" },
    { id: "is_not", label: "is not" },
  ],
};

export function applyFilter<T extends Record<string, string | number>>(rows: T[], filter: Filter): T[] {
  const rules = filter.rules.filter((r) => r.value.trim() !== "");
  if (rules.length === 0) return rows;
  const test = (row: T, r: FilterRule) => {
    const v = row[r.field];
    const a = String(v).toLowerCase();
    const b = r.value.trim().toLowerCase();
    if (r.op === "contains") return a.includes(b);
    if (r.op === "gt") return Number(v) > Number(b);
    if (r.op === "lt") return Number(v) < Number(b);
    if (r.op === "is") return typeof v === "number" ? v === Number(b) : a === b;
    return a !== b;
  };
  return rows.filter((row) => (filter.join === "and" ? rules.every((r) => test(row, r)) : rules.some((r) => test(row, r))));
}

const sameFilter = (a: Filter, b: Filter) => JSON.stringify(a) === JSON.stringify(b);

// crypto.randomUUID() only exists in secure contexts (https, localhost); on plain http fall back to a time-and-counter id.
let ruleCount = 0;
const newRuleId = () => globalThis.crypto?.randomUUID?.() ?? `rule-${Date.now().toString(36)}-${++ruleCount}`;

export function FilterBuilder({ fields, filter, onChange, views, onSaveView, className }: FilterBuilderProps) {
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState("");
  const joinId = useId();

  const setRule = (id: string, patch: Partial<FilterRule>) =>
    onChange({ ...filter, rules: filter.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)) });

  const addRule = () => {
    const f = fields[0];
    onChange({ ...filter, rules: [...filter.rules, { id: newRuleId(), field: f.id, op: OPERATORS[f.type][0].id, value: "" }] });
  };

  const saveView = () => {
    if (!name.trim()) return;
    onSaveView(name.trim());
    setName("");
    setNaming(false);
  };

  return (
    <div className={cx("flex flex-col gap-4", className)}>
      {views.length > 0 && (
        <div role="group" aria-label="Saved views" className="flex flex-wrap gap-1">
          {views.map((view) => {
            const active = sameFilter(view.filter, filter);
            return (
              <Button
                key={view.name}
                size="sm"
                variant={active ? "secondary" : "ghost"}
                aria-pressed={active}
                onPress={() => onChange(view.filter)}
                className={cx(active && "bg-surface-primary-selected")}
              >
                {view.name}
              </Button>
            );
          })}
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-large border border-border-subtle bg-surface-primary p-4">
        <div className="flex items-center gap-2">
          <span id={joinId} className="text-label-2-medium text-text-secondary">
            Match
          </span>
          <ToggleButtonGroup
            aria-labelledby={joinId}
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[filter.join]}
            onSelectionChange={(keys) => {
              const join = [...keys][0];
              if (join === "and" || join === "or") onChange({ ...filter, join });
            }}
            className="flex rounded-default border border-border-default p-0.5"
          >
            {(["and", "or"] as const).map((j) => (
              <ToggleButton
                key={j}
                id={j}
                className={cx(
                  "h-7 cursor-pointer rounded-small px-3 text-label-2-medium text-text-secondary outline-none",
                  "transition-colors duration-120 ease-standard motion-reduce:transition-none",
                  "hover:text-text-primary data-selected:bg-surface-secondary data-selected:text-text-primary",
                  "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring",
                )}
              >
                {j === "and" ? "All rules (and)" : "Any rule (or)"}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </div>

        <ul className="flex flex-col gap-2">
          {filter.rules.map((rule, i) => {
            const field = fields.find((f) => f.id === rule.field) ?? fields[0];
            return (
              <li key={rule.id} className="flex flex-wrap items-center gap-2">
                <span className="w-12 text-label-2-medium text-text-secondary">{i === 0 ? "Where" : filter.join}</span>
                <Select
                  aria-label="Field"
                  size="sm"
                  selectedKey={field.id}
                  onSelectionChange={(key) => {
                    const next = fields.find((f) => f.id === key);
                    if (next) setRule(rule.id, { field: next.id, op: OPERATORS[next.type][0].id, value: "" });
                  }}
                  className="w-36"
                >
                  {fields.map((f) => (
                    <SelectItem key={f.id} id={f.id}>
                      {f.label}
                    </SelectItem>
                  ))}
                </Select>
                <Select
                  aria-label="Operator"
                  size="sm"
                  selectedKey={rule.op}
                  onSelectionChange={(key) => key && setRule(rule.id, { op: key as FilterOperator })}
                  className="w-36"
                >
                  {OPERATORS[field.type].map((o) => (
                    <SelectItem key={o.id} id={o.id}>
                      {o.label}
                    </SelectItem>
                  ))}
                </Select>
                {field.type === "option" ? (
                  <Select
                    aria-label="Value"
                    size="sm"
                    placeholder="Pick a value"
                    selectedKey={rule.value || null}
                    onSelectionChange={(key) => setRule(rule.id, { value: key ? String(key) : "" })}
                    className="w-40"
                  >
                    {(field.options ?? []).map((o) => (
                      <SelectItem key={o} id={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </Select>
                ) : (
                  <Input
                    aria-label="Value"
                    size="sm"
                    type={field.type === "number" ? "number" : "text"}
                    placeholder={field.type === "number" ? "48000" : "Type a value"}
                    value={rule.value}
                    onChange={(value) => setRule(rule.id, { value })}
                    className="w-40"
                  />
                )}
                <IconButton
                  icon={RiCloseLine}
                  label={`Remove rule ${i + 1}`}
                  size="sm"
                  onPress={() => onChange({ ...filter, rules: filter.rules.filter((r) => r.id !== rule.id) })}
                />
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
          <Button variant="ghost" size="sm" leadingIcon={RiAddLine} onPress={addRule}>
            Add rule
          </Button>
          {naming ? (
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                saveView();
              }}
              onKeyDown={(e) => e.key === "Escape" && setNaming(false)}
            >
              <Input aria-label="View name" size="sm" autoFocus placeholder="Q4 enterprise deals" value={name} onChange={setName} className="w-48" />
              <Button type="submit" size="sm" isDisabled={!name.trim()}>
                Save
              </Button>
              <Button variant="ghost" size="sm" onPress={() => setNaming(false)}>
                Cancel
              </Button>
            </form>
          ) : (
            <Button variant="secondary" size="sm" onPress={() => setNaming(true)}>
              Save as view
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
