import { ButtonLink, RouteButton } from "../../components/ui/ButtonLink";
import { PROFILE } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";

/** II — Hey there: summary, community line, and the hero actions. */
export function AboutSection() {
  const { t, tx, lang } = usePrefs();
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        {t.aboutLabel}
      </span>
      <div style={{ gridColumn: "7 / 12", display: "flex", flexDirection: "column", gap: 28 }}>
        <p style={{ margin: 0, fontSize: 24, lineHeight: 1.45, fontWeight: 300 }}>
          {tx(PROFILE.summary)}
        </p>
        <p className="muted" style={{ margin: 0, fontSize: 17, lineHeight: 1.6 }}>
          {tx(PROFILE.community)}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <ButtonLink href="#selected-work">{t.viewWork}</ButtonLink>
          {PROFILE.resumePdf && (
            <ButtonLink href={PROFILE.resumePdf} variant="ghost">
              {t.resume}
            </ButtonLink>
          )}
          <RouteButton to="/$lang/talks/" params={{ lang }} variant="ghost">
            {t.exploreTalks}
          </RouteButton>
        </div>
      </div>
    </section>
  );
}
