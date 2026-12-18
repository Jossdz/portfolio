import { SectionLabel } from "../../components/ui/SectionLabel";
import { PROFILE } from "../../content/profile";
import { TALKS } from "../../content/talks";
import { usePrefs } from "../../prefs/PrefsProvider";
import { EnterCell, Void } from "./EnterCell";
import s from "./EnterGrid.module.css";

const at = (gridColumn: string, gridRow: string) => ({ gridColumn, gridRow });

/** V — Enter: an asymmetric grid of four doors with deliberate voids between them. */
export function EnterGrid() {
  const { t } = usePrefs();
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left={t.enterLabel} right={t.enterHint} />
      <nav aria-label={t.enterHint} className={s.grid}>
        <EnterCell
          to="/$lang/experience/"
          big
          area={at("1 / 6", "1 / 4")}
          kicker="2018 → 2026"
          title={t.experience}
          text={t.experienceDoor}
          image="/images/photos/enter-experience.webp"
        />
        <Void area={at("6 / 8", "1 / 2")} />
        <EnterCell
          to="/$lang/freelance/"
          area={at("8 / 11", "1 / 3")}
          kicker={t.freelanceKicker}
          title={t.freelance}
          text={t.freelanceDoor}
          image="/images/photos/enter-freelance.webp"
        />
        <Void area={at("11 / 13", "1 / 3")} />
        <Void area={at("6 / 8", "2 / 4")} />
        <EnterCell
          to="/$lang/talks/"
          area={at("8 / 13", "3 / 5")}
          kicker={t.talksKicker(TALKS.length)}
          title={t.talks}
          text={t.talksDoor}
          image="/images/photos/enter-talks.webp"
        />
        <Void area={at("1 / 3", "4 / 5")} />
        <EnterCell
          href="#contact"
          area={at("3 / 6", "4 / 5")}
          kicker={t.contactKicker}
          title={t.contact}
          text={PROFILE.email}
          image="/images/photos/enter-contact.webp"
        />
        <Void area={at("6 / 8", "4 / 5")} />
      </nav>
    </section>
  );
}
