"use client";

import { useState } from "react";
import { Button, ListBox, Popover, Select, SelectValue, type Key } from "react-aria-components";
import { RiArrowDownSLine } from "@remixicon/react";
import { ComboboxItem } from "./combobox";
import { fieldStyles } from "./field";
import { Input, type InputProps } from "./input";

/**
 * Figma: Inputs and Fields → Country Code / Phone Selector (201:183).
 * Flag + dial code select, a 1px divider, then the number. Flags are the one place raw colour is allowed;
 * emoji flags avoid shipping assets.
 */
export interface Country {
  code: string;
  name: string;
  dial: string;
  flag: string;
}

export const DEFAULT_COUNTRIES: Country[] = [
  { code: "US", name: "United States", dial: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { code: "IN", name: "India", dial: "+91", flag: "🇮🇳" },
  { code: "NP", name: "Nepal", dial: "+977", flag: "🇳🇵" },
  { code: "DE", name: "Germany", dial: "+49", flag: "🇩🇪" },
  { code: "AU", name: "Australia", dial: "+61", flag: "🇦🇺" },
];

export interface PhoneInputProps extends Omit<InputProps, "type" | "leadingAddon" | "leadingIcon"> {
  countries?: Country[];
  country?: string;
  defaultCountry?: string;
  onCountryChange?: (code: string) => void;
}

export function PhoneInput({ countries = DEFAULT_COUNTRIES, country, defaultCountry, onCountryChange, isDisabled, ...props }: PhoneInputProps) {
  const [internal, setInternal] = useState<Key>(defaultCountry ?? countries[0].code);
  const selected = country ?? internal;
  const current = countries.find((c) => c.code === selected);

  return (
    <Input
      {...props}
      type="tel"
      isDisabled={isDisabled}
      leadingAddon={
        <Select
          aria-label="Country code"
          selectedKey={selected}
          onSelectionChange={(key) => {
            if (key == null) return;
            setInternal(key);
            onCountryChange?.(String(key));
          }}
          isDisabled={isDisabled}
          className="-ms-1 flex shrink-0 items-center"
        >
          <Button className="flex cursor-pointer items-center gap-1 rounded-small px-1 py-0.5 text-body-2-regular text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled">
            <SelectValue className="flex items-center gap-1">
              <span aria-hidden>{current?.flag}</span>
              {current?.dial}
            </SelectValue>
            <RiArrowDownSLine aria-hidden className="size-4 text-icon-secondary" />
          </Button>
          <span aria-hidden className="ms-1 h-5 w-px bg-border-default" />
          <Popover className={fieldStyles.popover} offset={10} placement="bottom start">
            <ListBox items={countries.map((c) => ({ ...c, id: c.code }))} className="max-h-72 outline-none">
              {(c) => (
                <ComboboxItem id={c.code} textValue={`${c.name} ${c.dial}`}>
                  <span aria-hidden className="me-2">
                    {c.flag}
                  </span>
                  {c.name} <span className="text-text-secondary">{c.dial}</span>
                </ComboboxItem>
              )}
            </ListBox>
          </Popover>
        </Select>
      }
    />
  );
}
