import { useState } from "react";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { TALKS } from "../../content/talks";
import { usePrefs } from "../../prefs/PrefsProvider";
import { TalkRow } from "./TalkRow";
import s from "./TalkSchedule.module.css";

/** Screening-schedule style list of talks; one row open at a time, the latest open first. */
export function TalkSchedule() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(TALKS[0].id);
  return (
    <section style={{ display: "flex", flexDirection: "column" }}>
      <SectionLabel left={t.programme} right={t.openRow} />
      <div className={`meta muted hide-sm ${s.cols} ${s.labels}`}>
        <span>{t.date}</span>
        <span>{t.talk}</span>
        <span>{t.venue}</span>
        <span />
      </div>
      {TALKS.map((talk) => (
        <TalkRow
          key={talk.id}
          talk={talk}
          open={open === talk.id}
          onToggle={() => setOpen(open === talk.id ? "" : talk.id)}
        />
      ))}
    </section>
  );
}
