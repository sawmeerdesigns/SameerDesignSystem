"use client";

import { useState, type ReactNode } from "react";
import { parseDate, parseDateTime, Time } from "@internationalized/date";
import {
  RiAddLine,
  RiArrowRightLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiMailLine,
  RiMore2Line,
  RiPencilLine,
  RiBuilding2Line,
  RiTeamLine,
  RiUserLine,
  RiShakeHandsLine,
  RiStarLine,
} from "@remixicon/react";
import { Button, type ButtonVariant } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { ButtonGroup } from "@/components/base/buttons/button-group";
import { Link } from "@/components/base/buttons/link";
import { Input } from "@/components/base/input/input";
import { Textarea } from "@/components/base/input/textarea";
import { SearchInput } from "@/components/base/input/search-input";
import { Combobox, ComboboxItem } from "@/components/base/input/combobox";
import { PhoneInput } from "@/components/base/input/phone-input";
import { HelperText } from "@/components/base/input/field";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { CountBadge } from "@/components/base/badge/count-badge";
import { Tag, type TagColor } from "@/components/base/label/tag";
import { Chip } from "@/components/base/label/chip";
import { Checkbox, CheckboxGroup } from "@/components/base/checkbox/checkbox";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import {
  RadioCard,
  RadioCardGroup,
} from "@/components/base/radio-card/radio-card";
import { Switch } from "@/components/base/switch/switch";
import { Select, SelectItem } from "@/components/base/select/select";
import {
  Dropdown,
  DropdownItem,
  DropdownSection,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/base/dropdown/dropdown";
import {
  DatePicker,
  TimeField,
  Calendar,
  RangeCalendar,
  TimeSelector,
  pickerCard,
} from "@/components/base/date-picker/date-picker";
import { Slider } from "@/components/base/slider/slider";
import {
  FileUpload,
  FileUploadItem,
} from "@/components/base/file-upload/file-upload";
import { SentimentScale } from "@/components/base/sentiment-scale/sentiment-scale";
import { Section } from "./section";

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap items-center gap-3">{children}</div>
);

const VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "neutral",
  "ghost",
  "destructive",
  "link",
];
const BADGE_COLORS: BadgeColor[] = [
  "neutral",
  "brand",
  "info",
  "success",
  "warning",
  "error",
];
const TAG_COLORS: TagColor[] = [
  "neutral",
  "brand",
  "red",
  "amber",
  "green",
  "blue",
];
const ACCOUNTS = [
  "Acme Corp",
  "Brightline Health",
  "Northwind Traders",
  "Halcyon Labs",
  "Pioneer Freight",
  "Summit Bank",
];

function DropdownSelectDemo() {
  const [value, setValue] = useState("Lead");
  return (
    <Dropdown
      trigger={<DropdownTrigger aria-label="Stage">{value}</DropdownTrigger>}
      selectionMode="single"
      selectedKeys={[value]}
      onSelectionChange={(keys) =>
        keys !== "all" && setValue(String([...keys][0] ?? value))
      }
    >
      {["Lead", "Qualified", "Won", "Lost"].map((o) => (
        <DropdownItem key={o} id={o}>
          {o}
        </DropdownItem>
      ))}
    </Dropdown>
  );
}

