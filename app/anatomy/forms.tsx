"use client";

import { Menu } from "react-aria-components";
import { parseDate } from "@internationalized/date";
import {
  RiAddLine,
  RiArrowDownSLine,
  RiArrowRightLine,
  RiBuilding2Line,
  RiDeleteBinLine,
  RiFileCopyLine,
  RiMailLine,
  RiMore2Line,
  RiPencilLine,
  RiShakeHandsLine,
  RiTeamLine,
} from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { ButtonGroup } from "@/components/base/buttons/button-group";
import { Link } from "@/components/base/buttons/link";
import { Input } from "@/components/base/input/input";
import { Textarea } from "@/components/base/input/textarea";
import { SearchInput } from "@/components/base/input/search-input";
import { Combobox, ComboboxItem } from "@/components/base/input/combobox";
import { PhoneInput } from "@/components/base/input/phone-input";
import { HelperText } from "@/components/base/input/field";
import { Badge } from "@/components/base/badge/badge";
import { CountBadge } from "@/components/base/badge/count-badge";
import { Tag } from "@/components/base/label/tag";
import { Chip } from "@/components/base/label/chip";
import { Checkbox, CheckboxGroup } from "@/components/base/checkbox/checkbox";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import { RadioCard, RadioCardGroup } from "@/components/base/radio-card/radio-card";
import { Switch } from "@/components/base/switch/switch";
import { Select, SelectItem } from "@/components/base/select/select";
import { DropdownItem, DropdownSection, DropdownSeparator, DropdownTrigger } from "@/components/base/dropdown/dropdown";
import { DatePicker } from "@/components/base/date-picker/date-picker";
import { Slider } from "@/components/base/slider/slider";
import { FileUpload, FileUploadItem } from "@/components/base/file-upload/file-upload";
import { SentimentScale } from "@/components/base/sentiment-scale/sentiment-scale";
import type { AnatomyRegistry } from "./types";

const noop = () => {};
// Collection components render a <template> before their root, so skip it.
const ROOT = ":scope > div > :not(template)";

