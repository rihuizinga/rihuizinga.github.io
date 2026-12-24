// Meet welke pagina's bekeken worden en hoe lang. Er worden geen namen,
// IP-adressen of cookies bewaard; het bezoeknummer verdwijnt met het tabblad.
import { configured, documentsUrl, firebaseConfig, IGNORE_KEY } from '../data/analytics';

const IDLE = 60_000; // na een minuut zonder activiteit stopt de teller
const NEW_VISIT = 30 * 60_000; // na een half uur pauze begint een nieuw bezoek
const docName = (id) => `${documentsUrl.replace('https://firestore.googleapis.com/v1/', '')}/views/${id}`;

function store(kind, key, value) {
  try {
    if (value === undefined) return window[kind].getItem(key);
    window[kind].setItem(key, value);
  } catch { /* opslag geblokkeerd */ }
  return null;
}

// sendBeacon komt ook aan als de pagina net gesloten wordt.
function send(write) {
  const url = `${documentsUrl}:commit?key=${firebaseConfig.apiKey}`;
  const body = JSON.stringify({ writes: [write] });
  if (!navigator.sendBeacon?.(url, body)) fetch(url, { method: 'POST', body, keepalive: true }).catch(() => {});
}

let fallbackVisit;
function visitId() {
  const now = Date.now();
  const [id, last] = (store('sessionStorage', 'stats-visit') || '').split('|');
  const visit = id && now - Number(last) < NEW_VISIT ? id : (fallbackVisit ??= crypto.randomUUID());
  store('sessionStorage', 'stats-visit', `${visit}|${now}`);
  return visit;
}

// ?ref=naam in een link gaat voor, anders de site waar iemand vandaan komt.
function source() {
  const ref = new URLSearchParams(location.search).get('ref');
  if (ref) return ref.slice(0, 60);
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, '');
    return host === location.hostname ? '' : host.slice(0, 60);
  } catch { return ''; }
}

function device() {
  if (!matchMedia('(pointer: coarse)').matches) return 'desktop';
  return Math.min(screen.width, screen.height) < 600 ? 'mobile' : 'tablet';
}

function record(page) {
  const id = crypto.randomUUID();
  const s = (stringValue) => ({ stringValue });
  send({
    update: {
      name: docName(id),
      fields: { page: s(page), visit: s(visitId()), source: s(source()), device: s(device()), seconds: { integerValue: '0' } },
    },
    updateTransforms: [{ fieldPath: 'start', setToServerValue: 'REQUEST_TIME' }],
    currentDocument: { exists: false },
  });
  return id;
}

function start() {
  const page = location.pathname.replace(/\/(index\.html)?$/, '') || '/';
  let id, active, sent, lastTick, lastInput;

  const begin = () => {
    id = record(page);
    active = 0; sent = 0;
    lastTick = lastInput = Date.now();
  };
  const tick = () => {
    const now = Date.now();
    // Klikken in een ingesloten prototype zien we niet, dus dat telt als actief.
    if (document.activeElement?.tagName === 'IFRAME') lastInput = now;
    // Slaapstand telt niet mee: een tik duurt normaal een seconde.
    if (document.visibilityState === 'visible' && now - lastInput < IDLE) active += Math.min(now - lastTick, 2000);
    lastTick = now;
  };
  const flush = () => {
    const seconds = Math.min(Math.round(active / 1000), 14400);
    if (seconds <= sent) return;
    sent = seconds;
    visitId(); // houdt het bezoek levend
    send({
      update: { name: docName(id), fields: { seconds: { integerValue: String(seconds) } } },
      updateMask: { fieldPaths: ['seconds'] },
      currentDocument: { exists: true },
    });
  };

  begin();
  setInterval(tick, 1000);
  setInterval(flush, 30_000); // vangnet voor als de browser crasht
  ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach((e) =>
    addEventListener(e, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      // De status is al 'hidden', dus de laatste halve seconde tellen we hier.
      const now = Date.now();
      if (now - lastInput < IDLE) active += Math.min(now - lastTick, 2000);
      lastTick = now;
      flush();
    } else lastTick = lastInput = Date.now();
  });
  // Terug via de terugknop: de browser toont de oude pagina, dat is een nieuwe weergave.
  addEventListener('pageshow', (e) => { if (e.persisted) begin(); });
  // Het cv is een pdf en kan zelf niets meten; tel daarom de klik.
  const cv = (e) => {
    const a = e.target.closest?.('a[href$=".pdf"]');
    if (a && a.host === location.host && e.button < 2) record(a.pathname);
  };
  document.addEventListener('click', cv);
  document.addEventListener('auxclick', cv);
}

const skip =
  !configured ||
  location.hostname !== new URL(import.meta.env.SITE).hostname ||
  /^\/analytics(\/|$)/.test(location.pathname) ||
  navigator.webdriver ||
  navigator.globalPrivacyControl ||
  navigator.doNotTrack === '1' ||
  /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent) ||
  store('localStorage', IGNORE_KEY) === '1';

if (!skip) start();
