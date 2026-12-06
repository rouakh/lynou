// L'heure en arabe (comme dans les manuels tunisiens) + horloges dessinées et réglables.
const HOURS = ['', 'الْوَاحِدَةُ', 'الثَّانِيَةُ', 'الثَّالِثَةُ', 'الرَّابِعَةُ', 'الْخَامِسَةُ', 'السَّادِسَةُ', 'السَّابِعَةُ', 'الثَّامِنَةُ', 'التَّاسِعَةُ', 'الْعَاشِرَةُ', 'الْحَادِيَةَ عَشْرَةَ', 'الثَّانِيَةَ عَشْرَةَ'];
const MINS = { 0: '', 5: 'وَخَمْسُ دَقَائِقَ', 10: 'وَعَشْرُ دَقَائِقَ', 15: 'وَالرُّبُعُ', 20: 'وَعِشْرُونَ دَقِيقَةً', 25: 'وَخَمْسٌ وَعِشْرُونَ دَقِيقَةً', 30: 'وَالنِّصْفُ', 35: 'وَخَمْسٌ وَثَلَاثُونَ دَقِيقَةً', 40: 'وَأَرْبَعُونَ دَقِيقَةً', 50: 'وَخَمْسُونَ دَقِيقَةً', 55: 'وَخَمْسٌ وَخَمْسُونَ دَقِيقَةً' };

export const h12 = (h) => (h % 12) || 12;

export function period(h24) {
  if (h24 === 0) return 'لَيْلًا';
  if (h24 < 12) return 'صَبَاحًا';
  if (h24 === 12) return 'بَعْدَ الزَّوَالِ';
  if (h24 <= 16) return 'بَعْدَ الزَّوَالِ';
  if (h24 <= 20) return 'مَسَاءً';
  return 'لَيْلًا';
}

// Heure « sur l'horloge à aiguilles » (sans matin/soir) : الثامنة والربع, السابعة إلا ربع…
export function words12(h, m) {
  if (m === 45) return HOURS[h12(h + 1)] + ' إِلَّا رُبُعًا';
  return (HOURS[h12(h)] + ' ' + (MINS[m] ?? `وَ${m} دَقِيقَةً`)).trim();
}

// Heure complète avec le moment de la journée : الثامنة مساءً, الواحدة والربع بعد الزوال…
export function words24(h, m) {
  if (h === 12 && m === 0) return 'مُنْتَصَفُ النَّهَارِ';
  if (h === 0 && m === 0) return 'مُنْتَصَفُ اللَّيْلِ';
  const ref = m === 45 ? (h + 1) % 24 : h;
  return words12(h, m) + ' ' + period(ref);
}

export const digital = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');

export function addMinutes(h, m, d) { const t = ((h * 60 + m + d) % 1440 + 1440) % 1440; return { h: Math.floor(t / 60), m: t % 60 }; }

