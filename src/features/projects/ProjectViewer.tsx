import { useState } from "react";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { Placeholder } from "../../components/ui/Placeholder";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { PROJECTS } from "../../content/projects";
import s from "./ProjectViewer.module.css";

/** Single-frame carousel: one project at a time, arrows plus a bar per project. */
export function ProjectViewer() {
  const [i, setI] = useState(0);
  const total = PROJECTS.length;
  const cur = PROJECTS[i];
  const go = (k: number) => setI((k + total) % total);

  return (
    <section aria-roledescription="carousel" aria-label="Projects" className={s.viewer}>
      <SectionLabel left="Selected projects" right="Step through" />
      <Placeholder label={`${cur.title} · 21:9`} />
      <div className={s.head}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 aria-live="polite" className={s.title}>
            {cur.title}
          </h2>
          <span className="meta muted">
            {cur.year} · {cur.role} · {cur.discipline} · {cur.client}
          </span>
        </div>
        <div className={s.controls}>
          <button
            type="button"
            className={`bare meta ${s.arrow}`}
            onClick={() => go(i - 1)}
            aria-label="Previous project"
          >
            ←
          </button>
          <span className="meta" style={{ minWidth: 72, textAlign: "center" }}>
            <span style={{ color: "var(--accent)" }}>{cur.n}</span> / {total}
          </span>
          <button
            type="button"
            className={`bare meta ${s.arrow}`}
            onClick={() => go(i + 1)}
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>
      <div className={s.bars} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
        {PROJECTS.map((p, k) => (
          <button
            key={p.n}
            type="button"
            className={`bare ${s.bar}`}
            aria-label={`Project ${p.n}`}
            aria-current={k === i}
            onClick={() => setI(k)}
          >
            <span />
          </button>
        ))}
      </div>
      <div className="g12" style={{ rowGap: 24, marginTop: 40 }}>
        <p className={s.text}>{cur.text}</p>
        {cur.slug && (
          <ButtonLink to="/projects/$slug" params={{ slug: cur.slug }} className={s.view}>
            View project →
          </ButtonLink>
        )}
        {cur.features.length > 0 && (
          <ol className={`meta ${s.features}`}>
            {cur.features.map((f, n) => (
              <li key={f.t} className="rule">
                <span className="muted">{String(n + 1).padStart(2, "0")}</span>
                <span>{f.t}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
