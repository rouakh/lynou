// Moteur de leçons « génériques » : une leçon n'est que des données.
// Types : texte, qcm, vf, relier, paires, oral, ordre (+ révision automatique des erreurs).
// Modèles : data/lessons/math-t2-doubles.js, data/lessons/francais-t1-unite3.js
import { S, save, addXp, recordActivity } from './store.js';
import { t, L, lang, pick } from './i18n.js';
import { esc, $, $$, eqs, starsHTML, confetti, sfx, keypad, ICON, sleep } from './ui.js';
import { heroHTML, bindHero, say, talk, svg } from './characters.js';
import { shuffle, parseSpokenNumber, speechify } from './mult/logic.js';
import { moneySVG, fmt as fmtMoney, sumOf } from './money.js';
import { listen, srSupported, stopSpeaking, speak } from './voice.js';
import { clockSVG, clockSetter, digitalSetter, digitalHTML, words12, words24, readChoices, wordChoices, h12 } from './time.js';
import { dragDrop } from './ui.js';
import { PLUS, plusTypes } from './types-plus.js';
import { LUGHA, lughaTypes } from './types-lugha.js';
import { MUKHATTAT, mukhattatTypes } from './types-mukhattat.js';
import { HAYAWAN, hayawanTypes } from './types-hayawan.js';
import { SCENES, toiletteIcon } from './body.js';
import { startReading, score as readScore, displayWords, canRecord, canCheck } from './reading.js';

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

export function checkAnswer(expected, given) {
  if (typeof expected === 'number') {
    const vals = (Array.isArray(given) ? given : [given]).map(g => typeof g === 'number' ? g : parseSpokenNumber(g)).filter(v => v != null);
    return vals.includes(expected);
  }
  const exp = (Array.isArray(expected) ? expected : [expected]).map(e => norm(L(e)));
  return (Array.isArray(given) ? given : [given]).some(g => { const n = norm(g); return exp.some(e => n === e || (` ${n} `).includes(` ${e}`)); });
}

// Phrase remise dans l'ordre : comparaison sans majuscules ni ponctuation.
export const checkSentence = (answers, built) => answers.some(a => norm(a) === norm(built));

// Image d'un élément : emoji ou petit dessin SVG.
export const isPic = (x) => x && typeof x === 'object' && x.img;
const isPhoto = (s) => /^media\/.+\.(jpg|png|webp)$/.test(s);
export const pic = (img, cls = 'pic') => isPhoto(img) ? `<span class="${cls} photo" aria-hidden="true"><img src="${esc(img)}" alt=""></span>` : `<span class="${cls}" aria-hidden="true">${img.trim().startsWith('<svg') ? img : esc(img)}</span>`;
const imgH = (x) => !x ? '' : String(x).trim().startsWith('<svg') ? x : esc(x);
const cell = (x) => isPic(x) ? pic(x.img, 'pic sm') + `<span class="sr">${esc(x.label || '')}</span>` : esc(L(x));
const plain = (x) => isPic(x) ? (x.label || '') : L(x);

export const TYPE_ICON = { qcm: 'quiz', vf: 'quiz', relier: 'link', oral: 'mic', paires: 'cards', ordre: 'holes', texte: 'discover', histoire: 'book', revoir: 'repeat', tri: 'sort', dakhil: 'odd', horloge: 'clock', touche: 'odd', cartes: 'cards', attrape: 'quiz', trou: 'holes', ecris: 'holes', bulles: 'quiz', assiette: 'sort', mushkil: 'chat', sudoku: 'grid', manazil: 'sort', asabi: 'hand', tasrif: 'puzzle', hamza: 'puzzle', balalin: 'quiz', marsam: 'sort', mashhad: 'discover', hadhn: 'clock', usra: 'puzzle', mukhattat: 'sort', rasm: 'puzzle', wadiya: 'sort' };
export const SERIES = ['qcm', 'vf', 'oral', 'ordre', 'tri', 'dakhil', 'horloge', 'touche', 'attrape', 'trou', 'ecris', 'bulles', 'assiette', 'nombre', 'caisse', 'etapes', ...PLUS, ...LUGHA, ...HAYAWAN, ...MUKHATTAT];

export function missedOf(lessonId) { return (S().missed && S().missed[lessonId]) || []; }

