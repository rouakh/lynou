// Point d'entrée : navigation, accueil, trimestres, matières, hubs de leçon.
import { load, save, S, addTime, persist, today } from './store.js';
import { t, L, lang, applyDir, pick, setContentLang } from './i18n.js';
import { esc, $, $$, ICON, starsHTML, toast, sfx, confetti } from './ui.js';
import { heroHTML, bindHero, say, svg, CHARACTERS, charName, charId } from './characters.js';
import { TRIMESTERS, SUBJECTS, LESSONS, UNITS, lessonsOf, lessonsOfUnit, lessonsOfFolder, lessonById, subjectById } from '../data/curriculum.js';
import { CULTURE, FOLDERS, folderOf, videoInfo } from '../data/culture.js';
import { tableMastery, starsFor, weakTables, dueCount } from './srs.js';
import { stopSpeaking, stopListening } from './voice.js';
import * as Mult from './mult/activities.js';
import * as Engine from './engine.js';
import { TYPE_ICON, missedOf } from './engine.js';
import { renderParent } from './parent.js';

load();
persist();
const app = document.getElementById('app');
let cleanup = null;

// ---------- Badges & étoiles ----------
const BADGES = ['first', 'streak10', 'master', 'allgames', 'speaker', 'regular'];
export function checkBadges() {
  const s = S(), got = new Set(s.badges), won = [];
  const add = (b) => { if (!got.has(b)) { got.add(b); s.badges.push(b); won.push(b); } };
  if (s.acts['mult:decouvrir']?.done) add('first');
  if ((s.counters.bestStreak || 0) >= 10) add('streak10');
  for (let i = 0; i <= 10; i++) if (tableMastery(s.facts, i) >= 0.9) { add('master'); break; }
  if (Mult.ACTS.every(a => s.acts['mult:' + a.id]?.done)) add('allgames');
  if ((s.counters.oralOk || 0) >= 5) add('speaker');
  if (Object.keys(s.days).filter(d => s.days[d] >= 60).length >= 3) add('regular');
  if (won.length) { save(); setTimeout(() => { toast(t('badgeWon', { b: t('b_' + won[0]) }), 3000); confetti(50); sfx('win'); }, 400); }
  refreshBar();
}

function refreshBar() {
  $('#xp').innerHTML = ICON.star(true) + `<span>${S().xp || 0}</span>`;
  $('#btnSound').innerHTML = ICON.sound(S().settings.voice);
  $('#btnLang').textContent = S().settings.lang === 'fr' ? 'ع' : 'Fr';
}

export const ctx = { checkBadges, go, refreshBar };

// ---------- Navigation ----------
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

function parentRoute(parts) {
  if (parts[0] === 't' && parts.length === 3) return '#/t/' + parts[1];
  if (parts[0] === 'l' && parts.length === 3) return '#/l/' + parts[1];
  if (parts[0] === 'u' && parts.length === 3) return '#/u/' + parts[1];
  if (parts[0] === 'd' && parts.length > 2) return '#/d/' + parts[1];
  if (parts[0] === 'l') { const l = lessonById(parts[1]); return !l ? '#/' : l.folder ? '#/d/' + l.folder : subjectById(l.subject)?.byUnit ? `#/u/${l.subject}/${l.unit}` : `#/t/${l.trimester}/${l.subject}`; }
  return '#/';
}

function setBar(title, parts) {
  $('#barTitle').textContent = title;
  const back = $('#btnBack');
  back.hidden = !parts.length;
  back.onclick = () => { sfx('tap'); go(parentRoute(parts)); };
}

