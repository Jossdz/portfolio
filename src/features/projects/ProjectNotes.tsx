import type { Project } from "../../content/projects";

/** Stack and outcome, label left, text right. */
export function ProjectNotes({ project }: { project: Project }) {
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        Stack
      </span>
      <p
        style={{
          gridColumn: "4 / 13",
          margin: 0,
          fontSize: "clamp(1.6rem, 3.2vw, 3rem)",
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
          fontWeight: 200,
        }}
      >
        {project.stack}
      </p>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        Outcome
      </span>
      <p
        style={{ gridColumn: "4 / 12", margin: 0, fontSize: 20, lineHeight: 1.55, fontWeight: 300 }}
      >
        {project.outcome}
      </p>
    </section>
  );
}
