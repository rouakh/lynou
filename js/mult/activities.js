// Module complet « La multiplication de 0 à 10 » : 9 activités.
import { S, save, addXp, recordActivity, setResume, getResume } from '../store.js';
import { t, lang, pick } from '../i18n.js';
import { esc, $, $$, eqs, ICON, starsHTML, toast, confetti, sfx, keypad, dragDrop, sleep } from '../ui.js';
import { heroHTML, bindHero, say, mood, charName, CHARACTERS, charId } from '../characters.js';
import { update, getFact, weakTables, dailyReview } from '../srs.js';
import { choicesFor, correction, pickFact, shuffle, randInt, parseSpokenNumber, makeStory, STORIES, speechify, tipText } from './logic.js';
import { listen, srSupported } from '../voice.js';

export const ACTS = [
  { id: 'decouvrir', icon: 'discover', color: '#7B5CE0' },
  { id: 'pourquoi', icon: 'race', color: '#E94B5F' },
  { id: 'manipuler', icon: 'hand', color: '#FF8A3D' },
  { id: 'qafz', icon: 'hop', color: '#22A45D' },
  { id: 'lawwin', icon: 'grid', color: '#D6457A' },
  { id: 'trous', icon: 'holes', color: '#14A3A3' },
  { id: 'naqis', icon: 'puzzle', color: '#7B5CE0' },
  { id: 'paires', icon: 'cards', color: '#E94B5F' },
  { id: 'relier', icon: 'link', color: '#2E6BE6' },
  { id: 'eclair', icon: 'bolt', color: '#F2A000' },
  { id: 'oral', icon: 'mic', color: '#D6457A' },
  { id: 'histoires', icon: 'chat', color: '#22A45D' },
  { id: 'revision', icon: 'repeat', color: '#1D4FB8' }
];

// ---------- outils communs ----------
const tables = () => {
  const s = S().settings;
  if (s.weakOnly) { const w = weakTables(S().facts); if (w.length) return w; }
  return s.multTables.length ? s.multTables : [2, 3, 4, 5];
};
const gf = (a, b) => getFact(S().facts, a, b);

function answer(a, b, ok, ms) {
  update(S().facts, a, b, ok, ms);
  if (ok) addXp(1);
  save();
}

function miniDots(a, b) {
  if (!a || !b || a * b > 60) return '';
  return `<div class="dots small" aria-hidden="true">${Array.from({ length: a }, () => `<div class="dotrow">${'<i class="dot"></i>'.repeat(b)}</div>`).join('')}</div>`;
}

function fbHTML(a, b, ans) {
  const c = correction(a, b, ans, lang());
  if (c.type === 'correct') return `<div class="feedback ok">${eqs(c.msg)}</div>`;
  return `<div class="feedback ko"><div>${eqs(c.msg)}</div><div><b>${eqs(c.answer)}</b></div>
    <div class="tip"><b>${lang() === 'ar' ? 'حِيلَةٌ:' : 'Astuce :'}</b> ${eqs(c.tip)}</div>${miniDots(a, b)}</div>`;
}
const corrSpeech = (a, b, ans) => { const c = correction(a, b, ans, lang()); return c.type === 'correct' ? c.msg : [c.msg, c.answer, c.tip].join(' '); };

function shell(el, instr) {
  el.innerHTML = `<div class="stack">${heroHTML(instr)}<div id="act" class="stack"></div></div>`;
  bindHero(el);
  return $('#act', el);
}

function starsRatio(r) { return r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1; }

function endScreen(el, ctx, id, { stars, lines = [], extra = '', again }) {
  recordActivity('mult:' + id, stars);
  addXp(5); save();
  const act = $('#act', el);
  act.innerHTML = `<div class="stage stack center"><h2>${t('finished')}</h2><div style="transform:scale(1.6);margin:8px 0">${starsHTML(stars)}</div>
    ${lines.map(l => `<p style="font-weight:700">${l}</p>`).join('')}${extra}
    <div class="row" style="justify-content:center"><button class="btn orange" id="again">${t('again')}</button>
    <a class="btn ghost" href="#/l/mult" style="text-decoration:none">${t('backToLesson')}</a></div></div>`;
  $('#again', act).onclick = again;
  say(el, esc(stars === 3 ? t('perfect') : pick(t('enc'))), { m: 'cheer' });
  confetti(); sfx('win');
  ctx.checkBadges();
}

function resumeOr(el, id, n, fresh, resume) {
  const r = getResume('mult:' + id);
  if (!r || r.i >= n) return fresh();
  const act = $('#act', el);
  act.innerHTML = `<div class="stage stack center"><p style="font-weight:700">${t('question', { i: r.i + 1, n })}</p>
    <div class="row" style="justify-content:center"><button class="btn green" id="rs">${t('continue')}</button><button class="btn ghost" id="fr">${t('restart')}</button></div></div>`;
  $('#rs', act).onclick = () => resume(r);
  $('#fr', act).onclick = () => { setResume('mult:' + id, null); fresh(); };
}

export function run(id, el, ctx) {
  const f = { decouvrir, pourquoi, manipuler, qafz, lawwin, trous, naqis, paires, relier, eclair, oral, histoires, revision }[id];
  if (!f) { location.hash = '#/l/mult'; return null; }
  return f(el, ctx) || null;
}

// =============== 1. DÉCOUVRIR (explication animée) ===============
function decouvrir(el, ctx) {
  shell(el, '');
  const act = $('#act', el);
  let i = 0;
  const N = 7;
  const apples = (n, delay = 0) => Array.from({ length: n }, (_, k) => ICON.apple.replace('class="apple"', `class="apple" style="animation-delay:${delay + k * 0.15}s"`)).join('');
  const basket = (n, d) => `<div class="basket" style="width:auto;min-width:96px">${apples(n, d)}</div>`;
  let k = 3, rotated = false;
  const scenes = [
    () => `<div class="big-eq"><span class="g">3</span> × <span class="e">4</span> = <span class="r">12</span></div><div class="dots">${Array.from({ length: 3 }, () => `<div class="dotrow">${'<i class="dot"></i>'.repeat(4)}</div>`).join('')}</div>`,
    () => `<div class="baskets">${[0, 1, 2].map(g => basket(4, g * 0.6)).join('')}</div><div class="big-eq pop" style="font-size:40px;animation-delay:2s">4 + 4 + 4 = <span class="r">12</span></div>`,
    () => `<div style="display:grid;grid-template-columns:repeat(5,auto);gap:6px 10px;align-items:center;justify-items:center;direction:ltr" class="big-eq">
      <span class="g">3</span><span>×</span><span class="e">4</span><span>=</span><span class="r">12</span>
      <span class="label-tag" style="background:var(--orange)">${t('s3a')}</span><span></span><span class="label-tag" style="background:var(--blue)">${t('s3b')}</span><span></span><span class="label-tag" style="background:var(--green)">${t('s3c')}</span></div>
      <p class="muted">${lang() === 'ar' ? 'نَقْرَأُ: 3 ضَرْب 4 يُسَاوِي 12' : 'On lit : « 3 fois 4 égale 12 »'}</p>`,
    () => `<div class="baskets" id="kb">${Array.from({ length: k }, () => basket(4, 0)).join('')}</div>
      <div class="big-eq" style="font-size:30px">${Array(k).fill('4').join(' + ')} = ${4 * k}</div>
      <div class="big-eq"><span class="g">${k}</span> × <span class="e">4</span> = <span class="r">${4 * k}</span></div>
      <div class="row" style="justify-content:center"><button class="btn ghost small" id="kminus" ${k <= 1 ? 'disabled' : ''}>− ${t('removeBasket')}</button><button class="btn small" id="kplus" ${k >= 6 ? 'disabled' : ''}>+ ${t('addBasket')}</button></div>`,
    () => `<div class="rot" id="rotg" style="transform:rotate(${rotated ? 90 : 0}deg)"><div class="dots">${Array.from({ length: 3 }, () => `<div class="dotrow">${'<i class="dot"></i>'.repeat(4)}</div>`).join('')}</div></div>
      <div class="big-eq" id="roteq">${rotated ? '4 × 3 = 12' : '3 × 4 = 12'}</div><button class="btn small" id="rotb">${t('s5btn')}</button>`,
    () => `<div class="mini3">
      <div class="card"><div class="big-eq" style="font-size:30px">7 × 1 = 7</div><div class="dots small"><div class="dotrow">${'<i class="dot"></i>'.repeat(7)}</div></div><p class="small">${t('s6a')}</p></div>
      <div class="card"><div class="big-eq" style="font-size:30px">5 × 0 = 0</div><div class="basket" style="width:80px;min-height:50px;margin:auto"></div><p class="small">${t('s6b')}</p></div>
      <div class="card"><div class="big-eq" style="font-size:30px">6 × 10 = 6<span class="r">0</span></div><p class="small">${t('s6c')}</p></div></div>`,
    () => `<div class="big-eq" style="font-size:80px">${ICON.medal.replace('<svg', '<svg width="120" height="120"')}</div>`
  ];
  const narr = () => i === 3 ? t('s4') : t('s' + (i + 1));
  function show(speakIt = true) {
    act.innerHTML = `<div class="stage"><div class="scene" id="sc">${scenes[i]()}</div></div>
      <div class="nav-scenes"><button class="btn ghost small" id="pv" ${i === 0 ? 'disabled' : ''}>${t('prev')}</button>
      <div class="pips">${Array.from({ length: N }, (_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn ${i === N - 1 ? 'orange' : ''} small" id="nx">${i === N - 1 ? t('play') : t('next')}</button></div>`;
    say(el, eqs(narr()), { speakNow: speakIt, m: i === N - 1 ? 'cheer' : 'happy' });
    $('#pv', act).onclick = () => { i--; show(); };
    $('#nx', act).onclick = () => {
      if (i === N - 1) { recordActivity('mult:decouvrir', 3); addXp(5); save(); ctx.checkBadges(); location.hash = '#/l/mult'; return; }
      i++; if (i === N - 1) { confetti(); sfx('win'); } show();
    };
    if (i === 3) {
      const upd = (d) => { k = Math.max(1, Math.min(6, k + d)); sfx('tap'); show(false); say(el, eqs(`${k} × 4 = ${4 * k}`), { m: 'happy' }); };
      $('#kplus', act).onclick = () => upd(1);
      $('#kminus', act).onclick = () => upd(-1);
    }
    if (i === 4) {
      $('#rotb', act).onclick = () => {
        rotated = !rotated; sfx('tap');
        $('#rotg', act).style.transform = `rotate(${rotated ? 90 : 0}deg)`;
        const e = rotated ? '4 × 3 = 12' : '3 × 4 = 12';
        $('#roteq', act).textContent = e;
        say(el, eqs(e), { m: 'happy' });
      };
    }
  }
  show();
}

