import { WaveHeading } from "../../components/ui/WaveHeading";
import { EXPERIENCE, type Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";
import { LogoStage } from "./LogoStage";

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
      <LogoStage label={t.logoLabel(entry.organization)} />
      <WaveHeading key={entry.id} lines={[entry.organization]} rest={entry.rest ?? 0} size="job" />
    </section>
  );
}
