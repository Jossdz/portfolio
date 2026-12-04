// Extracted from the design (Home page): springy weight hover for the tech stack words.
const STACK_STIFFNESS = 90;   // higher = snappier
const STACK_DAMPING = 13;     // higher = less bounce (13 ≈ one soft overshoot)

  attachStack() {
    const root = this.rootEl;
    if (!root || this.stack) return;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const st = this.stack = { items: [], raf: 0, last: 0 };
    const step = (now) => {
      st.raf = 0;
      const dt = Math.min(0.05, st.last ? (now - st.last) / 1000 : 1 / 60);
      st.last = now;
      let moving = false;
      st.items.forEach((it) => {
        if (reduce) { it.w = it.target; it.v = 0; }
        else { const acc = STACK_STIFFNESS * (it.target - it.w) - STACK_DAMPING * it.v; it.v += acc * dt; it.w += it.v * dt; }
        if (Math.abs(it.target - it.w) < 0.4 && Math.abs(it.v) < 0.4) { it.w = it.target; it.v = 0; } else moving = true;
        it.el.style.fontVariationSettings = "'wght' " + it.w.toFixed(1);
      });
      if (moving) st.raf = requestAnimationFrame(step); else st.last = 0;
    };
    const kick = () => { if (!st.raf) { st.last = 0; st.raf = requestAnimationFrame(step); } };
    root.querySelectorAll('.wslot').forEach((slot) => {
      const el = slot.querySelector('.flip');
      if (!el) return;
      const w1 = parseFloat(el.style.getPropertyValue('--w1')) || 400, w2 = parseFloat(el.style.getPropertyValue('--w2')) || 400;
      const it = { slot, el, w1, w2, w: w1, v: 0, target: w1 };
      it.enter = () => { it.target = it.w2; kick(); };
      it.leave = () => { it.target = it.w1; kick(); };
      slot.addEventListener('pointerenter', it.enter);
      slot.addEventListener('pointerleave', it.leave);
      st.items.push(it);
    });
  }

  detachStack() {
    const st = this.stack;
    if (!st) return;
    cancelAnimationFrame(st.raf);
    st.items.forEach((it) => { it.slot.removeEventListener('pointerenter', it.enter); it.slot.removeEventListener('pointerleave', it.leave); });
    this.stack = null;
  }
