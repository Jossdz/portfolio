import { Link } from "@tanstack/react-router";
import { Frame } from "../../components/ui/Frame";
import { WaveHeading } from "../../components/ui/WaveHeading";
import { EXPERIENCE, type Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";

export function JobHero({ entry, range }: { entry: Entry; range: string }) {
  const { t, tx, lang } = usePrefs();
  return (
    <section style={{ marginTop: "calc(min(140px, var(--hero-top)) - var(--section-gap))" }}>
      <div
        className="meta muted"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 24,
          marginBottom: 20,
        }}
      >
        {/* Back link lives in the meta row instead of taking its own row above the hero. */}
        <Link
          to="/$lang/experience/"
          params={{ lang }}
          activeOptions={{ exact: true }}
          className="nav"
          style={{ justifySelf: "start" }}
        >
          {t.backToOrbit}
        </Link>
        <span style={{ textAlign: "center" }}>
          {t.experienceN(EXPERIENCE.findIndex((e) => e.id === entry.id) + 1)}
          {entry.location && ` · ${tx(entry.location)}`}
        </span>
        <span style={{ textAlign: "right" }}>{range}</span>
      </div>
      <Frame
        src={entry.photo ?? "/images/photos/enter-experience.webp"}
        alt={entry.photoAlt && tx(entry.photoAlt)}
        ratio="16 / 8"
        eager
        fadeBottom
      />
      <WaveHeading key={entry.id} lines={[entry.organization]} rest={entry.rest ?? 0} size="job" />
    </section>
  );
}
