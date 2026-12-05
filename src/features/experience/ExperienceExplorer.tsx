import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { jobBySlug, ORBIT_ORDER, type Job } from "../../content/jobs";
import { reducedMotion } from "../../lib/media";
import { CareerOrbit } from "./CareerOrbit";
import { ChapterList } from "./ChapterList";
import { ChapterPanel } from "./ChapterPanel";
import s from "./ExperienceExplorer.module.css";

const JOBS_IN_ORBIT = ORBIT_ORDER.map((slug) => jobBySlug(slug)).filter((j): j is Job => !!j);

/** Orbit + chapter list + panel; picking a ring or row swaps the panel. */
export function ExperienceExplorer() {
  const [active, setActive] = useState(1); // Team Liquid
  const panel = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = panel.current;
    if (!el || reducedMotion()) return;
    el.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: 420,
        easing: "cubic-bezier(.2,.7,.2,1)",
      },
    );
  }, [active]);

  const pick = (i: number) => {
    setActive(i);
    revealPanel(panel.current);
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 56 }}>
      <SectionLabel left="Orbit of a career" right="One turn = 2017 → 2026 · dots are talks" />
      <div className={s.layout}>
        <div className={s.wheel}>
          <CareerOrbit jobs={JOBS_IN_ORBIT} active={active} onPick={pick} />
        </div>
        <div className={s.side}>
          <ChapterList jobs={JOBS_IN_ORBIT} active={active} onPick={pick} />
          <ChapterPanel ref={panel} job={JOBS_IN_ORBIT[active]} />
        </div>
      </div>
    </section>
  );
}

/** On narrow screens the panel sits under the wheel; scroll it into view below the sticky header. */
function revealPanel(el: HTMLElement | null) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const stacked = r.left < innerWidth * 0.3;
      if (!stacked || (r.top >= 0 && r.top < innerHeight * 0.55)) return;
      const head = document.querySelector("header");
      const offset = (head?.getBoundingClientRect().height ?? 0) + 20;
      scrollTo({ top: scrollY + r.top - offset, behavior: reducedMotion() ? "auto" : "smooth" });
    }),
  );
}
