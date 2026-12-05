import type { ReactNode } from "react";
import type { Project } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";

/** Role / Stack / Live site, in ruled columns. */
export function ProjectFacts({ project }: { project: Project }) {
  const { t, tx } = usePrefs();
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 24,
      }}
    >
      <Fact label={t.role}>{tx(project.role)}</Fact>
      <Fact label={t.stack}>{project.technologies.join(" · ")}</Fact>
      <Fact label={t.liveSite}>
        <a
          className="nav"
          href={project.liveUrl}
          target="_blank"
          rel="noopener"
          style={{ padding: 0 }}
        >
          {new URL(project.liveUrl).host} ↗
        </a>
      </Fact>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      className="rule"
      style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 14 }}
    >
      <span className="meta muted">{label}</span>
      <span style={{ fontSize: 18 }}>{children}</span>
    </div>
  );
}
