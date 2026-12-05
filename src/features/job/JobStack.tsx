import { SectionLabel } from "../../components/ui/SectionLabel";

export function JobStack({ tools }: { tools: string[] }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionLabel left="Stack" right={`${tools.length} tools`} />
      <p
        style={{
          margin: 0,
          fontSize: "clamp(1.4rem, 2.6vw, 2.4rem)",
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
          fontWeight: 200,
        }}
      >
        {tools.join(" / ")}
      </p>
    </section>
  );
}
