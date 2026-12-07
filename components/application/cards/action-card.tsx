"use client";

import type { RemixiconComponentType } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Card, CardBody, CardFooter } from "@/components/base/card/card";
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
    <Card isDisabled={isDisabled} className={cx("gap-3", className)}>
      <div className="flex w-full items-start gap-2">
        <IconTile icon={icon} />
        <h3 className="min-w-0 flex-1 text-label-1-medium text-text-primary">{title}</h3>
      </div>
      <CardBody>{description}</CardBody>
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
