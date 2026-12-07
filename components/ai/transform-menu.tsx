"use client";

import { RiArrowDownSLine, RiContractLeftRightLine, RiEqualizerLine, RiMagicLine, RiText, RiTranslate2, RiAlignLeft } from "@remixicon/react";
import type { IconComponent } from "@/components/base/buttons/button";
import { Menu, MenuItem, MenuPopover, MenuTrigger } from "@/components/base/menu/menu";
import { AiActionButton, type AiActionButtonAppearance, type AiActionButtonSize } from "./ai-action-button";

/**
 * Transform (Figma 1411:2). A menu opened from an AI Action Button (Outline by default) with
 * AI-accented leading icons: Change tone · Translate · Make shorter · Make longer · Simplify.
 * Built on the shared Menu; restrained AI accent, no gradient.
 */
export type TransformAction = "change-tone" | "translate" | "shorter" | "longer" | "simplify";

const options: { id: TransformAction; label: string; icon: IconComponent }[] = [
  { id: "change-tone", label: "Change tone", icon: RiEqualizerLine },
  { id: "translate", label: "Translate", icon: RiTranslate2 },
  { id: "shorter", label: "Make shorter", icon: RiContractLeftRightLine },
  { id: "longer", label: "Make longer", icon: RiAlignLeft },
  { id: "simplify", label: "Simplify", icon: RiText },
];

export interface TransformMenuProps {
  onAction: (action: TransformAction) => void;
  appearance?: AiActionButtonAppearance;
  size?: AiActionButtonSize;
  isDisabled?: boolean;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export function TransformMenu({ onAction, appearance = "outline", size = "md", isDisabled, isOpen, onOpenChange }: TransformMenuProps) {
  return (
    <MenuTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      <AiActionButton
        appearance={appearance}
        size={size}
        icon={RiMagicLine}
        trailingIcon={RiArrowDownSLine}
        isDisabled={isDisabled}
        className="[&[aria-expanded=true]>svg:last-child]:rotate-180"
      >
        Transform
      </AiActionButton>
      <MenuPopover>
        <Menu aria-label="Transform" onAction={(key) => onAction(key as TransformAction)} className="w-60">
          {options.map((o) => (
            <MenuItem key={o.id} id={o.id} leadingIcon={o.icon} className="[&>svg:first-child]:text-ai-icon">
              {o.label}
            </MenuItem>
          ))}
        </Menu>
      </MenuPopover>
    </MenuTrigger>
  );
}
