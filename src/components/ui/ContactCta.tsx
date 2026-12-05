import { MAILTO, PROFILE } from "../../content/profile";
import type { L } from "../../content/types";
import { usePrefs } from "../../prefs/PrefsProvider";
import { ButtonLink } from "./ButtonLink";
import { SectionLabel } from "./SectionLabel";
import s from "./ContactCta.module.css";

type Question = { lead: string; bold: string; tail: string };

/** Closing contact block on section pages: one question with a bold phrase, plus mail and LinkedIn. */
export function ContactCta({
  question,
  mail,
}: {
  question: Question;
  mail?: { href: L; label: string };
}) {
  const { t, tx } = usePrefs();
  return (
    <section id="contact" className={s.section}>
      <SectionLabel left={t.contact} right={t.openTo} />
      <div className={s.row}>
        <p className={s.question}>
          {question.lead} <strong>{question.bold}</strong>
          {question.tail}
        </p>
        <ContactButtons href={tx(mail?.href ?? MAILTO)} label={mail?.label ?? t.touch} />
      </div>
    </section>
  );
}

export function ContactButtons({ href, label }: { href: string; label: string }) {
  const { t } = usePrefs();
  return (
    <div className={s.buttons}>
      <ButtonLink href={href}>{label}</ButtonLink>
      <ButtonLink href={PROFILE.links.linkedin} variant="ghost">
        {t.connectLinkedIn}
      </ButtonLink>
    </div>
  );
}
