import type { ReactNode } from "react";

import { Card, CardBody, CardFooter } from "@/components/base/card/card";
import { cx } from "@/utils/cx";

/** Card with Image: full-bleed media on top, title + description below, optional footer actions. */
export function ImageCard({
  src,
  alt,
  title,
  description,
  footer,
  className,
}: {
  src: string;
  /** Describe the image; pass "" only when it is purely decorative. */
  alt: string;
  title: string;
  description?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cx("gap-0 overflow-hidden p-0", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- consumer-supplied URL, any host */}
      <img src={src} alt={alt} className="aspect-video w-full object-cover" />
      <div className="flex flex-col gap-1 p-4">
        <h3 className="text-label-1-medium text-text-primary">{title}</h3>
        {description && <CardBody>{description}</CardBody>}
        {footer && <CardFooter className="pt-2">{footer}</CardFooter>}
      </div>
    </Card>
  );
}
