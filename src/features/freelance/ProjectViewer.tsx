import { useState } from "react";
import { ButtonLink, RouteButton } from "../../components/ui/ButtonLink";
import { Placeholder } from "../../components/ui/Placeholder";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { PROJECTS } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./ProjectViewer.module.css";

/** Single-frame carousel: one project at a time, arrows plus a bar per project. */
export function ProjectViewer() {
  const { t, tx, lang } = usePrefs();
  const [i, setI] = useState(0);
  const total = PROJECTS.length;
  const cur = PROJECTS[i];
  const n = (k: number) => String(k + 1).padStart(2, "0");
  const go = (k: number) => setI((k + total) % total);

  return (
    <section aria-roledescription="carousel" aria-label={t.selectedProjects} className={s.viewer}>
      <SectionLabel left={t.selectedProjects} right={t.stepThrough} />
      <Placeholder label={`${tx(cur.title)} · 21:9`} />
      <div className={s.head}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 aria-live="polite" className={s.title}>
            {tx(cur.title)}
          </h2>
          <span className="meta muted">
            {tx(cur.subtitle)} · {cur.technologies.join(" · ")}
          </span>
        </div>
        <div className={s.controls}>
          <button
            type="button"
            className={`bare meta ${s.arrow}`}
            onClick={() => go(i - 1)}
            aria-label={t.prevProject}
          >
            ←
          </button>
          <span className="meta" style={{ minWidth: 72, textAlign: "center" }}>
            <span style={{ color: "var(--accent)" }}>{n(i)}</span> /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            className={`bare meta ${s.arrow}`}
            onClick={() => go(i + 1)}
            aria-label={t.nextProjectAria}
          >
            →
          </button>
        </div>
      </div>
      <div className={s.bars} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
        {PROJECTS.map((p, k) => (
          <button
            key={p.slug}
            type="button"
            className={`bare ${s.bar}`}
            aria-label={t.projectN(n(k))}
            aria-current={k === i}
            onClick={() => setI(k)}
          >
            <span />
          </button>
        ))}
      </div>
      <div className="g12" style={{ rowGap: 24, marginTop: 40 }}>
        <p className={s.text}>{tx(cur.overview)}</p>
        <div className={s.view} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <RouteButton to="/$lang/freelance/$slug/" params={{ lang, slug: cur.slug }}>
            {t.viewProject}
          </RouteButton>
          <ButtonLink href={cur.liveUrl} variant="ghost">
            {t.visitSite}
          </ButtonLink>
        </div>
        <ol className={`meta ${s.features}`}>
          {cur.ownership.map((o, k) => (
            <li key={o.en} className="rule">
              <span className="muted">{n(k)}</span>
              <span>{tx(o)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
