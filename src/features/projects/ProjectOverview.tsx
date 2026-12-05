import type { Project } from "../../content/projects";

export function ProjectOverview({ project }: { project: Project }) {
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        Overview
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
          {project.text}
        </p>
        <p className="muted" style={{ margin: 0, fontSize: 18, lineHeight: 1.6 }}>
          {project.context}
        </p>
      </div>
    </section>
  );
}
