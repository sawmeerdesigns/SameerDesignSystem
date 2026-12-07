import type { ReactNode } from "react";
import { buttonStyles } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

/** Button looks for links (the CTAs navigate, so they are <a>, not <button>). */
export const linkButton = {
  primary: cx(buttonStyles.base, buttonStyles.size.lg, buttonStyles.variant.primary),
  secondary: cx(buttonStyles.base, buttonStyles.size.lg, buttonStyles.variant.secondary),
};

/** Page-width container: 1200 max, 24 gutters. */
export const container = "mx-auto w-full max-w-300 px-6";

/** Vertical rhythm between sections: 96 on phones, 128 from lg. */
export const sectionSpace = "pt-24 lg:pt-32";

/** Centred section intro: optional slot above (the typed command), h2, sub and actions. */
export function SectionIntro({
  id,
  above,
  title,
  children,
  actions,
}: {
  id: string;
  above?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-160 flex-col items-center gap-4 text-center">
      {above}
      <h2 id={id} className="text-balance text-title-1-semibold text-text-primary">
        {title}
      </h2>
      {children && <p className="max-w-140 text-pretty text-body-1-regular text-text-secondary">{children}</p>}
      {actions && <div className="mt-4 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