// =============== 2. MANIPULER (paniers + quadrillage) ===============
function manipuler(el, ctx) {
  const act = shell(el, '');
  let tab = 'baskets';
  let wins = 0;
  function frame() {
    act.innerHTML = `<div class="row"><button class="chip ${tab === 'baskets' ? 'on' : ''}" data-tab="baskets">${t('tabBaskets')}</button><button class="chip ${tab === 'grid' ? 'on' : ''}" data-tab="grid">${t('tabGrid')}</button></div><div id="mz"></div>`;
    $$('[data-tab]', act).forEach(b => b.onclick = () => { tab = b.dataset.tab; frame(); });
    tab === 'baskets' ? baskets($('#mz', act)) : grid($('#mz', act));
  }
  function baskets(box) {
    const tb = tables().filter(x => x >= 2 && x <= 5);
    const a = tb.length ? pick(tb) : randInt(2, 4);
    const b = randInt(2, 5);
    say(el, eqs(t('basketsGoal', { a, b }) + ' — ' + t('basketsHelp', { b })), { m: 'happy' });
    box.innerHTML = `<div class="stage stack"><div class="big-eq center" style="font-size:40px">${a} × ${b} = ?</div>
      <div class="baskets" id="bk">${Array.from({ length: a }, (_, i) => `<div class="basket" data-i="${i}"><span class="n">0</span></div>`).join('')}</div>
      <div class="pile" id="pile">${Array.from({ length: a * b }, () => `<span class="token">${ICON.basketStar}</span>`).join('')}</div>
      <div id="bfb"></div><button class="btn green" id="bchk">${t('check')}</button></div>`;
    const stage = $('.stage', box);
    const pile = $('#pile', box);
    const counts = () => $$('.basket', box).map(bk => $$('.token', bk).length);
    const refresh = () => $$('.basket', box).forEach(bk => { $('.n', bk).textContent = $$('.token', bk).length; bk.classList.remove('good'); });
    let dd;
    stage.addEventListener('click', (e) => {
      if (dd && dd.selected) return;
      const bk = e.target.closest('.basket');
      const tok = e.target.closest('.token');
      if (tok && tok.closest('.basket')) return; // géré par la sélection
      if (bk) { const one = $('.token', pile); if (one) { bk.appendChild(one); sfx('tap'); refresh(); } }
    });
    dd = dragDrop(stage, {
      itemSel: '.token', targetSel: '.basket, .pile',
      onDrop: (item, target) => { if (item.parentElement !== target) { target.appendChild(item); sfx('tap'); refresh(); } }
    });
    $('#bchk', box).onclick = () => {
      const c = counts();
      const bad = c.findIndex(n => n !== b);
      const fb = $('#bfb', box);
      if (bad === -1 && !$('.token', pile)) {
        $$('.basket', box).forEach(x => x.classList.add('good'));
        const msg = t('basketsOk', { a, b, sum: Array(a).fill(b).join(' + '), p: a * b }) + ` · ${a} × ${b} = ${a * b}`;
        fb.innerHTML = `<div class="feedback ok">${eqs(msg)}</div>`;
        sfx('ok'); say(el, eqs(msg), { m: 'cheer' });
        answer(a, b, true, 5000);
        wins++;
        $('#bchk', box).outerHTML = `<button class="btn orange" id="bnew">${t('newChallenge')}</button>`;
        $('#bnew', box).onclick = () => baskets(box);
        if (wins >= 2) { recordActivity('mult:manipuler', 3); addXp(3); save(); ctx.checkBadges(); }
      } else {
        const i = bad === -1 ? 0 : bad;
        const msg = bad === -1 ? t('basketsHelp', { b }) : t('basketHas', { i: i + 1, n: c[i], b });
        fb.innerHTML = `<div class="feedback ko">${esc(msg)}</div>`;
        sfx('ko'); say(el, esc(msg), { m: 'think' });
      }
    };
  }
  function grid(box) {
    let r = 3, c = 4;
    say(el, eqs(lang() === 'ar' ? 'غَيِّرِي عَدَدَ الْأَسْطُرِ وَالْأَعْمِدَةِ، ثُمَّ الْمِسِي «عُدِّي».' : 'Change les lignes et les colonnes, puis touche « Compter ».'), { m: 'happy' });
    function draw() {
      box.innerHTML = `<div class="stage stack">
        <div class="row" style="justify-content:space-between"><span><b>${t('rows')}</b></span><span class="row"><button class="btn ghost small" data-d="r-">−</button><b class="eq" style="font-size:24px">${r}</b><button class="btn ghost small" data-d="r+">+</button></span></div>
        <div class="row" style="justify-content:space-between"><span><b>${t('cols')}</b></span><span class="row"><button class="btn ghost small" data-d="c-">−</button><b class="eq" style="font-size:24px">${c}</b><button class="btn ghost small" data-d="c+">+</button></span></div>
        <div class="dots" id="gd">${Array.from({ length: r }, (_, i) => `<div class="dotrow" data-r="${i}">${'<i class="dot"></i>'.repeat(c)}<span class="cnt"></span></div>`).join('')}</div>
        <div class="big-eq center" style="font-size:44px">${r} × ${c} = ${r * c}</div>
        <button class="btn orange" id="gcount">${t('count')}</button></div>`;
      $$('[data-d]', box).forEach(b => b.onclick = () => {
        const d = b.dataset.d;
        if (d === 'r+') r = Math.min(10, r + 1); if (d === 'r-') r = Math.max(1, r - 1);
        if (d === 'c+') c = Math.min(10, c + 1); if (d === 'c-') c = Math.max(1, c - 1);
        sfx('tap'); draw();
      });
      $('#gcount', box).onclick = async () => {
        const rows = $$('.dotrow', box);
        const seq = [];
        for (let i = 0; i < r; i++) seq.push((i + 1) * c);
        say(el, eqs(seq.join(', ') + ' ! ' + `${r} × ${c} = ${r * c}`), { m: 'happy' });
        for (let i = 0; i < rows.length; i++) {
          rows.forEach(x => x.classList.remove('hl'));
          rows[i].classList.add('hl'); $('.cnt', rows[i]).textContent = (i + 1) * c;
          await sleep(650);
        }
        rows.forEach(x => x.classList.remove('hl'));
        if (r >= 1 && r <= 10 && c <= 10) answer(r, c, true, 6000);
      };
    }
    draw();
  }
  frame();
}

