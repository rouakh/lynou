// « ألعاب جداول الضرب » : pour chaque table de 2 à 9, quatre jeux tirés des fiches à découper
// (volets, chenille, grand chiffre, roue).
import { S, save, addXp, recordActivity } from './store.js';
import { pick, t } from './i18n.js';
import { esc, $, $$, starsHTML, confetti, sfx } from './ui.js';
import { heroHTML, bindHero, say } from './characters.js';
import { update } from './srs.js';
import { shuffle, choicesFor, tipText } from './mult/logic.js';
import { TABLES, TABLE_GAMES } from '../data/lessons/math-t2-tables.js';

const COL = { 2: '#E94B5F', 3: '#E56A12', 4: '#B07A00', 5: '#22A45D', 6: '#0E8C8C', 7: '#2E6BE6', 8: '#7B5CE0', 9: '#D6457A' };
const TO10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const eq = (s) => `<span class="eq">${s}</span>`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Lecture : signes en mots, entièrement vocalisés.
const WORD = { '×': ' ضَرْبَ ', '+': ' زَائِدُ ', '−': ' نَاقِصُ ', '=': ' يُسَاوِي ', '←': '، ' };
const read = (html) => html.replace(/<[^>]+>/g, '').replace(/[×+−=←]/g, c => WORD[c]).replace(/[؟?]\s*$/, '').replace(/\s+/g, ' ').trim();
const math = (s) => esc(s).replace(/\d+(?:\s*[×+−=]\s*\d+)+(?:\s*=\s*؟)?/g, m => eq(m.replace('؟', '?')));

const actId = (lesson, n, gi) => `${lesson.id}:${TABLES.indexOf(n) * TABLE_GAMES.length + gi}`;
const starsOf = (lesson, n, gi) => S().acts[actId(lesson, n, gi)]?.stars || 0;
const sumStars = (lesson, n) => TABLE_GAMES.reduce((a, g, i) => a + starsOf(lesson, n, i), 0);

// ---------- Grand chiffre : un trait épais (contour noir, intérieur blanc) ----------
const DIGIT = {
  2: 'M62 135C62 20 278 20 278 140C278 225 120 300 62 415H285',
  3: 'M65 105C105 15 275 30 270 135C268 200 215 225 155 228C235 230 290 270 285 335C275 455 95 455 52 370',
  4: 'M225 50L50 300H298M225 50V425',
  5: 'M275 52H95L78 215C140 160 285 175 285 305C285 450 100 455 52 375',
  6: 'M265 62C130 50 55 175 55 295C55 465 285 465 285 315C285 185 90 185 57 300',
  7: 'M52 58H288C225 160 165 280 145 425',
  8: 'M170 222C50 195 60 45 170 45C280 45 290 195 170 222C25 250 30 428 170 428C310 428 315 250 170 222Z',
  9: 'M283 175C250 295 55 290 55 165C55 10 285 10 285 180C285 310 230 425 75 415'
};
const digitSVG = (n, fill, cls = '') => `<svg class="${cls}" viewBox="0 0 340 480" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${DIGIT[n]}" stroke="#1E2A44" stroke-width="88"/><path class="dfill" d="${DIGIT[n]}" stroke="${fill}" stroke-width="76"/></g></svg>`;

// Place k points le long du chiffre, le plus écartés possible.
function spots(n, k) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', DIGIT[n]);
  const len = p.getTotalLength(), pts = [];
  for (let d = 0; d <= len; d += 3) { const q = p.getPointAtLength(d); pts.push([q.x, q.y]); }
  const place = (gap) => { const out = []; for (const q of pts) if (out.every(o => Math.hypot(o[0] - q[0], o[1] - q[1]) >= gap)) out.push(q); return out; };
  let lo = 20, hi = 120;
  for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (place(m).length >= k) lo = m; else hi = m; }
  return place(lo).slice(0, k);
}

const CHICK = `<g><path d="M-3-33q-7-9 1-12M3-33q8-7 10-1" fill="none" stroke="#E0A100" stroke-width="4" stroke-linecap="round"/><circle r="35" fill="#FFD34E" stroke="#1E2A44" stroke-width="4"/><g fill="#1E2A44"><circle cx="-13" cy="-6" r="4.5"/><circle cx="13" cy="-6" r="4.5"/></g><g fill="#FF9BAA" opacity=".7"><circle cx="-21" cy="6" r="5"/><circle cx="21" cy="6" r="5"/></g><path d="M-8 3L8 3L0 14Z" fill="#FF8A3D" stroke="#C2570C" stroke-width="2" stroke-linejoin="round"/></g>`;

