import { Link } from "@tanstack/react-router";
import type { Job } from "../../content/jobs";
import { TALKS } from "../../content/talks";
import { ringGeometry, yearToDeg, yearToPoint } from "./orbitMath";
import s from "./CareerOrbit.module.css";

const YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i);

type Props = { jobs: Job[]; active: number; onPick: (i: number) => void };

/** Concentric rings, one per job, each lit across its years; dots on the inner track are talks. */
export function CareerOrbit({ jobs, active, onPick }: Props) {
  const cur = jobs[active];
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
      {jobs.map((job, i) => {
        const { inset, mask } = ringGeometry(i);
        const from = `${yearToDeg(job.from).toFixed(1)}deg`;
        const to = `${yearToDeg(job.to).toFixed(1)}deg`;
        return (
          <div
            key={job.slug}
            aria-hidden="true"
            className={s.ring}
            data-on={i === active}
            onClick={() => onPick(i)}
            style={{
              inset,
              background: `conic-gradient(from 0deg, transparent 0deg ${from}, var(--rc) ${from} ${to}, transparent ${to} 360deg), rgb(var(--lr) / 0.06)`,
              mask: `radial-gradient(farthest-side, transparent ${mask}, #000 ${mask})`,
            }}
          />
        );
      })}
      <div className={s.center}>
        <span className={s.co}>{cur.co}</span>
        <span className="meta muted" style={{ fontSize: 11 }}>
          {cur.yr}
        </span>
      </div>
      {TALKS.map((talk) => (
        <Link
          key={talk.at}
          to="/talks"
          className={s.dot}
          aria-label={`Talk: ${talk.title}`}
          title={`Talk: ${talk.title}`}
          style={yearToPoint(talk.at, 44.5)}
        >
          <span className={s.pip} />
        </Link>
      ))}
    </div>
  );
}