// =============== 3. TABLE À TROUS (mémorisation) ===============
function trous(el, ctx) {
  const act = shell(el, '');
  let ti = 0;
  function play() {
    const tb = tables();
    const tt = tb[ti % tb.length];
    // trous : de préférence les calculs les moins sus
    const cand = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).sort((x, y) => gf(tt, x).box - gf(tt, y).box);
    const holes = new Set(cand.slice(0, 5));
    const answers = [...holes].map(b => tt * b);
    let distr = tt * 11 === answers[0] ? tt + 1 : tt * 11;
    if (answers.includes(distr)) distr = Math.max(...answers) + 1;
    const chips = shuffle([...answers, distr]);
    let errors = 0;
    const missed = new Set();
    say(el, eqs(t('table', { n: tt }) + '. ' + t('tapThen')), { m: 'happy' });
    act.innerHTML = `<div class="stage ovv stack"><h2 class="center">${t('table', { n: tt })}</h2>
      <div class="tt">${Array.from({ length: 11 }, (_, b) => `<div class="tt-row"><span>${tt} × ${b} =</span>${holes.has(b) ? `<span class="slot" data-b="${b}"></span>` : `<span style="min-width:72px;text-align:center">${tt * b}</span>`}</div>`).join('')}</div>
      <div class="card chipbar stack"><div id="tfb"></div><div class="chips" style="justify-content:center">${chips.map(v => `<span class="nchip" data-v="${v}">${v}</span>`).join('')}</div></div>
      <button class="btn ghost" id="tread">${ICON.play} ${t('readTable')}</button></div>`;
    const stage = $('.stage', act);
    $('#tread', act).onclick = () => {
      const txt = Array.from({ length: 11 }, (_, b) => `${tt} × ${b} = ${tt * b}`).join('. ');
      say(el, eqs(t('table', { n: tt })), { speakText: speechify(txt, lang()) });
    };
    dragDrop(stage, {
      itemSel: '.nchip', targetSel: '.slot:not(.ok)',
      onDrop: (chip, slot) => {
        const b = +slot.dataset.b, v = +chip.dataset.v;
        if (v === tt * b) {
          slot.textContent = v; slot.classList.add('ok'); chip.classList.add('used'); chip.classList.remove('sel');
          sfx('ok'); answer(tt, b, !missed.has(b), 4000);
          $('#tfb', act).innerHTML = '';
          if ($$('.slot:not(.ok)', act).length === 0) {
            const st = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
            ti++;
            endScreen(el, ctx, 'trous', { stars: st, lines: [eqs(t('table', { n: tt })) + ' ✓'], again: () => { ti--; play(); },
              extra: `<button class="btn green" id="nextT">${t('nextTable')}</button>` });
            const nb = $('#nextT', act); if (nb) nb.onclick = play;
          }
        } else {
          errors++; sfx('ko');
          slot.classList.remove('ko'); void slot.offsetWidth; slot.classList.add('ko');
          if (!missed.has(b)) { missed.add(b); answer(tt, b, false, 4000); }
          $('#tfb', act).innerHTML = fbHTML(tt, b, v);
          say(el, eqs(correction(tt, b, v, lang()).msg), { speakText: speechify(corrSpeech(tt, b, v), lang()), m: 'think' });
        }
      }
    });
  }
  play();
}

// =============== 4. JEU DES PAIRES (correspondance) ===============
function paires(el, ctx) {
  const act = shell(el, esc(t('pairsHelp')));
  let timer = null;
  function play() {
    say(el, esc(t('pairsHelp')), { m: 'happy' });
    const tb = tables();
    const facts = []; const prods = new Set(); let guard = 0;
    while (facts.length < 6 && guard++ < 400) {
      const a = pick(tb), b = randInt(guard > 200 ? 0 : 1, 10);
      const p = a * b;
      if (prods.has(p)) continue;
      prods.add(p); facts.push({ a, b, p });
    }
    const cards = shuffle(facts.flatMap((f, i) => [{ id: i, txt: `${f.a} × ${f.b}` }, { id: i, txt: String(f.p) }]));
    let open = [], moves = 0, found = 0, lock = false;
    act.innerHTML = `<div class="score"><span>${t('moves')} : <span id="mv">0</span></span></div>
      <div class="memo">${cards.map((c, i) => `<button class="mcard" data-i="${i}" aria-label="carte"><span class="b">${ICON.star(true)}</span><span class="f">${esc(c.txt)}</span></button>`).join('')}</div>`;
    $('.memo', act).onclick = (e) => {
      const btn = e.target.closest('.mcard'); if (!btn || lock) return;
      if (btn.classList.contains('open') || btn.classList.contains('found')) return;
      btn.classList.add('open'); sfx('tap'); open.push(btn);
      if (open.length < 2) return;
      moves++; $('#mv', act).textContent = moves;
      const [x, y] = open.map(o => cards[+o.dataset.i]);
      if (x.id === y.id) {
        open.forEach(o => { o.classList.remove('open'); o.classList.add('found'); });
        open = []; found++; sfx('ok');
        const f = facts[x.id];
        say(el, eqs(`${f.a} × ${f.b} = ${f.p}`), { m: 'happy' });
        if (found === facts.length) {
          const st = moves <= 9 ? 3 : moves <= 13 ? 2 : 1;
          timer = setTimeout(() => endScreen(el, ctx, 'paires', { stars: st, lines: [`${t('moves')} : ${moves}`], again: play }), 900);
        }
      } else {
        lock = true;
        timer = setTimeout(() => { open.forEach(o => o.classList.remove('open')); open = []; lock = false; }, 950);
      }
    };
  }
  play();
  return () => clearTimeout(timer);
}

// =============== 5. RELIER ===============
function relier(el, ctx) {
  const act = shell(el, esc(t('linkHelp')));
  let round = 0, errors = 0;
  let links = [];
  let onResize = null;
  function play() { round = 0; errors = 0; next(); }
  function next() {
    if (round >= 3) {
      const st = errors === 0 ? 3 : errors <= 3 ? 2 : 1;
      return endScreen(el, ctx, 'relier', { stars: st, lines: [errors ? '' : t('perfect')], again: play });
    }
    round++;
    say(el, esc(t('linkHelp')), { m: 'happy' });
    const tb = tables();
    const facts = []; const prods = new Set(); let g = 0;
    while (facts.length < 4 && g++ < 300) {
      const a = pick(tb), b = randInt(g > 150 ? 0 : 1, 10);
      if (prods.has(a * b)) continue; prods.add(a * b); facts.push({ a, b, p: a * b });
    }
    const right = shuffle(facts.map((f, i) => ({ i, p: f.p })));
    const missed = new Set();
    links = [];
    act.innerHTML = `<div class="score"><span>${round} / 3</span></div><div class="stage"><div class="link-wrap" id="lw">
      <svg class="link-svg" id="lsvg"></svg>
      <div class="link-col">${facts.map((f, i) => `<button class="lk" data-side="L" data-i="${i}">${f.a} × ${f.b}</button>`).join('')}</div>
      <div class="link-col">${right.map(r => `<button class="lk" data-side="R" data-i="${r.i}" data-p="${r.p}">${r.p}</button>`).join('')}</div>
    </div></div><div id="lfb"></div>`;
    const wrap = $('#lw', act), svgEl = $('#lsvg', act);
    const anchor = (btn) => {
      const w = wrap.getBoundingClientRect(), r = btn.getBoundingClientRect();
      return { x: (btn.dataset.side === 'L' ? r.right : r.left) - w.left, y: r.top + r.height / 2 - w.top };
    };
    const line = (p, q, color, dash = '') => `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="${color}" stroke-width="5" stroke-linecap="round" ${dash}/>`;
    const redraw = (temp = '') => { svgEl.innerHTML = links.map(l => line(anchor(l.L), anchor(l.R), '#22A45D')).join('') + temp; };
    onResize = () => redraw();
    window.addEventListener('resize', onResize);
    let sel = null;
    function tryLink(A, B) {
      if (!A || !B || A.dataset.side === B.dataset.side) return;
      const Lb = A.dataset.side === 'L' ? A : B, Rb = A.dataset.side === 'L' ? B : A;
      const f = facts[+Lb.dataset.i];
      const val = +Rb.dataset.p;
      if (+Rb.dataset.i === +Lb.dataset.i) {
        Lb.classList.add('done'); Rb.classList.add('done'); Lb.disabled = Rb.disabled = true;
        links.push({ L: Lb, R: Rb }); redraw(); sfx('ok');
        answer(f.a, f.b, !missed.has(+Lb.dataset.i), 4000);
        $('#lfb', act).innerHTML = '';
        say(el, eqs(`${f.a} × ${f.b} = ${f.p}`), { m: 'happy' });
        if (links.length === facts.length) setTimeout(next, 900);
      } else {
        errors++; sfx('ko');
        if (!missed.has(+Lb.dataset.i)) { missed.add(+Lb.dataset.i); answer(f.a, f.b, false, 4000); }
        redraw(line(anchor(Lb), anchor(Rb), '#E94B5F'));
        [Lb, Rb].forEach(b => { b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); });
        setTimeout(() => { redraw(); [Lb, Rb].forEach(b => b.classList.remove('ko')); }, 700);
        $('#lfb', act).innerHTML = fbHTML(f.a, f.b, val);
        say(el, eqs(correction(f.a, f.b, val, lang()).msg), { speakText: speechify(corrSpeech(f.a, f.b, val), lang()), m: 'think' });
      }
    }
    wrap.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('.lk'); if (!b || b.disabled) return;
      e.preventDefault();
      const start = anchor(b); let moved = false; const sx = e.clientX, sy = e.clientY;
      const mv = (ev) => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
        moved = true;
        const w = wrap.getBoundingClientRect();
        redraw(line(start, { x: ev.clientX - w.left, y: ev.clientY - w.top }, '#2E6BE6', 'stroke-dasharray="8 8"'));
      };
      const up = (ev) => {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        if (moved) {
          redraw();
          const tgt = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.lk');
          if (sel) { sel.classList.remove('sel'); sel = null; }
          if (tgt && !tgt.disabled) tryLink(b, tgt);
          return;
        }
        if (sel && sel !== b && sel.dataset.side !== b.dataset.side) { const s0 = sel; sel.classList.remove('sel'); sel = null; tryLink(s0, b); return; }
        if (sel) sel.classList.remove('sel');
        sel = sel === b ? null : b; if (sel) { sel.classList.add('sel'); sfx('tap'); }
      };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }
  play();
  return () => { if (onResize) window.removeEventListener('resize', onResize); };
}

