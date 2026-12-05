import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader/SiteHeader";
import s from "./PageShell.module.css";

type Props = {
  children: ReactNode;
  /** Rendered above <main>, outside the content column (the home intro). */
  before?: ReactNode;
  /** Pull <main> up over `before` (home only). */
  overlap?: boolean;
  /** Pages with a #contact section link to it from the header; the rest show the email in the footer. */
  hasContact?: boolean;
};

export function PageShell({ children, before, overlap = false, hasContact = true }: Props) {
  return (
    // Clips the header's full-bleed background so the page never scrolls sideways.
    <div className={s.root}>
      {before}
      <main className={`${s.main} ${overlap ? s.overlap : ""}`}>
        <div className={s.column}>
          <SiteHeader hasContact={hasContact} />
          {children}
          <SiteFooter showEmail={!hasContact} />
        </div>
      </main>
    </div>
  );
}
