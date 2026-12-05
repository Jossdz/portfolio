import { useEffect, type RefObject } from "react";
import { coarsePointer, reducedMotion } from "../lib/media";

const BASE = 200;
const PEAK = 700;
const TILT_RANGE = 25; // degrees of left/right tilt that sweep the whole title
const FALLBACK = [
  [69, 101, 184],
  [99, 129, 195],
  [146, 165, 202],
];

type DeviceOrientationWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/** One device-orientation listener shared by every wave heading on the page. */
const tilt = { on: false, subs: new Set<(deg: number) => void>(), dragUntil: 0 };

function startTilt() {
  if (tilt.on) return;
  tilt.on = true;
  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma == null || e.beta == null) return;
      const a = screen.orientation?.angle ?? 0;
      const deg =
        a === 90 ? e.beta : a === -90 || a === 270 ? -e.beta : a === 180 ? -e.gamma : e.gamma;
      tilt.subs.forEach((fn) => fn(deg));
    },
    { passive: true },
  );
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((n) => (n.dataset.tilt = "on"));
}

/**
 * Variable-weight wave across the `.lv` letters of a heading: follows the cursor's x across the
 * whole screen, a finger drag, or the phone's tilt (iOS asks permission on tap).
 */
export function useHeadlineWave(ref: RefObject<HTMLElement | null>, rest: number, text: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = reducedMotion();
    const letters = () => Array.from(el.querySelectorAll<HTMLElement>(".lv"));
    const st = { cur: null as number | null, target: 0, raf: 0 };
    const centerX = (n: HTMLElement, left: number) => {
      const r = n.getBoundingClientRect();
      return r.left + r.width / 2 - left;
    };
    const restX = () => {
      const L = letters();
      const n = L[Math.min(rest, L.length - 1)];
      return n ? centerX(n, el.getBoundingClientRect().left) : 0;
    };

    const apply = () => {
      if (st.cur === null) return;
      const b = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const R = (parseFloat(cs.fontSize) || 100) * 1.1;
      const W = ["--w0", "--w1", "--w2"].map((v, j) => {
        const p = cs.getPropertyValue(v).trim().split(/[ ,]+/).map(Number);
        return p.length === 3 && !p.some(Number.isNaN) ? p : FALLBACK[j];
      });
      for (const n of letters()) {
        const dx = centerX(n, b.left) - st.cur;
        const g = Math.exp(-(dx * dx) / (R * R));
        const w = (BASE + (PEAK - BASE) * g).toFixed(0);
        const k = g < 0.5 ? g * 2 : (g - 0.5) * 2;
        const [A, B] = g < 0.5 ? [W[0], W[1]] : [W[1], W[2]];
        n.style.color = `rgb(${A.map((c, i) => Math.round(c + (B[i] - c) * k)).join(",")})`;
        n.style.fontVariationSettings = `'wght' ${w}`;
        n.style.fontWeight = w;
      }
    };

    const ease = reduce ? 1 : 0.16;
    const tick = () => {
      if (st.cur === null) return;
      st.cur += (st.target - st.cur) * ease;
      apply();
      st.raf = Math.abs(st.target - st.cur) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => {
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    };
    const reset = () => {
      st.target = restX();
      if (st.cur === null) {
        st.cur = st.target;
        apply();
      } else go();
    };
    /** Point the wave at fraction f (0..1) of the heading's letter span. */
    const aim = (f: number) => {
      const b = el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      const L = letters();
      if (!L.length) return;
      let lo = Infinity;
      let hi = -Infinity;
      for (const n of L) {
        const r = n.getBoundingClientRect();
        lo = Math.min(lo, r.left);
        hi = Math.max(hi, r.right);
      }
      st.target = lo - b.left + Math.min(1, Math.max(0, f)) * (hi - lo);
      st.cur ??= st.target;
      go();
    };

    const onMouse = (e: MouseEvent) => aim(e.clientX / Math.max(1, innerWidth));
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      tilt.dragUntil = Date.now() + 1200;
      aim(t.clientX / Math.max(1, innerWidth));
    };
    const onResize = () => {
      st.cur = null;
      reset();
    };
    const onTilt = (deg: number) => {
      if (Date.now() >= tilt.dragUntil) aim((deg + TILT_RANGE) / (2 * TILT_RANGE));
    };

    let askPermission: (() => void) | null = null;
    const DOE = (
      typeof DeviceOrientationEvent === "undefined" ? null : DeviceOrientationEvent
    ) as DeviceOrientationWithPermission | null;
    if (DOE && coarsePointer() && !reduce) {
      tilt.subs.add(onTilt);
      if (typeof DOE.requestPermission === "function") {
        const request = DOE.requestPermission;
        el.dataset.tilt = tilt.on ? "on" : "ask";
        askPermission = () => {
          if (tilt.on) return;
          request()
            .then((r) => {
              if (r === "granted") startTilt();
              else
                document
                  .querySelectorAll<HTMLElement>('[data-tilt="ask"]')
                  .forEach((n) => (n.dataset.tilt = "off"));
            })
            .catch(() => {});
        };
        el.addEventListener("click", askPermission);
      } else {
        el.dataset.tilt = "on";
        startTilt();
      }
    }

    addEventListener("mousemove", onMouse, { passive: true });
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    document.documentElement.addEventListener("mouseleave", reset);
    addEventListener("blur", reset);
    addEventListener("resize", onResize);
    void document.fonts.ready.then(reset);

    return () => {
      cancelAnimationFrame(st.raf);
      tilt.subs.delete(onTilt);
      if (askPermission) el.removeEventListener("click", askPermission);
      removeEventListener("mousemove", onMouse);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      document.documentElement.removeEventListener("mouseleave", reset);
      removeEventListener("blur", reset);
      removeEventListener("resize", onResize);
    };
  }, [ref, rest, text]);
}