export function run(lesson, idx, el, ctx) {
  const review = idx === 'r';
  const a = review ? { type: 'revoir', title: t('toReview') } : lesson.activities[idx];
  if (!a) { location.hash = '#/l/' + lesson.id; return null; }
  let alive = true, coachRef = null;
  el.innerHTML = `<div class="stack">${heroHTML(esc(L(a.title)))}<div id="act" class="stack"></div></div>`;
  bindHero(el);
  const act = $('#act', el);
  const recId = lesson.id + ':' + (review ? 'r' : idx);

  const markItem = (key, ok) => {
    S().missed = S().missed || {};
    const m = (S().missed[lesson.id] = S().missed[lesson.id] || []);
    const i = m.indexOf(key);
    if (ok && i >= 0) m.splice(i, 1);
    if (!ok && i < 0) m.push(key);
    save();
  };

  const finish = (score, n) => {
    const r = n ? score / n : 1;
    const stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1;
    if (!review) recordActivity(recId, stars);
    addXp(5); save();
    const left = missedOf(lesson.id).length;
    act.innerHTML = `<div class="stage stack center"><h2>${t('finished')}</h2><div style="transform:scale(1.6);margin:8px 0">${starsHTML(stars)}</div>
      ${n > 1 ? `<p style="font-weight:700">${esc(t('yourScore', { s: score, n }))}</p>` : ''}
      <div class="row" style="justify-content:center"><button class="btn orange" id="again">${t('again')}</button>
      ${left && !review ? `<a class="btn green" href="#/l/${esc(lesson.id)}/r" style="text-decoration:none">${esc(t('toReview'))} (${left})</a>` : ''}
      <a class="btn ghost" href="#/l/${esc(lesson.id)}" style="text-decoration:none">${t('backToLesson')}</a></div></div>`;
    $('#again', act).onclick = () => run(lesson, idx, el, ctx);
    say(el, esc(stars === 3 ? t('perfect') : pick(t('enc'))), { m: 'cheer' });
    confetti(); sfx('win'); ctx.checkBadges();
  };

  const fbBlock = (ok, explain, extra = '') => `<div class="feedback ${ok ? 'ok' : 'ko'}"><b>${ok ? esc(pick(t('enc'))) : esc(pick(t('encKo')))}</b>${extra}${explain ? `<div>${eqs(L(explain))}</div>` : ''}</div>`;
  const speakFb = (ok, explain) => {
    const head = ok ? pick(t('enc')) : pick(t('encKo'));
    say(el, esc(head), { speakText: speechify(head + ' ' + L(explain || ''), lang()), m: ok ? 'cheer' : 'think' });
  };

  // ---------- Séries de questions ----------
  const R = {
    qcm(box, it, judge) {
      const qText = L(it.q);
      const picCh = it.choices.some(isPic);
      const raw = shuffle(it.choices.slice());
      const opts = raw.map(c => isPic(c) ? c.label : L(c));
      const blank = qText.includes('___');
      box.innerHTML = `${it.img ? pic(it.img) : ''}<p class="qtext" id="qt">${blank ? (/^[\d\s×+−=_]+$/.test(qText) ? '<span class="mathq">' + esc(qText).replace('___', '<span class="blank">&nbsp;?&nbsp;</span>') + '</span>' : esc(qText).replace('___', '<span class="blank">&nbsp;?&nbsp;</span>')) : eqs(qText)}</p>
        <div class="choices ${picCh ? 'pics' : opts.some(o => o.length > 8) ? 'txt' : ''}">${raw.map((c, k) => `<button class="choice${isPic(c) ? ' picch' : ''}" data-k="${k}" aria-label="${esc(opts[k])}">${isPic(c) ? pic(c.img, 'pic sm') : esc(opts[k])}</button>`).join('')}</div>`;
      say(el, esc(qText.replace('___', '…')), { speakText: it.say ? L(it.say) : speechify(qText.replace('___', '…'), lang()), m: 'happy' });
      let done = false;
      $('.choices', box).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done) return; done = true;
        const ok = opts[+b.dataset.k] === L(it.answer);
        b.classList.add(ok ? 'ok' : 'ko');
        if (!ok) $$('.choice', box).forEach((x, k) => { if (opts[k] === L(it.answer)) x.classList.add('ok'); });
        if (blank) { const s = $('.blank', box); s.textContent = L(it.answer); s.classList.add('filled'); }
        judge(ok, it.explain);
      };
    },
    // Attrape le bon mot : les mots tombent du ciel, on touche celui qui va avec l'image
    attrape(box, it, judge) {
      const opts = shuffle(it.choices.map(c => L(c)));
      box.innerHTML = `<div class="sky" id="sky">${opts.map((o, k) => `<button class="fw" data-k="${k}" style="--x:${8 + (k * 61) % 58}%;--d:${7 + (k % 3) * 1.5}s;--delay:-${(k * 2.3) % 7}s">${esc(o)}</button>`).join('')}</div>
        ${it.img ? pic(it.img) : ''}<p class="qtext">${esc(t('catchQ'))}</p>`;
      say(el, esc(t('catchQ')), { m: 'happy' });
      let done = false;
      $('#sky', box).onclick = (e) => {
        const b = e.target.closest('.fw'); if (!b || done) return; done = true;
        $('#sky', box).classList.add('stop');
        const ok = opts[+b.dataset.k] === L(it.answer);
        b.classList.add(ok ? 'ok' : 'ko');
        if (!ok) $$('.fw', box).forEach((x, k) => { if (opts[k] === L(it.answer)) x.classList.add('ok'); });
        judge(ok, it.explain || L(it.answer));
      };
    },
    // Glisse le bon mot : la phrase a des trous « ___ », on touche les étiquettes dans l'ordre.
    trou(box, it, judge, src) {
      const parts = L(it.text).split('___');
      const ans = it.answers.map(a => L(a));
      const chips = shuffle(it.choices.map((c, i) => ({ w: L(c), i })));
      const filled = [];
      const full = parts.map((p, k) => p + (k < ans.length ? ans[k] : '')).join('');
      box.innerHTML = `${it.img ? pic(it.img) : ''}
        <div class="trou" id="tr">${parts.map((p, k) => esc(p) + (k < ans.length ? `<span class="hole" data-h="${k}">&nbsp;</span>` : '')).join('')}</div>
        <div class="chips wordbank" id="bank">${chips.map(x => `<button class="wchip" data-i="${x.i}">${esc(x.w)}</button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn ghost small" id="clr">${esc(t('clear'))}</button></div>`;
      if (!R._saidT) { R._saidT = true; say(el, esc(t('trouQ')), { m: 'happy' }); }
      let done = false;
      const sync = () => {
        $$('.hole', box).forEach((h, k) => { h.textContent = filled[k] != null ? L(it.choices[filled[k]]) : ' '; h.classList.toggle('on', filled[k] != null); });
        $$('#bank .wchip', box).forEach(b => b.classList.toggle('used', filled.includes(+b.dataset.i)));
      };
      $('#bank', box).onclick = (e) => {
        const b = e.target.closest('.wchip'); if (!b || done || b.classList.contains('used')) return;
        filled.push(+b.dataset.i); sfx('tap'); sync();
        if (filled.length < ans.length) return;
        done = true;
        const got = filled.map(i => L(it.choices[i]));
        const ok = got.every((g, k) => g === ans[k]);
        $$('button', box).forEach(x => { x.disabled = true; });
        $$('.hole', box).forEach((h, k) => { h.classList.add(got[k] === ans[k] ? 'good' : 'bad'); if (got[k] !== ans[k]) h.textContent = ans[k]; });
        // Versets du Coran : pas de voix de synthèse, on lit seulement l'explication.
        judge(ok, it.explain || full, '', src && src.quran ? undefined : full);
      };
      $('#tr', box).onclick = (e) => { const h = e.target.closest('.hole'); if (!h || done) return; filled.splice(+h.dataset.h); sync(); };
      $('#clr', box).onclick = () => { if (done) return; filled.length = 0; sync(); };
      sync();
    },
    // Écoute le mot et écris-le (ou complète-le) avec des étiquettes de lettres et de sons.
    ecris(box, it, judge, src) {
      const parts = it.parts.map(p => L(p));
      const given = it.given || [];
      const keys = (it.keys || src.keys).map(k => L(k));
      const slots = parts.map((p, k) => given.includes(k) ? p : null);
      const word = L(it.w);
      const hint = t(given.length ? 'ecrisQ2' : 'ecrisQ');
      box.innerHTML = `${it.img ? pic(it.img) : ''}<div class="row" style="justify-content:center"><button class="btn blue small" id="hear">🔊 ${esc(t('stListen'))}</button></div>
        <div class="slots" id="sl">${parts.map((p, k) => `<span class="slot${given.includes(k) ? ' given on' : ''}" data-s="${k}">${given.includes(k) ? esc(p) : '&nbsp;'}</span>`).join('')}</div>
        <div class="keys" id="ky">${keys.map((k, i) => `<button class="key" data-i="${i}">${esc(k)}</button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn ghost small" id="clr">${esc(t('clear'))}</button></div>`;
      say(el, esc(hint), { speakText: hint + ' … ' + word, m: 'happy' });
      $('#hear', box).onclick = () => talk(el.querySelector('.hero'), word);
      let done = false;
      const sync = () => $$('.slot', box).forEach((x, k) => { if (!given.includes(k)) { x.textContent = slots[k] || ' '; x.classList.toggle('on', !!slots[k]); } });
      $('#ky', box).onclick = (e) => {
        const b = e.target.closest('.key'); if (!b || done) return;
        const k = slots.findIndex(x => x == null); if (k < 0) return;
        slots[k] = keys[+b.dataset.i]; sfx('tap'); sync();
        if (slots.some(x => x == null)) return;
        done = true;
        const ok = slots.join('') === parts.join('');
        $$('button', box).forEach(x => { if (x.id !== 'hear') x.disabled = true; });
        $$('.slot', box).forEach((x, k) => { x.classList.add(slots[k] === parts[k] ? 'good' : 'bad'); x.textContent = parts[k]; });
        judge(ok, it.explain || word, '', word);
      };
      $('#sl', box).onclick = (e) => { const x = e.target.closest('.slot'); if (!x || done || x.classList.contains('given')) return; slots[+x.dataset.s] = null; sync(); };
      $('#clr', box).onclick = () => { if (done) return; slots.forEach((x, k) => { if (!given.includes(k)) slots[k] = null; }); sync(); };
    },
    // Bulles : Poupou dit un mot, on éclate la bulle qui porte ce mot (écoute seule).
    bulles(box, it, judge) {
      const word = L(it.answer);
      const opts = shuffle(it.choices.map(c => L(c)));
      box.innerHTML = `<div class="row" style="justify-content:center"><button class="btn blue small" id="hear">🔊 ${esc(t('stListen'))}</button></div>
        <div class="pond" id="pond">${opts.map((o, k) => `<button class="bub" data-k="${k}" style="--x:${6 + (k * 23) % 70}%;--d:${6 + (k % 3) * 1.4}s;--delay:-${(k * 1.7) % 6}s;--h:${(k * 67) % 360}">${esc(o)}</button>`).join('')}</div>`;
      say(el, esc(t('bullesQ')), { speakText: t('bullesQ') + ' … ' + word, m: 'happy' });
      $('#hear', box).onclick = () => talk(el.querySelector('.hero'), word);
      let done = false;
      $('#pond', box).onclick = (e) => {
        const b = e.target.closest('.bub'); if (!b || done) return; done = true;
        $('#pond', box).classList.add('stop');
        const ok = opts[+b.dataset.k] === word;
        b.classList.add(ok ? 'pop' : 'ko');
        if (!ok) $$('.bub', box).forEach((x, k) => { if (opts[k] === word) x.classList.add('ok'); });
        judge(ok, it.explain || word, '', word);
      };
    },
    // Prépare l'assiette : on pose dans l'assiette les aliments demandés, puis on vérifie.
    assiette(box, it, judge, src) {
      const foods = src.foods;
      const want = new Set(it.want);
      const on = new Set();
      const order = L(it.say);
      box.innerHTML = `<div class="row" style="justify-content:center"><button class="btn blue small" id="hear">🔊 ${esc(t('stListen'))}</button></div>
        <p class="qtext" id="qt">${esc(order)}</p>
        <div class="plate" id="plate"><span class="plate-empty">🍽️</span></div>
        <div class="shelf" id="shelf">${foods.map(f => `<button class="food" data-k="${esc(f.k)}"><span class="fimg">${esc(f.img)}</span><b>${esc(L(f.t))}</b></button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn green" id="chk" disabled>${t('check')}</button></div>`;
      say(el, esc(order), { m: 'happy' });
      $('#hear', box).onclick = () => talk(el.querySelector('.hero'), order);
      let done = false;
      const sync = () => {
        $('#plate', box).innerHTML = on.size ? [...on].map(k => `<span class="pfood">${esc(foods.find(f => f.k === k).img)}</span>`).join('') : '<span class="plate-empty">🍽️</span>';
        $$('.food', box).forEach(b => b.classList.toggle('on', on.has(b.dataset.k)));
        $('#chk', box).disabled = !on.size;
      };
      $('#shelf', box).onclick = (e) => {
        const b = e.target.closest('.food'); if (!b || done) return;
        const k = b.dataset.k; on.has(k) ? on.delete(k) : on.add(k);
        sfx('tap'); talk(el.querySelector('.hero'), L(foods.find(f => f.k === k).t)); sync();
      };
      $('#chk', box).onclick = () => {
        if (done) return; done = true;
        const ok = on.size === want.size && [...on].every(k => want.has(k));
        $$('.food', box).forEach(b => { b.disabled = true; if (want.has(b.dataset.k)) b.classList.add('good'); else if (on.has(b.dataset.k)) b.classList.add('bad'); });
        $('#chk', box).disabled = true;
        judge(ok, it.explain || order);
      };
    },
    // Touche la bonne partie de l'image (corps, salle de bains…)
    touche(box, it, judge, src) {
      const sc = SCENES[(src && src.scene) || 'corps'];
      const name = (k) => L(sc.parts[k]);
      const want = name(it.p);
      box.innerHTML = `<p class="qtext" id="qt">${esc(t('touchQ', { w: want }))}</p><div class="scenebox" id="sb">${sc.svg()}</div>`;
      say(el, esc(t('touchQ', { w: want })), { m: 'happy' });
      let done = false;
      $('#sb', box).onclick = (e) => {
        if (done) return;
        const g = e.target.closest('[data-p]'); if (!g) return;
        done = true;
        const ok = !!e.target.closest(`[data-p="${it.p}"]`);
        $$(`#sb [data-p="${it.p}"]`, box).forEach(x => x.classList.add('good'));
        if (!ok) g.classList.add('bad');
        judge(ok, ok ? want : t('touchWas', { w: name(g.dataset.p), r: want }));
      };
    },
    vf(box, it, judge) {
      const s = L(it.s ?? it.q); // la phrase peut s'appeler « s » ou « q »
      const T = lang() === 'ar' ? ['صَحِيحٌ', 'خَطَأٌ'] : ['Vrai', 'Faux'];
      box.innerHTML = `${it.img ? pic(it.img) : ''}<p class="qtext">${eqs(s)}</p>
        <div class="choices txt"><button class="choice" data-v="1">${T[0]}</button><button class="choice" data-v="0">${T[1]}</button></div>`;
      say(el, esc(s), { m: 'happy' });
      let done = false;
      $('.choices', box).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done) return; done = true;
        const ok = (b.dataset.v === '1') === !!it.v;
        b.classList.add(ok ? 'ok' : 'ko');
        if (!ok) $$('.choice', box).forEach(x => { if ((x.dataset.v === '1') === !!it.v) x.classList.add('ok'); });
        judge(ok, it.explain);
      };
    },
    oral(box, it, judge) {
      const numeric = typeof it.answer === 'number';
      box.innerHTML = `${it.img ? pic(it.img) : ''}<p class="qtext">${eqs(L(it.q))}</p>
        ${srSupported() ? `<button class="mic" id="mic">${ICON.mic}</button><div class="heard" id="heard">${t('micTap')}</div>` : `<p class="muted center">${t('micUnsupported')}</p>`}
        <div id="kp"></div>`;
      say(el, eqs(L(it.q)), { m: 'happy' });
      let done = false;
      const go = (given, shown) => {
        if (done) return; done = true;
        judge(checkAnswer(it.answer, given), it.explain, shown ? `<div class="small">${esc(t('heard', { t: shown }))}</div>` : '');
      };
      if (numeric) keypad($('#kp', box), { onSubmit: (v) => go(v), max: 4 });
      else {
        $('#kp', box).innerHTML = `<div class="row"><input id="ti" autocomplete="off" autocapitalize="off" style="flex:1;border:2px solid var(--line);border-radius:14px;padding:10px;min-height:48px" placeholder="${esc(t('typeAnswer'))}"><button class="btn small" id="tok">OK</button></div>`;
        const send = () => { const v = $('#ti', box).value.trim(); if (v) go(v); };
        $('#tok', box).onclick = send;
        $('#ti', box).onkeydown = (e) => { if (e.key === 'Enter') send(); };
      }
      const mic = $('#mic', box);
      if (mic) mic.onclick = async () => {
        if (mic.classList.contains('on') || done) return;
        mic.classList.add('on'); $('#heard', box).textContent = t('listening');
        const r = await listen(lang());
        mic.classList.remove('on');
        if (!r.ok) { $('#heard', box).textContent = (r.error === 'not-allowed' || r.error === 'service-not-allowed') ? t('micDenied') : t('notUnderstood'); return; }
        $('#heard', box).textContent = t('heard', { t: r.texts[0] });
        go(r.texts, r.texts[0]);
      };
    },
    ordre(box, it, judge) {
      const words = shuffle(it.words.map((w, i) => ({ w: L(w), i })));
      const placed = [];
      box.innerHTML = `${it.img ? pic(it.img) : ''}${it.say ? `<div class="row" style="justify-content:center"><button class="btn blue small" id="hear">🔊 ${esc(t('stListen'))}</button></div>` : ''}<p class="muted center">${esc(t('sentenceHelp'))}</p>
        <div class="sentence" id="sent" aria-live="polite"></div>
        <div class="chips wordbank" id="bank">${words.map(x => `<button class="wchip" data-i="${x.i}">${esc(x.w)}</button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn ghost small" id="clr">${esc(t('clear'))}</button><button class="btn green" id="chk" disabled>${t('check')}</button></div>`;
      if (it.say) { $('#hear', box).onclick = () => talk(el.querySelector('.hero'), L(it.say)); if (!R._said) { R._said = true; say(el, esc(t('sentenceHelp')), { speakText: t('sentenceHelp') + ' … ' + L(it.say), m: 'happy' }); } else talk(el.querySelector('.hero'), L(it.say)); }
      else if (!R._said) { R._said = true; say(el, esc(t('sentenceHelp')), { m: 'happy' }); }
      const sent = $('#sent', box), bank = $('#bank', box);
      const sync = () => {
        sent.innerHTML = placed.map((i, k) => `<button class="wchip on" data-k="${k}">${esc(L(it.words[i]))}</button>`).join('') || '&nbsp;';
        $$('.wchip', bank).forEach(b => b.classList.toggle('used', placed.includes(+b.dataset.i)));
        $('#chk', box).disabled = placed.length !== it.words.length;
      };
      bank.onclick = (e) => { const b = e.target.closest('.wchip'); if (!b || b.classList.contains('used')) return; placed.push(+b.dataset.i); sfx('tap'); sync(); };
      sent.onclick = (e) => { const b = e.target.closest('.wchip'); if (!b) return; placed.splice(+b.dataset.k, 1); sfx('tap'); sync(); };
      $('#clr', box).onclick = () => { placed.length = 0; sync(); };
      $('#chk', box).onclick = () => {
        const built = placed.map(i => L(it.words[i])).join(' ');
        const ok = checkSentence(it.answers, built);
        $$('button', box).forEach(b => { b.disabled = true; });
        sent.classList.add(ok ? 'good' : 'bad');
        judge(ok, ok ? it.answers[0] : '', ok ? '' : `<div>${esc(t('goodSentence'))} <b>${esc(it.answers[0])}</b></div>`, it.answers[0]);
      };
      sync();
    }
  };

  // Classer : la carte va dans la bonne boîte (toucher la boîte ou glisser la carte).
  R.tri = function (box, it, judge, src) {
    const bins = src.bins.map(b => L(b));
    const good = typeof it.bin === 'number' ? it.bin : bins.indexOf(L(it.bin));
    box.innerHTML = `${src.q ? `<p class="qtext">${esc(L(src.q))}</p>` : ''}
      <div class="tricard" tabindex="0">${it.img ? pic(it.img) : ''}<b>${esc(L(it.t))}</b></div>
      <div class="bins ${bins.length > 3 ? 'many' : ''}">${bins.map((b, k) => `<button class="bin" data-k="${k}">${esc(b)}</button>`).join('')}</div>`;
    say(el, esc(L(it.t)), { m: 'happy' });
    let done = false;
    const choose = (k) => {
      if (done) return; done = true;
      const ok = k === good;
      const bs = $$('.bin', box);
      bs[k].classList.add(ok ? 'ok' : 'ko'); if (!ok) bs[good].classList.add('ok');
      $('.tricard', box).classList.add(ok ? 'good' : 'bad');
      judge(ok, it.explain || `${L(it.t)} ← ${bins[good]}`);
    };
    $('.bins', box).onclick = (e) => { const b = e.target.closest('.bin'); if (b) choose(+b.dataset.k); };
    dragDrop(box, { itemSel: '.tricard', targetSel: '.bin', onDrop: (c, b) => choose(+b.dataset.k) });
  };

  // L'intrus : toucher l'élément qui ne va pas avec les autres.
  R.dakhil = function (box, it, judge) {
    const group = it.group.map(g => (typeof g === 'string' ? { t: g } : g));
    const odd = typeof it.odd === 'number' ? it.odd : group.findIndex(g => L(g.t) === L(it.odd));
    const order = shuffle(group.map((g, i) => i));
    const head = L(it.q) || t('pickOdd');
    box.innerHTML = `<p class="qtext">${esc(head)}</p><p class="muted center">${esc(t('pickOddHelp'))}</p>
      <div class="oddgrid">${order.map(i => `<button class="oddc" data-i="${i}">${group[i].img ? pic(group[i].img, 'pic sm') : ''}<span>${esc(L(group[i].t))}</span></button>`).join('')}</div>`;
    say(el, esc(head + '. ' + t('pickOddHelp')), { m: 'happy' });
    let done = false;
    $('.oddgrid', box).onclick = (e) => {
      const b = e.target.closest('.oddc'); if (!b || done) return; done = true;
      const ok = +b.dataset.i === odd;
      b.classList.add(ok ? 'ok' : 'ko');
      $$('.oddc', box).forEach(x => { if (+x.dataset.i === odd) x.classList.add('struck'); });
      judge(ok, it.explain);
    };
  };

  // Horloges : lire (aiguilles), régler les aiguilles, régler l'horloge à cases, lire l'heure numérique.
  R.horloge = function (box, it, judge) {
    const labels = { hours: t('hoursLbl'), minutes: t('minutesLbl') };
    const mode = it.mode || 'lire';
    const H = it.h, M = it.m || 0;
    const answer12 = words12(H, M), answer24 = words24(H, M);
    const showRight = () => `<div class="row" style="justify-content:center;gap:16px">${clockSVG(H, M, { size: 110 })}${mode === 'numerique' || mode === 'mots' ? digitalHTML(H, M) : ''}</div>`;
    if (mode === 'lire' || mode === 'mots') {
      const ch = mode === 'lire' ? readChoices(H, M) : wordChoices(H, M);
      const right = mode === 'lire' ? answer12 : answer24;
      const head = L(it.q) || (mode === 'lire' ? t('clockRead') : t('digiRead'));
      box.innerHTML = `<p class="qtext">${esc(head)}</p><div class="center">${mode === 'lire' ? clockSVG(H, M, { size: 210 }) : digitalHTML(H, M)}</div>
        <div class="choices txt">${ch.map((c, k) => `<button class="choice" data-k="${k}">${esc(c)}</button>`).join('')}</div>`;
      say(el, esc(head), { m: 'happy' });
      let done = false;
      $('.choices', box).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done) return; done = true;
        const ok = ch[+b.dataset.k] === right;
        b.classList.add(ok ? 'ok' : 'ko');
        if (!ok) $$('.choice', box).forEach((x, k) => { if (ch[k] === right) x.classList.add('ok'); });
        judge(ok, it.explain || right);
      };
      return;
    }
    const head = L(it.q) || (mode === 'regler' ? t('clockSet', { w: answer12 }) : t('digiSet', { w: answer24 }));
    box.innerHTML = `<p class="qtext">${esc(head)}</p><p class="muted center">${esc(mode === 'regler' ? t('clockSetHelp') : t('digiSetHelp'))}</p>
      <div id="setter" class="center"></div><button class="btn green wide" id="chk">${t('check')}</button>`;
    say(el, esc(head), { m: 'happy' });
    const setter = mode === 'regler' ? clockSetter($('#setter', box), { h: 12, m: 0, labels }) : digitalSetter($('#setter', box), { h: 12, m: 0, labels });
    $('#chk', box).onclick = () => {
      const v = setter.get();
      const ok = mode === 'regler' ? (h12(v.h) === h12(H) && v.m === M) : (v.h === H && v.m === M);
      $('#chk', box).disabled = true;
      $$('button', $('#setter', box)).forEach(b => { b.disabled = true; });
      judge(ok, it.explain || (mode === 'regler' ? answer12 : answer24), ok ? '' : `<div>${esc(t('goodTime'))}</div>${showRight()}`);
    };
  };

  // Clavier de chiffres : calcul mental, problème, conversion. it: { q, answer, unit?, img?, say? }
  R.nombre = function (box, it, judge) {
    const q = L(it.q), unit = L(it.unit || '');
    const mathOnly = /^[\d\s×+−=؟?.]+$/.test(q);
    box.innerHTML = `${it.img ? pic(it.img) : ''}<p class="qtext">${mathOnly ? `<span class="mathq">${esc(q.replace('؟', '?'))}</span>` : eqs(q)}</p>
      <div class="numrow">${unit ? `<span class="numu">${esc(unit)}</span>` : ''}<div id="kp" class="kpw"></div></div>`;
    say(el, esc(q), { speakText: speechify((it.say ? L(it.say) : q).replace(/؟|\?/g, ''), lang()), m: 'happy' });
    let done = false;
    keypad($('#kp', box), {
      max: 6,
      onSubmit: (v) => {
        if (done) return; done = true;
        const ok = v === +it.answer;
        $('.display', box).textContent = String(v);
        $('.display', box).classList.add(ok ? 'good' : 'bad');
        $$('.pad button', box).forEach(b => { b.disabled = true; });
        judge(ok, it.explain || `${it.answer} ${unit}`, ok ? '' : `<div>${esc(t('goodAnswer'))} <b class="eq">${esc(String(it.answer))} ${esc(unit)}</b></div>`);
      }
    });
  };

  // La caisse : payer le prix exact avec des pièces et des billets. it: { q, price (millimes), money?: [valeurs] }
  R.caisse = function (box, it, judge, src) {
    const offer = it.money || src.money || [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];
    const q = L(it.q);
    const tray = [];
    box.innerHTML = `<p class="qtext">${esc(q)}</p>
      <div class="pricetag">🏷️ <b>${esc(fmtMoney(it.price))}</b></div>
      <div class="tray" id="tray"></div>
      <p class="center total">${esc(t('total'))} : <b id="tot">0 مي</b></p>
      <div class="wallet" id="wal">${offer.map(v => `<button class="money" data-v="${v}" aria-label="${esc(fmtMoney(v))}">${moneySVG(v)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center"><button class="btn ghost small" id="clr">${esc(t('clear'))}</button><button class="btn green" id="chk" disabled>${t('check')}</button></div>`;
    say(el, esc(q), { speakText: q + ' … ' + t('caisseHelp'), m: 'happy' });
    let done = false;
    const sync = () => {
      $('#tray', box).innerHTML = tray.length ? tray.map((v, k) => `<button class="money in" data-k="${k}">${moneySVG(v)}</button>`).join('') : `<span class="muted">${esc(t('caisseHelp'))}</span>`;
      $('#tot', box).textContent = fmtMoney(sumOf(tray));
      $('#chk', box).disabled = !tray.length;
    };
    $('#wal', box).onclick = (e) => { const b = e.target.closest('.money'); if (!b || done || tray.length >= 20) return; tray.push(+b.dataset.v); tray.sort((a, b2) => b2 - a); sfx('tap'); sync(); };
    $('#tray', box).onclick = (e) => { const b = e.target.closest('.money'); if (!b || done) return; tray.splice(+b.dataset.k, 1); sfx('tap'); sync(); };
    $('#clr', box).onclick = () => { if (done) return; tray.length = 0; sync(); };
    $('#chk', box).onclick = () => {
      if (done) return; done = true;
      const s = sumOf(tray), ok = s === it.price;
      $$('button', box).forEach(b => { b.disabled = true; });
      $('#tray', box).classList.add(ok ? 'good' : 'bad');
      judge(ok, it.explain || '', ok ? '' : `<div>${esc(t(s > it.price ? 'tooMuch' : 'tooLittle', { s: fmtMoney(s), p: fmtMoney(it.price) }))}</div>`);
    };
    sync();
  };

  // Les étapes dans l'ordre : on touche les cartes de la première à la dernière. it: { q, steps: [...] }
  R.etapes = function (box, it, judge) {
    const steps = it.steps.map(s => L(s));
    const order = shuffle(steps.map((s, i) => i));
    const placed = [];
    const q = L(it.q) || t('etapesQ');
    box.innerHTML = `${it.img ? pic(it.img) : ''}<p class="qtext">${esc(q)}</p><p class="muted center">${esc(t('etapesHelp'))}</p>
      <ol class="steps" id="done"></ol>
      <div class="stepbank" id="sb">${order.map(i => `<button class="stepc" data-i="${i}">${esc(steps[i])}</button>`).join('')}</div>
      <div class="row" style="justify-content:center"><button class="btn ghost small" id="clr">${esc(t('clear'))}</button><button class="btn green" id="chk" disabled>${t('check')}</button></div>`;
    say(el, esc(q), { speakText: q + ' … ' + t('etapesHelp'), m: 'happy' });
    let done = false;
    const sync = () => {
      $('#done', box).innerHTML = placed.map((i, k) => `<li><button class="stepc on" data-k="${k}">${esc(steps[i])}</button></li>`).join('');
      $$('#sb .stepc', box).forEach(b => b.classList.toggle('used', placed.includes(+b.dataset.i)));
      $('#chk', box).disabled = placed.length !== steps.length;
    };
    $('#sb', box).onclick = (e) => { const b = e.target.closest('.stepc'); if (!b || done || b.classList.contains('used')) return; placed.push(+b.dataset.i); sfx('tap'); sync(); };
    $('#done', box).onclick = (e) => { const b = e.target.closest('.stepc'); if (!b || done) return; placed.splice(+b.dataset.k, 1); sfx('tap'); sync(); };
    $('#clr', box).onclick = () => { if (done) return; placed.length = 0; sync(); };
    $('#chk', box).onclick = () => {
      if (done) return; done = true;
      const ok = placed.every((i, k) => i === k);
      $$('button', box).forEach(b => { b.disabled = true; });
      $$('#done li', box).forEach((li, k) => li.classList.add(placed[k] === k ? 'good' : 'bad'));
      judge(ok, it.explain || '', ok ? '' : `<ol class="steps right">${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`);
    };
    sync();
  };

  Object.assign(R, plusTypes(el), lughaTypes(el), hayawanTypes(el), mukhattatTypes(el));

  function series(list) {
    let i = 0, score = 0;
    const step = () => {
      if (!alive) return;
      if (!list.length) { act.innerHTML = `<div class="stage center"><p>${esc(t('perfect'))}</p><a class="btn" href="#/l/${esc(lesson.id)}" style="text-decoration:none">${t('backToLesson')}</a></div>`; return; }
      if (i >= list.length) return finish(score, list.length);
      const q = list[i];
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n: list.length })}</span></div><div class="stage stack" id="box" data-key="${q.key}"></div><div id="gfb"></div>`;
      R[q.type]($('#box', act), q.it, (ok, explain, extra = '', readMe) => {
        if (ok) score++;
        markItem(q.key, ok);
        sfx(ok ? 'ok' : 'ko');
        $('#gfb', act).innerHTML = fbBlock(ok, explain, extra) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
        if (readMe) { const head = ok ? pick(t('enc')) : pick(t('encKo')); say(el, esc(head), { speakText: head + ' ' + readMe, m: ok ? 'cheer' : 'think' }); }
        else speakFb(ok, explain);
        $('#nx', act).onclick = () => { i++; step(); };
        $('#nx', act).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }, q.src);
    };
    step();
  }

  // ---------- Relier (par manches de 4) ----------
  function relier(pairs) {
    const all = pairs.map((p, i) => ({ i, l: p[0], r: p[1] }));
    const size = all.length > 5 ? 4 : all.length;
    const rounds = [];
    for (let k = 0; k < all.length; k += size) rounds.push(all.slice(k, k + size));
    if (rounds.length > 1 && rounds[rounds.length - 1].length === 1) rounds[rounds.length - 2].push(rounds.pop()[0]);
    let ri = 0, errors = 0;
    say(el, esc(t('linkHelpGen')), { m: 'happy' });
    const round = () => {
      if (!alive) return;
      if (ri >= rounds.length) return finish(Math.max(0, all.length - errors), all.length);
      const left = shuffle(rounds[ri]), right = shuffle(rounds[ri]);
      let sel = null, found = 0;
      act.innerHTML = `${rounds.length > 1 ? `<div class="score"><span>${ri + 1} / ${rounds.length}</span></div>` : ''}
        <div class="stage"><div class="link-wrap gen">
        <div class="link-col">${left.map(p => `<button class="lk ${isPic(p.l) ? 'haspic' : ''}" data-side="L" data-i="${p.i}">${cell(p.l)}</button>`).join('')}</div>
        <div class="link-col">${right.map(p => `<button class="lk ${isPic(p.r) ? 'haspic' : ''}" data-side="R" data-i="${p.i}">${cell(p.r)}</button>`).join('')}</div></div></div><div id="gfb"></div>`;
      $('.link-wrap', act).onclick = (e) => {
        const b = e.target.closest('.lk'); if (!b || b.disabled) return;
        if (b.dataset.side === 'L' && !isPic(all[+b.dataset.i].l)) talk(el.querySelector('.hero'), plain(all[+b.dataset.i].l));
        if (!sel || sel.dataset.side === b.dataset.side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); sfx('tap'); return; }
        const A = sel; sel.classList.remove('sel'); sel = null;
        if (A.dataset.i === b.dataset.i) {
          A.classList.add('done'); b.classList.add('done'); A.disabled = b.disabled = true; found++; sfx('ok');
          $('#gfb', act).innerHTML = '';
          if (found === left.length) { ri++; setTimeout(round, 700); }
        } else {
          errors++; sfx('ko');
          [A, b].forEach(x => { x.classList.remove('ko'); void x.offsetWidth; x.classList.add('ko'); setTimeout(() => x.classList.remove('ko'), 600); });
          $('#gfb', act).innerHTML = fbBlock(false, null);
        }
      };
    };
    round();
  }

  // ---------- Jeu des paires (mot ↔ image) ----------
  function paires(pairs) {
    const cards = shuffle(pairs.flatMap((p, i) => [{ id: i, x: p[0] }, { id: i, x: p[1] }]));
    let open = [], moves = 0, found = 0, lock = false;
    say(el, esc(t('pairsHelpWord')), { m: 'happy' });
    act.innerHTML = `<div class="score"><span>${t('moves')} : <span id="mv">0</span></span></div>
      <div class="memo gen">${cards.map((c, i) => `<button class="mcard" data-i="${i}" data-p="${c.id}"><span class="b">${ICON.star(true)}</span><span class="f">${isPic(c.x) ? pic(c.x.img, 'pic sm') : esc(L(c.x))}</span></button>`).join('')}</div>`;
    $('.memo', act).onclick = (e) => {
      const btn = e.target.closest('.mcard'); if (!btn || lock || btn.classList.contains('open') || btn.classList.contains('found')) return;
      btn.classList.add('open'); sfx('tap'); open.push(btn);
      const c = cards[+btn.dataset.i];
      if (!isPic(c.x)) talk(el.querySelector('.hero'), L(c.x));
      if (open.length < 2) return;
      moves++; $('#mv', act).textContent = moves;
      const [x, y] = open.map(o => cards[+o.dataset.i]);
      if (x.id === y.id) {
        open.forEach(o => { o.classList.remove('open'); o.classList.add('found'); }); open = []; found++; sfx('ok');
        const word = L(pairs[x.id][0]);
        say(el, esc(word), { m: 'happy' });
        if (found === pairs.length) setTimeout(() => alive && finish(moves <= pairs.length + 3 ? pairs.length : moves <= pairs.length * 2 + 1 ? Math.ceil(pairs.length * 0.75) : 1, pairs.length), 900);
      } else { lock = true; setTimeout(() => { open.forEach(o => o.classList.remove('open')); open = []; lock = false; }, 1000); }
    };
  }

  // ---------- Cartes de vocabulaire : on touche, on voit et on entend ----------
  // Versets du Coran : affichés seulement (la voix de synthèse ne récite pas le Coran).
  function quran(a) {
    say(el, esc(t('quranHelp')), { m: 'happy' });
    act.innerHTML = `<div class="stage stack"><div class="quran">${L(a.text).split('\n').map(v => `<p>${esc(v)}</p>`).join('')}</div>
      ${a.note ? `<p class="muted center">${esc(L(a.note))}</p>` : ''}
      <div class="row" style="justify-content:center"><button class="btn green" id="done">${esc(t('iRead'))}</button></div></div>`;
    $('#done', act).onclick = () => finish(1, 1);
  }

  // Conversation sur téléphone : un ami écrit, l'enfant répond en choisissant la bonne phrase.
  // a: { who: {name, img}, compose?: titre du texte final, steps: [{ m } | { q, choices, answer?, why?, keep? }] }
  function hiwar(a) {
    const who = a.who || { name: 'بُوبُو', img: '🦜' };
    const story = [];
    let i = 0, score = 0, asked = 0, my = 0;
    say(el, esc(L(a.help) || t('hiwarHelp')), { m: 'happy', speakNow: false });
    act.innerHTML = `<div class="stage stack"><div class="phone">
      <div class="phead"><span class="pav">${esc(who.img)}</span><div><b>${esc(L(who.name))}</b><small>${esc(t('online'))}</small></div><span class="pbat">📶 🔋</span></div>
      <div class="chat" id="chat" aria-live="polite"></div>
      <div class="replies" id="rep"></div></div></div>`;
    const chat = $('#chat', act), rep = $('#rep', act);
    const add = (cls, html) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d; };
    const next = async () => {
      const tok = ++my;
      if (!alive) return;
      if (i >= a.steps.length) return end();
      const st = a.steps[i];
      if (st.m != null) {
        const typing = add('them typing', '<span></span><span></span><span></span>');
        await sleep(650);
        if (!alive || tok !== my) return;
        typing.remove();
        add('them', esc(L(st.m)) + (st.img ? `<span class="mimg">${esc(st.img)}</span>` : ''));
        if (st.keep) story.push(L(st.keep === true ? st.m : st.keep));
        await Promise.race([talk(el.querySelector('.hero'), L(st.m)), sleep(L(st.m).length * 90 + 900)]);
        if (!alive || tok !== my) return;
        i++; return next();
      }
      // à l'enfant de répondre
      asked++;
      let first = true;
      const opts = shuffle(st.choices.map(c => L(c)));
      const ans = st.answer != null ? L(st.answer) : null;
      if (st.q) add('hint', '💡 ' + esc(L(st.q)));
      rep.innerHTML = opts.map((o, k) => `<button class="rch" data-k="${k}">${esc(o)}</button>`).join('');
      say(el, esc(L(st.q) || t('hiwarPick')), { m: 'happy' });
      rep.onclick = (e) => {
        const b = e.target.closest('.rch'); if (!b) return;
        const o = opts[+b.dataset.k];
        if (ans != null && o !== ans) {
          first = false; sfx('ko'); b.classList.add('ko'); b.disabled = true;
          say(el, esc(L(st.why) || t('hiwarRetry')), { m: 'think' });
          return;
        }
        if (first) score++;
        sfx('ok'); rep.innerHTML = ''; rep.onclick = null;
        add('me', esc(o) + ' <span class="tick">✓✓</span>');
        if (st.keep) story.push(st.keep === true ? o : L(st.keep));
        if (st.why && ans != null) say(el, esc(L(st.why)), { m: 'cheer', speakNow: false });
        i++; next();
      };
    };
    const end = () => {
      if (!a.compose) return finish(score, asked || 1);
      rep.innerHTML = `<div class="mystory"><h3>✍️ ${esc(L(a.compose))}</h3><p>${story.map(esc).join(' ')}</p>
        <div class="row" style="justify-content:center"><button class="btn orange" id="readS">${ICON.play} ${esc(t('readAll'))}</button><button class="btn green" id="okS">${esc(t('iRead'))}</button></div></div>`;
      chat.scrollTop = chat.scrollHeight;
      say(el, esc(t('hiwarStory')), { m: 'cheer' });
      $('#readS', act).onclick = () => talk(el.querySelector('.hero'), story.join(' '));
      $('#okS', act).onclick = () => { stopSpeaking(); finish(score, asked || 1); };
      rep.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    next();
  }

  function cartes(a) {
    say(el, esc(t('cardsHelp')), { m: 'happy' });
    const seen = new Set();
    act.innerHTML = `<div class="stage stack"><div class="cardbig" id="cbig">${esc(t('cardsTap'))}</div>
      <div class="cgrid">${a.items.map((it, k) => `<button class="vcard" data-k="${k}"><span class="vimg">${it.part ? toiletteIcon(it.part) : imgH(it.img)}</span><b>${esc(L(it.t))}</b></button>`).join('')}</div>
      <div class="row" style="justify-content:center"><span class="muted" id="cnt" style="font-weight:800">0 / ${a.items.length}</span>
      <button class="btn green" id="done" disabled>${esc(t('cardsDone'))}</button></div></div>`;
    $('.cgrid', act).onclick = (e) => {
      const b = e.target.closest('.vcard'); if (!b) return;
      const it = a.items[+b.dataset.k];
      seen.add(b.dataset.k); b.classList.add('seen');
      $('#cbig', act).innerHTML = `<span class="vimg big">${it.part ? toiletteIcon(it.part) : imgH(it.img)}</span><b>${esc(L(it.t))}</b>${it.say ? `<span>${esc(L(it.say))}</span>` : ''}`;
      speak(it.say ? L(it.t) + '. ' + L(it.say) : L(it.t), { lang: lang(), rate: 0.85 });
      $('#cnt', act).textContent = `${seen.size} / ${a.items.length}`;
      if (seen.size === a.items.length) { $('#done', act).disabled = false; sfx('ok'); }
    };
    $('#done', act).onclick = () => finish(1, 1);
  }

  // ---------- Histoire illustrée, lue page par page (mots surlignés pendant la lecture) ----------
  function histoire(a) {
    const pages = a.pages;
    let pg = 0, token = 0, coach = null;
    say(el, esc(t('stHelp')), { m: 'happy', speakNow: false });
    const scene = (p) => `<div class="scene" style="background:${p.bg || '#FFF1D6'}">${p.poupou ? `<div class="char sp">${svg('poupou')}</div>` : ''}<span class="sem">${p.scene || ''}</span></div>`;
    const tokens = (text) => { const out = []; const re = /\S+/g; let m; while ((m = re.exec(text))) out.push({ w: m[0], at: m.index }); return out; };
    const draw = () => {
      const p = pages[pg];
      if (coach) { coach.cancel(); coach = null; }
      const tk = tokens(L(p.text));
      act.innerHTML = `<div class="story stack">
        ${scene(p)}
        <div class="storytext ${p.title ? 'title' : ''}" id="st">${tk.map((x, k) => `<button class="sw" data-k="${k}">${esc(x.w)}</button>`).join(' ')}</div>
        <div class="row" style="justify-content:center"><button class="btn blue" id="sl">${ICON.play} ${esc(t('stListen'))}</button>
          <button class="btn coral big" id="sn">${esc(pg === pages.length - 1 ? t('stEnd') : t('stNext'))} ${pg === pages.length - 1 ? '✔' : '➜'}</button></div>
        <div class="row" style="justify-content:space-between;align-items:center">
          <button class="btn ghost small" id="sp" ${pg === 0 ? 'disabled' : ''}>⬅ ${esc(t('stPrev'))}</button>
          <span class="muted" style="font-weight:800" id="spg">${pg + 1} / ${pages.length}</span>
          <button class="btn ghost small" id="smic">${ICON.mic} ${esc(t('stMic'))}</button></div>
        <div id="cw"><i></i></div></div>`;
      const words = $$('.sw', act);
      const lit = (k) => words.forEach((b, j) => b.classList.toggle('on', j <= k));
      const read = async () => {
        const my = ++token; lit(-1);
        let timer = null, byBoundary = false;
        const startTimer = () => {
          let k = 0;
          const step = () => { if (my !== token || byBoundary || k >= tk.length) return; lit(k); timer = setTimeout(step, 140 + tk[k].w.length * 65); k++; };
          step();
        };
        const ok = await speak(L(p.text), { lang: lang(), rate: 0.85,
          onStart: () => { if (my === token) startTimer(); },
          onBoundary: (ci) => { if (my !== token) return; byBoundary = true; clearTimeout(timer); let k = -1; tk.forEach((x, j) => { if (x.at <= ci) k = j; }); lit(k); } });
        clearTimeout(timer);
        if (my === token && alive) lit(tk.length - 1);
        return ok;
      };
      $('#sl', act).onclick = () => { stopSpeaking(); read(); };
      $('#st', act).onclick = (e) => { const b = e.target.closest('.sw'); if (!b) return; token++; b.classList.add('on'); speak(b.textContent.replace(/[.,:;!?]+$/, ''), { lang: lang(), rate: 0.8 }); };
      $('#sn', act).onclick = () => { token++; stopSpeaking(); if (pg < pages.length - 1) { pg++; sfx('tap'); draw(); } else { if (coach) coach.cancel(); finish(1, 1); } };
      $('#sp', act).onclick = () => { if (pg > 0) { token++; stopSpeaking(); pg--; draw(); } };
      $('#smic', act).onclick = () => {
        if (coach) return;
        $('#smic', act).disabled = true;
        coach = coachRef = readingCoach([L(p.text)], $('#cw', act), () => { token++; });
        $('#coach', act).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      read();
    };
    draw();
  }

  // ---------- Lecture d'un texte (lu par le personnage) ----------
  function texte(a) {
    if (a.quran) return quran(a);
    const sentences = L(a.text).match(/[^.!?؟]+[.!?؟]+/g)?.map(s => s.trim()) || [L(a.text)];
    say(el, esc(t('readHelp')), { m: 'happy', speakNow: false });
    act.innerHTML = `<div class="stage stack"><div class="readtext" id="rt">${sentences.map((s, k) => `<button class="sent" data-k="${k}">${esc(s)}</button>`).join(' ')}</div>
      <div class="row" style="justify-content:center"><button class="btn orange" id="all">${ICON.play} ${esc(t('readAll'))}</button><button class="btn green" id="done">${esc(t('iRead'))}</button></div></div>`;
    const hl = (k) => $$('.sent', act).forEach((b, j) => b.classList.toggle('hl', j === k));
    let token = 0;
    const readFrom = async (k, only) => {
      const my = ++token;
      for (let j = k; j < sentences.length; j++) {
        if (!alive || my !== token) return;
        hl(j);
        await talk(el.querySelector('.hero'), sentences[j]);
        if (only) break;
        await sleep(250);
      }
      if (my === token) hl(-1);
    };
    $('#rt', act).onclick = (e) => { const b = e.target.closest('.sent'); if (b) { coach.show(+b.dataset.k); readFrom(+b.dataset.k, true); } };
    $('#all', act).onclick = () => readFrom(0, false);
    $('#done', act).onclick = () => { token++; stopSpeaking(); coach.cancel(); finish(1, 1); };
    const coach = coachRef = readingCoach(sentences, $('.stage', act), () => { token++; });
  }

  // ---------- Je lis à voix haute : enregistrement, réécoute, vérification mot par mot ----------
  function readingCoach(sentences, stage, stopTalk) {
    const lg = lang();
    const box = document.createElement('div');
    box.className = 'coach'; box.id = 'coach';
    stage.insertBefore(box, stage.lastElementChild); // avant « Tout écouter / J'ai lu le texte »
    let cur = 0, ctl = null, url = null, audio = null, busy = false, dead = false;
    const free = () => { if (url) { try { URL.revokeObjectURL(url); } catch (e) {} url = null; } };
    const sentHTML = (res) => {
      const toks = displayWords(sentences[cur], lg);
      let p = 0;
      return toks.map(({ tok, n }) => {
        const part = res ? res.words.slice(p, p + n) : [];
        p += n;
        const counted = part.filter(x => x.counts);
        const cls = !res || !counted.length ? '' : counted.every(x => x.ok) ? 'good' : 'bad';
        return `<button class="rw ${cls}" data-w="${esc(tok)}">${esc(tok)}</button>`;
      }).join(' ');
    };
    const draw = (state, res, msg = '') => {
      box.innerHTML = `<div class="coachhead">${ICON.mic}<b>${esc(t('rdTitle'))}</b>${sentences.length > 1 ? `<span class="muted small">${esc(t('rdPhrase', { n: cur + 1, t: sentences.length }))}</span>` : ''}</div>
        <div class="coachsent ${state === 'rec' ? 'rec' : ''}" id="cs">${sentHTML(res)}</div>
        ${msg ? `<div class="feedback ${res && res.ok >= res.total * 0.5 ? 'ok' : 'ko'}" id="rdmsg"><b>${esc(msg)}</b></div>` : ''}
        <div class="row" style="justify-content:center">
          ${state === 'rec' ? `<button class="btn red big" id="rdStop">⏹ ${esc(t('rdStop'))}</button>`
          : `<button class="btn ghost" id="rdModel">${ICON.play} ${esc(t('rdModel'))}</button>
             <button class="btn green" id="rdRec">${ICON.mic} ${esc(res || state === 'done' ? t('rdAgain') : t('rdRec'))}</button>
             ${url ? `<button class="btn orange" id="rdMine">${ICON.play} ${esc(t('rdMine'))}</button>` : ''}
             ${cur < sentences.length - 1 ? `<button class="btn ghost" id="rdNext">${esc(t('rdNext'))} ➜</button>` : ''}`}
        </div>
        ${state === 'rec' ? `<p class="center muted small">${esc(t('rdListening'))}</p>` : state === 'idle' ? `<p class="center muted small">${esc(t('rdHelp'))}</p>` : ''}`;
      const on = (id, f) => { const b = $('#' + id, box); if (b) b.onclick = f; };
      on('rdModel', () => { stopTalk(); talk(el.querySelector('.hero'), sentences[cur]); });
      on('rdRec', record);
      on('rdStop', stopRec);
      on('rdMine', () => { stopTalk(); stopSpeaking(); try { audio && audio.pause(); } catch (e) {} audio = new Audio(url); audio.play().catch(() => {}); });
      on('rdNext', () => show(cur + 1));
      $('#cs', box).onclick = (e) => { const w = e.target.closest('.rw'); if (w && state !== 'rec') { stopTalk(); talk(el.querySelector('.hero'), w.dataset.w); } };
    };
    async function record() {
      if (busy) return; busy = true;
      stopTalk(); stopSpeaking(); try { audio && audio.pause(); } catch (e) {}
      free();
      if (!canRecord() && !canCheck()) { busy = false; draw('done', null, t('rdNoMic')); return; }
      draw('rec');
      const c = await startReading(lg);
      busy = false;
      if (dead || !alive) { c.cancel(); return; }
      ctl = c;
    }
    async function stopRec() {
      if (!ctl || busy) return; busy = true;
      const c = ctl; ctl = null;
      const r = await c.stop();
      busy = false;
      if (!alive) return;
      url = r.url;
      if (r.recError === 'denied' && !r.texts.length) { draw('done', null, t('rdNoMic')); return; }
      if (!c.canCheck || (!r.texts.length && ['not-allowed', 'service-not-allowed', 'audio-capture', 'start', 'network'].includes(r.error))) {
        draw('done', null, url ? t('rdNoCheck') : t('rdNoMic')); say(el, esc(url ? t('rdNoCheck') : t('rdNoMic')), { m: 'think' }); return;
      }
      if (!r.texts.length) { draw('done', null, t('rdNothing')); say(el, esc(t('rdNothing')), { m: 'think' }); return; }
      const res = readScore(sentences[cur], r.texts, lg);
      const ratio = res.total ? res.ok / res.total : 0;
      // Débutante : on félicite dès 80 % des mots, on encourage dès 50 %.
      const msg = ratio >= 0.8 ? t('rdGreat') : ratio >= 0.5 ? t('rdAlmost') : t('rdRetry');
      draw('done', res, msg);
      say(el, esc(msg), { m: ratio >= 0.5 ? 'cheer' : 'think' });
      if (ratio >= 0.8) { sfx('ok'); addXp(2); save(); } else if (ratio >= 0.5) sfx('ok'); else sfx('ko');
    }
    function show(k) {
      if (ctl) { ctl.cancel(); ctl = null; }
      try { audio && audio.pause(); } catch (e) {}
      free(); cur = Math.max(0, Math.min(sentences.length - 1, k)); draw('idle');
    }
    show(0);
    return { show: (k) => { if (!ctl) show(k); }, cancel: () => { dead = true; if (ctl) ctl.cancel(); ctl = null; try { audio && audio.pause(); } catch (e) {} free(); } };
  }

  if (SERIES.includes(a.type)) {
    const list = a.items.map((it, i) => ({ type: a.type, it, key: idx + ':' + i, src: a }));
    series(a.type === 'ordre' || a.keepOrder ? list : shuffle(list));
  } else if (a.type === 'revoir') {
    const list = missedOf(lesson.id).map(k => {
      const [ai, ii] = k.split(':').map(Number);
      const src = lesson.activities[ai];
      return src && src.items && src.items[ii] && R[src.type] ? { type: src.type, it: src.items[ii], key: k, src } : null;
    }).filter(Boolean);
    series(shuffle(list));
  } else if (a.type === 'relier') relier(a.pairs);
  else if (a.type === 'paires') paires(a.pairs);
  else if (a.type === 'texte') texte(a);
  else if (a.type === 'histoire') histoire(a);
  else if (a.type === 'cartes') cartes(a);
  else if (a.type === 'hiwar') hiwar(a);
  return () => { alive = false; if (coachRef) coachRef.cancel(); };
}
