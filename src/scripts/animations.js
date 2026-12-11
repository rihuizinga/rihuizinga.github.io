// Alle animaties van de site. Elke functie zoekt naar data-attributen in de
// HTML, dus nieuwe elementen krijgen dezelfde animatie door het attribuut toe
// te voegen (bijv. data-reveal="letters" op een kop).

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tekst opsplitsen in letters ---------- */
function splitLetters(el) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          [...part].forEach((c) => {
            const s = document.createElement('span');
            s.className = 'ch';
            s.textContent = c;
            s.style.setProperty('--i', i++);
            w.appendChild(s);
          });
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && !child.classList.contains('typewriter')) {
        walk(child);
      }
    });
  };
  walk(el);
}

/* ---------- Verschijnen bij scrollen ---------- */
function initReveal() {
  document.querySelectorAll('[data-reveal="letters"]').forEach(splitLetters);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        e.target.dispatchEvent(new CustomEvent('revealed'));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal], [data-inview]').forEach((el) => io.observe(el));
}

/* ---------- Typemachine (Motivate / Simplify / Scale) ---------- */
function initTypewriter() {
  document.querySelectorAll('[data-typewriter]').forEach((el) => {
    const words = JSON.parse(el.dataset.typewriter);
    const text = el.querySelector('.txt');
    let w = 0, c = 0, deleting = false;
    const tick = () => {
      const { word, color } = words[w];
      el.style.color = color;
      if (!deleting) {
        text.textContent = word.slice(0, ++c);
        if (c === word.length) { deleting = true; return setTimeout(tick, 1900); }
        return setTimeout(tick, 95);
      }
      text.textContent = word.slice(0, --c);
      if (c === 0) { deleting = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
      setTimeout(tick, 45);
    };
    if (reduced) { text.textContent = words[0].word; el.style.color = words[0].color; return; }
    setTimeout(tick, 900);
  });
}

/* ---------- Tellers (2+ → 4+) ---------- */
function initCounters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target;
      const from = +el.dataset.from, to = +el.dataset.to;
      const dur = 1600, start = performance.now() + (+el.dataset.delay || 0);
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - start) / dur));
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(from + (to - from) * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      if (reduced) el.textContent = to; else requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => {
    el.textContent = el.dataset.from;
    io.observe(el);
  });
}

/* ---------- Pixel-onthulling van de portretfoto ---------- */
function initPixels() {
  document.querySelectorAll('[data-pixels]').forEach((wrap) => {
    const cols = 10, rows = 13;
    const grid = document.createElement('div');
    grid.className = 'pixels';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    const shades = ['#ffffff', '#faf9f5', '#f1f1f1', '#e6e6e6', '#d4d4d4', '#bdbdbd', '#9a9a9a', '#ffffff'];
    for (let i = 0; i < cols * rows; i++) {
      const s = document.createElement('span');
      s.style.setProperty('--c', shades[Math.floor(Math.random() * shades.length)]);
      s.style.setProperty('--t', `${Math.round(Math.random() * 1100)}ms`);
      grid.appendChild(s);
    }
    wrap.appendChild(grid);
    if (reduced) { grid.remove(); return; }
    const img = wrap.querySelector('img');
    const go = () => requestAnimationFrame(() => setTimeout(() => grid.classList.add('done'), 150));
    if (img.complete) go(); else img.addEventListener('load', go, { once: true });
    setTimeout(() => grid.remove(), 3500);
  });
}

