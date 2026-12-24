import { Frame } from "../../components/ui/Frame";
import { WaveHeading } from "../../components/ui/WaveHeading";
import { PROFILE } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";

/** I — Index: four facts over a wide image, with the statement overlapping its bottom edge. */
export function IndexSection() {
  const { t, tx } = usePrefs();
  // Break the headline into three lines: first word / next two / rest.
  const w = t.headline.split(" ");
  const lines = [w[0], w.slice(1, 3).join(" "), w.slice(3).join(" ")];
  return (
    <section style={{ paddingTop: 96, marginTop: -200 }}>
      <div className="meta g12 muted" style={{ rowGap: 6, marginBottom: 20 }}>
        <span style={{ gridColumn: "1 / 4", color: "var(--accent)" }}>{t.indexLabel}</span>
        <span style={{ gridColumn: "4 / 7" }}>
          {PROFILE.displayName}
          <br />
          {tx(PROFILE.shortTitle)}
        </span>
        <span style={{ gridColumn: "7 / 10" }}>
          {t.stackLine}
          <br />
          {t.deliveryLine}
        </span>
        <span style={{ gridColumn: "10 / 13", textAlign: "right" }}>
          {t.yearsLine}
          <br />
          {t.mentoredLine}
        </span>
      </div>
      <Frame src="/images/photos/home-hero.webp" fadeBottom />
      <WaveHeading key={t.headline} as="h2" size="statement" lines={lines} rest={13} />
    </section>
  );
}
