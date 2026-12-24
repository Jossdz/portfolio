import { Frame } from "../../components/ui/Frame";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { COMMUNITY, TALKS_INTRO } from "../../content/talks";
import { usePrefs } from "../../prefs/PrefsProvider";

/** Intro line plus the community the talks grew out of. */
export function TalksIntro() {
  const { t, tx } = usePrefs();
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div className="g12">
        <p
          style={{
            gridColumn: "7 / 13",
            margin: 0,
            fontSize: 24,
            lineHeight: 1.45,
            fontWeight: 300,
          }}
        >
          {tx(TALKS_INTRO)}
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <SectionLabel left={t.community} right={tx(COMMUNITY.role)} />
        <Frame src="/images/photos/talks-remix-community.webp" />
        <div className="g12" style={{ rowGap: 16 }}>
          <h2
            style={{
              gridColumn: "1 / 7",
              margin: 0,
              fontSize: "clamp(2rem, 4vw, 3.6rem)",
              lineHeight: 1,
              letterSpacing: "-0.03em",
              fontWeight: 400,
            }}
          >
            {COMMUNITY.name}
          </h2>
          <p
            className="muted"
            style={{ gridColumn: "7 / 13", margin: 0, fontSize: 18, lineHeight: 1.6 }}
          >
            {tx(COMMUNITY.summary)}
          </p>
        </div>
      </div>
    </section>
  );
}