function ButtonsDemo() {
  return (
    <>
      {VARIANTS.map((v) => (
        <div key={v} className="flex items-start gap-3">
          {/* Fixed label column; only the buttons wrap, so a second line starts under the first button. h-11 = lg button height. */}
          <span className="flex h-11 w-24 shrink-0 items-center text-label-2-medium text-text-secondary">
            {v}
          </span>
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
            {(["sm", "md", "lg"] as const).map((s) => (
              <Button
                key={s}
                variant={v}
                size={s}
                leadingIcon={RiArrowRightLine}
              >
                Button
              </Button>
            ))}
            <Button variant={v} isDisabled>
              Disabled
            </Button>
            {v === "primary" && <Button isLoading>Saving</Button>}
            {v === "primary" && (
              <Button trailingIcon={RiExternalLinkLine}>Open</Button>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

function FilesDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="flex max-w-md flex-col gap-3">
      <FileUpload
        hint="or click to browse · PNG, JPG or PDF up to 10 MB"
        onFiles={(f) => setFiles((prev) => [...prev, ...f])}
      />
      {files.map((f, i) => (
        <FileUploadItem
          key={`${f.name}-${i}`}
          name={f.name}
          size={f.size}
          onRemove={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
        />
      ))}
      <FileUploadItem
        name="contract-final.pdf"
        size={2_400_000}
        progress={64}
        onRemove={() => {}}
      />
      <FileUploadItem
        name="discovery-call.mov"
        size={240_000_000}
        error="File is larger than 10 MB"
        onRemove={() => {}}
      />
      <FileUpload isDisabled onFiles={() => {}} />
      <FileUpload
        hint="PDF only"
        error="That file type isn't supported. Upload a PDF."
        onFiles={() => {}}
      />
    </div>
  );
}

export default function FormsGallery() {
  const [tags, setTags] = useState(["Enterprise", "Renewal", "Q4"]);
  return (
    <div className="flex flex-col gap-12 p-8">
      <Section title="Button">
        <ButtonsDemo />
      </Section>

      <Section title="Icon Button">
        {(
          [
            "primary",
            "secondary",
            "tertiary",
            "neutral",
            "ghost",
            "destructive",
          ] as const
        ).map((v) => (
          <Row key={v}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <IconButton
                key={s}
                variant={v}
                size={s}
                icon={v === "destructive" ? RiDeleteBinLine : RiAddLine}
                label="Add item"
              />
            ))}
            <IconButton
              variant={v}
              icon={RiAddLine}
              label="Add item"
              isDisabled
            />
          </Row>
        ))}
      </Section>

      <Section title="Button Group">
        <ButtonGroup aria-label="Form actions">
          <Button variant="ghost">Cancel</Button>
          <Button variant="secondary">Save draft</Button>
          <Button>Publish</Button>
        </ButtonGroup>
      </Section>

      <Section title="Link">
        <Row>
          <Link href="#">Learn more</Link>
          <Link href="#" icon={RiArrowRightLine}>
            View details
          </Link>
          <Link
            href="https://example.com"
            target="_blank"
            rel="noopener noreferrer"
            icon={RiExternalLinkLine}
          >
            Docs
          </Link>
          <Link isDisabled>Disabled</Link>
        </Row>
      </Section>

      <Section title="Text Input">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <Input
            label="Email"
            placeholder="name@company.com"
            leadingIcon={RiMailLine}
            hint="Used for deal updates"
          />
          <Input label="Full name" placeholder="Priya Shah" isRequired />
          <Input label="Disabled" placeholder="Not editable" isDisabled />
          <Input label="Read-only" value="Northwind Traders" isReadOnly />
          <Input
            label="Email"
            defaultValue="name@"
            error="Enter a valid email, like name@company.com"
          />
          <Input
            label="Username"
            defaultValue="sameer"
            success="Username is available"
          />
          <Input
            label="Budget"
            defaultValue="$120,000"
            warning="Above the usual range for this stage"
          />
          <Input
            label="Password"
            type="password"
            placeholder="At least 8 characters"
          />
          <Input label="Small" size="sm" placeholder="Compact field" />
        </div>
      </Section>

      <Section title="Helper Text">
        <div className="flex flex-col gap-2">
          <HelperText>Shown on the deal card</HelperText>
          <HelperText tone="error">Enter a deal name</HelperText>
          <HelperText tone="success">Contact saved</HelperText>
          <HelperText tone="warning">Close date is in the past</HelperText>
        </div>
      </Section>

      <Section title="Textarea">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <Textarea
            label="Notes"
            placeholder="Add a note"
            hint="Markdown supported"
          />
          <Textarea
            label="Notes"
            defaultValue="Call back"
            error="Write at least 20 characters"
          />
          <Textarea label="Notes" isDisabled placeholder="Disabled" />
        </div>
      </Section>

      <Section title="Search">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <SearchInput placeholder="Search deals" />
          <SearchInput label="Search" defaultValue="Acme" />
          <SearchInput placeholder="Disabled" isDisabled />
        </div>
      </Section>

      <Section title="Combobox">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <Combobox label="Account" placeholder="Search accounts">
            {ACCOUNTS.map((f) => (
              <ComboboxItem key={f} id={f}>
                {f}
              </ComboboxItem>
            ))}
          </Combobox>
          <Combobox label="Account" error="Choose an account from the list">
            {ACCOUNTS.map((f) => (
              <ComboboxItem key={f} id={f}>
                {f}
              </ComboboxItem>
            ))}
          </Combobox>
          <Combobox label="Account" isDisabled>
            <ComboboxItem id="acme">Acme Corp</ComboboxItem>
          </Combobox>
        </div>
      </Section>

      <Section title="Country Code / Phone">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <PhoneInput label="Phone" placeholder="555 000 1234" />
          <PhoneInput
            label="Phone"
            defaultCountry="NP"
            defaultValue="98"
            error="Enter a 10-digit number"
          />
          <PhoneInput label="Phone" isDisabled />
        </div>
      </Section>

      <Section title="Badge (Status Badge)">
        {(["default", "subtle"] as const).map((e) => (
          <Row key={e}>
            {BADGE_COLORS.map((c) => (
              <Badge key={c} color={c} emphasis={e} dot>
                {c}
              </Badge>
            ))}
          </Row>
        ))}
        <Row>
          {(["sm", "md", "lg"] as const).map((s) => (
            <Badge key={s} color="success" size={s} icon={RiStarLine}>
              Size {s}
            </Badge>
          ))}
        </Row>
      </Section>

      <Section title="Count Badge">
        {(["sm", "md", "lg"] as const).map((s) => (
          <Row key={s}>
            {(
              ["neutral", "primary", "positive", "warning", "negative"] as const
            ).map((a) => (
              <CountBadge
                key={a}
                appearance={a}
                size={s}
                value={a === "negative" ? 120 : 8}
              />
            ))}
            {(
              ["neutral", "primary", "positive", "warning", "negative"] as const
            ).map((a) => (
              <CountBadge
                key={`dot-${a}`}
                appearance={a}
                size={s}
                label={`${a} status`}
              />
            ))}
          </Row>
        ))}
      </Section>

      <Section title="Tag">
        {(["subtle", "outline"] as const).map((a) => (
          <Row key={a}>
            {TAG_COLORS.map((c) => (
              <Tag key={c} color={c} appearance={a}>
                {c}
              </Tag>
            ))}
          </Row>
        ))}
        <Row>
          {(["sm", "md", "lg"] as const).map((s) => (
            <Tag key={s} size={s} icon={RiShakeHandsLine}>
              Partner
            </Tag>
          ))}
          {tags.map((t) => (
            <Tag
              key={t}
              color="brand"
              onRemove={() => setTags((prev) => prev.filter((x) => x !== t))}
            >
              {t}
            </Tag>
          ))}
          <Tag onRemove={() => {}} isDisabled>
            Disabled
          </Tag>
        </Row>
      </Section>

      <Section title="Chip">
        <Row>
          <Chip icon={RiMailLine}>Email contact</Chip>
          <Chip type="filter">My deals</Chip>
          <Chip type="filter" defaultSelected>
            Closing this month
          </Chip>
          <Chip type="input" onRemove={() => {}}>
            Acme Corp
          </Chip>
          <Chip type="suggestion">Schedule follow-up</Chip>
          <Chip isDisabled>Disabled</Chip>
        </Row>
      </Section>

      <Section title="Checkbox">
        <Row>
          <Checkbox>Unchecked</Checkbox>
          <Checkbox defaultSelected>Checked</Checkbox>
          <Checkbox isIndeterminate>Indeterminate</Checkbox>
          <Checkbox isDisabled>Disabled</Checkbox>
          <Checkbox isDisabled defaultSelected>
            Disabled checked
          </Checkbox>
          <Checkbox isInvalid>Error</Checkbox>
          <Checkbox aria-label="Select row" />
        </Row>
        <CheckboxGroup
          label="Notifications"
          defaultValue={["email"]}
          hint="Choose any"
        >
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="sms">SMS</Checkbox>
          <Checkbox value="push">Push</Checkbox>
        </CheckboxGroup>
      </Section>

      <Section title="Radio">
        <RadioGroup label="Deal visibility" defaultValue="team">
          <Radio value="private">Only me</Radio>
          <Radio value="team">My team</Radio>
          <Radio value="org" isDisabled>
            Everyone (disabled)
          </Radio>
        </RadioGroup>
        <RadioGroup
          label="Contact method"
          orientation="horizontal"
          error="Choose how we should reach you"
        >
          <Radio value="email">Email</Radio>
          <Radio value="phone">Phone</Radio>
        </RadioGroup>
      </Section>

      <Section title="Radio Card">
        <RadioCardGroup label="Plan" defaultValue="starter">
          <RadioCard
            value="starter"
            eyebrow="Up to 5 seats"
            title="Starter"
            description="$29 per seat, billed monthly"
            icon={RiUserLine}
            help="Includes pipelines and contacts"
          />
          <RadioCard
            value="growth"
            variant="radio-start"
            eyebrow="Up to 25 seats"
            title="Growth"
            description="$49 per seat, billed monthly"
            icon={RiTeamLine}
          />
          <RadioCard
            value="enterprise"
            title="Enterprise"
            description="Contact sales to enable"
            isDisabled
          />
        </RadioCardGroup>
        <RadioCardGroup
          label="Workspace"
          orientation="horizontal"
          defaultValue="team"
        >
          <RadioCard
            value="solo"
            layout="vertical"
            title="Solo"
            description="Just you"
            icon={RiUserLine}
            help="One seat"
          />
          <RadioCard
            value="team"
            layout="vertical"
            variant="radio-start"
            title="Team"
            description="Up to 20 seats"
            icon={RiTeamLine}
          />
          <RadioCard
            value="org"
            layout="vertical"
            variant="selection"
            title="Organisation"
            description="Unlimited seats, SSO"
            icon={RiBuilding2Line}
          />
        </RadioCardGroup>
        <RadioCardGroup
          label="Billing"
          error="Select a billing option to continue"
        >
          <RadioCard
            value="card"
            title="Card"
            description="Visa, Mastercard, Amex"
          />
        </RadioCardGroup>
      </Section>

      <Section title="Switch">
        {(["primary", "info", "neutral", "success", "error"] as const).map(
          (intent) => (
            <Row key={intent}>
              <span className="w-24 text-label-2-medium text-text-secondary">
                {intent}
              </span>
              {(["sm", "md", "lg"] as const).map((s) => (
                <Switch
                  key={s}
                  intent={intent}
                  size={s}
                  defaultSelected
                  aria-label={`${intent} ${s}`}
                />
              ))}
              <Switch intent={intent}>Off</Switch>
              <Switch intent={intent} isDisabled defaultSelected>
                Disabled
              </Switch>
            </Row>
          ),
        )}
        <div className="flex w-fit items-center gap-3 rounded-large bg-surface-inverse p-3">
          <Switch intent="inverse" defaultSelected aria-label="Inverse on" />
          <Switch intent="inverse" aria-label="Inverse off" />
        </div>
      </Section>

      <Section title="Select">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <Select label="Stage" hint="Where the deal is today">
            <SelectItem id="lead">Lead</SelectItem>
            <SelectItem id="qualified">Qualified</SelectItem>
            <SelectItem id="won">Won</SelectItem>
          </Select>
          <Select
            label="Stage"
            error="Choose a stage"
            defaultSelectedKey="lead"
          >
            <SelectItem id="lead">Lead</SelectItem>
            <SelectItem id="won">Won</SelectItem>
          </Select>
          <Select label="Stage" isDisabled>
            <SelectItem id="lead">Lead</SelectItem>
          </Select>
        </div>
      </Section>

      <Section title="Dropdown">
        <Row>
          <Dropdown trigger={<DropdownTrigger aria-label="Pipeline" />}>
            {[
              "New business",
              "Renewals",
              "Expansion",
              "Partners",
              "Inbound",
            ].map((o) => (
              <DropdownItem key={o} id={o}>
                {o}
              </DropdownItem>
            ))}
          </Dropdown>
          <DropdownSelectDemo />
          <DropdownTrigger aria-label="Owner" isDisabled>
            Priya Shah
          </DropdownTrigger>
          <Dropdown
            trigger={
              <Button variant="secondary" trailingIcon={RiMore2Line}>
                Actions
              </Button>
            }
          >
            <DropdownSection title="Deal">
              <DropdownItem icon={RiPencilLine} shortcut="⌘E">
                Edit
              </DropdownItem>
              <DropdownItem
                icon={RiFileCopyLine}
                description="Creates a copy in Draft"
              >
                Duplicate
              </DropdownItem>
              <DropdownItem isDisabled>Move to pipeline</DropdownItem>
            </DropdownSection>
            <DropdownSeparator />
            <DropdownItem icon={RiDeleteBinLine} isDestructive>
              Delete
            </DropdownItem>
          </Dropdown>
          <Dropdown
            trigger={
              <IconButton
                icon={RiMore2Line}
                label="More options"
                variant="secondary"
              />
            }
            selectionMode="single"
            defaultSelectedKeys={["list"]}
          >
            <DropdownItem id="list">List view</DropdownItem>
            <DropdownItem id="board">Board view</DropdownItem>
          </Dropdown>
        </Row>
      </Section>

      <Section title="Date & Time Picker">
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <DatePicker label="Close date" hint="MM/DD/YYYY" />
          <DatePicker
            label="Close date"
            defaultValue={parseDate("2026-12-07")}
            error="Date must be in the future"
          />
          <TimeField label="Meeting time" defaultValue={new Time(9, 30)} />
          <DatePicker label="Disabled" isDisabled />
        </div>
        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <DatePicker
            label="Meeting (date + time)"
            className="md:col-span-2 md:max-w-xs"
            showTime
            defaultValue={parseDateTime("2026-04-20T09:41")}
          />
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <div className={pickerCard}>
            <Calendar
              aria-label="Calendar"
              defaultValue={parseDate("2026-12-07")}
            />
          </div>
          <div className={pickerCard}>
            <RangeCalendar
              aria-label="Date range"
              defaultValue={{
                start: parseDate("2026-12-14"),
                end: parseDate("2026-12-18"),
              }}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <TimeSelector defaultValue={new Time(9, 41)} />
          <TimeSelector defaultValue={new Time(9, 32)} defaultExpanded />
          <TimeSelector defaultValue={new Time(21, 32)} defaultExpanded />
        </div>
      </Section>

      <Section title="Slider">
        <div className="flex max-w-md flex-col gap-6">
          <Slider
            label="Probability"
            defaultValue={60}
            formatOptions={{ style: "unit", unit: "percent" }}
          />
          <Slider
            label="Deal size"
            minValue={0}
            maxValue={200_000}
            step={5_000}
            defaultValue={[40_000, 120_000]}
            formatOptions={{
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }}
          />
          <Slider label="Disabled" defaultValue={40} isDisabled />
        </div>
      </Section>

      <Section title="File Upload Dropzone">
        <FilesDemo />
      </Section>

      <Section title="Sentiment Scale">
        <SentimentScale label="How did the demo go?" defaultValue="4" />
        <SentimentScale label="Disabled" isDisabled />
      </Section>
    </div>
  );
}