// ---------- Pages ----------
export function titleOf(lesson, parts) {
  const g = TABLE_GAMES.find(x => x.id === parts[3]);
  return parts.length < 3 ? lesson.title : g ? `${g.title} · ${parts[2]}` : `جَدْوَلُ الضَّرْبِ فِي ${parts[2]}`;
}

export function show(lesson, parts, el, ctx) {
  const n = +parts[2];
  if (parts.length < 3) return hub(lesson, el);
  if (!TABLES.includes(n)) return ctx.go('#/l/' + lesson.id);
  if (parts.length < 4) return tablePage(lesson, n, el);
  const gi = TABLE_GAMES.findIndex(g => g.id === parts[3]);
  if (gi < 0) return ctx.go(`#/l/${lesson.id}/${n}`);
  return play(lesson, n, gi, el, ctx);
}

function hub(lesson, el) {
  el.innerHTML = `<div class="stack">${heroHTML(esc(lesson.intro))}
    <div class="tbgrid">${TABLES.map(n => {
      const st = sumStars(lesson, n);
      return `<a class="tbtile" href="#/l/${lesson.id}/${n}" style="--c:${COL[n]}" aria-label="جَدْوَلُ ${n}">
        ${digitSVG(n, st ? COL[n] : '#fff')}<span class="tbst">${st >= 12 ? '👑' : '⭐'} ${eq(st + ' / 12')}</span></a>`;
    }).join('')}</div></div>`;
  bindHero(el);
}

function tablePage(lesson, n, el) {
  el.innerHTML = `<div class="stack" style="--c:${COL[n]}">
    ${heroHTML(sumStars(lesson, n) >= 12 ? `أَنْتِ مَلِكَةُ جَدْوَلِ ${n}! 👑` : `هَيَّا نَلْعَبُ مَعَ الْعَدَدِ ${n}!`)}
    <div class="path gamepath">${TABLE_GAMES.map((g, i) => {
      const s = starsOf(lesson, n, i);
      return `<a class="tile act gametile ${s ? 'done' : ''}" href="#/l/${lesson.id}/${n}/${g.id}" style="text-decoration:none;background:${g.color}">
        <span class="gico" aria-hidden="true">${g.ico}</span><b>${g.title}</b><span class="small">${g.sub}</span>${starsHTML(s)}</a>`;
    }).join('')}</div>
    <div class="tbnav">${TABLES.map(k => `<a class="chip ${k === n ? 'on' : ''}" href="#/l/${lesson.id}/${k}">${k}</a>`).join('')}</div></div>`;
  bindHero(el);
}

function play(lesson, n, gi, el, ctx) {
  const timers = new Set();
  let alive = true;
  const later = (f, ms) => { const x = setTimeout(() => { timers.delete(x); if (alive) f(); }, ms); timers.add(x); };
  const start = () => {
    timers.forEach(clearTimeout); timers.clear();
    el.innerHTML = `<div class="stack tb" style="--c:${COL[n]}">${heroHTML('')}<div id="act" class="stack"></div></div>`;
    bindHero(el);
    window.scrollTo(0, 0);
    const act = $('#act', el);
    let errors = 0;
    const k = {
      n, act, later, gone: () => !alive || !act.isConnected,
      tell: (text, m = 'happy') => { const h = math(text); return say(el, h, { speakText: read(h), m }); },
      miss: () => { errors++; sfx('ko'); },
      fact: (b, ok, ms = 4000) => { update(S().facts, n, b, ok, ms); if (ok) addXp(1); save(); },
      end: () => {
        const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
        recordActivity(actId(lesson, n, gi), stars); addXp(5); save();
        const nx = gi + 1 < TABLE_GAMES.length ? TABLE_GAMES[gi + 1] : null;
        const nextN = TABLES[TABLES.indexOf(n) + 1];
        const goNext = nx ? [`#/l/${lesson.id}/${n}/${nx.id}`, `${nx.ico} ${nx.title}`] : nextN ? [`#/l/${lesson.id}/${nextN}`, `جَدْوَلُ ${nextN}`] : null;
        const box = document.createElement('div');
        box.className = 'stage stack center tbend';
        box.innerHTML = `<div class="tbbig">${starsHTML(stars)}</div>
          ${goNext ? `<a class="btn green wide" href="${goNext[0]}">${goNext[1]}</a>` : ''}
          <div class="row" style="justify-content:center"><button class="btn orange" id="again">${t('again')}</button><a class="btn ghost" href="#/l/${lesson.id}/${n}">كُلُّ الْأَلْعَابِ</a></div>`;
        act.appendChild(box);
        $('#again', box).onclick = start;
        k.tell(stars === 3 ? 'مُمْتَازٌ! بِلَا أَيِّ خَطَأٍ!' : pick(['أَحْسَنْتِ!', 'رَائِعٌ!', 'عَمَلٌ جَمِيلٌ!']), 'cheer');
        confetti(); sfx('win'); ctx.checkBadges();
        box.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
      }
    };
    [abwab, duda, raqm, ajala][gi](k);
  };
  start();
  return () => { alive = false; timers.forEach(clearTimeout); };
}

