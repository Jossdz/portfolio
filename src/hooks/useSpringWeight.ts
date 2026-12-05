import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/media";

const STIFFNESS = 90; // higher = snappier
const DAMPING = 13; // higher = less bounce (13 ≈ one soft overshoot)

/**
 * Springs an element's font weight between `rest` and `hover`. Returns the ref to attach and the
 * enter/leave handlers for whatever element should trigger it.
 */
export function useSpringWeight<T extends HTMLElement>(rest: number, hover: number) {
  const ref = useRef<T>(null);
  const s = useRef({ w: rest, v: 0, target: rest, raf: 0, last: 0 });

  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  const step = (now: number) => {
    const st = s.current;
    st.raf = 0;
    const dt = Math.min(0.05, st.last ? (now - st.last) / 1000 : 1 / 60);
    st.last = now;
    if (reducedMotion()) {
      st.w = st.target;
      st.v = 0;
    } else {
      st.v += (STIFFNESS * (st.target - st.w) - DAMPING * st.v) * dt;
      st.w += st.v * dt;
    }
    const settled = Math.abs(st.target - st.w) < 0.4 && Math.abs(st.v) < 0.4;
    if (settled) {
      st.w = st.target;
      st.v = 0;
    }
    if (ref.current) ref.current.style.fontVariationSettings = `'wght' ${st.w.toFixed(1)}`;
    if (settled) st.last = 0;
    else st.raf = requestAnimationFrame(step);
  };
  const to = (target: number) => {
    s.current.target = target;
    if (!s.current.raf) {
      s.current.last = 0;
      s.current.raf = requestAnimationFrame(step);
    }
  };

  return { ref, onPointerEnter: () => to(hover), onPointerLeave: () => to(rest) };
}