/* ---------- Gestapelde projectkaarten ---------- */
function initStack() {
  const items = [...document.querySelectorAll('.stack__item')];
  if (!items.length || reduced) return;
  const update = () => {
    if (window.innerWidth <= 760) { items.forEach((it) => (it.querySelector('.work-card').style.transform = '')); return; }
    items.forEach((it, i) => {
      const next = items[i + 1];
      const card = it.querySelector('.work-card');
      if (!next) { card.style.transform = ''; return; }
      const a = it.getBoundingClientRect(), b = next.getBoundingClientRect();
      // 0 = volgende kaart nog ver weg, 1 = volgende kaart ligt er bovenop
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / (a.height + 160)));
      card.style.transform = `scale(${1 - p * 0.06}) rotate(${p * -2.2}deg) translateY(${p * -40}px)`;
      card.style.filter = `brightness(${1 - p * 0.04})`;
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- Parallax ---------- */
function initParallax() {
  const els = [...document.querySelectorAll('[data-parallax]')];
  if (!els.length || reduced) return;
  const update = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const center = r.top + r.height / 2 - vh / 2;
      const speed = +el.dataset.parallax;
      const rot = el.dataset.rotate ? +el.dataset.rotate : 0;
      el.style.transform = `translateY(${center * speed}px) rotate(${rot + center * speed * 0.05}deg)`;
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- Footer: look / feel / work ---------- */
function initRotator() {
  document.querySelectorAll('[data-rotator]').forEach((wrap) => {
    const spans = [...wrap.querySelectorAll('span')];
    let i = 0;
    spans[0].classList.add('on');
    if (reduced) return;
    setInterval(() => {
      const cur = spans[i];
      cur.classList.remove('on');
      cur.classList.add('out');
      setTimeout(() => cur.classList.remove('out'), 800);
      i = (i + 1) % spans.length;
      spans[i].classList.add('on');
    }, 2200);
  });
}

/* ---------- Data-driven design stappen ---------- */
function initSteps() {
  document.querySelectorAll('[data-steps]').forEach((wrap) => {
    const steps = [...wrap.querySelectorAll('.step')];
    const bar = wrap.querySelector('.progress');
    let n = 0, timer;
    const render = () => {
      steps.forEach((s, i) => s.classList.toggle('on', i < n));
      const last = steps[Math.max(0, n - 1)];
      const w = n <= 1 ? 0 : last.offsetLeft + last.offsetWidth / (n === steps.length ? 1 : 2) - 24;
      bar.style.width = `${Math.max(0, w)}px`;
    };
    const run = () => {
      n = n >= steps.length ? 0 : n + 1;
      render();
      timer = setTimeout(run, n === steps.length ? 2600 : n === 0 ? 500 : 700);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!timer) run(); } else { clearTimeout(timer); timer = null; }
    });
    if (reduced) { n = steps.length; render(); return; }
    io.observe(wrap);
  });
}

/* ---------- About: tekst kleurt mee met scrollen ---------- */
function initScrollText() {
  document.querySelectorAll('[data-scroll-text]').forEach((el) => {
    splitLetters(el);
    const chars = [...el.querySelectorAll('.ch')];
    if (reduced) { chars.forEach((c) => c.classList.add('lit')); return; }
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(p * chars.length);
      chars.forEach((c, i) => c.classList.toggle('lit', i < lit));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  });
}