// =============== 1. LES VOLETS : découvrir, puis retrouver le résultat caché ===============
function abwab({ n, act, tell, miss, fact, end, later }) {
  let quiz = false, order = [], cur = 0, lock = false, t0 = 0;
  const errOn = new Set();
  act.innerHTML = `<div class="stage stack"><div class="tbask" id="ask"></div>
    <div class="doors">${TO10.map(k => `<button class="door" data-k="${k}" aria-label="${k} × ${n}">
      <span class="behind"><b>${k * n}</b><small>${Array(k).fill(n).join('+')}</small></span><span class="leaf"><b>${k} × ${n}</b><i></i></span></button>`).join('')}</div></div>
    <button class="btn green wide" id="go">أَنَا جَاهِزَةٌ لِلتَّحَدِّي!</button>`;
  const ask = $('#ask', act), doors = $$('.door', act);
  ask.textContent = 'افْتَحِي الْأَبْوَابَ';
  tell(`افْتَحِي الْأَبْوَابَ وَاكْتَشِفِي النَّتَائِجَ. ثُمَّ ابْدَئِي التَّحَدِّيَ.`);
  $('#go', act).onclick = (e) => {
    e.currentTarget.remove(); quiz = true; order = shuffle(TO10);
    doors.forEach(d => d.classList.remove('open'));
    window.scrollTo(0, 0); next();
  };
  function next() {
    lock = false; t0 = Date.now();
    const v = order[cur] * n;
    ask.innerHTML = `أَيْنَ يَخْتَبِئُ <strong>${v}</strong>؟`;
    tell(`أَيْنَ يَخْتَبِئُ الْعَدَدُ ${v}؟`);
  }
  $('.doors', act).onclick = (e) => {
    const d = e.target.closest('.door'); if (!d || lock) return;
    const k = +d.dataset.k;
    if (!quiz) { d.classList.toggle('open'); sfx('tap'); if (d.classList.contains('open')) tell(`${k} × ${n} = ${k * n}`); return; }
    if (d.classList.contains('open')) return;
    const want = order[cur];
    lock = true; d.classList.add('open');
    if (k === want) {
      d.classList.add('won'); sfx('ok'); fact(k, !errOn.has(k), Date.now() - t0);
      tell(`نَعَمْ! ${k} × ${n} = ${k * n}`);
      cur++; later(cur < 10 ? next : end, 1500);
    } else {
      miss(); d.classList.add('bad');
      if (!errOn.has(want)) { errOn.add(want); fact(want, false); }
      tell(`هُنَا ${k} × ${n} = ${k * n}. ${k * n < want * n ? 'ابْحَثِي عَنْ عَدَدٍ أَكْبَرَ.' : 'ابْحَثِي عَنْ عَدَدٍ أَصْغَرَ.'}`, 'think');
      later(() => { d.classList.remove('open', 'bad'); lock = false; }, 2000);
    }
  };
}

