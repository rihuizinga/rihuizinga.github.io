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

export const daysAgo = (n, now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n);

// Verdeelt de laatste `days` dagen in blokken van `step` dagen; het laatste eindigt vandaag.
export function buckets(visits, days, step, now = new Date()) {
  const out = [];
  for (let back = days; back > 0; back -= step) {
    const from = daysAgo(back - 1, now);
    const to = daysAgo(back - 1 - step, now);
    out.push({ from, to, count: visits.filter((v) => v.start >= from && v.start < to).length });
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
  for (let i = 0; i < 420; i++) {
    let t = Date.now() - 36e5 - r() ** 1.3 * 200 * 864e5;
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