/* ---------- Bewegende stofjes over de hele pagina ---------- */
function initDust() {
  const canvas = document.getElementById('dust');
  if (!canvas || reduced) return;
  const ctx = canvas.getContext('2d');
  let w, h, dpr, specks = [];
  const resize = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    const count = Math.round((window.innerWidth * window.innerHeight) / 9000);
    specks = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: (Math.random() * 1.3 + 0.4) * dpr,
      len: Math.random() < 0.25 ? (Math.random() * 7 + 3) * dpr : 0,
      vx: (Math.random() - 0.5) * 0.12 * dpr,
      vy: (Math.random() * 0.12 + 0.03) * dpr,
      a: Math.random() * 0.35 + 0.12,
      vert: Math.random() < 0.5,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const s of specks) {
      s.x += s.vx; s.y += s.vy;
      if (s.y > h + 10) { s.y = -10; s.x = Math.random() * w; }
      if (s.x < -10) s.x = w + 10; if (s.x > w + 10) s.x = -10;
      ctx.fillStyle = `rgba(130,130,130,${s.a})`;
      if (s.len) {
        if (s.vert) ctx.fillRect(s.x, s.y, s.r * 0.8, s.len);
        else ctx.fillRect(s.x, s.y, s.len, s.r * 0.8);
      } else {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

/* ---------- Projectpagina: hero-foto parallax ---------- */
function initHeroParallax() {
  const img = document.querySelector('.case-hero img');
  if (!img || reduced) return;
  const update = () => {
    const r = img.parentElement.getBoundingClientRect();
    img.style.transform = `translateY(${-r.top * 0.18 - r.height * 0.1}px)`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// Telefoon-demo's: "Play it here" laadt het echte prototype in het telefoonframe.
// Het prototype draait op zijn eigen formaat (data-w × data-h) en wordt passend geschaald.
function initDevices() {
  document.querySelectorAll('[data-device][data-live]').forEach((dev) => {
    const btn = dev.querySelector('.device-play');
    const screen = dev.querySelector('.screen');
    const w = +dev.dataset.w || 844, h = +dev.dataset.h || 390;
    let frame, close, ro;
    const fit = () => { if (frame) frame.style.transform = `scale(${screen.clientWidth / w})`; };
    btn?.addEventListener('click', () => {
      screen.dataset.html = screen.innerHTML;
      screen.classList.remove('slides');
      frame = document.createElement('iframe');
      Object.assign(frame, { src: dev.dataset.live, title: 'Live prototype', allow: 'fullscreen; autoplay' });
      frame.style.width = w + 'px'; frame.style.height = h + 'px';
      screen.replaceChildren(frame); fit();
      ro = new ResizeObserver(fit); ro.observe(screen);
      close = document.createElement('button');
      Object.assign(close, { type: 'button', className: 'device-close', textContent: '×', ariaLabel: 'Close prototype' });
      close.addEventListener('click', () => {
        ro.disconnect(); frame = null; close.remove();
        screen.innerHTML = screen.dataset.html;
        if (screen.querySelectorAll('img').length > 1) screen.classList.add('slides');
        dev.classList.remove('is-live');
      });
      dev.append(close); dev.classList.add('is-live');
    });
  });
}

initReveal();
initTypewriter();
initCounters();
initPixels();
initStack();
initParallax();
initRotator();
initSteps();
initScrollText();
initDust();
initHeroParallax();
initDevices();
initEmbeds();
initOrbit();

// Het projectwiel op /projects: draait vanzelf, slepen/swipen of zijwaarts scrollen draait mee, klik opent een project.
function initOrbit() {
  const banner = document.querySelector('.banner');
  const orbit = banner && banner.querySelector('[data-orbit]');
  if (!orbit) return;
  const devs = [...orbit.querySelectorAll('.orbit__dev')];
  const label = banner.querySelector('[data-orbit-label]');
  const pie = banner.querySelector('[data-pie]');
  const pieName = pie?.querySelector('[data-pie-name]'), pieN = pie?.querySelector('[data-pie-n]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, v = 0, drag = null, moved = false, hover = false, last = performance.now(), active = null;
  const center = () => { const r = orbit.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const ang = (e) => { const [cx, cy] = center(); return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; };
  function paint() {
    banner.style.setProperty('--t', t + 'deg');
    // Actief = het mockup dat het dichtst bij 9 uur staat (naast de titel).
    let best = null, bd = 999;
    for (const d of devs) { const a = ((+d.dataset.a + t) % 360 + 360) % 360; const dist = Math.abs(a - 270); if (dist < bd) { bd = dist; best = d; } }
    if (best !== active) {
      active?.classList.remove('is-active'); best.classList.add('is-active'); active = best;
      label.href = best.getAttribute('href'); label.querySelector('span').textContent = best.dataset.title;
      if (pie) {
        pie.querySelectorAll('a').forEach((a) => a.classList.toggle('is-on', a.dataset.group === best.dataset.group));
        const on = pie.querySelector('a.is-on');
        if (on) { pieName.textContent = best.dataset.group; pieN.textContent = on.getAttribute('aria-label').split(', ')[1]; }
      }
    }
  }
  function tick(now) {
    const dt = Math.min(64, now - last); last = now;
    if (!drag) {
      if (Math.abs(v) > 0.002) { t += v * dt; v *= Math.pow(0.94, dt / 16); }
      else if (!hover && !still) t += dt * 0.009;
    }
    paint(); requestAnimationFrame(tick);
  }
  banner.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { a: ang(e), t, time: performance.now() }; moved = false; v = 0;
    banner.classList.add('dragging');
  });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    let d = ang(e) - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    if (Math.abs(d) > 2) moved = true;
    const now = performance.now(), nt = drag.t + d;
    v = Math.max(-0.6, Math.min(0.6, (nt - t) / Math.max(8, now - drag.time))); drag.time = now;
    t = nt;
  });
  addEventListener('pointerup', () => { if (!drag) return; drag = null; banner.classList.remove('dragging'); if (!moved) v = 0; });
  addEventListener('pointercancel', () => { drag = null; banner.classList.remove('dragging'); });
  orbit.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } });
  // Zijwaarts scrollen (trackpad) of shift+scroll draait het wiel; gewoon scrollen blijft de pagina scrollen.
  banner.addEventListener('wheel', (e) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault(); t -= dx * 0.15; v = 0;
  }, { passive: false });
  orbit.addEventListener('pointerenter', () => (hover = true));
  orbit.addEventListener('pointerleave', () => (hover = false));
  // Toetsenbord: focus op een mockup draait hem naar voren.
  devs.forEach((d) => d.addEventListener('focus', () => { t = 270 - +d.dataset.a; v = 0; }));
  requestAnimationFrame(tick);
}

/* Figma-embeds: op desktop het echte prototype in de pagina. Op touchscreens blijft
   een plaatje met een knop staan die het prototype schermvullend in Figma opent,
   want een kleine Figma-iframe op een telefoon scrolt mee en speelt slecht. */
function initEmbeds() {
  if (matchMedia('(pointer: coarse)').matches || innerWidth < 760) return;
  document.querySelectorAll('.embed[data-embed]').forEach((box) => {
    const f = document.createElement('iframe');
    f.src = box.dataset.embed; f.title = box.dataset.title || ''; f.loading = 'lazy'; f.allowFullscreen = true;
    box.replaceChildren(f);
  });
}