// =============== 2. LA CHENILLE : remettre les multiples dans l'ordre ===============
function duda({ n, act, tell, miss, fact, end, later }) {
  // 11 anneaux en serpentin : la tête puis 10 nombres
  const P = Array.from({ length: 11 }, (_, i) => { const r = Math.floor(i / 4), c = i % 4; return [47 + (r % 2 ? 3 - c : c) * 69, 56 + r * 72]; });
  const bad = shuffle([n * 2 + 1, n * 5 - 1, n * 7 + 1, n * 9 - 1].filter(v => v % n)).slice(0, 3);
  let pos = 0, t0 = Date.now(), failed = false;
  act.innerHTML = `<div class="stage stack"><svg class="worm" viewBox="0 0 301 246" role="img" aria-label="الدُّودَةُ">
      ${[...P.keys()].reverse().map(i => i === 0 ? `<g transform="translate(${P[0]})"><g class="seg head">${CHICK}</g></g>`
        : `<g transform="translate(${P[i]})"><g class="seg" data-i="${i}" style="animation-delay:${i * 60}ms"><circle r="35"/><text y="9" text-anchor="middle"></text></g></g>`).join('')}</svg>
    <div class="feed">${shuffle([...TO10.map(k => k * n), ...bad]).map(v => `<button class="ball" data-v="${v}">${v}</button>`).join('')}</div></div>`;
  const seg = (i) => $(`.seg[data-i="${i}"]`, act);
  const cue = () => { $$('.seg.cur', act).forEach(s => s.classList.remove('cur')); const s = seg(pos + 1); if (s) { s.classList.add('cur'); $('text', s).textContent = '?'; } };
  tell(`أَطْعِمِي الدُّودَةَ بِالتَّرْتِيبِ: نُضِيفُ ${n} كُلَّ مَرَّةٍ. بِأَيِّ عَدَدٍ نَبْدَأُ؟`);
  cue();
  $('.feed', act).onclick = (e) => {
    const b = e.target.closest('.ball'); if (!b || pos >= 10 || b.classList.contains('used')) return;
    const v = +b.dataset.v, k = pos + 1, want = k * n, prev = pos * n;
    if (v === want) {
      b.classList.add('used'); b.disabled = true; pos++;
      const s = seg(k); s.classList.add('full'); $('text', s).textContent = v;
      sfx('ok'); fact(k, !failed, Date.now() - t0); failed = false; t0 = Date.now();
      tell(`${k} × ${n} = ${want}`); cue();
      if (pos === 10) { $('.feed', act).remove(); $('.worm', act).classList.add('dance'); later(end, 1600); }
    } else {
      b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko');
      miss(); if (!failed) { failed = true; fact(k, false); }
      tell(pos ? `لَيْسَ ${v}. نَحْنُ عِنْدَ ${prev}، نُضِيفُ ${n}: ${prev} + ${n} = ؟` : `نَبْدَأُ بِالْعَدَدِ ${n}، لِأَنَّ 1 × ${n} = ${n}`, 'think');
    }
  };
}

// =============== 3. LE GRAND CHIFFRE : colorier les multiples, éviter les intrus ===============
function raqm({ n, act, tell, miss, end, later }) {
  const good = TO10.map(k => k * n);
  const pool = [];
  for (let v = n + 1; v < n * 10; v++) if (v % n) pool.push(v);
  const nums = shuffle([...good, ...shuffle(pool).slice(0, 4)]);
  const at = spots(n, nums.length);
  let found = 0;
  act.innerHTML = `<div class="stage stack"><div class="tbask">${eq('<strong id="cnt">0</strong> / 10')}</div>
    <div class="bigd" id="bd">${digitSVG(n, '#fff')}${nums.map((v, i) => `<button class="dn" data-v="${v}" style="left:${at[i][0] / 3.4}%;top:${at[i][1] / 4.8}%">${v}</button>`).join('')}</div></div>`;
  tell(`لَوِّنِي أَعْدَادَ جَدْوَلِ ${n} فَقَطْ. احْذَرِي، هُنَاكَ أَعْدَادٌ دَخِيلَةٌ!`);
  $('#bd', act).onclick = (e) => {
    const b = e.target.closest('.dn'); if (!b || b.disabled) return;
    const v = +b.dataset.v;
    b.disabled = true;
    if (v % n === 0) {
      b.classList.add('ok'); sfx('ok'); $('#cnt', act).textContent = ++found;
      tell(`${v / n} × ${n} = ${v}`);
      if (found === 10) {
        $$('.dn:not(.ok)', act).forEach(x => x.classList.add('out'));
        $('.dfill', act).style.stroke = 'var(--c)'; $('#bd', act).classList.add('full');
        later(end, 1500);
      }
    } else {
      b.classList.add('out'); miss();
      const lo = Math.floor(v / n) * n;
      tell(`${v} عَدَدٌ دَخِيلٌ! فِي جَدْوَلِ ${n} نَجِدُ ${lo} ثُمَّ ${lo + n}.`, 'think');
    }
  };
}

