// @ts-check
'use strict';
/* Home page only: the reaching-arm stage, the timeline dots, and the topic threads. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.getElementById('arm');
  if (cv instanceof HTMLCanvasElement) armStage(cv, reduce);
  timeline(reduce);
  threads();

  /* ---- a two-link arm that plans toward the pointer and is remembered behind an occluder ---- */
  /** @param {HTMLCanvasElement} cv @param {boolean} reduce */
  function armStage(cv, reduce) {
    const c2d = cv.getContext('2d');
    if (!c2d) return;
    const ctx = c2d;
    const C = { ink: '#303632', soft: '#9aa097', grid: '#e6e9e2', green: '#24796c', amber: '#b67930', wall: '#f1f3ee', wallLine: '#dfe3da' };
    const MONO = '10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    let W = 0, H = 0, L1 = 1, L2 = 1;
    let base = { x: 0, y: 0 }, occ = { x: 0, y: 0, w: 0, h: 0 };
    let q1 = -1.9, q2 = 1.2, sign = 1;          // joint angles, elbow side
    let tx = 0, ty = 0;                          // planner target
    /** @type {number|null} */ let px = null;    // pointer
    /** @type {number|null} */ let py = null;
    let lastMove = -1e9, hidden = 0, t0 = performance.now(), last = t0, running = false, seen = true;
    const fan = Array.from({ length: 6 }, (_, i) => ({ o: 0, to: (i - 2.5) * 16 }));
    let fanAt = 0;
    const drift = { x: 0, y: 0, vx: 0, vy: 0 };

    function size() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      base = { x: W * 0.42, y: H - 24 };
      const R = Math.min(H - 54, W * 0.42);
      L1 = R * 0.54; L2 = R * 0.46;
      occ = { x: W * 0.6, y: 16, w: Math.max(64, W * 0.16), h: H - 40 };
      if (!running) frame(performance.now());
    }

    /** @param {number} x @param {number} y */
    function solve(x, y) {
      let dx = x - base.x, dy = Math.min(y, base.y - 8) - base.y;
      let d = Math.hypot(dx, dy) || 1;
      const lo = Math.abs(L1 - L2) + 6, hi = L1 + L2 - 2;
      const dc = Math.max(lo, Math.min(hi, d));
      dx *= dc / d; dy *= dc / d;
      const c2 = Math.max(-1, Math.min(1, (dc * dc - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
      const a = Math.atan2(dy, dx);
      const pose = (/** @type {number} */ s) => {
        const b = s * Math.acos(c2);
        const a1 = a - Math.atan2(L2 * Math.sin(b), L1 + L2 * Math.cos(b));
        return { a1, b, ey: base.y + L1 * Math.sin(a1) };
      };
      const up = pose(1), dn = pose(-1);
      // keep the elbow above the floor line, with hysteresis so it does not flicker
      const cur = sign === 1 ? up : dn, alt = sign === 1 ? dn : up;
      if (alt.ey < cur.ey - 14) sign = -sign;
      return sign === 1 ? up : dn;
    }

    const wrap = (/** @type {number} */ a) => Math.atan2(Math.sin(a), Math.cos(a));
    /** @param {number} a1 @param {number} b */
    function joints(a1, b) {
      const ex = base.x + L1 * Math.cos(a1), ey = base.y + L1 * Math.sin(a1);
      return { ex, ey, fx: ex + L2 * Math.cos(a1 + b), fy: ey + L2 * Math.sin(a1 + b) };
    }

    /** @param {{ex:number,ey:number,fx:number,fy:number}} j @param {string} color @param {number} width @param {number[]} [dash] */
    function arm(j, color, width, dash) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
      ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(j.ex, j.ey); ctx.lineTo(j.fx, j.fy); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fff'; ctx.lineWidth = 1.6;
      for (const [x, y, r] of [[base.x, base.y, 5.5], [j.ex, j.ey, 4.5], [j.fx, j.fy, 3.6]]) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    /** @param {number} now */
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const t = (now - t0) / 1000;
      const R = L1 + L2;
      if (px !== null && py !== null && now - lastMove < 2600) { tx = px; ty = py; }
      else if (!reduce) {            // idle: a slow sweep that passes behind the occluder
        tx = base.x + R * 0.78 * Math.cos(t * 0.45 + 0.6);
        ty = base.y - R * (0.5 + 0.28 * Math.sin(t * 0.8));
      } else { tx = occ.x + occ.w * 0.5; ty = base.y - R * 0.55; }

      const goal = solve(tx, ty);
      const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
      q1 += wrap(goal.a1 - q1) * k; q2 += wrap(goal.b - q2) * k;
      const j = joints(q1, q2);

      const inOcc = (/** @type {number} */ x, /** @type {number} */ y) => x > occ.x && x < occ.x + occ.w && y > occ.y && y < occ.y + occ.h;
      seen = !inOcc(j.fx, j.fy);
      hidden = seen ? 0 : hidden + dt;
      // the remembered pose drifts a little the longer the fingertip stays out of view
      const amp = Math.min(hidden * 3.2, 9);
      drift.vx += (Math.sin(t * 1.7) * amp - drift.x) * dt * 3; drift.vy += (Math.cos(t * 1.3) * amp - drift.y) * dt * 3;
      drift.vx *= 0.9; drift.vy *= 0.9; drift.x += drift.vx * dt * 6; drift.y += drift.vy * dt * 6;
      if (seen) { drift.x *= 0.8; drift.y *= 0.8; }

      ctx.clearRect(0, 0, W, H);
      // grid
      ctx.fillStyle = C.grid;
      for (let x = 14; x < W; x += 24) for (let y = 14; y < H - 22; y += 24) ctx.fillRect(x, y, 1.4, 1.4);
      // floor
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, base.y + 9.5); ctx.lineTo(W, base.y + 9.5); ctx.stroke();

      // candidate plans from fingertip to target
      const dist = Math.hypot(tx - j.fx, ty - j.fy);
      if (now - fanAt > 650) { fanAt = now; fan.forEach(f => { f.to = (Math.random() - 0.5) * 90; }); fan[0].to *= 0.18; }
      if (dist > 14) {
        const nx = -(ty - j.fy) / dist, ny = (tx - j.fx) / dist, mx = (j.fx + tx) / 2, my = (j.fy + ty) / 2;
        const scale = Math.min(1, dist / 120);
        fan.forEach((f, i) => {
          f.o += (f.to - f.o) * Math.min(1, dt * 5);
          ctx.strokeStyle = i === 0 ? C.green : C.soft;
          ctx.globalAlpha = i === 0 ? 0.75 : 0.28; ctx.lineWidth = i === 0 ? 1.4 : 1;
          ctx.beginPath(); ctx.moveTo(j.fx, j.fy);
          ctx.quadraticCurveTo(mx + nx * f.o * scale, my + ny * f.o * scale, tx, ty); ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }

      arm(j, C.ink, 5);

      // occluder: the camera cannot see through it
      ctx.fillStyle = C.wall; ctx.strokeStyle = C.wallLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(occ.x + 0.5, occ.y + 0.5, occ.w, occ.h); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(occ.x, occ.y, occ.w, occ.h); ctx.clip();
      ctx.strokeStyle = C.wallLine;
      for (let x = occ.x - occ.h; x < occ.x + occ.w; x += 9) {
        ctx.beginPath(); ctx.moveTo(x, occ.y + occ.h); ctx.lineTo(x + occ.h, occ.y); ctx.stroke();
      }
      // what the model remembers of the hidden arm
      const jb = { ex: j.ex + drift.x * 0.35, ey: j.ey + drift.y * 0.35, fx: j.fx + drift.x, fy: j.fy + drift.y };
      arm(jb, C.green, 2.4, [5, 5]);
      if (!seen) {
        ctx.strokeStyle = C.green; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(jb.fx, jb.fy, 7 + Math.min(hidden, 3) * 4.5, 0, 6.2832); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();

      // target
      ctx.strokeStyle = C.amber; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(tx, ty, 6, 0, 6.2832); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx - 10, ty); ctx.lineTo(tx - 3, ty); ctx.moveTo(tx + 3, ty); ctx.lineTo(tx + 10, ty);
      ctx.moveTo(tx, ty - 10); ctx.lineTo(tx, ty - 3); ctx.moveTo(tx, ty + 3); ctx.lineTo(tx, ty + 10); ctx.stroke();

      // labels
      ctx.font = MONO; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = C.soft; ctx.textAlign = 'left';
      ctx.fillText('occluder', occ.x + 7, occ.y + 15);
      ctx.fillStyle = seen ? C.soft : C.green;
      const text = seen ? 'observed' : 'remembered ' + hidden.toFixed(1) + 's';
      const right = j.fx > W - 120;
      ctx.textAlign = right ? 'right' : 'left';
      ctx.fillText(text, j.fx + (right ? -16 : 16), Math.max(14, j.fy - 14));

      if (running) requestAnimationFrame(frame);
    }

    /** @param {PointerEvent} e */
    function point(e) {
      const r = cv.getBoundingClientRect();
      if (e.clientY < r.top - 90 || e.clientY > r.bottom + 170) return;
      px = e.clientX - r.left; py = e.clientY - r.top; lastMove = performance.now();
      if (reduce) frame(lastMove);
    }
    window.addEventListener('pointermove', point, { passive: true });
    cv.addEventListener('pointerdown', point, { passive: true });
    window.addEventListener('resize', size);
    size();
    if (reduce) return;
    const start = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    const stop = () => { running = false; };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => { es[0].isIntersecting && !document.hidden ? start() : stop(); }).observe(cv);
    } else start();
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : (cv.getBoundingClientRect().bottom > 0 && start()); });
  }

  /* ---- rows fade in, and the timeline dot of the row being read fills in ---- */
  /** @param {boolean} reduce */
  function timeline(reduce) {
    const rows = /** @type {HTMLElement[]} */ (Array.from(document.querySelectorAll('.home .xp-row')));
    if (!rows.length) return;
    // only rows that start below the fold fade in, so nothing is ever hidden without this script
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -6% 0px' });
      rows.forEach(r => { if (r.getBoundingClientRect().top > window.innerHeight) { r.classList.add('pre'); io.observe(r); } });
      setTimeout(() => rows.forEach(r => { if (r.getBoundingClientRect().top < window.innerHeight) r.classList.remove('pre'); }), 1500);
    }
    let queued = false;
    const mark = () => {
      queued = false;
      const mid = window.innerHeight * 0.42;
      let best = null, bd = 1e9;
      for (const r of rows) {
        const b = r.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid);
        if (d < bd) { bd = d; best = r; }
      }
      rows.forEach(r => r.classList.toggle('is-active', r === best && window.scrollY > 40));
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  }

  /* ---- topic threads: point at a topic and the matching rows light up ---- */
  function threads() {
    const home = document.querySelector('main.home');
    const chips = /** @type {HTMLElement[]} */ (Array.from(document.querySelectorAll('.threads button')));
    if (!home || !chips.length) return;
    const rows = /** @type {HTMLElement[]} */ (Array.from(home.querySelectorAll('.xp-row')));
    /** @type {string|null} */ let locked = null;
    const show = (/** @type {string|null|undefined} */ key) => {
      home.classList.toggle('filtering', !!key);
      rows.forEach(r => r.classList.toggle('hit', !!key && (r.dataset.t || '').split(' ').includes(key)));
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.t === locked)));
    };
    chips.forEach(c => {
      c.addEventListener('mouseenter', () => show(c.dataset.t));
      c.addEventListener('mouseleave', () => show(locked));
      c.addEventListener('focus', () => show(c.dataset.t));
      c.addEventListener('blur', () => show(locked));
      c.addEventListener('click', () => { locked = locked === c.dataset.t ? null : (c.dataset.t || null); show(locked); });
    });
  }
})();