function render() {
  stopSpeaking(); stopListening();
  if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
  $('#modal').hidden = true;
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let sid = null;
  if (parts[0] === 't' && parts[2]) sid = parts[2];
  if (parts[0] === 'u' && parts[1]) sid = parts[1];
  if (parts[0] === 'l') sid = lessonById(parts[1])?.subject;
  // Langue imposée : par la leçon (ex. maths écrites seulement en arabe) sinon par la matière.
  const lessonLang = parts[0] === 'l' ? lessonById(parts[1])?.lang : null;
  setContentLang(lessonLang || (sid ? subjectById(sid)?.lang : null));
  applyDir(); refreshBar();
  if (!S().child.onboarded && parts[0] !== 'parent') return onboarding();
  S().lastRoute = location.hash; save();
  window.scrollTo(0, 0);
  try {
    if (!parts.length) return home();
    if (parts[0] === 't' && parts.length === 2) return trimester(+parts[1], parts);
    if (parts[0] === 't' && parts.length === 3 && subjectById(parts[2])?.byUnit) return go('#/u/' + parts[2]);
    if (parts[0] === 't' && parts.length === 3) return subject(+parts[1], parts[2], parts);
    if (parts[0] === 'u' && parts.length === 2) return units(parts[1], parts);
    if (parts[0] === 'u' && parts.length === 3) return unitLessons(parts[1], +parts[2], parts);
    if (parts[0] === 'culture') return go('#/d/culture');
    if (parts[0] === 'd' && parts.length === 2) return folder(parts[1], parts);
    if (parts[0] === 'd' && parts.length === 3) return folderVideo(parts[1], parts[2], parts);
    if (parts[0] === 'revision') { setBar(t('daily'), ['revision']); cleanup = Mult.run('revision', app, ctx); return; }
    if (parts[0] === 'parent') { setBar(t('parent'), ['parent']); cleanup = renderParent(app, ctx); return; }
    if (parts[0] === 'l') {
      const lesson = lessonById(parts[1]);
      if (!lesson) return go('#/');
      if (parts.length === 2) return lesson.kind === 'module' ? multHub(lesson, parts) : genericHub(lesson, parts);
      setBar(L(lesson.title), parts);
      cleanup = lesson.kind === 'module' ? Mult.run(parts[2], app, ctx) : Engine.run(lesson, parts[2] === 'r' ? 'r' : +parts[2], app, ctx);
      return;
    }
  } catch (e) { console.error(e); }
  go('#/');
}
window.addEventListener('hashchange', render);

// ---------- Écrans ----------
function onboarding() {
  setBar(t('appName'), []);
  let ch = charId();
  app.innerHTML = `<div class="stack">
    ${heroHTML(t('welcome') + ' ' + t('yourName'), { big: true, id: ch })}
    <div class="card stack">
      <label class="field"><b>${t('yourName')}</b><input id="obName" maxlength="20" autocomplete="off" value="${esc(S().child.name)}"></label>
      <b>${t('chooseFriend')}</b>
      <div class="charpick">${Object.keys(CHARACTERS).map(id => `<button data-c="${id}" class="${id === ch ? 'on' : ''}"><div class="char">${svg(id)}</div>${esc(CHARACTERS[id].short[lang()])}</button>`).join('')}</div>
      <button class="btn orange wide" id="obGo">${t('letsGo')}</button>
    </div></div>`;
  bindHero(app);
  $$('.charpick button', app).forEach(b => b.onclick = () => {
    ch = b.dataset.c; $$('.charpick button', app).forEach(x => x.classList.toggle('on', x === b));
    S().child.character = ch;
    app.querySelector('.hero .char').innerHTML = svg(ch);
    say(app, esc(CHARACTERS[ch].name[lang()]) + ' !', { m: 'happy' });
  });
  $('#obGo').onclick = () => {
    S().child.name = $('#obName').value.trim().slice(0, 20);
    S().child.character = ch; S().child.onboarded = true; save();
    sfx('win'); go('#/');
  };
}