// =============== 6. DÉFI ÉCLAIR (calcul mental) ===============
function eclair(el, ctx) {
  const act = shell(el, '');
  let iv = null, to = null;
  function intro() {
    const best = S().acts['mult:eclair']?.best || 0;
    say(el, esc(lang() === 'ar' ? 'لَدَيْكِ 60 ثَانِيَةً. أَجِيبِي عَنْ أَكْبَرِ عَدَدٍ مُمْكِنٍ مِنَ الْعَمَلِيَّاتِ!' : 'Tu as 60 secondes. Réponds à un maximum de calculs !'), { m: 'happy' });
    act.innerHTML = `<div class="stage stack center"><div class="big-q">60 s</div><p>${t('best')} : <b>${best}</b></p><button class="btn orange" id="go">${t('start')}</button></div>`;
    $('#go', act).onclick = play;
  }
  function play() {
    let left = 60, score = 0, streak = 0, paused = false;
    const mistakes = [];
    let q = null, qStart = 0, last = null;
    act.innerHTML = `<div class="score"><span>${t('score')} : <span id="sc">0</span></span><span><span id="tl">60</span> s</span></div>
      <div class="timer"><i id="tb" style="width:100%"></i></div>
      <div class="stage stack"><div class="big-q" id="q"></div><div class="choices" id="ch"></div><div id="efb"></div></div>`;
    const nextQ = () => {
      q = pickFact(tables(), gf, Math.random, last); last = q;
      $('#q', act).innerHTML = `<span class="eq">${q.a} × ${q.b}</span>`;
      $('#ch', act).innerHTML = choicesFor(q.a, q.b).map(v => `<button class="choice" data-v="${v}">${v}</button>`).join('');
      $('#efb', act).innerHTML = '';
      qStart = Date.now();
    };
    $('#ch', act).onclick = (e) => {
      const b = e.target.closest('.choice'); if (!b || paused || left <= 0) return;
      const v = +b.dataset.v, ok = v === q.a * q.b, ms = Date.now() - qStart;
      answer(q.a, q.b, ok, ms);
      if (ok) {
        b.classList.add('ok'); sfx('ok'); score++; streak++;
        $('#sc', act).textContent = score;
        if (streak > (S().counters.bestStreak || 0)) { S().counters.bestStreak = streak; save(); }
        if (streak % 5 === 0) { toast(t('streak', { n: streak })); mood(el, 'cheer'); }
        paused = true; to = setTimeout(() => { paused = false; nextQ(); }, 250);
      } else {
        b.classList.add('ko'); sfx('ko'); streak = 0;
        $$('.choice', act).forEach(c => { if (+c.dataset.v === q.a * q.b) c.classList.add('ok'); });
        mistakes.push({ ...q, v });
        const c = correction(q.a, q.b, v, lang());
        $('#efb', act).innerHTML = `<div class="feedback ko">${eqs(c.msg)} <b>${eqs(c.answer)}</b></div>`;
        paused = true; to = setTimeout(() => { paused = false; nextQ(); }, 1800);
      }
    };
    nextQ();
    iv = setInterval(() => {
      if (paused) return;
      left--; $('#tl', act).textContent = left; $('#tb', act).style.width = (left / 60 * 100) + '%';
      if (left <= 0) { clearInterval(iv); finish(); }
    }, 1000);
    function finish() {
      const prev = S().acts['mult:eclair']?.best || 0;
      const st = score >= 20 ? 3 : score >= 12 ? 2 : 1;
      recordActivity('mult:eclair', st, { best: score });
      S().acts['mult:eclair'].plays--; // compté une seule fois dans endScreen
      const lines = [esc(t('eclairEnd', { s: score }))];
      if (score > prev) lines.push(esc(t('newRecord')));
      const uniq = [];
      mistakes.forEach(m => { if (!uniq.some(u => u.a === m.a && u.b === m.b)) uniq.push(m); });
      const extra = uniq.length ? `<div class="card" style="text-align:start"><b>${t('mistakesToReview')}</b>${uniq.map(m => `<p><span class="eq">${m.a} × ${m.b} = ${m.a * m.b}</span> · <span class="small">${eqs(correction(m.a, m.b, m.v, lang()).tip)}</span></p>`).join('')}</div>` : '';
      endScreen(el, ctx, 'eclair', { stars: st, lines, extra, again: play });
    }
  }
  intro();
  return () => { clearInterval(iv); clearTimeout(to); };
}

// =============== Séries de questions (oral, histoires, révision) ===============
function series(el, ctx, id, { n, makeList, renderQ, intro }) {
  const act = shell(el, '');
  function start(list, i = 0, score = 0) {
    let st = { list, i, score };
    const step = () => {
      setResume('mult:' + id, st.i < n ? st : null);
      if (st.i >= n) {
        const ratio = st.score / n;
        return endScreen(el, ctx, id, { stars: starsRatio(ratio), lines: [esc(t('yourScore', { s: st.score, n }))], again: () => start(makeList()) });
      }
      renderQ(act, st.list[st.i], st.i, n, (ok) => { if (ok) st.score++; }, () => { st.i++; step(); });
    };
    step();
  }
  if (intro) say(el, esc(intro), { m: 'happy', speakNow: false });
  resumeOr(el, id, n, () => start(makeList()), (r) => start(r.list, r.i, r.score));
}

// Zone de réponse : micro (si dispo) + pavé numérique.
function answerZone(box, { onAnswer, useMic }) {
  const canMic = useMic && srSupported();
  box.innerHTML = `${canMic ? `<button class="mic" id="mic" aria-label="micro">${ICON.mic}</button><div class="heard" id="heard">${t('micTap')}</div>
    <button class="btn ghost small" id="tog" style="justify-self:center">${t('typeAnswer')}</button>` : `<p class="muted center">${useMic ? t('micUnsupported') : ''}</p>`}
    <div id="kp" ${canMic ? 'hidden' : ''}></div>`;
  const kp = keypad($('#kp', box), { onSubmit: (v) => onAnswer(v, String(v)) });
  if (!canMic) return kp;
  const tog = $('#tog', box);
  tog.onclick = () => { const k = $('#kp', box); k.hidden = !k.hidden; tog.textContent = k.hidden ? t('typeAnswer') : t('useMic'); };
  $('#mic', box).onclick = async () => {
    const mic = $('#mic', box), heard = $('#heard', box);
    if (mic.classList.contains('on')) return;
    mic.classList.add('on'); heard.textContent = t('listening');
    const r = await listen(lang());
    mic.classList.remove('on');
    if (!r.ok) {
      if (r.error === 'not-allowed' || r.error === 'service-not-allowed') { heard.textContent = t('micDenied'); $('#kp', box).hidden = false; }
      else heard.textContent = t('notUnderstood');
      return;
    }
    const nums = r.texts.map(parseSpokenNumber).filter(v => v != null);
    if (!nums.length) { heard.textContent = t('heard', { t: r.texts[0] || '' }) + ' — ' + t('notUnderstood'); return; }
    heard.textContent = t('heard', { t: r.texts[0] });
    onAnswer(nums, r.texts[0]);
  };
  return kp;
}

