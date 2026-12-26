// על מה לוחצים באתר. כניסות, עמודים, מקורות הגעה ומכשירים נמדדים לבד על ידי Umami;
// כאן נשלחות הפעולות: סרטונים, שירים, וואטסאפ, טלפון, מייל, כרטיסים, תמונות, קישורים וחיפוש.
// נגנים מדווחים כך: document.dispatchEvent(new CustomEvent('kp:track', { detail: { name, data } }))
type Data = Record<string, string>;
type Umami = { track(name: string, data?: Data): unknown };

const queue: [string, Data][] = [];
const umami = () => (window as unknown as { umami?: Umami }).umami;

function send(name: string, data: Data) {
  const u = umami();
  if (u) u.track(name, data);
  else if (queue.length < 20) queue.push([name, data]); // הסקריפט עוד לא נטען
}
const flush = () => {
  if (umami()) queue.splice(0).forEach(([n, d]) => send(n, d));
};

// קובי: /?stats=off מפסיק לספור את הדפדפן הזה, /?stats=on מחזיר
function ownVisits() {
  const v = new URLSearchParams(location.search).get('stats');
  if (v !== 'off' && v !== 'on') return;
  let msg = v === 'off' ? 'הביקורים שלך מהדפדפן הזה לא ייספרו.' : 'הביקורים מהדפדפן הזה נספרים שוב.';
  try {
    if (v === 'off') localStorage.setItem('umami.disabled', '1');
    else localStorage.removeItem('umami.disabled');
  } catch {
    msg = 'הדפדפן חוסם שמירה, ולכן ההגדרה לא נשמרה.';
  }
  const box = document.createElement('div');
  box.setAttribute('role', 'status');
  box.textContent = msg;
  box.style.cssText = 'position:fixed;inset-inline:16px;bottom:16px;z-index:999;padding:16px;background:#111;color:#fff;font-weight:700;text-align:center';
  document.body.append(box);
  setTimeout(() => box.remove(), 6000);
}

const text = (el: Element) =>
  (el.getAttribute('aria-label') || el.textContent || '').replace(/[←→]/g, '').replace(/\s+/g, ' ').trim().slice(0, 100);

function onLink(a: HTMLAnchorElement) {
  const u = new URL(a.href, location.href);
  if (u.protocol === 'tel:') return send('לחיצה על טלפון', { מספר: u.pathname });
  if (u.protocol === 'mailto:') return send('לחיצה על מייל', { כתובת: u.pathname });
  if (!u.protocol.startsWith('http') || u.host === location.host) return;
  if (u.host === 'wa.me') return send('לחיצה על וואטסאפ', { מספר: u.pathname.slice(1) });
  if (text(a).startsWith('כרטיסים')) return send('לחיצה על כרטיסים', { הופעה: text(a) });
  send('קישור החוצה', { כתובת: (u.host + u.pathname).slice(0, 200) });
}

export function startAnalytics() {
  ownVisits();
  window.addEventListener('load', flush);

  document.addEventListener('kp:track', (e) => {
    const { name, data } = (e as CustomEvent<{ name: string; data: Data }>).detail;
    send(name, data);
  });

  // capture – כדי לתפוס את הלחיצה גם אם קוד אחר עוצר אותה
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const a = t.closest?.<HTMLAnchorElement>('a[href]');
    if (a) return onLink(a);
    const art = t.closest?.<HTMLElement>('.t-art');
    if (art) return send('פתיחת תמונה', { תמונה: art.dataset.artTitle || '' });
    const pic = t.closest?.('[data-set][data-i]');
    if (pic) send('פתיחת תמונה', { תמונה: text(pic) || pic.querySelector('img')?.alt || '' });
  }, true);

  // חיפוש: נשלח אחרי שמפסיקים להקליד, פעם אחת לכל מילה
  let timer = 0;
  let last = '';
  document.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (!el.matches?.('.pagefind-ui__search-input')) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const q = el.value.trim().slice(0, 60);
      if (q.length < 2 || q === last) return;
      last = q;
      send('חיפוש באתר', { מילים: q });
    }, 1500);
  });
}
