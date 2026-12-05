import { Placeholder } from "../../components/ui/Placeholder";
import { WaveHeading } from "../../components/ui/WaveHeading";
import { usePrefs } from "../../prefs/PrefsProvider";

/** I — Index: four facts over a wide image, with the statement overlapping its bottom edge. */
export function IndexSection() {
  const { t } = usePrefs();
  // Break the headline into three lines: first word / next two / rest.
  const w = t.headline.split(" ");
  const lines = [w[0], w.slice(1, 3).join(" "), w.slice(3).join(" ")];
  return (
    <section style={{ paddingTop: 96, marginTop: -200 }}>
      <div className="meta g12 muted" style={{ rowGap: 6, marginBottom: 20 }}>
        <span style={{ gridColumn: "1 / 4", color: "var(--accent)" }}>I — Index</span>
        <span style={{ gridColumn: "4 / 7" }}>
          Jose Carlos Correa
          <br />
          Senior Frontend Engineer
        </span>
        <span style={{ gridColumn: "7 / 10" }}>
          React &amp; TypeScript
          <br />
          Educator
        </span>
        <span style={{ gridColumn: "10 / 13", textAlign: "right" }}>
          8 years
          <br />
          230+ devs mentored
        </span>
      </div>
      <Placeholder label="Hero image · 21:9 · monochrome" />
      <WaveHeading key={t.headline} as="h2" size="statement" lines={lines} rest={13} />
    </section>
  );
}
