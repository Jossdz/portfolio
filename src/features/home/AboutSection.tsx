/** II — Hey there. */
export function AboutSection() {
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        II — Hey there
      </span>
      <div style={{ gridColumn: "7 / 12", display: "flex", flexDirection: "column", gap: 28 }}>
        <p style={{ margin: 0, fontSize: 24, lineHeight: 1.45, fontWeight: 300 }}>
          I’m a senior frontend engineer with 8 years of experience building web systems that reach
          millions of users — robust, production-ready code in React, TypeScript and Node.js, built
          for the long run.
        </p>
        <p className="muted" style={{ margin: 0, fontSize: 17, lineHeight: 1.6 }}>
          I take ownership of complex problems, raise team standards and set shared best practices.
          As a mentor I’ve guided 230+ developers through fullstack JavaScript and TypeScript, and I
          design curriculum for industry professionals.
        </p>
      </div>
    </section>
  );
}
