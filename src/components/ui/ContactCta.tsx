import { MAILTO, SOCIAL } from "../../content/site";
import { usePrefs } from "../../prefs/PrefsProvider";
import { ButtonLink } from "./ButtonLink";
import { SectionLabel } from "./SectionLabel";
import s from "./ContactCta.module.css";

/** Closing contact block on section pages: one question with a bold phrase, plus mail and LinkedIn. */
export function ContactCta({
  lead,
  bold,
  tail = "?",
}: {
  lead: string;
  bold: string;
  tail?: string;
}) {
  const { t } = usePrefs();
  return (
    <section id="contact" className={s.section}>
      <SectionLabel left="Contact" right="Open to senior frontend roles" />
      <div className={s.row}>
        <p className={s.question}>
          {lead} <strong>{bold}</strong>
          {tail}
        </p>
        <ContactButtons label={t.touch} />
      </div>
    </section>
  );
}

export function ContactButtons({ label }: { label: string }) {
  return (
    <div className={s.buttons}>
      <ButtonLink href={MAILTO}>{label}</ButtonLink>
      <ButtonLink href={SOCIAL.linkedin} variant="ghost">
        Connect on LinkedIn ↗
      </ButtonLink>
    </div>
  );
}