function home() {
  setBar(t('appName'), []);
  const s = S();
  const name = s.child.name;
  const due = dueCount(s.facts);
  app.innerHTML = `<div class="stack">
    ${heroHTML(esc(name ? t('hello', { n: name }) : t('helloNoName')) + ' ' + t('homeLine'), { big: true })}
    <a class="tile daily" href="#/revision" style="text-decoration:none;min-height:96px">
      <div class="row"><div class="ico">${ICON.repeat}</div><div><b>${t('daily')}</b><div class="small">${due ? t('dailySub', { n: 10 }) : t('dailyNone')}</div></div></div>
      ${due ? `<span class="badge" style="background:#fff;color:var(--orange)">${due}</span>` : ''}
    </a>
    ${SUBJECTS.filter(sb => sb.byUnit).map(sb => {
      const ls = LESSONS.filter(l => l.subject === sb.id);
      const prog = ls.length ? ls.reduce((a, l) => a + lessonProgress(l), 0) / ls.length : 0;
      return `<a class="tile unitsub" href="#/u/${sb.id}" style="text-decoration:none;background:${sb.color}">
        <div class="row"><div class="ico">${ICON[sb.icon]}</div><div><b>${esc(sb[lang()])}</b><div class="small">${t('byUnit')} · ${t('lessons', { n: ls.length })}</div></div></div>
        <div class="bar-prog"><i style="width:${Math.round(prog * 100)}%"></i></div></a>`;
    }).join('')}
    ${FOLDERS.map(f => `<a class="tile culture" data-f="${f.id}" href="#/d/${f.id}" style="text-decoration:none;background:${f.color}">
      <div class="row"><div class="ico" style="font-size:30px">${f.icon}</div><div><b>${esc(f.title[lang()] || f.title.ar)}</b><div class="small">${lessonsOfFolder(f.id).length ? t('gamesN', { n: lessonsOfFolder(f.id).length }) + ' · ' : ''}${t('videos', { n: videosOf(f.id).length })}</div></div></div></a>`).join('')}
    <div class="grid3">${TRIMESTERS.map(tr => {
      const ls = LESSONS.filter(l => l.trimester === tr.id && !subjectById(l.subject)?.byUnit && !l.folder);
      const prog = ls.length ? ls.reduce((a, l) => a + lessonProgress(l), 0) / ls.length : 0;
      return `<a class="tile trim" href="#/t/${tr.id}" style="background:${tr.color};text-decoration:none">
        <b>${t('trimester', { n: tr.id })}</b><span class="small">${ls.length ? t('lessons', { n: ls.length }) : t('noLesson')}</span>
        <div class="bar-prog"><i style="width:${Math.round(prog * 100)}%"></i></div></a>`;
    }).join('')}</div>
    ${badgesHTML()}
    <a class="btn ghost" href="#/parent" style="text-decoration:none;align-self:center">${ICON.lock}<span>${t('parent')}</span></a>
  </div>`;
  bindHero(app);
}

function allVideos() { return [...CULTURE, ...(S().culture || [])]; }
function videosOf(cat) { return allVideos().filter(v => folderOf(v) === cat); }

function folder(cat, parts) {
  const f = FOLDERS.find(x => x.id === cat);
  if (!f) return go('#/');
  setBar(f.title[lang()] || f.title.ar, parts);
  const vids = videosOf(cat);
  const games = lessonsOfFolder(cat);
  app.innerHTML = `<div class="stack">${heroHTML(esc(f.hello[lang()] || f.hello.ar))}
    ${games.map(l => `<a class="tile game" href="#/l/${l.id}" style="text-decoration:none;min-height:96px;background:${f.color};color:#fff">
      <div class="row"><div class="ico" style="background:rgba(255,255,255,.25);font-size:30px">🎲</div><div><b>${esc(L(l.title))}</b><div class="small" style="color:#fff">${esc(t('folderGame'))}</div></div></div>
      <div class="bar-prog"><i style="width:${Math.round(lessonProgress(l) * 100)}%"></i></div></a>`).join('')}
    ${games.length && vids.length ? `<h3 class="ugroup">${esc(t('folderVideos'))}</h3>` : ''}
    ${vids.length ? vids.map(v => { const info = videoInfo(v.url); return `<a class="tile vid" href="#/d/${cat}/${encodeURIComponent(v.id)}" style="text-decoration:none;min-height:86px">
      <div class="row"><div class="ico" style="background:${f.color};font-size:28px">${info.icon}</div><div><b>${esc(v.title)}</b><div class="tsub">${esc(t('site_' + info.site))}</div></div></div></a>`; }).join('')
    : `<p class="center muted">${esc(t('noVideo'))}</p>`}</div>`;
  bindHero(app);
}

