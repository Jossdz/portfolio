import type { Project } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";

/** Overview with the problem it solved underneath. */
export function ProjectOverview({ project }: { project: Project }) {
  const { t, tx } = usePrefs();
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        {t.overview}
      </span>
      <div style={{ gridColumn: "4 / 12", display: "flex", flexDirection: "column", gap: 22 }}>
        <p
          style={{
            margin: 0,
            fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)",
            lineHeight: 1.3,
            letterSpacing: "-0.015em",
            fontWeight: 300,
          }}
        >
          {tx(project.overview)}
        </p>
        <span className="meta muted">{t.problem}</span>
        <p className="muted" style={{ margin: 0, fontSize: 18, lineHeight: 1.6 }}>
          {tx(project.problem)}
        </p>
      </div>
    </section>
  );
}
