"use client";

import { RiMore2Line } from "@remixicon/react";

import { IconButton } from "@/components/base/buttons/icon-button";
import { Card, CardBody, CardHeader } from "@/components/base/card/card";

/** Basic Card: title, optional description, optional overflow menu (Icon Button Ghost Small · more_vert). */
export function BasicCard({
  title,
  description,
  onMenuPress,
  isDisabled,
  className,
}: {
  title: string;
  description?: string;
  /** Shows the more_vert menu button when set. */
  onMenuPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card isDisabled={isDisabled} className={className}>
      <CardHeader
        title={title}
        action={
          onMenuPress && (
            <IconButton icon={RiMore2Line} label={`More actions for ${title}`} variant="ghost" size="sm" isDisabled={isDisabled} onPress={onMenuPress} />
          )
        }
      />
      {description && <CardBody>{description}</CardBody>}
    </Card>
  );
}
