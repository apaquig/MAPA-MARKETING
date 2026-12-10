import Link from "@/components/ui/Link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./Icon";

type Variant = "primary" | "dark" | "outline" | "outline-light";

export function ButtonLink({
  href, variant = "primary", small, arrow = true, children, className = "", ...rest
}: { href: string; variant?: Variant; small?: boolean; arrow?: boolean; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href">) {
  const cls = `btn btn-${variant} ${small ? "btn-sm" : ""} group ${className}`;
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Icon name="ArrowRight" size={17} strokeWidth={2.25} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}
