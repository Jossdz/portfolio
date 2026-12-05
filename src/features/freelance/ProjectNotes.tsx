import type { Project } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";

/** Outcome, label left, text right. */
export function ProjectNotes({ project }: { project: Project }) {
  const { t, tx } = usePrefs();
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        {t.outcome}
      </span>
      <p
        style={{
          gridColumn: "4 / 12",
          margin: 0,
          fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
          lineHeight: 1.35,
          letterSpacing: "-0.015em",
          fontWeight: 300,
        }}
      >
        {tx(project.outcome)}
      </p>
    </section>
  );
}