// =============== 7. À L'ORAL ===============
function oral(el, ctx) {
  const mk = () => Array.from({ length: 8 }, (_, i, arr) => pickFact(tables(), gf));
  series(el, ctx, 'oral', {
    n: 8, makeList: mk,
    renderQ(act, q, i, n, mark, next) {
      const ask = t('oralAsk', q);
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n })}</span></div>
        <div class="stage stack"><div class="big-q"><span class="eq">${q.a} × ${q.b} = ?</span></div><div id="az" class="stack"></div><div id="ofb"></div></div>`;
      say(el, eqs(ask), { m: 'happy' });
      let done = false; const t0 = Date.now();
      answerZone($('#az', act), {
        useMic: true,
        onAnswer: (v) => {
          if (done) return;
          const p = q.a * q.b;
          const vals = Array.isArray(v) ? v : [v];
          const ok = vals.includes(p);
          const given = ok ? p : vals[0];
          done = true; mark(ok);
          answer(q.a, q.b, ok, Date.now() - t0);
          if (ok) { S().counters.oralOk = (S().counters.oralOk || 0) + 1; save(); }
          sfx(ok ? 'ok' : 'ko');
          $('#ofb', act).innerHTML = fbHTML(q.a, q.b, given) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
          say(el, ok ? esc(pick(t('enc'))) : eqs(correction(q.a, q.b, given, lang()).msg), {
            speakText: ok ? pick(t('enc')) + ' ' + speechify(correction(q.a, q.b, p, lang()).msg, lang()) : speechify(corrSpeech(q.a, q.b, given), lang()),
            m: ok ? 'cheer' : 'think'
          });
          $('#nx', act).onclick = next;
        }
      });
    }
  });
}

// =============== 8. HISTOIRES (dialogue avec le personnage) ===============
function histoires(el, ctx) {
  const childOr = () => S().child.name || charName();
  const mk = () => shuffle(STORIES.map((_, i) => i)).slice(0, 5).map(i => makeStory(i));
  const OBJ = { marble: '#2E6BE6', kid: '#FF8A3D', cake: '#E94B5F', flower: '#D6457A', book: '#14A3A3', berry: '#E94B5F' };
  series(el, ctx, 'histoires', {
    n: 5, makeList: mk,
    renderQ(act, st, i, n, mark, next) {
      const c = st.female ? (S().child.name || CHARACTERS.mimi.short[lang()]) : (CHARACTERS[charId()].female ? charName() : childOr());
      const text = (st[lang()] || st.fr).replace('{c}', c).replace('{a}', st.a).replace('{b}', st.b);
      const p = st.a * st.b;
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n })}</span></div>
        <div class="stage stack"><div class="baskets">${Array.from({ length: st.a }, () => `<div class="basket" style="width:auto;min-width:70px;min-height:60px;background:#EEF4FF;border-color:#B9CCF0;border-radius:16px">${Array.from({ length: st.b }, () => `<i class="dot" style="background:${OBJ[st.obj]};width:14px;height:14px"></i>`).join('')}</div>`).join('')}</div>
        <div class="choices" id="ch">${choicesFor(st.a, st.b).map(v => `<button class="choice" data-v="${v}">${v}</button>`).join('')}</div><div id="hfb"></div></div>`;
      say(el, eqs(text), { m: 'happy' });
      let done = false;
      $('#ch', act).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done) return;
        done = true;
        const v = +b.dataset.v, ok = v === p;
        mark(ok); answer(st.a, st.b, ok, 8000);
        b.classList.add(ok ? 'ok' : 'ko'); sfx(ok ? 'ok' : 'ko');
        if (!ok) $$('.choice', act).forEach(x => { if (+x.dataset.v === p) x.classList.add('ok'); });
        const good = t('storyGood', { a: st.a, b: st.b, p });
        $('#hfb', act).innerHTML = (ok ? `<div class="feedback ok">${eqs(good)}</div>` : fbHTML(st.a, st.b, v)) + `<button class="btn wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
        say(el, ok ? eqs(good) : eqs(correction(st.a, st.b, v, lang()).msg + ' ' + good.replace(/^[^!！]*[!！]\s*/, '')),
          { speakText: ok ? speechify(good, lang()) : speechify(corrSpeech(st.a, st.b, v), lang()), m: ok ? 'cheer' : 'think' });
        $('#nx', act).onclick = next;
      };
    }
  });
}

// =============== 9. RÉVISION (révision espacée automatique) ===============
function revision(el, ctx) {
  const mk = () => dailyReview(S().facts, { n: 10, pool: tables() });
  series(el, ctx, 'revision', {
    n: 10, makeList: mk,
    renderQ(act, q, i, n, mark, next) {
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n })}</span></div>
        <div class="stage stack"><div class="big-q"><span class="eq">${q.a} × ${q.b} = ?</span></div><div id="rk"></div><div id="rfb"></div></div>`;
      if (i === 0) say(el, esc(t('d_revision')), { m: 'happy' });
      let done = false; const t0 = Date.now();
      const kp = keypad($('#rk', act), {
        onSubmit: (v) => {
          if (done) return; done = true;
          const ok = v === q.a * q.b;
          mark(ok); answer(q.a, q.b, ok, Date.now() - t0); sfx(ok ? 'ok' : 'ko');
          $('#rk', act).innerHTML = '';
          $('#rfb', act).innerHTML = fbHTML(q.a, q.b, v) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
          if (ok) say(el, esc(pick(t('enc'))), { m: 'happy' });
          else say(el, eqs(correction(q.a, q.b, v, lang()).msg), { speakText: speechify(corrSpeech(q.a, q.b, v), lang()), m: 'think' });
          $('#nx', act).onclick = next;
        }
      });
    }
  });
}

// =====================================================================
//  Nouveaux jeux : pourquoi multiplier, sauts, multiples, énigmes
// =====================================================================
const tx = (ar, fr) => (lang() === 'ar' ? ar : fr);
const EMO = ['🥚', '🍪', '🍎', '✏️', '🌸', '⚽', '🍬', '🧁'];
const boxesHTML = (counts, emo, id = '') => `<div class="gboxes" ${id ? `id="${id}"` : ''}>${counts.map((c, i) => `<div class="gbox" data-g="${i}">${Array.from({ length: c }, () => `<span>${emo}</span>`).join('')}</div>`).join('')}</div>`;

