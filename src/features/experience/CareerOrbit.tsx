import { Link } from "@tanstack/react-router";
import type { Entry } from "../../content/experience";
import { TALKS } from "../../content/talks";
import { toFraction } from "../../lib/dates";
import { usePrefs } from "../../prefs/PrefsProvider";
import { arcGradient, arcsOf, ringGeometry, yearToPoint } from "./orbitMath";
import s from "./CareerOrbit.module.css";

const YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i);

type Props = {
  entries: Entry[];
  active: number;
  onPick: (i: number) => void;
  rangeOf: (e: Entry) => string;
};

/** Concentric rings, one per chapter, lit across its dates; dots on the inner track are talks. */
export function CareerOrbit({ entries, active, onPick, rangeOf }: Props) {
  const { t, tx, lang } = usePrefs();
  const cur = entries[active];
  return (
    <div className={s.orbit}>
      <div aria-hidden="true" className={s.track} />
      {YEARS.map((y) => (
        <span
          key={y}
          className={`meta muted ${s.year}`}
          aria-hidden="true"
          style={yearToPoint(y, 48.5)}
        >
          ’{String(y).slice(2)}
        </span>
      ))}
      {entries.map((entry, i) => {
        const { inset, mask } = ringGeometry(i);
        return (
          <div
            key={entry.id}
            aria-hidden="true"
            className={s.ring}
            data-on={i === active}
            onClick={() => onPick(i)}
            style={{
              inset,
              background: `${arcGradient(arcsOf(entry), "var(--rc)")}, rgb(var(--lr) / 0.06)`,
              mask: `radial-gradient(farthest-side, transparent ${mask}, #000 ${mask})`,
            }}
          />
        );
      })}
      <div className={s.center}>
        <span className={s.co}>{cur.organization}</span>
        <span className="meta muted" style={{ fontSize: 11 }}>
          {rangeOf(cur)}
        </span>
      </div>
      {TALKS.map((talk) => (
        <Link
          key={talk.id}
          to="/$lang/talks/"
          params={{ lang }}
          className={s.dot}
          aria-label={t.talkDot(tx(talk.title))}
          title={t.talkDot(tx(talk.title))}
          style={yearToPoint(toFraction(talk.date, "start") + 0.04, 44.5)}
        >
          <span className={s.pip} />
        </Link>
      ))}
    </div>
  );
}