// Horloge à aiguilles en SVG (petite aiguille bleue = heures, grande rouge = minutes).
export function clockSVG(h, m, { size = 200, extra = '' } = {}) {
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1, a = (n * 30 - 90) * Math.PI / 180;
    return `<text x="${(100 + 70 * Math.cos(a)).toFixed(1)}" y="${(107 + 70 * Math.sin(a)).toFixed(1)}" font-size="20" font-weight="700" text-anchor="middle" fill="#1E2A44" font-family="Arial,sans-serif">${n}</text>`;
  }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 88 : 84;
    return `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + 92 * Math.sin(a)).toFixed(1)}" y2="${(100 - 92 * Math.cos(a)).toFixed(1)}" stroke="#1E2A44" stroke-width="${i % 5 ? 1 : 2.4}"/>`;
  }).join('');
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" class="clk">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#1E2A44" stroke-width="5"/>${ticks}${nums}
    ${hands(h, m)}<circle cx="100" cy="100" r="6" fill="#1E2A44"/>${extra}</svg>`;
}

function hands(h, m) {
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  return `<line class="hh" x1="100" y1="100" x2="${(100 + 48 * Math.sin(ha)).toFixed(1)}" y2="${(100 - 48 * Math.cos(ha)).toFixed(1)}" stroke="#2E6BE6" stroke-width="9" stroke-linecap="round"/>
    <line class="mh" x1="100" y1="100" x2="${(100 + 76 * Math.sin(ma)).toFixed(1)}" y2="${(100 - 76 * Math.cos(ma)).toFixed(1)}" stroke="#E94B5F" stroke-width="5" stroke-linecap="round"/>`;
}

export const digitalHTML = (h, m) => `<div class="digi" dir="ltr"><span>${digital(h, m)}</span></div>`;

// 4 propositions pour lire une horloge à aiguilles (pièges : aiguilles inversées, heure ±1, minutes).
export function readChoices(h, m, rnd = Math.random) {
  const c = new Map([[words12(h, m), true]]);
  const add = (hh, mm) => { const w = words12(hh, mm); if (!c.has(w)) c.set(w, false); };
  if (m % 5 === 0 && h12(h) !== 12) add(m === 0 ? 12 : m / 5, (h12(h) * 5) % 60);
  add(h + 1, m); add(h + 11, m);
  add(h, (m + 30) % 60); add(h, (m + 15) % 60);
  return shuffle([...c.keys()].slice(0, 4), rnd);
}

// 4 propositions pour une heure numérique (piège principal : matin / après-midi).
export function wordChoices(h, m, rnd = Math.random) {
  const c = new Set([words24(h, m)]);
  const add = (hh, mm) => { const w = words24(((hh % 24) + 24) % 24, mm); if (c.size < 4) c.add(w); };
  add(h + 12, m); add(h + 1, m); add(h, (m + 15) % 60); add(h - 1, m); add(h, (m + 30) % 60);
  return shuffle([...c], rnd);
}

function shuffle(a, rnd = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Horloge réglable au doigt : on fait tourner la grande ou la petite aiguille.
export function clockSetter(box, { h = 12, m = 0, labels } = {}) {
  let H = h12(h), M = m;
  box.innerHTML = `<div class="clockset">${clockSVG(H, M, { size: 240 })}</div>
    <div class="setrow" dir="rtl">
      <span class="setlbl hlbl">${labels.hours}</span><button class="btn ghost small" data-a="h-">−</button><button class="btn ghost small" data-a="h+">+</button>
      <span class="setlbl mlbl">${labels.minutes}</span><button class="btn ghost small" data-a="m-">−</button><button class="btn ghost small" data-a="m+">+</button>
    </div>`;
  const svg = box.querySelector('svg');
  svg.style.touchAction = 'none';
  const draw = () => {
    svg.querySelectorAll('.hh,.mh').forEach(e => e.remove());
    svg.querySelector('circle:last-of-type').insertAdjacentHTML('beforebegin', hands(H, M));
  };
  let dragging = null;
  const angleAt = (ev) => {
    const r = svg.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width * 200 - 100, y = (ev.clientY - r.top) / r.height * 200 - 100;
    return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.hypot(x, y) };
  };
  const apply = (ev) => {
    const { a } = angleAt(ev);
    if (dragging === 'm') M = (Math.round(a / 30) * 5) % 60;
    else { let v = Math.round((a - M * 0.5) / 30); v = ((v % 12) + 12) % 12; H = v || 12; }
    draw();
  };
  svg.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const { a, d } = angleAt(ev);
    const ma = M * 6, ha = ((H % 12) + M / 60) * 30;
    const diff = (x, y) => Math.min(Math.abs(x - y), 360 - Math.abs(x - y));
    dragging = d < 58 ? 'h' : (diff(a, ha) + 8 < diff(a, ma) && d < 70 ? 'h' : 'm');
    try { svg.setPointerCapture(ev.pointerId); } catch (e) {}
    apply(ev);
  });
  svg.addEventListener('pointermove', (ev) => { if (dragging) apply(ev); });
  const stop = () => { dragging = null; };
  svg.addEventListener('pointerup', stop); svg.addEventListener('pointercancel', stop);
  box.querySelector('.setrow').onclick = (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'h+') H = H % 12 + 1; if (a === 'h-') H = (H + 10) % 12 + 1;
    if (a === 'm+') M = (M + 5) % 60; if (a === 'm-') M = (M + 55) % 60;
    draw();
  };
  return { get: () => ({ h: H, m: M }), set: (hh, mm) => { H = h12(hh); M = mm; draw(); } };
}

// Horloge à cases (numérique) réglable : heures 0–23, minutes de 5 en 5.
export function digitalSetter(box, { h = 12, m = 0, labels } = {}) {
  let H = h, M = m;
  box.innerHTML = `<div class="digiset" dir="ltr">
      <div class="dcol"><button data-a="h+" aria-label="+">▲</button><b id="dh"></b><button data-a="h-" aria-label="−">▼</button><small>${labels.hours}</small></div>
      <span class="dsep">:</span>
      <div class="dcol"><button data-a="m+" aria-label="+">▲</button><b id="dm"></b><button data-a="m-" aria-label="−">▼</button><small>${labels.minutes}</small></div></div>`;
  const draw = () => { box.querySelector('#dh').textContent = String(H).padStart(2, '0'); box.querySelector('#dm').textContent = String(M).padStart(2, '0'); };
  box.querySelector('.digiset').onclick = (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'h+') H = (H + 1) % 24; if (a === 'h-') H = (H + 23) % 24;
    if (a === 'm+') M = (M + 5) % 60; if (a === 'm-') M = (M + 55) % 60;
    draw();
  };
  draw();
  return { get: () => ({ h: H, m: M }), set: (hh, mm) => { H = hh; M = mm; draw(); } };
}