/** Anatomy specs for the "forms" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "forms-button": {
    example: (
      <Button leadingIcon={RiAddLine} trailingIcon={RiArrowDownSLine}>
        <span data-anatomy="label">New deal</span>
      </Button>
    ),
    parts: [
      { name: "Container", description: "36px tall at md, filled by variant. Sizes sm 24 · md 36 · lg 44", token: "bg-action-primary · rounded-default · h-9 px-4", target: "button" },
      { name: "Leading icon", description: "Optional, 20px. Its side gets one step less padding", token: "size-5 · ps-3", target: "button > svg:first-child" },
      { name: "Label", description: "Verb first, sentence case, no trailing period", token: "text-label-1-medium text-text-button-primary", target: "[data-anatomy=label]" },
      { name: "Trailing icon", description: "Optional, for menus or external links", token: "size-5 · pe-3", target: "button > svg:last-child" },
    ],
  },

  "forms-icon-button": {
    example: <IconButton variant="secondary" icon={RiMore2Line} label="More actions" />,
    parts: [
      { name: "Container", description: "Square 24 · 36 · 44, same variants and states as Button", token: "border-border-strong · rounded-default · size-9", target: "button" },
      { name: "Icon", description: "16px at sm, 20px at md and lg", token: "size-5", target: "button > svg" },
    ],
    note: "No visible text, so `label` is required and becomes the accessible name. Pair it with a tooltip when the icon is not obvious",
  },

  "forms-button-group": {
    example: (
      <ButtonGroup aria-label="Deal actions">
        <Button variant="ghost">Cancel</Button>
        <Button variant="secondary">Save draft</Button>
        <Button>Close deal</Button>
      </ButtonGroup>
    ),
    parts: [
      { name: "Group", description: "Two or three related actions, 8px apart. More than three goes in a menu", token: "role=group · inline-flex gap-2", target: "[role=group]" },
      { name: "Dismiss action", description: "Lowest weight, usually Cancel", token: "variant ghost · text-text-secondary", target: "[role=group] > button:nth-child(1)" },
      { name: "Secondary action", description: "Useful alternative to the main action", token: "variant secondary · border-border-strong", target: "[role=group] > button:nth-child(2)" },
      { name: "Primary action", description: "The expected choice. One per group, placed last", token: "variant primary · bg-action-primary", target: "[role=group] > button:nth-child(3)" },
    ],
  },

  "forms-link": {
    example: (
      <p className="text-body-2-regular text-text-secondary">
        Acme Corp moved to Won.{" "}
        <Link href="#" icon={RiArrowRightLine}>
          <span data-anatomy="label">View deal</span>
        </Link>
      </p>
    ),
    parts: [
      { name: "Link", description: "Inline navigation. Underlines on hover, focus ring on keyboard", token: "text-text-brand · rounded-small", target: "a" },
      { name: "Label", description: "Says where it goes, never \"click here\"", token: "text-body-2-regular text-text-brand", target: "[data-anatomy=label]" },
      { name: "Trailing icon", description: "Optional 16px arrow or external-link mark", token: "size-4", target: "a > svg" },
    ],
  },

  "forms-text-input": {
    example: (
      <Input
        className="w-72"
        label="Email"
        isRequired
        leadingIcon={RiMailLine}
        defaultValue="grace.lin@acme.com"
        hint="Used for deal updates"
      />
    ),
    parts: [
      { name: "Label", description: "Always visible, never a placeholder", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Required mark", description: "Asterisk after the label, hidden from screen readers", token: "text-text-destructive", target: `${ROOT} > :first-child > span` },
      { name: "Field", description: "36px tall. Focus, error and success recolour the border", token: "bg-surface-primary · border-border-default · rounded-default", target: `${ROOT} > div` },
      { name: "Leading icon", description: "Optional, hints at the expected value", token: "size-5 text-icon-secondary", target: `${ROOT} > div > svg` },
      { name: "Value", description: "What the person typed; placeholder is muted", token: "text-body-2-regular text-text-primary", target: "input" },
      { name: "Helper text", description: "Hint, or error, success or warning message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :last-child` },
    ],
  },

  "forms-helper-text": {
    example: (
      <HelperText>
        <span data-anatomy="message">Use the date the contract is signed</span>
      </HelperText>
    ),
    parts: [
      { name: "Container", description: "Sits 4px under its field; wired up as the field's description", token: "flex gap-1 · text-label-3-medium", target: `${ROOT}` },
      { name: "Message", description: "One short line saying what to do", token: "text-text-secondary", target: "[data-anatomy=message]" },
    ],
    note: "Shown in the default tone. Error, success and warning tones add a leading icon so tone is never colour-only; they are shown under Examples.",
  },

  "forms-textarea": {
    example: (
      <Textarea
        className="w-80"
        label="Notes"
        defaultValue="Grace asked for a revised quote by Friday"
        hint="Markdown supported"
      />
    ),
    parts: [
      { name: "Label", description: "Always visible, never a placeholder", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Field", description: "80px minimum, resizes vertically", token: "border-border-default · rounded-default · min-h-20 py-2", target: "textarea" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :last-child` },
    ],
  },

  "forms-search": {
    example: <SearchInput className="w-72" label="Search" defaultValue="Acme" />,
    parts: [
      { name: "Label", description: "Optional; without it the placeholder becomes the accessible name", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Field", description: "Same shell as Text Input", token: "border-border-default · rounded-default · h-9", target: "[role=group]" },
      { name: "Search icon", description: "Always shown", token: "size-5 text-icon-secondary", target: "[role=group] > svg" },
      { name: "Query", description: "Escape clears it", token: "text-body-2-regular text-text-primary", target: "input" },
      { name: "Clear button", description: "Appears once there is a value", token: "size-7 text-icon-secondary", target: "[role=group] button" },
    ],
  },

  "forms-combobox": {
    example: (
      <Combobox className="w-72" label="Account" defaultSelectedKey="northwind" hint="Type to filter accounts">
        <ComboboxItem id="acme">Acme Corp</ComboboxItem>
        <ComboboxItem id="northwind">Northwind Traders</ComboboxItem>
      </Combobox>
    ),
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Field", description: "Same shell as Text Input", token: "border-border-default · rounded-default · h-9", target: "[role=group]" },
      { name: "Input", description: "Typing filters the list", token: "text-body-2-regular text-text-primary", target: "input" },
      { name: "Chevron", description: "Opens the full list", token: "size-7 text-icon-secondary", target: "[role=group] button" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > [slot]` },
    ],
    note: "The list opens in a popover: rows 35px tall, a brand check on the selected one",
  },

  "forms-country-code-phone": {
    example: <PhoneInput className="w-72" label="Phone" defaultValue="415 555 0132" hint="Used for call logging" />,
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Field", description: "Text Input shell with a leading addon", token: "border-border-default · rounded-default · h-9", target: `${ROOT} > div` },
      { name: "Country code", description: "Flag and dial code; opens the country list", token: "text-body-2-regular text-text-primary", target: `${ROOT} > div button` },
      { name: "Divider", description: "1px between code and number", token: "w-px h-5 bg-border-default", target: `${ROOT} > div button + span` },
      { name: "Number", description: "The local number, without the dial code", token: "text-body-2-regular text-text-primary", target: "input" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :last-child` },
    ],
  },

  "forms-badge-status-badge": {
    example: (
      <Badge color="success" dot>
        <span data-anatomy="label">Won</span>
      </Badge>
    ),
    parts: [
      { name: "Container", description: "Pill. Default emphasis adds a border, subtle drops it", token: "bg-status-success-surface · border-status-success-border · rounded-full", target: ROOT },
      { name: "Status dot", description: "Optional; a leading icon can replace it", token: "size-1.5 bg-status-success-icon", target: `${ROOT} > span[aria-hidden]` },
      { name: "Label", description: "Always present, so status is never colour-only", token: "text-label-2-medium text-status-success-text", target: "[data-anatomy=label]" },
    ],
  },

  "forms-count-badge": {
    example: (
      <div className="flex items-center gap-4">
        <CountBadge value={8} />
        <CountBadge value={120} appearance="negative" />
        <CountBadge label="New activity" />
      </div>
    ),
    parts: [
      { name: "Numeric badge", description: "Pill that grows with the digits", token: "bg-action-primary text-text-button-primary · rounded-full · h-7.5", target: `${ROOT} > :nth-child(1)` },
      { name: "Overflow", description: "Past `max` (99) it shows 99+", token: "bg-status-error-surface text-status-error-text", target: `${ROOT} > :nth-child(2)` },
      { name: "Dot", description: "No number; needs a `label` for screen readers", token: "size-2 bg-action-primary", target: `${ROOT} > :nth-child(3)` },
    ],
  },

  "forms-tag": {
    example: (
      <Tag color="brand" icon={RiShakeHandsLine} onRemove={noop}>
        <span data-anatomy="label">Partner</span>
      </Tag>
    ),
    parts: [
      { name: "Container", description: "Subtle fill or outline. Sizes sm 24 · md 32 · lg 36", token: "bg-surface-primary-selected · rounded-small · h-8", target: ROOT },
      { name: "Leading icon", description: "Optional", token: "size-3.5", target: `${ROOT} > svg` },
      { name: "Label", description: "Short category name", token: "text-label-2-medium text-text-brand", target: "[data-anatomy=label]" },
      { name: "Remove button", description: "Optional; shown when `onRemove` is set", token: "rounded-sm p-0.5", target: "button" },
    ],
  },

  "forms-chip": {
    example: (
      <Chip type="input" icon={RiBuilding2Line} onRemove={noop}>
        <span data-anatomy="label">Acme Corp</span>
      </Chip>
    ),
    parts: [
      { name: "Container", description: "Pill. Assist, filter, input and suggestion types share it", token: "bg-surface-primary · border-border-default · rounded-full · h-7.5", target: ROOT },
      { name: "Leading icon", description: "Optional; a filter chip shows a check when selected", token: "size-4 text-icon-secondary", target: `${ROOT} > svg` },
      { name: "Label", description: "The value or action", token: "text-body-2-regular text-text-primary", target: "[data-anatomy=label]" },
      { name: "Remove button", description: "Input chips only", token: "size-5 rounded-full text-icon-secondary", target: "button" },
    ],
  },

  "forms-checkbox": {
    example: (
      <CheckboxGroup label="Notify me when" hint="Choose any">
        <Checkbox value="stage">
          <span data-anatomy="label">A deal changes stage</span>
        </Checkbox>
        <Checkbox value="assigned">A contact is assigned to me</Checkbox>
      </CheckboxGroup>
    ),
    parts: [
      { name: "Group label", description: "Names the set of options", token: "text-label-2-medium text-text-primary", target: `${ROOT} > :first-child` },
      { name: "Box", description: "24px; fills with the accent when checked", token: "bg-surface-primary · border-border-default · rounded-small · size-6", target: "label span[aria-hidden]" },
      { name: "Label", description: "Clicking it toggles the box", token: "text-label-3-medium text-text-primary", target: "[data-anatomy=label]" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :last-child` },
    ],
    note: "Shown unchecked, its default. Checked (accent fill and check mark), indeterminate (dash), hover, focus, disabled and error states are shown under Examples.",
  },

  "forms-radio": {
    example: (
      <RadioGroup label="Deal visibility" hint="Admins can always see deals">
        <Radio value="team">
          <span data-anatomy="label">My team</span>
        </Radio>
        <Radio value="private">Only me</Radio>
      </RadioGroup>
    ),
    parts: [
      { name: "Group label", description: "Names the choice", token: "text-label-2-medium text-text-primary", target: `${ROOT} > :first-child` },
      { name: "Ring", description: "24px circle", token: "border-border-default · rounded-full · size-6", target: "label span[aria-hidden]" },
      { name: "Label", description: "Clicking it selects the option", token: "text-label-3-medium text-text-primary", target: "[data-anatomy=label]" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :last-child` },
    ],
    note: "Shown with nothing selected. Selected (an accent dot scales in), hover, focus, disabled and error states are shown under Examples.",
  },

  "forms-radio-card": {
    example: (
      <RadioCardGroup aria-label="Plan" className="w-85">
        <RadioCard
          value="growth"
          icon={RiTeamLine}
          eyebrow={<span data-anatomy="eyebrow">Up to 25 seats</span>}
          title={<span data-anatomy="title">Growth</span>}
          description={<span data-anatomy="description">$49 per seat, billed monthly</span>}
          help="Includes pipelines and forecasting"
        />
      </RadioCardGroup>
    ),
    parts: [
      { name: "Card", description: "The whole card is the target. Selected gets a 2px border", token: "bg-surface-primary · border-border-default · rounded-large · p-5", target: "label" },
      { name: "Leading icon", description: "Optional", token: "size-6 text-icon-primary", target: "label svg" },
      { name: "Eyebrow", description: "Optional context above the title", token: "text-label-3-medium text-text-secondary", target: "[data-anatomy=eyebrow]" },
      { name: "Title", description: "The option name", token: "text-heading-4-semibold text-text-primary", target: "[data-anatomy=title]" },
      { name: "Description", description: "Price or detail, read as the radio's description", token: "text-body-3-regular text-text-secondary", target: "[data-anatomy=description]" },
      { name: "Help icon", description: "Optional; its text is read to screen readers", token: "size-5 text-icon-secondary", target: "label > div:last-child > svg" },
      { name: "Radio", description: "End by default; start or a check mark in other variants", token: "size-6 · border-border-default", target: "label > div:last-child > span[aria-hidden]" },
    ],
    note: "Shown unselected. The selected card (2px border, filled radio), hover, focus and disabled states are shown under Examples.",
  },

  "forms-switch": {
    example: (
      <Switch>
        <span data-anatomy="label">Notify owner on stage change</span>
      </Switch>
    ),
    parts: [
      { name: "Track", description: "Intent colour when on, neutral when off. Takes effect immediately", token: "bg-surface-disabled · rounded-full · h-6 w-11", target: "label > span[aria-hidden]" },
      { name: "Thumb", description: "Slides to the end when on", token: "size-4 bg-border-strong · rounded-full", target: "label > span[aria-hidden] > span" },
      { name: "Label", description: "Names the setting, not the action", token: "text-label-3-medium text-text-primary", target: "[data-anatomy=label]" },
    ],
    note: "Shown off, its default. On (intent-coloured track, thumb at the end), hover, focus and disabled states are shown under Examples.",
  },

  "forms-select": {
    example: (
      <Select className="w-72" label="Stage" defaultSelectedKey="qualified" hint="Where the deal is today">
        <SelectItem id="lead">Lead</SelectItem>
        <SelectItem id="qualified">Qualified</SelectItem>
        <SelectItem id="won">Won</SelectItem>
      </Select>
    ),
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Trigger", description: "Field shell; opening adds the focus border and shadow", token: "border-border-default · rounded-default · h-9", target: "button" },
      { name: "Value", description: "Selected option, or a muted placeholder", token: "text-body-2-regular text-text-primary", target: "button > span" },
      { name: "Chevron", description: "Turns over while the list is open", token: "size-4 text-icon-secondary", target: "button > svg" },
      { name: "Helper text", description: "Hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > [slot]` },
    ],
    note: "For long lists people need to type into, use Combobox",
  },

  "forms-dropdown": {
    example: (
      <div className="flex flex-col gap-1">
        <DropdownTrigger aria-label="Deal">Acme Corp renewal</DropdownTrigger>
        <div className="w-60 rounded-default border border-border-default bg-surface-raised shadow-white-3">
          <Menu aria-label="Deal actions" className="outline-none">
            <DropdownSection title="Deal">
              <DropdownItem icon={RiPencilLine} shortcut="⌘E">
                Edit
              </DropdownItem>
              <DropdownItem icon={RiFileCopyLine} description={<span data-anatomy="description">Creates a copy in Draft</span>}>
                Duplicate
              </DropdownItem>
            </DropdownSection>
            <DropdownSeparator />
            <DropdownItem icon={RiDeleteBinLine} isDestructive textValue="Delete">
              <span data-anatomy="destructive">Delete</span>
            </DropdownItem>
          </Menu>
        </div>
      </div>
    ),
    parts: [
      { name: "Trigger", description: "Any button works; this is the field-style trigger", token: "border-border-default · rounded-default · w-60", target: `${ROOT} > button` },
      { name: "Menu", description: "4px below the trigger, at least its width", token: "bg-surface-raised · border-border-default · rounded-default · shadow-white-3", target: "[role=menu]" },
      { name: "Section header", description: "Optional group title", token: "text-label-3-medium text-text-tertiary", target: "[role=menu] header" },
      { name: "Item icon", description: "Optional, 16px", token: "size-4 text-icon-secondary", target: "[role=menuitem] svg" },
      { name: "Shortcut", description: "Optional key hint", token: "kbd · text-caption-1-medium text-text-secondary", target: "kbd" },
      { name: "Description", description: "Optional second line", token: "text-body-3-regular text-text-secondary", target: "[data-anatomy=description]" },
      { name: "Destructive item", description: "Last, after a separator", token: "text-text-destructive", target: "[data-anatomy=destructive]" },
    ],
  },

  "forms-date-time-picker": {
    example: <DatePicker className="w-72" label="Close date" defaultValue={parseDate("2026-12-18")} hint="MM/DD/YYYY" />,
    parts: [
      { name: "Label", description: "Always visible", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Field", description: "Same shell as Text Input", token: "border-border-default · rounded-default · h-9", target: `${ROOT} > div` },
      { name: "Date segments", description: "Month, day and year are typed or stepped with arrow keys", token: "text-body-2-regular · focused bg-surface-primary-selected", target: "[role=spinbutton]" },
      { name: "Calendar button", description: "Opens the calendar card", token: "size-7 text-icon-secondary", target: `${ROOT} > div button` },
      { name: "Helper text", description: "Format hint, or the error message in its place", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > [slot]` },
    ],
    note: "The calendar opens in a picker card: bg-surface-raised · rounded-large · shadow-white-3",
  },

  "forms-slider": {
    example: (
      <Slider
        className="w-80"
        label="Deal size"
        minValue={0}
        maxValue={200_000}
        step={5_000}
        defaultValue={[40_000, 120_000]}
        formatOptions={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />
    ),
    parts: [
      { name: "Label", description: "Muted, names the value", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > div:first-child > :first-child` },
      { name: "Value", description: "Current value or range, formatted", token: "text-label-2-medium text-text-primary", target: "output" },
      { name: "Track", description: "4px rail", token: "h-1 bg-border-subtle · rounded-full", target: `${ROOT} > div:nth-child(2) > span:first-child` },
      { name: "Fill", description: "From start, or between the two thumbs", token: "bg-action-primary", target: `${ROOT} > div:nth-child(2) > span:nth-child(2)` },
      { name: "Thumb", description: "20px; pass an array value for two", token: "size-5 bg-action-primary · border-2 border-border-strong", target: `${ROOT} > div:nth-child(2) > div:last-of-type` },
    ],
  },

  "forms-file-upload-dropzone": {
    example: (
      <div className="flex w-96 flex-col gap-3">
        <div data-anatomy="zone">
          <FileUpload hint="or click to browse · PDF up to 10 MB" onFiles={noop} />
        </div>
        <div data-anatomy="item">
          <FileUploadItem name="acme-contract.pdf" size={2_400_000} onRemove={noop} />
        </div>
      </div>
    ),
    parts: [
      { name: "Dropzone", description: "Drop target and browse button in one", token: "border-dashed border-border-default · rounded-large · min-h-40", target: "[data-anatomy=zone] > div > div" },
      { name: "Upload icon", description: "Optional, 32px", token: "size-8 text-icon-primary", target: "[data-anatomy=zone] svg" },
      { name: "Heading", description: "Says what to do", token: "text-label-1-medium text-text-primary", target: "[data-anatomy=zone] button > span > span:first-child" },
      { name: "Hint", description: "Accepted types and size limit", token: "text-body-2-regular text-text-secondary", target: "[data-anatomy=zone] button > span > span:last-child" },
      { name: "File row", description: "One per file: name, size and upload state", token: "bg-surface-raised · border-border-subtle · rounded-large", target: "[data-anatomy=item] > div" },
      { name: "Remove button", description: "Removes the file; cancels the upload while uploading", token: "size-8 text-icon-secondary", target: "[data-anatomy=item] button" },
    ],
    note: "Shown at rest. Drag-over, uploading (progress bar and cancel), complete and failed states are shown under Examples.",
  },

  "forms-sentiment-scale": {
    example: <SentimentScale label="How did the demo go?" minLabel="Poor" maxLabel="Great" />,
    parts: [
      { name: "Label", description: "The question", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > :first-child` },
      { name: "Face", description: "48px round target; each has a text name for screen readers", token: "size-12 rounded-full text-icon-secondary", target: "label" },
      { name: "End captions", description: "Optional words for the two ends", token: "text-label-3-medium text-text-secondary", target: `${ROOT} > div:last-child` },
    ],
    note: "Shown with no face chosen. The selected face (2px accent ring), hover and focus states are shown under Examples.",
  },
};
