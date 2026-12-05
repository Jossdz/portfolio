import { FREELANCE_INTRO } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";

export function FreelanceIntro() {
  const { tx } = usePrefs();
  return (
    <section className="g12">
      <p
        style={{ gridColumn: "7 / 13", margin: 0, fontSize: 24, lineHeight: 1.45, fontWeight: 300 }}
      >
        {tx(FREELANCE_INTRO)}
      </p>
    </section>
  );
}
