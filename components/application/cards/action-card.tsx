"use client";

import type { RemixiconComponentType } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Card, CardFooter, CardText } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

type Action = { label: string; onPress?: () => void };

/** Action Card: one decision — icon tile + title, description, primary and optional secondary action. */
export function ActionCard({
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  isDisabled,
  className,
}: {
  icon: RemixiconComponentType;
  title: string;
  description: string;
  primaryAction: Action;
  secondaryAction?: Action;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card isDisabled={isDisabled} className={cx("gap-4", className)}>
      <CardText leading={<IconTile icon={icon} />} title={title} description={description} />
      <CardFooter>
        <Button variant="primary" size="md" isDisabled={isDisabled} onPress={primaryAction.onPress}>
          {primaryAction.label}
        </Button>
        {secondaryAction && (
          <Button variant="secondary" size="md" isDisabled={isDisabled} onPress={secondaryAction.onPress}>
            {secondaryAction.label}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
