import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import s from "./ButtonLink.module.css";

type Props = { children: ReactNode; variant?: "primary" | "ghost"; className?: string } & (
  | { href: string; to?: never }
  | { to: LinkProps["to"]; params?: LinkProps["params"]; href?: never }
);

/** Boxed mono-caps call to action. `href` for mail/external links, `to` for routes. */
export function ButtonLink({ children, variant = "primary", className = "", ...link }: Props) {
  const cls = `meta ${s.btn} ${s[variant]} ${className}`;
  if (link.href !== undefined) {
    const external = link.href.startsWith("http");
    return (
      <a className={cls} href={link.href} {...(external && { target: "_blank", rel: "noopener" })}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} to={link.to} params={link.params}>
      {children}
    </Link>
  );
}
