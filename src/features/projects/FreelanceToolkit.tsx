import { Fragment } from "react";
import { FREELANCE_TOOLKIT } from "../../content/projects";

export function FreelanceToolkit() {
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        Freelance toolkit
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
        {FREELANCE_TOOLKIT.map((tool, i) => (
          <Fragment key={tool}>
            {i > 0 && <span className="muted"> / </span>}
            {tool}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
