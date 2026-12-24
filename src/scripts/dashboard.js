import { configured, documentsUrl, firebaseConfig, IGNORE_KEY } from '../data/analytics';
import { buckets, byPage, bySource, duration, groupVisits, isFile, period, sampleViews, summary, within } from './stats.js';

const LIMIT = 10000; // de gratis versie van Firebase staat 50.000 leesacties per dag toe
const RECENT = 15;
const BEFORE = { today: 'yesterday by this time', yesterday: 'the day before', 7: 'the 7 days before', 30: 'the 30 days before', 90: 'the 90 days before', 364: 'the year before' };
const UNIT = { today: 'by hour', yesterday: 'by hour', 7: 'by day', 30: 'by day', 90: 'by week', 364: 'by four weeks' };
const COUNTS = [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 500, 1000, 2500, 5000];
const TIMES = [5, 10, 15, 30, 60, 120, 180, 300, 600, 900, 1800, 3600, 7200];
// Gemiddelden zijn leeg (geen nul) als er in een blok niemand was.
const METRICS = {
  visits: { label: 'Visits', title: 'Visits', show: String, steps: COUNTS, count: true },
  seconds: { label: 'Average time', title: 'Average time per visit', note: 'Time only counts while a page is on screen and in use.', show: duration, steps: TIMES },
  pages: { label: 'Pages per visit', title: 'Pages per visit', show: (n) => n.toFixed(1), steps: COUNTS },
  cv: { label: 'CV opened', title: 'Visits that opened your CV', show: String, steps: COUNTS, count: true },
};

const root = document.querySelector('#stats');
const names = JSON.parse(root.dataset.pages);
const $ = (name) => root.querySelector(`[data-el="${name}"]`);
const pageName = (p) => names[p] ?? p;
const sourceName = (s) => s || 'Direct or unknown';
const date = (d, o = { day: 'numeric', month: 'short' }) => d.toLocaleDateString('en-GB', o);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Alles gaat via textContent: bezoekers bepalen deels wat er in de data staat.
function el(tag, cls, ...children) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.append(...children);
  return node;
}

let auth, fb;
let range = '30';
let metric = 'visits';
let limitVisits = RECENT;
let current = null;
let request = 0;

async function load(since) {
  if (!configured) return sampleViews(Object.keys(names)).filter((v) => v.start >= since);
  const res = await fetch(`${documentsUrl}:runQuery`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'views' }],
        where: { fieldFilter: { field: { fieldPath: 'start' }, op: 'GREATER_THAN_OR_EQUAL', value: { timestampValue: since.toISOString() } } },
        orderBy: [{ field: { fieldPath: 'start' }, direction: 'DESCENDING' }],
        limit: LIMIT,
      },
    }),
  });
  if (!res.ok) throw Object.assign(new Error(`Firestore ${res.status}`), { status: res.status });
  return (await res.json()).filter((r) => r.document).map(({ document: { fields: f } }) => ({
    page: f.page.stringValue,
    visit: f.visit.stringValue,
    source: f.source.stringValue,
    device: f.device.stringValue,
    seconds: Number(f.seconds.integerValue),
    start: new Date(f.start.timestampValue),
  }));
}

function message(text) {
  $('message').textContent = text;
  $('message').hidden = !text;
}

async function refresh() {
  const mine = ++request;
  $('report').setAttribute('aria-busy', 'true');
  message('');
  try {
    const p = period(range);
    const views = await load(p.prevFrom);
    if (mine !== request) return; // er is intussen een andere periode gekozen
    const all = groupVisits(views);
    const visits = within(all, p.from, p.to);
    const today = period('today');
    current = {
      visits,
      now: summary(visits),
      before: summary(within(all, p.prevFrom, p.prevTo)),
      today: summary(within(all, today.from, today.to)),
    };
    limitVisits = RECENT;
    if (views.length === LIMIT) message(`Only the latest ${LIMIT.toLocaleString('en')} page views are included, so older numbers are incomplete.`);
    render();
    $('report').hidden = false;
  } catch (err) {
    if (mine !== request) return;
    $('report').hidden = true;
    message(err.status === 403
      ? 'This Google account can’t read the statistics. Sign out and use the address from your Firestore rules.'
      : 'The statistics couldn’t be loaded. Check your connection and reload the page.');
  } finally {
    if (mine === request) $('report').removeAttribute('aria-busy');
  }
}

