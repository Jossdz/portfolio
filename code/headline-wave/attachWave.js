// Extracted from the design (Home page): cursor / finger / tilt-driven weight wave for .lv letter spans.
  attachWave(el) {
    if (!el || el.__wave) return;
    el.__wave = true;
    const base = 200, peak = 700;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letters = () => Array.from(el.querySelectorAll('.lv'));
    const restIdx = +(el.getAttribute('data-rest') || 0);
    const st = { cur: null, target: null, raf: 0 };
    const centerOf = (n, b) => { const r = n.getBoundingClientRect(); return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top }; };
    const restPt = () => { const L = letters(); const n = L[Math.min(restIdx, L.length - 1)]; return n ? { x: centerOf(n, el.getBoundingClientRect()).x, y: 0 } : { x: 0, y: 0 }; };
    const apply = () => {
      const b = el.getBoundingClientRect();
      const R = (parseFloat(getComputedStyle(el).fontSize) || 100) * 1.1;
      const cs = getComputedStyle(el); const W = ['--w0', '--w1', '--w2'].map((v, j) => { const p = (cs.getPropertyValue(v) || '').trim().split(/[ ,]+/).map(Number); return p.length === 3 && !p.some(isNaN) ? p : [[69, 101, 184], [99, 129, 195], [146, 165, 202]][j]; });
      letters().forEach((n) => {
        const c = centerOf(n, b);
        const dx = c.x - st.cur.x, dy = 0;
        const g = Math.exp(-(dx * dx + dy * dy) / (R * R)); const w = (base + (peak - base) * g).toFixed(0);
        const k = g < 0.5 ? g * 2 : (g - 0.5) * 2; const A = g < 0.5 ? W[0] : W[1], B = g < 0.5 ? W[1] : W[2];
        n.style.color = 'rgb(' + Math.round(A[0] + (B[0] - A[0]) * k) + ',' + Math.round(A[1] + (B[1] - A[1]) * k) + ',' + Math.round(A[2] + (B[2] - A[2]) * k) + ')'; // deep blue #4565b8 → #6381c3 → #92a5ca at the boldest letters
        n.style.fontVariationSettings = "'wght' " + w;
        n.style.fontWeight = w;
      });
    };
    const k = reduce ? 1 : 0.16;
    const tick = () => {
      st.cur.x += (st.target.x - st.cur.x) * k;
      st.cur.y += (st.target.y - st.cur.y) * k;
      apply();
      st.raf = Math.abs(st.target.x - st.cur.x) + Math.abs(st.target.y - st.cur.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!st.raf) st.raf = requestAnimationFrame(tick); };
    const reset = () => { st.target = restPt(); if (!st.cur) { st.cur = { x: st.target.x, y: st.target.y }; apply(); } else go(); };
    window.addEventListener('mousemove', (e) => { const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return; const L = letters(); if (!L.length) return; let lo = Infinity, hi = -Infinity; L.forEach((n) => { const r = n.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.right); }); const f = Math.min(1, Math.max(0, e.clientX / Math.max(1, window.innerWidth))); st.target = { x: lo - b.left + f * (hi - lo), y: 0 }; if (!st.cur) st.cur = { x: st.target.x, y: 0 }; go(); }, { passive: true });
    // ── touch + tilt: on phones the wave follows a finger or the phone's tilt ──
    const aim = (f) => {
      const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return;
      const L = letters(); if (!L.length) return;
      let lo = Infinity, hi = -Infinity; L.forEach((n) => { const r = n.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.right); });
      st.target = { x: lo - b.left + Math.min(1, Math.max(0, f)) * (hi - lo), y: 0 }; if (!st.cur) st.cur = { x: st.target.x, y: 0 }; go();
    };
    const T = window.__jzTilt || (window.__jzTilt = { on: false, subs: new Set(), dragUntil: 0 });
    const onTouch = (e) => { const t = e.touches && e.touches[0]; if (!t) return; T.dragUntil = Date.now() + 1200; aim(t.clientX / Math.max(1, window.innerWidth)); };
    el.addEventListener('touchstart', onTouch, { passive: true });
    el.addEventListener('touchmove', onTouch, { passive: true });
    const coarse = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (coarse && !reduce && typeof DeviceOrientationEvent !== 'undefined') {
      const TILT_RANGE = 25; // degrees of left/right tilt that sweep the whole title
      T.subs.add((deg) => { if (Date.now() < T.dragUntil) return; aim((deg + TILT_RANGE) / (2 * TILT_RANGE)); });
      const start = () => {
        if (T.on) return; T.on = true;
        window.addEventListener('deviceorientation', (e) => {
          if (e.gamma == null) return;
          const a = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
          const deg = a === 90 ? e.beta : (a === -90 || a === 270) ? -e.beta : a === 180 ? -e.gamma : e.gamma;
          T.subs.forEach((fn) => fn(deg));
        }, { passive: true });
        document.querySelectorAll('[data-tilt]').forEach((n) => { n.dataset.tilt = 'on'; });
      };
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        // iPhone: motion data needs a tap and the user's OK
        el.dataset.tilt = T.on ? 'on' : 'ask';
        el.addEventListener('click', () => {
          if (T.on) return;
          DeviceOrientationEvent.requestPermission().then((r) => { if (r === 'granted') start(); else document.querySelectorAll('[data-tilt="ask"]').forEach((n) => { n.dataset.tilt = 'off'; }); }).catch(() => {});
        });
      } else { el.dataset.tilt = 'on'; start(); }
    }
    document.documentElement.addEventListener('mouseleave', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('resize', () => { st.cur = null; reset(); });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(reset);
  }