// =============== 4. LA ROUE : tourner, calculer, remplir ===============
function ajala({ n, act, tell, miss, fact, end, later }) {
  const N = 11, A = 360 / N;
  const pt = (r, deg) => [r * Math.sin(deg * Math.PI / 180), -r * Math.cos(deg * Math.PI / 180)].map(x => x.toFixed(2)).join(' ');
  const ring = (r0, r1, i) => `M${pt(r0, i * A - A / 2)}L${pt(r1, i * A - A / 2)}A${r1} ${r1} 0 0 1 ${pt(r1, i * A + A / 2)}L${pt(r0, i * A + A / 2)}A${r0} ${r0} 0 0 0 ${pt(r0, i * A - A / 2)}Z`;
  const secs = Array.from({ length: N }, (_, i) => `<g class="sec" data-i="${i}"><path class="o" d="${ring(98, 150, i)}"/><path class="in" d="${ring(48, 98, i)}"/>
    <g transform="rotate(${i * A})"><text class="tk" y="-68" text-anchor="middle">×${i}</text><text class="tv" y="-116" text-anchor="middle"></text></g></g>`).join('');
  act.innerHTML = `<div class="stage stack"><div class="wheelbox"><svg viewBox="-156 -172 312 330" role="img" aria-label="عَجَلَةُ ${n}"><g class="wheel" id="wh">${secs}</g>
      <circle r="47" fill="var(--c)" stroke="#1E2A44" stroke-width="4"/><text class="hub" y="14" text-anchor="middle">×${n}</text>
      <path d="M-15-170H15L0-140Z" fill="#E94B5F" stroke="#1E2A44" stroke-width="3" stroke-linejoin="round"/></svg></div>
    <div id="zone" class="stack"></div></div>`;
  const zone = $('#zone', act), wh = $('#wh', act);
  const left = shuffle([...Array(N).keys()]);
  let rot = 0;
  tell('أَدِيرِي الْعَجَلَةَ، ثُمَّ اخْتَارِي النَّتِيجَةَ.');
  function ready() {
    if (!left.length) { zone.innerHTML = ''; later(end, 700); return; }
    zone.innerHTML = `<button class="btn orange wide" id="spin">🎡 أَدِيرِي الْعَجَلَةَ</button>`;
    $('#spin', zone).onclick = () => {
      const i = left.pop(), ms = calm() ? 0 : 1700;
      const target = (360 - i * A) % 360;
      rot += 720 + ((target - rot % 360) + 360) % 360;
      wh.style.transitionDuration = ms + 'ms'; wh.style.transform = `rotate(${rot}deg)`;
      zone.innerHTML = `<div class="tbask">…</div>`; sfx('tap');
      later(() => ask(i), ms + 100);
    };
  }
  function ask(i) {
    const p = i * n, t0 = Date.now(), sec = $(`.sec[data-i="${i}"]`, act);
    let failed = false;
    sec.classList.add('cur');
    zone.innerHTML = `<div class="tbask">${eq(`${i} × ${n} = <strong>?</strong>`)}</div><div class="ch4">${choicesFor(i, n).map(v => `<button class="choice" data-v="${v}">${v}</button>`).join('')}</div>`;
    tell(`${i} × ${n} = ؟`);
    let done = false;
    $('.ch4', zone).onclick = (e) => {
      const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
      if (+b.dataset.v === p) {
        done = true; b.classList.add('ok'); sfx('ok'); fact(i, !failed, Date.now() - t0);
        sec.classList.remove('cur'); sec.classList.add('full'); $('.tv', sec).textContent = p;
        $('.tbask strong', zone).textContent = p;
        tell(`${i} × ${n} = ${p}`); later(ready, 1300);
      } else {
        b.disabled = true; b.classList.add('ko'); miss();
        if (!failed) { failed = true; fact(i, false); }
        tell(i > 1 ? `فَكِّرِي: ${i - 1} × ${n} = ${(i - 1) * n}، ثُمَّ نُضِيفُ ${n}.` : tipText(i, n, 'ar'), 'think');
      }
    };
  }
  ready();
}
