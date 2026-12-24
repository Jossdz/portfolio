import FRAG from "./halftone.frag?raw";
import { reducedMotion } from "../media";

// ── Tune these ──────────────────────────────────────────────
const DOT = 9; // dot cell size in CSS px (multiplied by devicePixelRatio)
const SPEED = 0.015; // flow speed (lower = slower)
const SCALE = 2.2; // noise scale (higher = smaller, busier shapes)
const MOUSE_PULL = 0.6; // how strongly the blob gathers around the cursor (0 = off)
const GRAIN = 0.03; // tiny film grain
const RENDER_SCALE = 0.75; // canvas renders at 75% and CSS scales it up
const SLOW_FRAME_MS = 20; // frames averaging slower than this for 2s drop an octave
// ────────────────────────────────────────────────────────────

const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
const REDUCED_FRAME_SECS = 18;

type Uniforms = Record<
  "res" | "time" | "mouse" | "scale" | "dot" | "pull" | "grain" | "oct",
  WebGLUniformLocation | null
>;

/**
 * Animated halftone on a WebGL canvas covering `stage`. Starts when the page is idle, pauses when
 * off-screen or hidden, sheds noise octaves on slow devices, and skips WebGL entirely with Data
 * Saver on (the CSS gradient behind it is the fallback).
 * Returns a cleanup function.
 */