function render() {
  const { visits } = current;
  renderTiles();
  renderChart();
  const pages = byPage(visits.flatMap((v) => v.steps));
  renderPages($('top-pages'), pages.slice(0, 5));
  renderPages($('pages'), pages, true);
  renderSources(bySource(visits), visits.length);
  renderVisits(visits);
}

// Verschil met de vorige periode; vanuit nul bestaat er geen percentage.
function change(now, before, show) {
  const diff = now - before;
  const pct = before ? Math.round(Math.abs(diff / before) * 100) : null;
  if (pct === 0 || show(now) === show(before)) return el('span', 'st-pill', 'No change');
  return el('span', `st-pill ${diff > 0 ? 'up' : 'down'}`, `${diff > 0 ? '▲' : '▼'} ${pct === null ? show(diff) : `${pct}%`}`);
}

function renderTiles() {
  const { now, before } = current;
  for (const button of $('tiles').children) {
    const key = button.dataset.metric;
    const m = METRICS[key];
    const none = !m.count && !now.visits;
    button.setAttribute('aria-pressed', String(key === metric));
    const compare = before.visits && (m.count || now.visits);
    button.replaceChildren(
      el('span', 'st-label', m.label),
      el('span', 'st-value', none ? '–' : m.show(now[key])),
      compare ? change(now[key], before[key], m.show) : el('span', 'st-pill', before.visits ? 'No visits' : 'No earlier visits'),
    );
  }
  $('compare').textContent = `Compared with ${BEFORE[range]}.`;
}

/* ---------- Grafiek ---------- */
const SVG = 'http://www.w3.org/2000/svg';
function svg(tag, attrs) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

