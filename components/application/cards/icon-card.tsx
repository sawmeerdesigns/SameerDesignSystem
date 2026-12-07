import type { RemixiconComponentType } from "@remixicon/react";

import { Card, CardBody } from "@/components/base/card/card";
import { cx } from "@/utils/cx";
import { IconTile } from "./icon-tile";

/** Card with Icon: icon tile above a title and description (features, categories, settings sections). */
export function IconCard({
  icon,
  title,
  description,
  isDisabled,
  className,
}: {
  icon: RemixiconComponentType;
  title: string;
  description?: string;
  isDisabled?: boolean;
  className?: string;
}) {
  return (
    <Card isDisabled={isDisabled} className={cx("gap-3", className)}>
      <IconTile icon={icon} />
      <div className="flex flex-col gap-1">
        <h3 className="text-label-1-medium text-text-primary">{title}</h3>
        {description && <CardBody>{description}</CardBody>}
      </div>
    </Card>
  );
}