// =============== 10. POURQUOI ET QUAND MULTIPLIER ? (simulateur) ===============
function pourquoi(el, ctx) {
  const act = shell(el, '');
  let timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

  function race() {
    clear();
    const g = randInt(3, 6), n = randInt(3, 6), p = g * n, emo = pick(EMO);
    const lanes = [
      { id: 'tortue', who: '🐢', name: tx('أَعُدُّ وَاحِدًا وَاحِدًا', 'Je compte un par un') },
      { id: 'lapin', who: '🐇', name: tx('أَجْمَعُ', 'J\'additionne') },
      { id: 'fusee', who: '🚀', name: tx('أَضْرِبُ', 'Je multiplie') }
    ];
    act.innerHTML = `<div class="stage stack">
      <div class="center" style="font-weight:800;font-size:22px">${eqs(tx(`${g} عُلَبٍ، فِي كُلِّ عُلْبَةٍ ${n}. كَمْ فِي الْمَجْمُوعِ؟`, `${g} boîtes, ${n} dans chaque boîte. Combien en tout ?`))}</div>
      ${boxesHTML(Array(g).fill(n), emo, 'rb')}
      <div class="race">${lanes.map(l => `<div class="lane" id="ln-${l.id}"><div class="who">${l.who}</div><div><div class="lt">${l.name} <span class="medal"></span></div><div class="lv" id="lv-${l.id}">…</div><div class="lbar"><i id="lb-${l.id}"></i></div></div></div>`).join('')}</div>
      <div id="rfb"></div>
      <button class="btn orange" id="go">${tx('انْطَلِقُوا!', 'Partez !')}</button></div>`;
    say(el, esc(tx('ثَلَاثَةُ أَصْدِقَاءَ يَتَسَابَقُونَ لِيَجِدُوا الْعَدَدَ الْجُمْلِيَّ: السُّلَحْفَاةُ تَعُدُّ وَاحِدًا وَاحِدًا، وَالْأَرْنَبُ يَجْمَعُ، وَالصَّارُوخُ يَضْرِبُ. مَنْ سَيَفُوزُ؟',
      'Trois amis font la course pour trouver le total : la tortue compte un par un, le lapin additionne, la fusée multiplie. Qui va gagner ?')), { m: 'happy' });
    const order = [];
    const items = $$('#rb .gbox span', act), boxes = $$('#rb .gbox', act);
    function done(id, ms) {
      order.push(id);
      const ln = $('#ln-' + id, act);
      $('.medal', ln).textContent = ['🥇', '🥈', '🥉'][order.length - 1] + ' ' + (ms / 1000).toFixed(1) + ' ' + tx('ث', 's');
      if (order.length === 1) ln.classList.add('win');
      sfx(order.length === 1 ? 'ok' : 'tap');
      if (order.length === 3) finish();
    }
    function finish() {
      items.forEach(s => s.classList.remove('on')); boxes.forEach(b => b.classList.remove('on'));
      const sum = Array(g).fill(n).join(' + ');
      const msg = tx(`الصَّارُوخُ فَازَ! الضَّرْبُ هُوَ أَسْرَعُ طَرِيقَةٍ لِحِسَابِ مَجْمُوعَاتٍ مُتَسَاوِيَةٍ: ${g} × ${n} = ${p}`,
        `La fusée gagne ! Multiplier, c'est le plus rapide pour compter des groupes égaux : ${g} × ${n} = ${p}`);
      const tip = tx(`${g} × ${n} تَعْنِي ${g} مَجْمُوعَاتٍ، فِي كُلِّ مَجْمُوعَةٍ ${n}: ${sum} = ${p}`,
        `${g} × ${n} veut dire ${g} groupes de ${n} : ${sum} = ${p}`);
      $('#go', act).remove();
      $('#rfb', act).innerHTML = `<div class="feedback ok"><div>${eqs(msg)}</div><div class="tip">${eqs(tip)}</div></div>
        <div class="row" style="justify-content:center;margin-top:10px;flex-wrap:wrap"><button class="btn ghost" id="again2">${tx('سِبَاقٌ آخَرُ', 'Une autre course')}</button><button class="btn green" id="toq">${tx('مَتَى نَضْرِبُ؟', 'Quand multiplier ?')}</button></div>`;
      say(el, eqs(msg), { m: 'cheer' }); confetti();
      $('#again2', act).onclick = race;
      $('#toq', act).onclick = quiz;
    }
    $('#go', act).onclick = () => {
      $('#go', act).disabled = true; sfx('tap');
      const T1 = 350, T2 = 700, T3 = 700;
      for (let k = 1; k <= p; k++) later(() => {
        items.forEach(s => s.classList.remove('on')); items[k - 1].classList.add('on');
        $('#lv-tortue', act).textContent = k; $('#lb-tortue', act).style.width = (k / p * 100) + '%';
        if (k === p) done('tortue', p * T1);
      }, k * T1);
      for (let k = 1; k <= g; k++) later(() => {
        boxes.forEach(b => b.classList.remove('on')); boxes[k - 1].classList.add('on');
        $('#lv-lapin', act).textContent = Array(k).fill(n).join(' + ') + ' = ' + (k * n);
        $('#lb-lapin', act).style.width = (k / g * 100) + '%';
        if (k === g) done('lapin', g * T2);
      }, k * T2);
      later(() => { $('#lv-fusee', act).textContent = `${g} × ${n} = ${p}`; $('#lb-fusee', act).style.width = '100%'; done('fusee', T3); }, T3);
    };
  }

  // --- Quand multiplier ? ---
  const LIFE = [
    { ar: 'اشْتَرَتْ أُمِّي {a} كُرَّاسَاتٍ، ثَمَنُ الْكُرَّاسِ الْوَاحِدِ {b} دَنَانِيرَ. كَمْ دَفَعَتْ؟', fr: 'Maman achète {a} cahiers à {b} dinars chacun. Combien paie-t-elle ?' },
    { ar: 'فِي الْحَافِلَةِ {a} صُفُوفٍ، وَفِي كُلِّ صَفٍّ {b} مَقَاعِدَ. كَمْ مَقْعَدًا فِي الْحَافِلَةِ؟', fr: 'Dans le bus, il y a {a} rangées de {b} sièges. Combien de sièges ?' },
    { ar: 'يَقْرَأُ سَامِي {b} صَفَحَاتٍ كُلَّ يَوْمٍ. كَمْ صَفْحَةً يَقْرَأُ فِي {a} أَيَّامٍ؟', fr: 'Sami lit {b} pages par jour. Combien de pages en {a} jours ?' },
    { ar: 'وَزَّعَ الْمُعَلِّمُ {a} عُلَبٍ مِنَ الْأَقْلَامِ، فِي كُلِّ عُلْبَةٍ {b} أَقْلَامٍ. كَمْ قَلَمًا وَزَّعَ؟', fr: 'Le maître distribue {a} boîtes de {b} crayons. Combien de crayons ?' },
    { ar: 'عِنْدَ سَارَةَ {a} سِلَالٍ، فِي كُلِّ سَلَّةٍ {b} تُفَّاحَاتٍ. كَمْ تُفَّاحَةً لَدَيْهَا؟', fr: 'Sarra a {a} paniers de {b} pommes. Combien de pommes ?' }
  ];
  const fill2 = (s, a, b) => s.replace('{a}', a).replace('{b}', b);
  function withChoices(q, opts) {
    const order = shuffle(opts.map((o, i) => i));
    return { ...q, choices: order.map(i => opts[i]), ok: order.indexOf(0) };
  }
  function makeQ() {
    const qs = [];
    const eq = () => {
      const g = randInt(3, 5), n = randInt(3, 6), p = g * n;
      return withChoices({
        vis: boxesHTML(Array(g).fill(n), pick(EMO)),
        text: tx('كَمْ قِطْعَةً فِي الْعُلَبِ؟ اخْتَارِي الْعَمَلِيَّةَ الْمُنَاسِبَةَ.', 'Combien d\'objets en tout ? Choisis le bon calcul.'),
        fact: [g, n],
        explain: tx(`الْعُلَبُ مُتَسَاوِيَةٌ، فِي كُلِّ وَاحِدَةٍ ${n}، إِذَنْ نَضْرِبُ: ${Array(g).fill(n).join(' + ')} = ${g} × ${n} = ${p}`,
          `Les boîtes sont égales (${n} dans chacune), on multiplie : ${Array(g).fill(n).join(' + ')} = ${g} × ${n} = ${p}`)
      }, [`${g} × ${n} = ${p}`, `${g} + ${n} = ${g + n}`, tx('لَا نَضْرِبُ: الْعُلَبُ غَيْرُ مُتَسَاوِيَةٍ', 'On ne multiplie pas : boîtes différentes')]);
    };
    const uneq = () => {
      const len = randInt(3, 4);
      let c; do { c = Array.from({ length: len }, () => randInt(1, 6)); } while (c.every(x => x === c[0]));
      const s = c.reduce((x, y) => x + y, 0);
      return withChoices({
        vis: boxesHTML(c, pick(EMO)),
        text: tx('كَمْ قِطْعَةً فِي الْعُلَبِ؟ اخْتَارِي الْعَمَلِيَّةَ الْمُنَاسِبَةَ.', 'Combien d\'objets en tout ? Choisis le bon calcul.'),
        explain: tx(`الْعُلَبُ غَيْرُ مُتَسَاوِيَةٍ، فَلَا نَسْتَعْمِلُ الضَّرْبَ بَلْ نَجْمَعُ: ${c.join(' + ')} = ${s}`,
          `Les boîtes ne sont pas égales : on ne multiplie pas, on additionne : ${c.join(' + ')} = ${s}`)
      }, [tx(`نَجْمَعُ: ${c.join(' + ')} = ${s}`, `J'additionne : ${c.join(' + ')} = ${s}`), `${len} × ${c[0]} = ${len * c[0]}`, `${len} + ${c[0]} = ${len + c[0]}`]);
    };
    const life = (tpl) => {
      const a = randInt(3, 9), b = randInt(3, 9), p = a * b;
      return withChoices({
        text: fill2(tpl[lang()] || tpl.fr, a, b), fact: [a, b],
        explain: tx(`نَفْسُ الْعَدَدِ يَتَكَرَّرُ ${a} مَرَّاتٍ، إِذَنْ نَضْرِبُ: ${a} × ${b} = ${p}`, `Le même nombre se répète ${a} fois, on multiplie : ${a} × ${b} = ${p}`)
      }, [`${a} × ${b} = ${p}`, `${a} + ${b} = ${a + b}`, `${a + 1} × ${b} = ${(a + 1) * b}`]);
    };
    const lifeAdd = () => {
      let x = randInt(2, 9), y = randInt(2, 9); if (x === y) y = x === 9 ? 8 : x + 1;
      return withChoices({
        text: tx(`اشْتَرَتْ مَرْيَمُ كُرَّاسًا بِـ ${x} دَنَانِيرَ وَقَلَمًا بِـ ${y} دَنَانِيرَ. كَمْ دَفَعَتْ؟`, `Meriem achète un cahier à ${x} dinars et un stylo à ${y} dinars. Combien paie-t-elle ?`),
        explain: tx(`الثَّمَنَانِ مُخْتَلِفَانِ، لَا يَتَكَرَّرُ نَفْسُ الْعَدَدِ، فَنَجْمَعُ: ${x} + ${y} = ${x + y}`, `Les prix sont différents : on additionne : ${x} + ${y} = ${x + y}`)
      }, [`${x} + ${y} = ${x + y}`, `${x} × ${y} = ${x * y}`, `${x} + ${x} = ${2 * x}`]);
    };
    const tpls = shuffle(LIFE);
    qs.push(eq(), eq(), eq(), uneq(), uneq(), life(tpls[0]), life(tpls[1]), lifeAdd());
    return shuffle(qs);
  }
  function quiz() {
    clear();
    const list = makeQ(); let i = 0, score = 0;
    const step = () => {
      if (i >= list.length) return endScreen(el, ctx, 'pourquoi', { stars: starsRatio(score / list.length), lines: [esc(t('yourScore', { s: score, n: list.length }))], again: race });
      const q = list[i];
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n: list.length })}</span></div>
        <div class="stage stack">${q.vis || ''}<p style="font-weight:700;font-size:20px;text-align:center;margin:0">${eqs(q.text)}</p>
        <div class="choices txt one" id="ch">${q.choices.map((c, k) => `<button class="choice" data-k="${k}">${eqs(c)}</button>`).join('')}</div><div id="qfb"></div></div>`;
      say(el, eqs(q.text), { m: 'happy' });
      let done = false; const t0 = Date.now();
      $('#ch', act).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done) return; done = true;
        const ok = +b.dataset.k === q.ok;
        if (ok) score++;
        b.classList.add(ok ? 'ok' : 'ko'); $$('.choice', act)[q.ok].classList.add('ok');
        sfx(ok ? 'ok' : 'ko');
        if (q.fact && q.fact[0] <= 10 && q.fact[1] <= 10) answer(q.fact[0], q.fact[1], ok, Date.now() - t0);
        $('#qfb', act).innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><div>${eqs(q.explain)}</div></div><button class="btn wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
        say(el, (ok ? esc(pick(t('enc'))) + ' ' : '') + eqs(q.explain), { m: ok ? 'cheer' : 'think' });
        $('#nx', act).onclick = () => { i++; step(); };
      };
    };
    step();
  }
  race();
  return clear;
}

// =============== 11. LES SAUTS (compter de n en n) ===============
const ANIMALS = [['🐼', '🎋'], ['🐒', '🍌'], ['🐰', '🥕'], ['🐻', '🍯'], ['🐭', '🧀'], ['🐸', '🪷'], ['🐶', '🦴'], ['🐝', '🌸'], ['🐿️', '🌰'], ['🦊', '🍇'], ['🐢', '🥬']];
function qafz(el, ctx) {
  const act = shell(el, '');
  let ti = 0, tm = null;
  function play() {
    clearTimeout(tm);
    const tb = tables().filter(x => x >= 1);
    const tt = tb.length ? tb[ti % tb.length] : 2;
    const [ani, food] = ANIMALS[tt % ANIMALS.length];
    const given = new Set([1, 2]); if (randInt(0, 1)) given.add(5);
    let pos = 0, errors = 0;
    const missed = new Set(), tries = {};
    say(el, eqs(tx(`سَاعِدِي الْحَيَوَانَ لِيَصِلَ إِلَى طَعَامِهِ: يَقْفِزُ ${tt} فِي كُلِّ مَرَّةٍ. اكْتُبِي الْعَدَدَ الَّذِي يَقِفُ عَلَيْهِ.`,
      `Aide l'animal à atteindre son repas : il saute de ${tt} en ${tt}. Écris le nombre où il arrive.`)), { m: 'happy' });
    function render() {
      const cells = Array.from({ length: 10 }, (_, i) => {
        const k = i + 1, shown = given.has(k) || k <= pos, cur = k === pos + 1 && !given.has(k);
        return `<div class="hop ${given.has(k) ? 'given' : shown ? 'ok' : ''} ${cur ? 'cur' : ''}">${shown ? tt * k : cur ? '?' : ''}${k === pos && pos < 10 ? `<span class="ani">${ani}</span>` : ''}<small>+${tt}</small></div>`;
      });
      act.innerHTML = `<div class="stage stack ovv"><h2 class="center" style="margin:0">${t('table', { n: tt })}</h2>
        <div class="hops"><div class="hop food">${pos === 0 ? `<span class="ani">${ani}</span>` : ''}🏁</div>${cells.join('')}<div class="hop food">${pos === 10 ? `<span class="ani">${ani}</span>` : ''}${food}</div></div>
        <div id="qz" class="stack"></div></div>`;
    }
    function go() {
      if (pos < 10 && given.has(pos + 1)) { pos++; render(); sfx('tap'); tm = setTimeout(go, 600); return; }
      render();
      if (pos >= 10) { sfx('win'); confetti(); tm = setTimeout(finish, 1200); return; }
      ask();
    }
    function ask() {
      const k = pos + 1, p = tt * k, prev = tt * pos;
      $('#qz', act).innerHTML = `<div class="big-q" style="font-size:44px;margin:0"><span class="eq">${tt} × ${k} = ?</span></div>
        <p class="center muted" style="margin:0">${eqs(tx(`قَفْزَةٌ جَدِيدَةٌ: + ${tt}`, `Nouveau saut : + ${tt}`))}</p><div id="kp"></div><div id="qfb"></div>`;
      const t1 = Date.now();
      keypad($('#kp', act), {
        onSubmit: (v) => {
          if (v === p) {
            answer(tt, k, !missed.has(k), Date.now() - t1);
            sfx('ok'); pos++;
            say(el, eqs(`${prev} + ${tt} = ${p} · ${tt} × ${k} = ${p}`), { m: 'happy' });
            go();
          } else {
            errors++; sfx('ko'); tries[k] = (tries[k] || 0) + 1;
            if (!missed.has(k)) { missed.add(k); answer(tt, k, false, 5000); }
            const msg = tries[k] >= 2
              ? tx(`نُضِيفُ ${tt} إِلَى ${prev}: ${prev} + ${tt} = ${p}. اكْتُبِي ${p}.`, `On ajoute ${tt} à ${prev} : ${prev} + ${tt} = ${p}. Écris ${p}.`)
              : tx(`لَيْسَ ${v}. الْحَيَوَانُ عَلَى ${prev}، وَيَقْفِزُ ${tt}: ${prev} + ${tt} = ؟`, `Pas ${v}. L'animal est sur ${prev} et saute de ${tt} : ${prev} + ${tt} = ?`);
            $('#qfb', act).innerHTML = `<div class="feedback ko"><div>${eqs(msg)}</div></div>`;
            say(el, eqs(msg), { m: 'think' });
          }
        }
      });
    }
    function finish() {
      const st = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
      ti++;
      const tbl = `<div class="card"><div class="tt">${Array.from({ length: 10 }, (_, i) => `<div class="tt-row" style="font-size:22px">${tt} × ${i + 1} = ${tt * (i + 1)}</div>`).join('')}</div>
        <button class="btn ghost small" id="rd" style="margin-top:8px">${ICON.play} ${t('readTable')}</button></div>`;
      endScreen(el, ctx, 'qafz', {
        stars: st, lines: [esc(tx(`وَصَلَ ${ani} إِلَى ${food}!`, `${ani} a atteint ${food} !`))],
        extra: tbl + `<button class="btn green" id="nextT">${t('nextTable')}</button>`, again: () => { ti--; play(); }
      });
      const nb = $('#nextT', act); if (nb) nb.onclick = play;
      const rd = $('#rd', act); if (rd) rd.onclick = () => {
        const txt = Array.from({ length: 10 }, (_, i) => `${tt} × ${i + 1} = ${tt * (i + 1)}`).join('. ');
        say(el, eqs(t('table', { n: tt })), { speakText: speechify(txt, lang()) });
      };
    }
    go();
  }
  play();
  return () => clearTimeout(tm);
}

