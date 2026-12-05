import { useState } from "react";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { TALKS } from "../../content/talks";
import { TalkRow } from "./TalkRow";
import s from "./TalkSchedule.module.css";

const NEWEST_FIRST = TALKS.toReversed();

/** Screening-schedule style list of talks; one row open at a time. */
export function TalkSchedule() {
  const [open, setOpen] = useState(0);
  return (
    <section style={{ display: "flex", flexDirection: "column" }}>
      <SectionLabel left="Programme" right="Open a row for details" />
      <div className={`meta muted hide-sm ${s.cols} ${s.labels}`}>
        <span>Date</span>
        <span>Talk</span>
        <span>Venue</span>
        <span />
      </div>
      {NEWEST_FIRST.map((talk, i) => (
        <TalkRow
          key={talk.at}
          talk={talk}
          open={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </section>
  );
}
