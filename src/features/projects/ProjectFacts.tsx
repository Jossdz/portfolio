import type { Project } from "../../content/projects";

/** Role / Discipline / Client / Live, in four ruled columns. */
export function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    ["Role", project.role],
    ["Discipline", project.discipline],
    ["Client", project.client],
  ];
  return (
    <section style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 24 }}>
      {facts.map(([k, v]) => (
        <Fact key={k} label={k}>
          {v}
        </Fact>
      ))}
      <Fact label="Live">
        <a className="nav" href={project.live} style={{ padding: 0 }}>
          [ Link ] ↗
        </a>
      </Fact>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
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