// Vloeiende lijn die nooit boven of onder de echte waarden uitschiet (Fritsch-Carlson).
function curve(p) {
  const slope = p.slice(1).map((q, i) => (q.y - p[i].y) / (q.x - p[i].x));
  const tangent = p.map((_, i) => {
    const [a, b] = [slope[i - 1], slope[i]];
    if (a === undefined || b === undefined) return 0;
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return p.slice(1).reduce((d, q, i) => {
    const h = (q.x - p[i].x) / 3;
    return `${d}C${p[i].x + h},${p[i].y + tangent[i] * h} ${q.x - h},${q.y - tangent[i + 1] * h} ${q.x},${q.y}`;
  }, `M${p[0].x},${p[0].y}`);
}

function bucketLabel(b) {
  if (UNIT[range] === 'by hour') return `${String(b.from.getHours()).padStart(2, '0')}:00 – ${String((b.from.getHours() + 1) % 24).padStart(2, '0')}:00`;
  const last = new Date(b.to - 1);
  if (UNIT[range] === 'by day') return date(b.from, { weekday: 'short', day: 'numeric', month: 'short' });
  return `${date(b.from)} – ${date(last)}`;
}

function renderChart() {
  const m = METRICS[metric];
  const data = buckets(current.visits, range);
  const known = (b) => !b.future && (m.count || b.visits > 0);
  $('chart-card').dataset.color = metric;
  $('chart-title').textContent = `${m.title} ${UNIT[range]}`;
  $('chart-note').textContent = m.note ?? '';
  $('chart-note').hidden = !m.note;
  $('today').textContent = range === 'today' || !m.count ? '' : `Today so far: ${current.today[metric]}`;

  const peak = Math.max(0, ...data.filter(known).map((b) => b[metric]));
  const step = m.steps.find((s) => s * 2 >= peak) ?? Math.ceil(peak / 2);
  const max = step * 2;
  const box = $('chart');
  const W = box.clientWidth;
  if (!W) return; // tabblad is niet zichtbaar; de ResizeObserver tekent later
  const H = 260, left = m.steps === TIMES ? 58 : 34, right = 12, top = 14, bottom = 32;
  const x = (i) => left + (i / (data.length - 1)) * (W - left - right);
  const y = (v) => top + (1 - v / max) * (H - top - bottom);
  const root = svg('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` });

  for (const v of [0, step, max]) {
    root.append(svg('line', { x1: left, x2: W - right, y1: y(v), y2: y(v), class: 'grid' }));
    const t = svg('text', { x: left - 12, y: y(v) + 4, 'text-anchor': 'end' });
    t.textContent = metric === 'pages' ? v : m.show(v).replace(/ 0[0m]s?$/, '');
    root.append(t);
  }
  const every = Math.ceil(data.length / (W < 560 ? 4 : 7));
  data.forEach((b, i) => {
    if (i % every) return;
    const t = svg('text', { x: x(i), y: H - 6, 'text-anchor': i ? 'middle' : 'start' });
    if (i && x(i) > W - 28) t.setAttribute('text-anchor', 'end');
    t.textContent = UNIT[range] === 'by hour' ? `${String(b.from.getHours()).padStart(2, '0')}:00` : date(b.from);
    root.append(t);
  });

  // Aaneengesloten stukken; een los punt zonder buren wordt een stip.
  const runs = [];
  data.forEach((b, i) => {
    if (!known(b)) return;
    const point = { x: x(i), y: y(b[metric]) };
    if (i && known(data[i - 1])) runs.at(-1).push(point);
    else runs.push([point]);
  });
  for (const run of runs) {
    if (run.length === 1) { root.append(svg('circle', { cx: run[0].x, cy: run[0].y, r: 4, class: 'point' })); continue; }
    const line = curve(run);
    root.append(svg('path', { d: `${line}V${y(0)}H${run[0].x}Z`, class: 'area' }), svg('path', { d: line, class: 'line' }));
  }

  const cross = svg('line', { y1: top, y2: y(0), class: 'cross', visibility: 'hidden' });
  const dot = svg('circle', { r: 5, class: 'dot', visibility: 'hidden' });
  root.append(cross, dot);
  const tip = el('div', 'st-tip');
  tip.hidden = true;
  const hide = () => { tip.hidden = true; for (const n of [cross, dot]) n.setAttribute('visibility', 'hidden'); };
  root.addEventListener('pointermove', (e) => {
    const px = e.clientX - root.getBoundingClientRect().left;
    const i = Math.min(data.length - 1, Math.max(0, Math.round(((px - left) / (W - left - right)) * (data.length - 1))));
    const b = data[i];
    if (b.future) return hide();
    tip.replaceChildren(el('b', '', known(b) ? tipValue(b) : 'No visits'), el('span', '', bucketLabel(b)));
    tip.hidden = false;
    cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', x(i)); dot.setAttribute('cy', y(b[metric])); dot.setAttribute('visibility', known(b) ? 'visible' : 'hidden');
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(Math.max(x(i), half), W - half)}px`;
  });
  root.addEventListener('pointerleave', hide);
  box.replaceChildren(root, tip);

  $('chart-value').textContent = m.label;
  $('chart-table').replaceChildren(...data.filter((b) => !b.future).map((b) =>
    el('tr', '', el('td', '', bucketLabel(b)), el('td', 'num', known(b) ? m.show(b[metric]) : '–'))));
}

function tipValue(b) {
  if (metric === 'visits') return plural(b.visits, 'visit');
  if (metric === 'cv') return `${plural(b.cv, 'visit')} opened your CV`;
  return metric === 'pages' ? `${b.pages.toFixed(1)} pages per visit` : duration(b.seconds);
}

const empty = (cols) => {
  const td = el('td', 'st-empty', 'No visits in this period.');
  td.colSpan = cols;
  return el('tr', '', td);
};

function meter(share) {
  const bar = el('div', 'st-meter', el('i'));
  bar.firstChild.style.width = `${share * 100}%`;
  return bar;
}

function renderPages(body, pages, full = false) {
  const top = pages[0]?.views;
  body.replaceChildren(...(pages.length ? pages.map((p) => {
    const link = el('a', '', pageName(p.page));
    link.href = p.page;
    const row = el('tr', '', el('td', '', link, meter(p.views / top)), el('td', 'num', String(p.views)), el('td', 'num', duration(p.average)));
    if (full) row.append(el('td', 'num st-wide', duration(p.total)));
    return row;
  }) : [empty(full ? 4 : 3)]));
}

function renderSources(sources, total) {
  $('sources').replaceChildren(...(sources.length ? sources.slice(0, 10).map((s) =>
    el('tr', '', el('td', '', sourceName(s.source), meter(s.count / total)), el('td', 'num', String(s.count)))) : [empty(2)]));
}

function renderVisits(visits) {
  $('visits').replaceChildren(...visits.slice(0, limitVisits).map((v) => {
    const when = `${date(v.start, { weekday: 'short', day: 'numeric', month: 'short' })}, ${v.start.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
    const path = el('ol', 'st-path', ...v.steps.map((s) => (isFile(s.page)
      ? el('li', 'st-cv', 'Opened CV')
      : el('li', '', pageName(s.page), el('span', '', duration(s.seconds))))));
    return el('li', 'st-visit',
      el('div', '', el('b', '', when), el('span', '', `${sourceName(v.source)}, ${v.device}`)),
      path, el('div', 'st-total', duration(v.seconds)));
  }));
  if (!visits.length) $('visits').append(el('li', 'st-empty', 'No visits in this period.'));
  $('more').hidden = visits.length <= limitVisits;
}

$('more').addEventListener('click', () => { limitVisits += 30; renderVisits(current.visits); });
$('range').addEventListener('change', (e) => { range = e.target.value; refresh(); });
$('tiles').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  metric = button.dataset.metric;
  renderTiles();
  renderChart();
});
new ResizeObserver(() => { if (current) renderChart(); }).observe($('chart'));

