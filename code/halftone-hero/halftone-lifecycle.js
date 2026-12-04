// Extracted from the design (Home page). Methods of the page component; `this` holds the canvas/GL state.
const HALF_DOT = 9;            // dot cell size in CSS px (multiplied by devicePixelRatio)
const HALF_SPEED = 0.015;      // flow speed (lower = slower)
const HALF_SCALE = 2.2;        // noise scale (higher = smaller, busier shapes)
const HALF_MOUSE_PULL = 0.6;   // how strongly the blob gathers around the cursor (0 = off)
const HALF_GRAIN = 0.03;       // tiny film grain
const HALF_RENDER_SCALE = 0.75; // canvas renders at 75% and CSS scales it up
const HALF_SLOW_FRAME_MS = 20;  // if frames average slower than this for 2s, drop an octave

  scheduleGold() {
    const kick = () => {
      this.goldLoadPending = false;
      const run = () => { this.goldIdle = 0; this.initGold(); };
      if (window.requestIdleCallback) this.goldIdle = window.requestIdleCallback(run, { timeout: 2500 });
      else this.goldTimer = setTimeout(run, 200);
    };
    if (document.readyState === 'complete') kick();
    else { this.goldLoadPending = true; this.onGoldLoad = kick; window.addEventListener('load', kick, { once: true }); }
  }

  initGold() {
    const cv = this.glCanvas, stage = this.stageEl;
    if (!cv || !stage || this.gold) return;
    const nav = window.navigator || {};
    const mobile = !!((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || /Mobi|Android|iPhone|iPad/i.test(nav.userAgent || ''));
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    // when not to run: keep the CSS fallback
    if ((nav.connection && nav.connection.saveData) || (mobile && (nav.hardwareConcurrency || 0) > 0 && nav.hardwareConcurrency <= 4)) return;
    let gl = null;
    try { gl = cv.getContext('webgl', { antialias: false, depth: false, stencil: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) return;
    const st = this.gold = { gl, cv, stage, mobile, reduce, raf: 0, ready: false, lost: false, visible: true, hidden: document.hidden,
      oct: mobile ? 3 : 4, minOct: 3, mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, px: null, py: null, t0: performance.now(),
      slowSince: 0, avg: 16.7, last: 0, shown: false, u: null, dpr: 1 };

    const resize = () => {
      if (st.lost || !st.ready) return;
      st.dpr = Math.min(window.devicePixelRatio || 1, st.mobile ? 1.0 : 1.5);
      const k = st.dpr * HALF_RENDER_SCALE;
      const w = Math.max(1, Math.round(stage.clientWidth * k)), h = Math.max(1, Math.round(stage.clientHeight * k));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(st.u.dot, HALF_DOT * k);
      if (st.reduce) this.drawGold(18.0);
    };
    st.resize = resize;
    st.onMove = (e) => { st.px = e.clientX; st.py = e.clientY; }; // just store; read once per frame
    st.onVis = () => { st.hidden = document.hidden; this.wakeGold(); };
    st.onLost = (e) => { e.preventDefault(); st.lost = true; st.ready = false; cancelAnimationFrame(st.raf); st.raf = 0; };
    st.onRestored = () => { st.lost = false; this.setupGoldProgram(); };
    if (!reduce) window.addEventListener('pointermove', st.onMove, { passive: true });
    document.addEventListener('visibilitychange', st.onVis);
    cv.addEventListener('webglcontextlost', st.onLost);
    cv.addEventListener('webglcontextrestored', st.onRestored);
    if (window.ResizeObserver) { st.ro = new ResizeObserver(resize); st.ro.observe(stage); } else { st.onResize = resize; window.addEventListener('resize', resize); }
    if (window.IntersectionObserver && !reduce) {
      st.io = new IntersectionObserver((entries) => { st.visible = entries[0].isIntersecting; this.wakeGold(); });
      st.io.observe(stage);
    }
    this.setupGoldProgram();
  }

  setupGoldProgram() {
    const st = this.gold; if (!st) return;
    const gl = st.gl;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const precision = st.mobile ? 'precision mediump float;' : '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif';
    const vs = sh(gl.VERTEX_SHADER, GOLD_VERT), fs = sh(gl.FRAGMENT_SHADER, GOLD_FRAG.replace('__PRECISION__', precision));
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); // compiled + linked once
    const par = gl.getExtension('KHR_parallel_shader_compile');
    const finish = () => {
      if (!this.gold || st.lost) return;
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { st.cv.style.display = 'none'; return; } // CSS fallback stays
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one full-screen triangle
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = (n) => gl.getUniformLocation(prog, n);
      st.u = { res: U('uRes'), time: U('uTime'), mouse: U('uMouse'), scale: U('uScale'), dot: U('uDot'), pull: U('uPull'), grain: U('uGrain'), oct: U('uOct') };
      gl.uniform1f(st.u.scale, HALF_SCALE); gl.uniform1f(st.u.pull, HALF_MOUSE_PULL); gl.uniform1f(st.u.grain, HALF_GRAIN); gl.uniform1f(st.u.oct, st.oct);
      st.ready = true;
      st.resize();
      if (st.reduce) { this.drawGold(18.0); this.showGold(); } else this.wakeGold();
    };
    if (par) {
      const poll = () => { st.raf = 0; if (!this.gold || st.lost) return; if (gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) finish(); else st.raf = requestAnimationFrame(poll); };
      st.raf = requestAnimationFrame(poll);
    } else finish();
  }

  drawGold(secs) {
    const st = this.gold; if (!st || !st.ready || st.lost) return;
    const gl = st.gl;
    gl.uniform2f(st.u.res, st.cv.width, st.cv.height);
    gl.uniform1f(st.u.time, secs * HALF_SPEED * 10.0);
    gl.uniform2f(st.u.mouse, st.mx, st.my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  showGold() {
    const st = this.gold; if (!st || st.shown) return;
    st.shown = true;
    requestAnimationFrame(() => { if (this.gold) st.cv.style.opacity = '1'; }); // fade in after the first frame is on screen
  }

  wakeGold() {
    const st = this.gold;
    if (!st || !st.ready || st.lost || st.reduce || st.raf) return;
    if (!st.visible || st.hidden) return;
    st.last = 0;
    st.raf = requestAnimationFrame((t) => this.goldFrame(t));
  }

  goldFrame(now) {
    const st = this.gold; if (!st) return;
    st.raf = 0;
    if (!st.visible || st.hidden || st.lost || !st.ready) return; // paused; wakeGold restarts
    if (st.px !== null) { // pointer, at most once per frame
      const b = st.stage.getBoundingClientRect();
      st.tx = (st.px - b.left) / Math.max(1, b.width); st.ty = 1 - (st.py - b.top) / Math.max(1, b.height);
      st.px = null;
    }
    st.mx += (st.tx - st.mx) * 0.045; st.my += (st.ty - st.my) * 0.045;
    this.drawGold((now - st.t0) / 1000);
    this.showGold();
    // adaptive quality: average frame time > threshold for 2s → one octave fewer
    if (st.last) {
      const dt = Math.min(100, now - st.last);
      st.avg += (dt - st.avg) * 0.1;
      if (st.avg > HALF_SLOW_FRAME_MS && st.oct > st.minOct) {
        if (!st.slowSince) st.slowSince = now;
        else if (now - st.slowSince > 2000) { st.oct -= 1; st.gl.uniform1f(st.u.oct, st.oct); st.slowSince = 0; }
      } else st.slowSince = 0;
    }
    st.last = now;
    st.raf = requestAnimationFrame((t) => this.goldFrame(t));
  }

  destroyGold() {
    if (this.goldLoadPending && this.onGoldLoad) window.removeEventListener('load', this.onGoldLoad);
    if (this.goldIdle && window.cancelIdleCallback) window.cancelIdleCallback(this.goldIdle);
    if (this.goldTimer) clearTimeout(this.goldTimer);
    const st = this.gold;
    if (!st) return;
    cancelAnimationFrame(st.raf);
    window.removeEventListener('pointermove', st.onMove);
    document.removeEventListener('visibilitychange', st.onVis);
    if (st.onResize) window.removeEventListener('resize', st.onResize);
    if (st.ro) st.ro.disconnect();
    if (st.io) st.io.disconnect();
    st.cv.removeEventListener('webglcontextlost', st.onLost);
    st.cv.removeEventListener('webglcontextrestored', st.onRestored);
    const ext = st.gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext();
    this.gold = null;
  }