// =============== 12. COLORIE LES MULTIPLES ===============
const SECRET = {
  ar: {
    2: 'مُضَاعَفَاتُ 2 أَعْدَادٌ زَوْجِيَّةٌ: تَنْتَهِي دَائِمًا بِـ 0 أَوْ 2 أَوْ 4 أَوْ 6 أَوْ 8.',
    3: 'نَقْفِزُ 3 خَانَاتٍ كُلَّ مَرَّةٍ: خَانَتَانِ بَيْضَاوَانِ ثُمَّ خَانَةٌ مُلَوَّنَةٌ.',
    4: 'جَدْوَلُ 4 هُوَ ضِعْفُ جَدْوَلِ 2: 2 × 3 = 6 إِذَنْ 4 × 3 = 12. وَكُلُّهَا أَعْدَادٌ زَوْجِيَّةٌ.',
    5: 'مُضَاعَفَاتُ 5 تَنْتَهِي دَائِمًا بِـ 5 أَوْ 0: عَمُودَانِ فَقَطْ!',
    6: 'جَدْوَلُ 6 هُوَ ضِعْفُ جَدْوَلِ 3: 3 × 4 = 12 إِذَنْ 6 × 4 = 24.',
    7: 'نَقْفِزُ 7 خَانَاتٍ كُلَّ مَرَّةٍ. 7 × 5 = 35 تُسَاعِدُنَا: 7 × 6 = 35 + 7 = 42.',
    8: 'جَدْوَلُ 8 هُوَ ضِعْفُ جَدْوَلِ 4: 4 × 3 = 12 إِذَنْ 8 × 3 = 24.',
    9: 'مَجْمُوعُ رَقْمَيْ كُلِّ عَدَدٍ يُسَاوِي 9: 18 ← 1 + 8 = 9 ، 27 ← 2 + 7 = 9.',
    10: 'مُضَاعَفَاتُ 10 تَنْتَهِي بِـ 0: هِيَ الْعَمُودُ الْأَخِيرُ كُلُّهُ!'
  },
  fr: {
    2: 'Les multiples de 2 sont pairs : ils finissent toujours par 0, 2, 4, 6 ou 8.',
    3: 'On saute 3 cases à chaque fois : deux blanches, puis une colorée.',
    4: 'La table de 4, c\'est le double de la table de 2 : 2 × 3 = 6 donc 4 × 3 = 12.',
    5: 'Les multiples de 5 finissent toujours par 5 ou 0 : seulement deux colonnes !',
    6: 'La table de 6, c\'est le double de la table de 3 : 3 × 4 = 12 donc 6 × 4 = 24.',
    7: 'On saute 7 cases à chaque fois. 7 × 5 = 35 aide : 7 × 6 = 35 + 7 = 42.',
    8: 'La table de 8, c\'est le double de la table de 4 : 4 × 3 = 12 donc 8 × 3 = 24.',
    9: 'La somme des deux chiffres fait toujours 9 : 18 → 1 + 8 = 9, 27 → 2 + 7 = 9.',
    10: 'Les multiples de 10 finissent par 0 : c\'est toute la dernière colonne !'
  }
};
const TCOL = ['#2E6BE6', '#E94B5F', '#FF8A3D', '#22A45D', '#7B5CE0', '#14A3A3', '#D6457A', '#1D4FB8', '#E0A100', '#3FA55B', '#2E6BE6'];
function lawwin(el, ctx) {
  const act = shell(el, '');
  let ti = 0, iv = null;
  function play() {
    clearInterval(iv);
    const tb = tables().filter(x => x >= 2);
    const tt = tb.length ? tb[ti % tb.length] : 2;
    const N = Math.max(20, tt * 10);
    let found = 0, errors = 0, sec = 0;
    act.innerHTML = `<div class="score"><span>${tx('وَجَدْتِ', 'Trouvés')} : <span id="fd">0</span> / 10</span><span><span id="sec">0</span> ${tx('ث', 's')}</span></div>
      <div class="stage stack"><h2 class="center" style="margin:0">${esc(tx(`لَوِّنِي مُضَاعَفَاتِ ${tt}`, `Colorie les multiples de ${tt}`))}</h2>
      <div class="g100" id="g" style="--c:${TCOL[tt]}">${Array.from({ length: N }, (_, i) => `<button data-v="${i + 1}">${i + 1}</button>`).join('')}</div><div id="lfb"></div></div>`;
    say(el, eqs(tx(`الْمِسِي كُلَّ أَعْدَادِ جَدْوَلِ ${tt}، ثُمَّ اكْتَشِفِي سِرَّ الْجَدْوَلِ!`, `Touche tous les nombres de la table de ${tt}, puis découvre son secret !`)), { m: 'happy' });
    iv = setInterval(() => { sec++; const s = $('#sec', act); if (s) s.textContent = sec; }, 1000);
    $('#g', act).onclick = (e) => {
      const b = e.target.closest('button'); if (!b || b.classList.contains('on') || found >= 10) return;
      const v = +b.dataset.v;
      if (v % tt === 0) {
        const k = v / tt;
        b.classList.add('on'); found++; sfx('ok');
        answer(tt, k, true, 3000);
        $('#fd', act).textContent = found; $('#lfb', act).innerHTML = '';
        say(el, eqs(`${tt} × ${k} = ${v}`), { m: 'happy' });
        if (found === 10) win();
      } else {
        errors++; sfx('ko');
        b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko');
        const k = Math.floor(v / tt);
        const msg = k === 0
          ? tx(`${v} أَصْغَرُ مِنْ ${tt}، لَيْسَ فِي جَدْوَلِ ${tt}.`, `${v} est plus petit que ${tt} : il n'est pas dans la table.`)
          : tx(`${v} لَيْسَ فِي جَدْوَلِ ${tt}: ${tt} × ${k} = ${tt * k} وَ ${tt} × ${k + 1} = ${tt * (k + 1)}`, `${v} n'est pas dans la table de ${tt} : ${tt} × ${k} = ${tt * k} et ${tt} × ${k + 1} = ${tt * (k + 1)}`);
        $('#lfb', act).innerHTML = `<div class="feedback ko"><div>${eqs(msg)}</div></div>`;
        say(el, eqs(msg), { m: 'think' });
      }
    };
    function win() {
      clearInterval(iv);
      const secret = (SECRET[lang()] || SECRET.fr)[tt] || '';
      $('#lfb', act).innerHTML = `<div class="feedback ok"><div><b>${tx('🔍 سِرُّ الْجَدْوَلِ:', '🔍 Le secret de la table :')}</b> ${eqs(secret)}</div></div>
        <button class="btn green wide" id="fin" style="margin-top:10px">${t('next')}</button>`;
      say(el, eqs(secret), { m: 'cheer' }); confetti();
      $('#fin', act).onclick = () => {
        const st = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
        ti++;
        endScreen(el, ctx, 'lawwin', {
          stars: st, lines: [esc(tx(`${sec} ثَانِيَةً · ${errors} خَطَأً`, `${sec} s · ${errors} erreur(s)`))],
          extra: `<button class="btn green" id="nextT">${t('nextTable')}</button>`, again: () => { ti--; play(); }
        });
        const nb = $('#nextT', act); if (nb) nb.onclick = play;
      };
    }
  }
  play();
  return () => clearInterval(iv);
}