/* ---------- Tabbladen ---------- */
const tabs = [...$('tabs').children];
function openTab(tab) {
  tabs.forEach((t) => {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => openTab(t));
  t.addEventListener('keydown', (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    const next = tabs[(i + move + tabs.length) % tabs.length];
    openTab(next);
    next.focus();
  });
});
root.querySelectorAll('[data-open]').forEach((b) =>
  b.addEventListener('click', () => { openTab(document.getElementById(b.dataset.open)); scrollTo({ top: 0 }); }));

/* ---------- Inloggen ---------- */
async function init() {
  if (!configured) {
    $('sample').hidden = false;
    $('controls').hidden = false;
    refresh();
    return;
  }
  // Pas hier laden, zodat Firebase alleen op deze pagina meekomt.
  const [{ initializeApp }, mod] = await Promise.all([import('firebase/app'), import('firebase/auth')]);
  fb = mod;
  auth = fb.getAuth(initializeApp(firebaseConfig));
  $('signin-btn').addEventListener('click', async () => {
    message('');
    try {
      await fb.signInWithPopup(auth, new fb.GoogleAuthProvider());
    } catch (err) {
      if (/popup-closed|cancelled-popup/.test(err.code)) return;
      message(err.code === 'auth/unauthorized-domain'
        ? `Add ${location.hostname} under Authentication > Settings > Authorized domains in Firebase.`
        : `Signing in didn’t work (${err.code ?? 'unknown error'}). Try again.`);
    }
  });
  $('signout').addEventListener('click', () => fb.signOut(auth));

  const own = $('ignore');
  own.addEventListener('change', () => localStorage.setItem(IGNORE_KEY, own.checked ? '1' : '0'));

  fb.onAuthStateChanged(auth, (user) => {
    $('signin').hidden = Boolean(user);
    $('controls').hidden = !user;
    $('account').hidden = !user;
    $('signout').hidden = !user;
    message('');
    if (!user) { request++; $('report').hidden = true; return; }
    // Wie hier inlogt is de eigenaar: tel deze browser standaard niet mee.
    if (localStorage.getItem(IGNORE_KEY) === null) localStorage.setItem(IGNORE_KEY, '1');
    own.checked = localStorage.getItem(IGNORE_KEY) === '1';
    refresh();
  });
}

init().catch(() => message('The sign-in couldn’t be loaded. Check your connection and reload the page.'));
