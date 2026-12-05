import { Link } from "@tanstack/react-router";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { Placeholder } from "../../components/ui/Placeholder";
import { SectionLabel } from "../../components/ui/SectionLabel";
import type { Highlight } from "../../content/jobs";
import s from "./Highlights.module.css";

/** "Shipped": one highlight runs full width at 21:9, more sit in pairs at 3:2. */
export function Highlights({ items }: { items: Highlight[] }) {
  const single = items.length === 1;
  const linksToProjects = items.some((h) => h.href);
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <SectionLabel left="Shipped" right="Highlights" />
      <div
        className={s.grid}
        style={{ gridTemplateColumns: `repeat(${single ? 1 : 2}, minmax(0, 1fr))` }}
      >
        {items.map((h) => {
          const body = (
            <>
              <Placeholder label={h.title} ratio={single ? "21 / 9" : "3 / 2"} />
              <div className={s.caption}>
                <span className={s.title}>{h.title}</span>
                <span className="meta muted">{h.href ? `${h.year} · View project →` : h.year}</span>
              </div>
            </>
          );
          return h.href ? (
            <Link key={h.title} to={h.href} className={s.card}>
              {body}
            </Link>
          ) : (
            <div key={h.title} className={s.card}>
              {body}
            </div>
          );
        })}
      </div>
      {linksToProjects && (
        <ButtonLink to="/projects" variant="ghost" className={s.all}>
          See all projects →
        </ButtonLink>
      )}
    </section>
  );
}
