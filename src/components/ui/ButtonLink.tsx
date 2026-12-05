import { createLink } from "@tanstack/react-router";
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import s from "./ButtonLink.module.css";

type Variant = "primary" | "ghost";
type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };

const cls = (variant: Variant, className = "") => `meta ${s.btn} ${s[variant]} ${className}`;

/** Boxed mono-caps call to action for mail, external links and in-page anchors. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      className={cls(variant, className)}
      href={href}
      {...(external && { target: "_blank", rel: "noopener" })}
    >
      {children}
    </a>
  );
}

const StyledAnchor = forwardRef<HTMLAnchorElement, AnchorProps>(function StyledAnchor(
  { variant = "primary", className, ...props },
  ref,
) {
  return <a ref={ref} {...props} className={cls(variant, className)} />;
});

/** The same button for routes, with the router's full type checking on `to` and `params`. */
export const RouteButton = createLink(StyledAnchor);