export function createHalftone(cv: HTMLCanvasElement, stage: HTMLElement): () => void {
  let destroyed = false;
  let teardown = () => {};
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  const mobile =
    matchMedia("(pointer: coarse)").matches || /Mobi|Android|iPhone|iPad/i.test(nav.userAgent);
  const reduce = reducedMotion();

  const init = () => {
    if (destroyed) return;
    // Only Data Saver opts out. Phones under-report cores (Safari clamps the value), so a core-count
    // gate turned the hero off on most of them; the DPR cap, 75% render scale, mediump, 3 octaves,
    // adaptive octave drop and off-screen pause below are what keep phones smooth.
    if (nav.connection?.saveData) return;
    const gl = cv.getContext("webgl", {
      antialias: false,
      depth: false,
      stencil: false,
      alpha: false,
      powerPreference: "high-performance",
      // No real GPU (software rendering, e.g. SwiftShader in headless Lighthouse) = no context, CSS fallback.
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return;

    const st = {
      raf: 0,
      ready: false,
      lost: false,
      visible: true,
      hidden: document.hidden,
      oct: mobile ? 3 : 4,
      mx: 0.5,
      my: 0.5,
      tx: 0.5,
      ty: 0.5,
      px: null as number | null,
      py: 0,
      t0: performance.now(),
      slowSince: 0,
      avg: 16.7,
      last: 0,
      shown: false,
      u: null as Uniforms | null,
    };

    const draw = (secs: number) => {
      if (!st.ready || st.lost || !st.u) return;
      gl.uniform2f(st.u.res, cv.width, cv.height);
      gl.uniform1f(st.u.time, secs * SPEED * 10);
      gl.uniform2f(st.u.mouse, st.mx, st.my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const show = () => {
      if (st.shown) return;
      st.shown = true;
      requestAnimationFrame(() => !destroyed && (cv.style.opacity = "1")); // fade in after the first frame is on screen
    };
    const frame = (now: number) => {
      st.raf = 0;
      if (!st.visible || st.hidden || st.lost || !st.ready || !st.u) return; // paused; wake() restarts
      if (st.px !== null) {
        const b = stage.getBoundingClientRect();
        st.tx = (st.px - b.left) / Math.max(1, b.width);
        st.ty = 1 - (st.py - b.top) / Math.max(1, b.height);
        st.px = null;
      }
      st.mx += (st.tx - st.mx) * 0.045;
      st.my += (st.ty - st.my) * 0.045;
      draw((now - st.t0) / 1000);
      show();
      // adaptive quality: average frame time over threshold for 2s → one octave fewer
      if (st.last) {
        st.avg += (Math.min(100, now - st.last) - st.avg) * 0.1;
        if (st.avg > SLOW_FRAME_MS && st.oct > 3) {
          if (!st.slowSince) st.slowSince = now;
          else if (now - st.slowSince > 2000) {
            st.oct -= 1;
            gl.uniform1f(st.u.oct, st.oct);
            st.slowSince = 0;
          }
        } else st.slowSince = 0;
      }
      st.last = now;
      st.raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!st.ready || st.lost || reduce || st.raf || !st.visible || st.hidden) return;
      st.last = 0;
      st.raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      if (st.lost || !st.ready || !st.u) return;
      const k = Math.min(devicePixelRatio || 1, mobile ? 1 : 1.5) * RENDER_SCALE;
      const w = Math.max(1, Math.round(stage.clientWidth * k));
      const h = Math.max(1, Math.round(stage.clientHeight * k));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(st.u.dot, DOT * k);
      if (reduce) draw(REDUCED_FRAME_SECS);
    };

    const setup = () => {
      const shader = (type: number, src: string) => {
        const o = gl.createShader(type)!;
        gl.shaderSource(o, src);
        gl.compileShader(o);
        return o;
      };
      const precision = mobile
        ? "precision mediump float;"
        : "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif";
      const prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
      gl.attachShader(
        prog,
        shader(gl.FRAGMENT_SHADER, FRAG.replace(/^__PRECISION__$/m, precision)),
      );
      gl.linkProgram(prog);
      const finish = () => {
        if (destroyed || st.lost) return;
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          console.warn(
            "Halftone shader failed; showing the CSS fallback.",
            gl.getProgramInfoLog(prog),
          );
          cv.style.display = "none"; // CSS fallback stays
          return;
        }
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one full-screen triangle
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = (n: string) => gl.getUniformLocation(prog, n);
        st.u = {
          res: U("uRes"),
          time: U("uTime"),
          mouse: U("uMouse"),
          scale: U("uScale"),
          dot: U("uDot"),
          pull: U("uPull"),
          grain: U("uGrain"),
          oct: U("uOct"),
        };
        gl.uniform1f(st.u.scale, SCALE);
        gl.uniform1f(st.u.pull, MOUSE_PULL);
        gl.uniform1f(st.u.grain, GRAIN);
        gl.uniform1f(st.u.oct, st.oct);
        st.ready = true;
        resize();
        if (reduce) {
          draw(REDUCED_FRAME_SECS);
          show();
        } else wake();
      };
      const par = gl.getExtension("KHR_parallel_shader_compile");
      if (!par) return finish();
      const poll = () => {
        st.raf = 0;
        if (destroyed || st.lost) return;
        if (gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) finish();
        else st.raf = requestAnimationFrame(poll);
      };
      st.raf = requestAnimationFrame(poll);
    };

    const onMove = (e: PointerEvent) => {
      st.px = e.clientX; // just store; read once per frame
      st.py = e.clientY;
    };
    const onVis = () => {
      st.hidden = document.hidden;
      wake();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      st.lost = true;
      st.ready = false;
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
    const onRestored = () => {
      st.lost = false;
      setup();
    };
    if (!reduce) addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    cv.addEventListener("webglcontextlost", onLost);
    cv.addEventListener("webglcontextrestored", onRestored);
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    const io = reduce
      ? null
      : new IntersectionObserver((entries) => {
          st.visible = entries[0]?.isIntersecting ?? true;
          wake();
        });
    io?.observe(stage);
    setup();

    teardown = () => {
      cancelAnimationFrame(st.raf);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      cv.removeEventListener("webglcontextlost", onLost);
      cv.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io?.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  };

  // Start once the page has loaded and the main thread is idle.
  // ponytail: Safari may lack requestIdleCallback; a short timeout is close enough there.
  const hasIdle = typeof requestIdleCallback === "function";
  let idle = 0;
  const kick = () => {
    idle = hasIdle ? requestIdleCallback(init, { timeout: 2500 }) : window.setTimeout(init, 200);
  };
  if (document.readyState === "complete") kick();
  else addEventListener("load", kick, { once: true });

  return () => {
    destroyed = true;
    removeEventListener("load", kick);
    if (hasIdle) cancelIdleCallback(idle);
    else clearTimeout(idle);
    teardown();
  };
}