// =============== 13. ÉNIGMES (nombre manquant, vrai/faux, addition répétée) ===============
function naqis(el, ctx) {
  const fact = (needPos) => {
    for (let g = 0; g < 60; g++) { const f = pickFact(tables(), gf); if (!needPos || (f.a > 0 && f.b > 0)) return f; }
    return { a: 2, b: randInt(2, 9) };
  };
  const mk = () => shuffle(['res', 'res', 'right', 'right', 'left', 'left', 'vf', 'vf', 'add', 'add']).map(type => {
    const f = fact(type !== 'res' && type !== 'vf');
    let { a, b } = f;
    if (type === 'add') b = randInt(3, 6);
    const p = a * b;
    let x = p;
    if (type === 'vf' && randInt(0, 1)) {
      const wrong = shuffle([p + a, p - a, p + b, p - b, a + b, p + 1, p - 1].filter(v => v >= 0 && v !== p));
      x = wrong[0] ?? p + 2;
    }
    return { type, a, b, x };
  });
  const box = '<span class="qbox">?</span>';
  series(el, ctx, 'naqis', {
    n: 10, makeList: mk,
    renderQ(act, q, i, n, mark, next) {
      const { type, a, b, x } = q, p = a * b;
      const disp = {
        res: `${a} × ${b} = ${box}`,
        right: `${a} × ${box} = ${p}`,
        left: `${box} × ${b} = ${p}`,
        add: `${Array(b).fill(a).join(' + ')} = ${box} × ${a}`,
        vf: `${a} × ${b} = ${x}`
      }[type];
      const ask = {
        res: tx('أَوْجِدِي نَاتِجَ الضَّرْبِ.', 'Trouve le résultat.'),
        right: tx('أَوْجِدِي الْعَدَدَ النَّاقِصَ.', 'Trouve le nombre manquant.'),
        left: tx('أَوْجِدِي الْعَدَدَ النَّاقِصَ.', 'Trouve le nombre manquant.'),
        add: tx('حَوِّلِي الْجَمْعَ الْمُتَكَرِّرَ إِلَى عَمَلِيَّةِ ضَرْبٍ: كَمْ مَرَّةً تَكَرَّرَ الْعَدَدُ؟', 'Transforme l\'addition en multiplication : combien de fois le nombre est-il répété ?'),
        vf: tx('صَحِيحٌ أَمْ خَطَأٌ؟', 'Vrai ou faux ?')
      }[type];
      const good = { res: p, right: b, left: a, add: b }[type];
      act.innerHTML = `<div class="score"><span>${t('question', { i: i + 1, n })}</span></div>
        <div class="stage stack"><p class="center" style="font-weight:700;margin:0">${esc(ask)}</p>
        <div class="big-q" dir="ltr" style="font-size:${type === 'add' ? 'clamp(24px,7vw,40px)' : 'clamp(40px,12vw,64px)'}">${disp}</div>
        <div id="zone"></div><div id="nfb"></div></div>`;
      say(el, esc(ask), { m: 'happy' });
      let done = false; const t0 = Date.now();
      const explain = (ok, v) => {
        if (type === 'res') return fbHTML(a, b, v);
        let msg;
        if (type === 'right') msg = tx(`نَبْحَثُ فِي جَدْوَلِ ${a} عَنِ ${p}: ${a} × ${b} = ${p}. الْعَدَدُ النَّاقِصُ هُوَ ${b}.`, `On cherche ${p} dans la table de ${a} : ${a} × ${b} = ${p}. Le nombre manquant est ${b}.`);
        if (type === 'left') msg = tx(`نَبْحَثُ فِي جَدْوَلِ ${b} عَنِ ${p}: ${b} × ${a} = ${p}، إِذَنْ ${a} × ${b} = ${p}. الْعَدَدُ النَّاقِصُ هُوَ ${a}.`, `On cherche ${p} dans la table de ${b} : ${b} × ${a} = ${p}, donc ${a} × ${b} = ${p}. Le nombre manquant est ${a}.`);
        if (type === 'add') msg = tx(`الْعَدَدُ ${a} تَكَرَّرَ ${b} مَرَّاتٍ: ${Array(b).fill(a).join(' + ')} = ${b} × ${a} = ${p}`, `${a} est répété ${b} fois : ${Array(b).fill(a).join(' + ')} = ${b} × ${a} = ${p}`);
        if (type === 'vf') msg = x === p
          ? tx(`صَحِيحٌ: ${a} × ${b} = ${p}`, `Vrai : ${a} × ${b} = ${p}`)
          : tx(`خَطَأٌ: ${a} × ${b} = ${p} وَلَيْسَ ${x}`, `Faux : ${a} × ${b} = ${p} et pas ${x}`);
        const tip = ok ? '' : `<div class="tip"><b>${tx('حِيلَةٌ:', 'Astuce :')}</b> ${eqs(tipText(a, b, lang()))}</div>${miniDots(a, b)}`;
        return `<div class="feedback ${ok ? 'ok' : 'ko'}"><div>${eqs(msg)}</div>${tip}</div>`;
      };
      const finish = (ok, v) => {
        if (done) return; done = true;
        mark(ok); answer(a, b, ok, Date.now() - t0); sfx(ok ? 'ok' : 'ko');
        $('#zone', act).innerHTML = '';
        const q1 = $('.qbox', act); if (q1) { q1.textContent = good; q1.classList.add(ok ? 'ok' : 'ko'); }
        $('#nfb', act).innerHTML = explain(ok, v) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx" style="margin-top:10px">${t('next')}</button>`;
        say(el, ok ? esc(pick(t('enc'))) : eqs($('#nfb .feedback div', act)?.textContent || ''), { m: ok ? 'cheer' : 'think' });
        $('#nx', act).onclick = next;
      };
      if (type === 'vf') {
        $('#zone', act).innerHTML = `<div class="choices"><button class="choice vfk" data-v="1">✓</button><button class="choice vfk" data-v="0">✗</button></div>`;
        $('#zone', act).onclick = (e) => {
          const bt = e.target.closest('.choice'); if (!bt) return;
          const ok = (bt.dataset.v === '1') === (x === p);
          bt.classList.add(ok ? 'ok' : 'ko');
          finish(ok, x);
        };
      } else {
        keypad($('#zone', act), { onSubmit: (v) => finish(v === good, type === 'res' ? v : (type === 'right' ? a * v : v * b)) });
      }
    }
  });
}
