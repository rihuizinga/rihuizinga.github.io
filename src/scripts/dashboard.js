import { configured, documentsUrl, firebaseConfig, IGNORE_KEY } from '../data/analytics';
import { buckets, byPage, bySource, daysAgo, duration, groupVisits, isFile, sampleViews, summary } from './stats.js';

const LIMIT = 10000; // de gratis versie van Firebase staat 50.000 leesacties per dag toe
const RECENT = 15;
const STEP = { 7: 1, 30: 1, 90: 7, 364: 28 };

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
let days = 30;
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
    // Twee periodes: de gekozen periode en die ervoor, om te vergelijken.
    const views = await load(daysAgo(days * 2 - 1));
    if (mine !== request) return; // er is intussen een andere periode gekozen
    const from = daysAgo(days - 1);
    const all = groupVisits(views);
    const visits = all.filter((v) => v.start >= from);
    current = { visits, before: summary(all.filter((v) => v.start < from)), views: visits.flatMap((v) => v.steps) };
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
  const { visits, before, views } = current;
  const now = summary(visits);
  const period = `the ${days === 364 ? 'year' : `${days} days`} before`;
  const tile = (label, value, prev) => el('div', 'st-tile',
    el('div', 'st-label', label), el('div', 'st-value', value),
    el('div', 'st-prev', before.visits ? `${prev} in ${period}` : 'No earlier data yet'));
  $('tiles').replaceChildren(
    tile('Visits', String(now.visits), before.visits),
    tile('Average time per visit', duration(now.seconds), duration(before.seconds)),
    tile('Pages per visit', now.pages.toFixed(1), before.pages.toFixed(1)),
    tile('Visits that opened your CV', String(now.cv), before.cv),
  );
  renderChart(visits);
  renderPages(byPage(views));
  renderSources(bySource(visits), visits.length);
  renderVisits(visits);
}

function renderChart(visits) {
  const step = STEP[days];
  const data = buckets(visits, days, step);
  const peak = Math.max(...data.map((b) => b.count));
  const half = Math.max(1, Math.ceil(peak / 2));
  const max = half * 2;
  const label = (b) => (step === 1 ? date(b.from, { weekday: 'short', day: 'numeric', month: 'short' }) : `${date(b.from)} – ${date(new Date(b.to - 1))}`);
  $('chart-title').textContent = { 1: 'Visits per day', 7: 'Visits per week', 28: 'Visits per four weeks' }[step];

  const plot = el('div', 'st-plot');
  for (const v of [max, half, 0]) {
    const line = el('div', 'st-grid', el('span', '', String(v)));
    line.style.bottom = `${(v / max) * 100}%`;
    plot.append(line);
  }
  const tip = el('div', 'st-tip');
  tip.hidden = true;
  const bars = el('div', 'st-bars');
  data.forEach((b, i) => {
    const col = el('div', 'st-col', el('i'));
    col.firstChild.style.height = `${(b.count / max) * 100}%`;
    col.addEventListener('pointerenter', () => {
      tip.replaceChildren(el('b', '', plural(b.count, 'visit')), el('span', '', label(b)));
      tip.hidden = false;
      const x = col.offsetLeft + col.offsetWidth / 2;
      const edge = tip.offsetWidth / 2;
      tip.style.left = `${Math.min(Math.max(x, edge), bars.offsetWidth - edge)}px`;
    });
    col.addEventListener('pointerleave', () => { tip.hidden = true; });
    bars.append(col);
  });
  bars.append(tip);
  plot.append(bars);
  const mid = data[Math.floor((data.length - 1) / 2)];
  const axis = el('div', 'st-axis', ...[data[0], mid].map((b) => el('span', '', date(b.from))), el('span', '', 'Today'));
  $('chart').replaceChildren(plot, axis);
  $('chart-table').replaceChildren(...data.map((b) => el('tr', '', el('td', '', label(b)), el('td', 'num', String(b.count)))));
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

function renderPages(pages) {
  const top = pages[0]?.views;
  $('pages').replaceChildren(...(pages.length ? pages.map((p) => {
    const link = el('a', '', pageName(p.page));
    link.href = p.page;
    return el('tr', '', el('td', '', link, meter(p.views / top)),
      el('td', 'num', String(p.views)), el('td', 'num', duration(p.average)), el('td', 'num st-wide', duration(p.total)));
  }) : [empty(4)]));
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
$('range').addEventListener('change', (e) => { days = Number(e.target.value); refresh(); });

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
    message('');
    if (!user) { request++; $('report').hidden = true; return; }
    // Wie hier inlogt is de eigenaar: tel deze browser standaard niet mee.
    if (localStorage.getItem(IGNORE_KEY) === null) localStorage.setItem(IGNORE_KEY, '1');
    own.checked = localStorage.getItem(IGNORE_KEY) === '1';
    refresh();
  });
}

init().catch(() => message('The sign-in couldn’t be loaded. Check your connection and reload the page.'));
