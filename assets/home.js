// @ts-check
'use strict';
/* Home page only: the work-by-field map, its rover guide, topic highlighting, and timeline dots. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main.home');
  if (!main) return;
  const home = main;
  const all = (/** @type {string} */ sel, /** @type {ParentNode} */ root = document) =>
    /** @type {HTMLElement[]} */ (Array.from(root.querySelectorAll(sel)));

  const rows = all('.xp-row', home), topics = all('.tlabel, .threads button', home);
  const cells = all('.map .cell', home), cols = all('.map .clabel', home);
  const grid = /** @type {HTMLElement|null} */ (home.querySelector('.map-grid'));
  const read = home.querySelector('.map-read');
  const mini = /** @type {HTMLElement|null} */ (document.querySelector('.mini'));
  const miniCells = mini ? all('.cell', mini) : [];
  const miniLabel = mini ? mini.querySelector('.mini-label') : null;
  const idle = read ? read.innerHTML : '';
  /** @type {string|null} */ let locked = null;      // topic kept on by a click
  /** @type {string|null} */ let reading = null;     // column of the row in view
  /** @type {string|null} */ let hovered = null;     // column under the pointer

  const filled = (/** @type {HTMLElement} */ c) => !c.classList.contains('l0');
  const text = (/** @type {string} */ tag, /** @type {string|undefined} */ s) => {
    const n = document.createElement(tag); n.textContent = s || ''; return n;
  };

  /* ---- the rover drives to a column, in the map and in the docked mini map ---- */
  /** @param {HTMLElement|null} host @param {string|null} col */
  function swim(host, col) {
    if (!host || col === null) return;
    const fish = /** @type {HTMLElement|null} */ (host.querySelector('.swimmer'));
    const cell = /** @type {HTMLElement|null} */ (host.querySelector(`.cell[data-c="${col}"]`));
    if (!fish || !cell) return;
    const x = Math.round(cell.offsetLeft + cell.offsetWidth / 2 - fish.offsetWidth / 2);
    const was = Number(fish.dataset.x || x);
    if (x !== was) {
      fish.classList.toggle('left', x < was);
      fish.classList.add('moving');
      setTimeout(() => fish.classList.remove('moving'), 750);
    }
    fish.dataset.x = String(x);
    fish.style.transform = `translateX(${x}px)`;
  }
  const place = () => { swim(grid, hovered || reading || '0'); swim(mini, reading || '0'); };

  /* ---- highlighting shared by the map, the chips and the lists ---- */
  /** @param {{topic?: string|null, col?: string|null}} what */
  function paint(what) {
    const topic = what.topic || null, col = what.col || null;
    const active = !!(topic || col);
    const colBtn = col ? cols.find(b => b.dataset.c === col) : undefined;
    const colsWith = new Set(cells.filter(c => topic && c.dataset.r === topic && filled(c)).map(c => c.dataset.c));
    const topicsOf = new Set(cells.filter(c => col && c.dataset.c === col && filled(c)).map(c => c.dataset.r));

    home.classList.toggle('filtering', active);
    rows.forEach(r => r.classList.toggle('hit', topic
      ? (r.dataset.t || '').split(' ').includes(topic)
      : !!colBtn && r.id === colBtn.dataset.row));
    cells.forEach(c => {
      const on = (topic ? c.dataset.r === topic : col ? c.dataset.c === col : false) && filled(c);
      c.classList.toggle('on', on);
      c.classList.toggle('off', active && !on);
    });
    cols.forEach(b => b.classList.toggle('on', b === colBtn || colsWith.has(b.dataset.c)));
    topics.forEach(b => {
      b.classList.toggle('on', b.dataset.t === topic || topicsOf.has(b.dataset.t));
      b.setAttribute('aria-pressed', String(b.dataset.t === locked));
    });
    hovered = col;
    place();

    if (!read) return;
    if (colBtn) {
      read.replaceChildren(text('b', colBtn.dataset.title), text('i', colBtn.dataset.meta), text('span', colBtn.dataset.desc));
    } else if (topic) {
      const name = (topics.find(b => b.dataset.t === topic) || { textContent: topic }).textContent || topic;
      const where = cols.filter(b => colsWith.has(b.dataset.c)).map(b => b.dataset.title).join(' · ');
      read.replaceChildren(text('b', name), text('span', where));
    } else read.innerHTML = idle;
  }
  const rest = () => paint({ topic: locked });

  /** @param {EventTarget|null} t */
  const pick = t => {
    const el = t instanceof Element ? /** @type {HTMLElement|null} */ (t.closest('.cell, .clabel, .tlabel, .threads button')) : null;
    if (!el) return null;
    if (el.classList.contains('cell') || el.classList.contains('clabel')) return filled(el) ? { col: el.dataset.c } : null;
    return { topic: el.dataset.t };
  };
  /** @param {Event} e */
  const over = e => { const p = pick(e.target); p ? paint(p) : rest(); };
  for (const host of [grid, home.querySelector('.threads')]) {
    if (!host) continue;
    host.addEventListener('mouseover', over);
    host.addEventListener('focusin', over);
    host.addEventListener('mouseleave', rest);
    host.addEventListener('focusout', rest);
    host.addEventListener('click', e => {
      const p = pick(e.target);
      if (!p) return;
      if (p.topic) { locked = locked === p.topic ? null : p.topic; rest(); return; }
      const btn = cols.find(b => b.dataset.c === p.col);
      const row = btn && btn.dataset.row ? document.getElementById(btn.dataset.row) : null;
      if (!row) return;
      row.classList.remove('pre');
      row.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      row.classList.add('flash');
      setTimeout(() => row.classList.remove('flash'), 2200);
    });
  }

  /* ---- rows fade in; the row being read fills its dot and calls the rover over ---- */
  // only rows that start below the fold fade in, so nothing is ever hidden without this script
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    rows.forEach(r => { if (r.getBoundingClientRect().top > window.innerHeight) { r.classList.add('pre'); io.observe(r); } });
    setTimeout(() => rows.forEach(r => { if (r.getBoundingClientRect().top < window.innerHeight) r.classList.remove('pre'); }), 1500);
  }

  let queued = false, still = 0;
  const mark = () => {
    queued = false;
    const mid = window.innerHeight * 0.42;
    /** @type {HTMLElement|null} */ let best = null;
    let bd = 1e9;
    for (const r of rows) {
      const b = r.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid);
      if (d < bd) { bd = d; best = r; }
    }
    const started = window.scrollY > 40;
    rows.forEach(r => r.classList.toggle('is-active', r === best && started));
    const btn = best && started ? cols.find(b => b.dataset.row === /** @type {HTMLElement} */ (best).id) : undefined;
    if (btn && btn.dataset.c !== undefined && btn.dataset.c !== reading) {
      reading = btn.dataset.c;
      miniCells.forEach(c => c.classList.toggle('on', c.dataset.c === reading && filled(c)));
      if (miniLabel) miniLabel.textContent = btn.textContent || '';
    }
    place();
    if (mini && grid) mini.classList.toggle('show', started && grid.getBoundingClientRect().bottom < 0);
  };
  window.addEventListener('scroll', () => {
    document.documentElement.classList.add('scrolling');
    clearTimeout(still);
    still = window.setTimeout(() => document.documentElement.classList.remove('scrolling'), 220);
    if (!queued) { queued = true; requestAnimationFrame(mark); }
  }, { passive: true });
  window.addEventListener('resize', place);
  if (mini) mini.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  place();
})();
