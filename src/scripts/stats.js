// Rekenwerk voor de statistiekenpagina, los van de weergave.
export const isFile = (page) => /\.pdf$/i.test(page);

export function groupVisits(views) {
  const map = new Map();
  for (const v of [...views].sort((a, b) => a.start - b.start)) {
    if (!map.has(v.visit)) map.set(v.visit, { start: v.start, source: '', device: v.device, seconds: 0, steps: [] });
    const visit = map.get(v.visit);
    visit.source ||= v.source;
    visit.seconds += v.seconds;
    visit.steps.push(v);
  }
  return [...map.values()].sort((a, b) => b.start - a.start);
}

export function summary(visits) {
  const n = visits.length;
  const sum = (f) => visits.reduce((t, v) => t + f(v), 0);
  return {
    visits: n,
    seconds: n ? sum((v) => v.seconds) / n : 0,
    pages: n ? sum((v) => new Set(v.steps.filter((s) => !isFile(s.page)).map((s) => s.page)).size) / n : 0,
    cv: visits.filter((v) => v.steps.some((s) => isFile(s.page))).length,
  };
}

export function byPage(views) {
  const map = new Map();
  for (const v of views) {
    if (isFile(v.page)) continue;
    const p = map.get(v.page) ?? { page: v.page, views: 0, total: 0 };
    p.views++; p.total += v.seconds;
    map.set(v.page, p);
  }
  return [...map.values()].map((p) => ({ ...p, average: p.total / p.views })).sort((a, b) => b.views - a.views || b.total - a.total);
}

export function bySource(visits) {
  const map = new Map();
  for (const v of visits) map.set(v.source, (map.get(v.source) ?? 0) + 1);
  return [...map].map(([source, count]) => ({ source, count })).sort((a, b) => b.count - a.count);
}

const day = (now, back, hour = 0) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - back, hour);

// Gekozen periode plus een even lange periode ervoor. Loopt de periode nog, dan
// stopt de vorige op hetzelfde tijdstip, zodat je eerlijk vergelijkt.
export function period(key, now = new Date()) {
  if (key === 'yesterday') return { from: day(now, 1), to: day(now, 0), prevFrom: day(now, 2), prevTo: day(now, 1) };
  const days = key === 'today' ? 1 : Number(key);
  const prevTo = new Date(now);
  prevTo.setDate(prevTo.getDate() - days);
  return { from: day(now, days - 1), to: now, prevFrom: day(now, days * 2 - 1), prevTo };
}

export const within = (visits, from, to) => visits.filter((v) => v.start >= from && v.start < to);

// Blokken voor de grafiek: per uur, of per `step` dagen. `last` is het einde van de as.
export function buckets(visits, key, now = new Date()) {
  const out = [];
  const add = (from, to) => out.push({ from, to, future: from > now, ...summary(within(visits, from, to)) });
  if (key === 'today' || key === 'yesterday') {
    const back = key === 'today' ? 0 : 1;
    for (let h = 0; h < 24; h++) add(day(now, back, h), day(now, back, h + 1));
  } else {
    const step = { 90: 7, 364: 28 }[key] ?? 1;
    // 90 dagen is geen heel aantal weken; het oudste blok is dan korter.
    for (let back = Number(key); back > 0;) {
      const size = back % step || step;
      add(day(now, back - 1), day(now, back - 1 - size));
      back -= size;
    }
  }
  return out;
}

export function duration(s) {
  s = Math.round(s);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
  return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
}

// Vaste voorbeelddata, alleen te zien zolang Firebase niet is ingesteld.
export function sampleViews(pages) {
  let seed = 7;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(r() ** 1.6 * a.length)];
  const projects = pages.filter((p) => p.startsWith('/projects/'));
  const views = [];
  for (let i = 0; i < 900; i++) {
    let t = Date.now() - 36e5 - r() ** 1.4 * 200 * 864e5;
    const source = pick(['linkedin.com', '', 'google.com', 'studio-application', 'instagram.com']);
    const device = pick(['desktop', 'mobile', 'desktop', 'tablet']);
    const steps = ['/'];
    if (r() > 0.35) steps.push(pick(projects));
    if (r() > 0.5) steps.push('/about');
    if (r() > 0.55) steps.push('/projects', pick(projects));
    if (r() > 0.75) steps.push('/cv-rachelle-huizinga.pdf');
    for (const page of steps) {
      const seconds = isFile(page) ? 0 : Math.round(5 + r() ** 2 * (page.startsWith('/projects/') ? 240 : 70));
      views.push({ page, visit: String(i), source, device, seconds, start: new Date(t) });
      t += (seconds + 2) * 1000;
    }
  }
  return views;
}