function folderVideo(cat, id, parts) {
  const v = videosOf(cat).find(x => x.id === decodeURIComponent(id || ''));
  if (!v) return go('#/d/' + cat);
  setBar(v.title, parts);
  const info = videoInfo(v.url);
  app.innerHTML = `<div class="stack">
    ${info.site === 'youtube'
      ? `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${info.id}?rel=0&playsinline=1" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
      : `<div class="card center stack"><div style="font-size:70px">${info.icon}</div><b style="font-size:22px">${esc(v.title)}</b><p class="muted">${esc(t('openOutside'))}</p></div>`}
    <a class="btn wide ${info.site === 'youtube' ? 'ghost' : 'green'}" href="${esc(v.url)}" target="_blank" rel="noopener" style="text-decoration:none" id="vOpen">▶ ${esc(t(info.site === 'youtube' ? 'openYoutube' : 'watchVideo'))}</a>
    ${cat === 'rai' ? `<div class="card stack"><b>${esc(t('raiAsk'))}</b><p>${esc(t('raiHelp'))}</p></div>` : ''}
  </div>`;
}

function badgesHTML() {
  const got = S().badges;
  if (!got.length) return '';
  return `<div class="card"><h3>${t('badges')}</h3><div class="row" style="margin-top:8px">${got.map(b => `<span class="chip" style="height:auto;padding:6px 10px">${ICON.medal.replace('<svg', '<svg width="26" height="26"')} ${esc(t('b_' + b))}</span>`).join('')}</div></div>`;
}

export function lessonProgress(l) {
  const s = S();
  if (l.kind === 'module') {
    const acts = Mult.ACTS.filter(a => s.acts['mult:' + a.id]?.done).length / Mult.ACTS.length;
    let m = 0; for (let i = 0; i <= 10; i++) m += tableMastery(s.facts, i);
    return 0.4 * acts + 0.6 * (m / 11);
  }
  const n = l.activities.length;
  return n ? l.activities.filter((a, i) => s.acts[l.id + ':' + i]?.done).length / n : 0;
}

function trimester(n, parts) {
  if (!TRIMESTERS.some(x => x.id === n)) return go('#/');
  setBar(t('trimester', { n }), parts);
  app.innerHTML = `<div class="stack"><h2>${t('subjectsOf', { n })}</h2><div class="grid2">${SUBJECTS.filter(sb => !sb.byUnit).map(sb => {
    const ls = lessonsOf(n, sb.id);
    return `<a class="tile ${ls.length ? '' : 'locked'}" href="#/t/${n}/${sb.id}" style="text-decoration:none">
      <div class="ico" style="background:${sb.color}">${ICON[sb.icon]}</div><b>${esc(sb[lang()])}</b>
      <span class="badge">${ls.length || '–'}</span></a>`;
  }).join('')}</div></div>`;
}

function subject(n, sid, parts) {
  const sb = subjectById(sid);
  if (!sb) return go('#/t/' + n);
  setBar(sb[lang()] + ' · ' + t('trimester', { n }), parts);
  const ls = lessonsOf(n, sid);
  if (!ls.length) {
    app.innerHTML = `<div class="stack">${heroHTML(t('comingSoon'))}<p class="muted center">${t('comingSoonParent')}</p></div>`;
    bindHero(app); return;
  }
  app.innerHTML = `<div class="stack">${ls.map(l => `<a class="tile" href="#/l/${l.id}" style="text-decoration:none;min-height:96px">
      <div class="row"><div class="ico" style="background:${sb.color}">${ICON[sb.icon]}</div><b>${esc(L(l.title))}</b></div>
      <div class="bar-prog"><i style="width:${Math.round(lessonProgress(l) * 100)}%"></i></div></a>`).join('')}</div>`;
}

// ---------- Matières par unité (Français) ----------
function units(sid, parts) {
  const sb = subjectById(sid);
  if (!sb || !sb.byUnit) return go('#/');
  setBar(sb[lang()], parts);
  const us = (UNITS[sid] || []).filter(u => lessonsOfUnit(sid, u.n).length);
  app.innerHTML = `<div class="stack">${heroHTML(esc(t('unitsTitle')))}
    <div class="grid2">${us.map(u => {
      const ls = lessonsOfUnit(sid, u.n);
      const prog = ls.reduce((a, l) => a + lessonProgress(l), 0) / ls.length;
      return `<a class="tile unit" href="#/u/${sid}/${u.n}" style="text-decoration:none;background:${u.color}">
        <span class="uimg">${u.img}</span><span class="small" style="font-weight:800">${esc(t('unit', { n: u.n }))}</span><b>${esc(u.title)}</b>
        <span class="small">${t('lessons', { n: ls.length })}</span><div class="bar-prog"><i style="width:${Math.round(prog * 100)}%"></i></div></a>`;
    }).join('')}</div></div>`;
  bindHero(app);
}

function unitLessons(sid, n, parts) {
  const sb = subjectById(sid);
  const u = (UNITS[sid] || []).find(x => x.n === n);
  const ls = lessonsOfUnit(sid, n);
  if (!sb || !u || !ls.length) return go('#/u/' + sid);
  setBar(t('unit', { n }) + ' · ' + u.title, parts);
  const tile = (l) => {
    const title = L(l.title).replace(/^Unité \d+ ?: ?/, '').replace(/^./, c => c.toUpperCase());
    const [head, sub] = l.group === 'histoires' && title.includes(' : ') ? title.split(' : ') : [title, ''];
    return `<a class="tile" href="#/l/${l.id}" style="text-decoration:none;min-height:96px">
      <div class="row"><div class="ico" style="background:${l.group === 'histoires' ? '#EE7656' : u.color}">${ICON[l.group === 'histoires' ? 'book' : sb.icon]}</div><div><b>${esc(head)}</b>${sub ? `<div class="tsub">${esc(sub)}</div>` : ''}</div></div>
      <div class="bar-prog"><i style="width:${Math.round(lessonProgress(l) * 100)}%"></i></div></a>`;
  };
  const stories = ls.filter(l => l.group === 'histoires'), rest = ls.filter(l => l.group !== 'histoires');
  app.innerHTML = `<div class="stack">${heroHTML(esc(t('unitHello', { n, t: u.title })))}
    ${stories.length ? `<h3 class="ugroup">${esc(t('stories'))}</h3>${stories.map(tile).join('')}` : ''}
    ${u.song ? `<a class="tile song" href="${esc(u.song)}" target="_blank" rel="noopener" style="text-decoration:none"><div class="row"><div class="ico" style="background:#E94B5F;font-size:30px">🎵</div><div><b>${esc(t('song'))}</b><div class="tsub">${esc(t('songSub'))}</div></div></div></a>` : ''}
    ${rest.length && stories.length ? `<h3 class="ugroup">${esc(t('practice'))}</h3>` : ''}${rest.map(tile).join('')}</div>`;
  bindHero(app);
}

function multHub(lesson, parts) {
  setBar(L(lesson.title), parts);
  const s = S();
  const sel = s.settings.multTables;
  const weak = weakTables(s.facts);
  app.innerHTML = `<div class="stack">
    ${heroHTML(esc(pick(lang() === 'ar' ? ['هَيَّا نَلْعَبُ بِالضَّرْبِ!', 'اخْتَارِي جَدْوَلًا ثُمَّ لُعْبَةً.'] : ['On joue avec les multiplications ?', 'Choisis tes tables, puis un jeu !'])))}
    <div class="card stack"><b>${t('chooseTables')}</b>
      <div class="chips" id="tables">${Array.from({ length: 11 }, (_, i) => `<button class="chip ${sel.includes(i) && !s.settings.weakOnly ? 'on' : ''}" data-t="${i}">${i}</button>`).join('')}
      ${weak.length ? `<button class="chip weak ${s.settings.weakOnly ? 'on' : ''}" data-t="weak">${t('weak')}</button>` : ''}</div>
    </div>
    <h3>${t('activities')}</h3>
    <div class="path">${Mult.ACTS.map(a => {
      const st = s.acts['mult:' + a.id] || {};
      return `<a class="tile act ${st.done ? 'done' : ''}" href="#/l/mult/${a.id}" style="text-decoration:none">
        <div class="ico" style="background:${a.color}">${ICON[a.icon]}</div><b>${t('a_' + a.id)}</b><span class="muted small">${t('d_' + a.id)}</span>
        ${starsHTML(st.stars || 0)}</a>`;
    }).join('')}</div>
    <h3>${t('myProgress')}</h3>
    <div class="mastery">${Array.from({ length: 11 }, (_, i) => `<div class="m"><span>×${i}</span>${starsHTML(starsFor(tableMastery(s.facts, i)))}</div>`).join('')}</div>
    <div class="card"><b>${lang() === 'ar' ? 'الْأَهْدَافُ' : 'Objectifs'}</b><ul style="margin:6px 0 0;padding-inline-start:22px">${(lesson.objectives[lang()] || []).map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
  </div>`;
  bindHero(app);
  $('#tables').onclick = (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    sfx('tap');
    if (b.dataset.t === 'weak') { s.settings.weakOnly = !s.settings.weakOnly; }
    else {
      const v = +b.dataset.t; s.settings.weakOnly = false;
      const set = new Set(s.settings.multTables);
      set.has(v) ? set.delete(v) : set.add(v);
      if (!set.size) set.add(v);
      s.settings.multTables = [...set].sort((x, y) => x - y);
    }
    save();
    $$('#tables .chip').forEach(c => c.classList.toggle('on', c.dataset.t === 'weak' ? s.settings.weakOnly : (!s.settings.weakOnly && s.settings.multTables.includes(+c.dataset.t))));
  };
}

function genericHub(lesson, parts) {
  setBar(L(lesson.title), parts);
  const s = S();
  const miss = missedOf(lesson.id).length;
  app.innerHTML = `<div class="stack">
    ${heroHTML(esc(L(lesson.intro) || L(lesson.title)))}
    ${miss ? `<a class="tile daily" href="#/l/${lesson.id}/r" style="text-decoration:none;min-height:80px"><div class="row"><div class="ico">${ICON.repeat}</div><div><b>${esc(t('toReview'))}</b><div class="small">${esc(t('pMissed', { n: miss }))}</div></div></div></a>` : ''}
    <div class="path">${lesson.activities.map((a, i) => {
      const st = s.acts[lesson.id + ':' + i] || {};
      const ic = TYPE_ICON[a.type] || 'quiz';
      return `<a class="tile act ${st.done ? 'done' : ''}" href="#/l/${lesson.id}/${i}" style="text-decoration:none">
        <div class="ico" style="background:var(--teal)">${ICON[ic]}</div><b>${esc(L(a.title))}</b>${starsHTML(st.stars || 0)}</a>`;
    }).join('')}</div>
    <div class="card"><b>${lang() === 'ar' ? 'الْأَهْدَافُ' : 'Objectifs'}</b><ul style="margin:6px 0 0;padding-inline-start:22px">${(lesson.objectives?.[lang()] || []).map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
  </div>`;
  bindHero(app);
}

// ---------- Barre du haut ----------
$('#btnSound').onclick = () => { S().settings.voice = !S().settings.voice; if (!S().settings.voice) stopSpeaking(); save(); refreshBar(); };
$('#btnLang').onclick = () => { S().settings.lang = S().settings.lang === 'fr' ? 'ar' : 'fr'; save(); sfx('tap'); render(); };

// ---------- Temps d'utilisation ----------
setInterval(() => { if (document.visibilityState === 'visible') { addTime(15); save(); } }, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });

// ---------- Hors connexion (service worker) ----------
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// iPhone : la voix doit être « débloquée » par un premier toucher.
window.addEventListener('pointerdown', function unlock() {
  window.removeEventListener('pointerdown', unlock, true);
  try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
}, true);

// Reprise : rouvrir là où on s'était arrêté.
if (!location.hash && S().lastRoute && S().lastRoute !== '#/' && S().child.onboarded) location.replace(S().lastRoute);
else render();
window.__lynou = { S, save, today };
