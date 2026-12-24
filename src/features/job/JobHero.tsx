import { Frame } from "../../components/ui/Frame";
import { WaveHeading } from "../../components/ui/WaveHeading";
import { EXPERIENCE, type Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";

export function JobHero({ entry, range }: { entry: Entry; range: string }) {
  const { t, tx } = usePrefs();
  return (
    <section style={{ marginTop: -60 }}>
      <div
        className="meta muted"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 24,
          marginBottom: 20,
        }}
      >
        <span>{t.experienceN(EXPERIENCE.findIndex((e) => e.id === entry.id) + 1)}</span>
        <span style={{ textAlign: "center" }}>{entry.location && tx(entry.location)}</span>
        <span style={{ textAlign: "right" }}>{range}</span>
      </div>
      <Frame src={entry.photo ?? "/images/photos/enter-experience.webp"} ratio="16 / 8" eager />
      <WaveHeading key={entry.id} lines={[entry.organization]} rest={entry.rest ?? 0} size="job" />
    </section>
  );
}
