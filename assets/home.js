// @ts-check
'use strict';
/* Home page only: the work-by-field map, the rover in the margin, topic highlighting, and timeline dots. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main.home');
  if (!main) return;
  const home = main;
  const all = (/** @type {string} */ sel) => /** @type {HTMLElement[]} */ (Array.from(home.querySelectorAll(sel)));

  const rows = all('.xp-row'), topics = all('.tlabel, .threads button');
  const cells = all('.map .cell'), cols = all('.map .clabel');
  const grid = home.querySelector('.map-grid');
  const bot = document.querySelector('.bot');
  const botLabel = bot ? bot.querySelector('.bot-label') : null;
  /** @type {string|null} */ let locked = null;     // topic kept on by a click
  /** @type {string} */ let reading = '';           // name of the row in view
  /** @type {string} */ let said = '';
  let nodTimer = 0;

  const filled = (/** @type {HTMLElement} */ c) => !c.classList.contains('l0');

  /* ---- the rover names what you are pointing at, or the row you are reading ---- */
  /** @param {string} name */
  function say(name) {
    if (!bot || !botLabel || name === said) return;
    said = name;
    botLabel.textContent = name;
    if (reduce || !name) return;
    bot.classList.add('nod');
    clearTimeout(nodTimer);
    nodTimer = window.setTimeout(() => bot.classList.remove('nod'), 260);
  }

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
    const topicBtn = topic ? topics.find(b => b.dataset.t === topic) : undefined;
    say(colBtn ? colBtn.dataset.title || '' : topicBtn ? topicBtn.textContent || '' : reading);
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

  /* ---- rows fade in; the row being read fills its dot and the rover names it ---- */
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
    const head = best && started ? /** @type {HTMLElement} */ (best).querySelector('.xp-org, span') : null;
    reading = head ? head.textContent || '' : '';
    if (!home.classList.contains('filtering') || locked) say(reading);
  };
  window.addEventListener('scroll', () => {
    document.documentElement.classList.add('scrolling');
    clearTimeout(still);
    still = window.setTimeout(() => document.documentElement.classList.remove('scrolling'), 220);
    if (!queued) { queued = true; requestAnimationFrame(mark); }
  }, { passive: true });
})();
