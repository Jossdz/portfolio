import { Fragment } from "react";
import { PROJECTS } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";

const TOOLKIT = [...new Set(PROJECTS.flatMap((p) => p.technologies))];

/** Every technology across the published projects. */
export function FreelanceToolkit() {
  const { t } = usePrefs();
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        {t.toolkit}
      </span>
      <p
        style={{
          gridColumn: "4 / 13",
          margin: 0,
          fontSize: "clamp(1.8rem, 4vw, 3.6rem)",
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          fontWeight: 200,
        }}
      >
        {TOOLKIT.map((tool, i) => (
          <Fragment key={tool}>
            {i > 0 && <span className="muted"> / </span>}
            {tool}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
