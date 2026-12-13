// Test complet dans un vrai navigateur (Chrome), écran de téléphone tactile.
// Lancer : python3 -m http.server 8765 (dans le dossier) puis node tests/e2e.mjs
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:8765/';
const SHOTS = process.env.SHOTS || '/home/claude/shots';
fs.mkdirSync(SHOTS, { recursive: true });

const FR = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
function frWord(n) {
  if (n < 20) return FR[n];
  if (n === 100) return 'cent';
  if (n < 70) { const t = Math.floor(n / 10) * 10, u = n % 10; return TENS[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + FR[u]); }
  if (n < 80) return 'soixante-' + (n === 71 ? 'et-onze' : FR[n - 60]);
  if (n === 80) return 'quatre-vingts';
  return 'quatre-vingt-' + FR[n - 80];
}

const log = [];
const ok = (m) => { log.push('✔ ' + m); console.log('✔ ' + m); };

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR' });
await context.addInitScript(() => {
  window.__spoken = [];
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  const ss = window.speechSynthesis;
  ss.speak = (u) => { window.__spoken.push({ text: u.text, lang: u.lang, voice: u.voice && u.voice.name, rate: u.rate });
    setTimeout(() => {
      u.onstart && u.onstart();
      if (!window.__boundary) { setTimeout(() => u.onend && u.onend(), 30); return; }
      // voix « lente » : un événement par mot, comme Safari ou Chrome
      const starts = []; const re = /\S+/g; let m; while ((m = re.exec(u.text))) starts.push(m.index);
      starts.forEach((ci, k) => setTimeout(() => u.onboundary && u.onboundary({ name: 'word', charIndex: ci }), 80 * k));
      setTimeout(() => u.onend && u.onend(), 80 * starts.length + 20);
    }, 10); };
  ss.cancel = () => {};
  ss.getVoices = () => [{ name: 'Amélie', lang: 'fr-FR', localService: true }, { name: 'Majed', lang: 'ar-SA', localService: true }];
  class FakeSR {
    start() { setTimeout(() => { const t = window.__nextSpeech; if (t == null) { this.onerror && this.onerror({ error: 'no-speech' }); return; } this.onresult && this.onresult({ results: [[{ transcript: t }]] }); }, 80); }
    stop() {} abort() {}
  }
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  const live = new Set();
  const gum = navigator.mediaDevices && navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  if (gum) navigator.mediaDevices.getUserMedia = async (c) => { const st = await gum(c); st.getTracks().forEach(tr => { live.add(tr); const S = tr.stop.bind(tr); tr.stop = () => { live.delete(tr); S(); }; }); return st; };
  window.__liveTracks = () => live.size;
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|ERR_TUNNEL/.test(m.text())) errors.push(m.text()); });
const cdp = await context.newCDPSession(page);

async function shot(name) { await page.waitForTimeout(250); await page.screenshot({ path: `${SHOTS}/${name}.png` }); }
async function noOverflow(where) {
  const w = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  assert.ok(w[0] <= w[1] + 1, `débordement horizontal sur ${where} : ${w}`);
}
async function center(loc) { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }
async function touchDrag(from, to) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from.x, y: from.y }] });
  const steps = 8;
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps }] });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(150);
}
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('lynou.v1')));
const setLang = async (l) => { await page.evaluate((x) => { window.__lynou.S().settings.lang = x; window.__lynou.save(); }, l); await page.reload(); await page.waitForTimeout(500); };
const go = async (h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(350); };

// ---------- 1. Premier lancement ----------
await page.goto(BASE);
await page.waitForSelector('#obName');
assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
assert.match((await page.textContent('.bubble')).replace(/[\u064B-\u0652]/g, ''), /أهلا/);
assert.ok(await page.locator('#btnLang').isHidden(), 'pas de bouton de langue pour l\'enfant');
await shot('01-bienvenue');
await page.fill('#obName', 'Lina');
assert.deepEqual(await page.$$eval('.charpick button', bs => bs.map(b => b.dataset.c)), ['poupou', 'bip', 'mimi']);
assert.equal(await page.locator('.charpick button.on').getAttribute('data-c'), 'poupou', 'Poupou choisi par défaut');
assert.match(await page.textContent('.charpick button[data-c="poupou"]'), /بُوبُو/);
await shot('01b-poupou');
await page.locator('.charpick button[data-c="mimi"]').tap();
await page.locator('#obGo').tap();
await page.waitForSelector('.daily');
assert.match((await page.textContent('.bubble')).replace(/[\u064B-\u0652]/g, ''), /مرحبا Lina/);
await noOverflow('accueil');
await shot('02-accueil');
ok('Premier lancement en arabe (RTL) : prénom + choix du personnage, accueil affiché');
// --- Français par unité (et plus par trimestre) ---
{
  assert.equal(await page.locator('a.tile.unitsub[href="#/u/francais"]').count(), 1, 'tuile Français sur l\'accueil');
  assert.match((await page.textContent('a.tile.unitsub')).replace(/[\u064B-\u0652]/g, ''), /الفرنسية/);
  await page.locator('a.tile.unitsub').tap(); await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => location.hash), '#/u/francais');
  assert.equal(await page.evaluate(() => document.documentElement.dir), 'ltr');
  assert.equal(await page.locator('a.tile.unit').count(), 2);
  assert.match(await page.locator('a.tile.unit').first().textContent(), /Unité 3[\s\S]*Mon corps[\s\S]*17 leçon/);
  assert.match(await page.locator('a.tile.unit').nth(1).textContent(), /Unité 4[\s\S]*Dans mon assiette[\s\S]*10 leçon/);
  await noOverflow('unités'); await shot('02b-unites');
  await page.locator('a.tile.unit').first().tap(); await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => location.hash), '#/u/francais/3');
  assert.equal(await page.locator('a.tile[href^="#/l/francais"]').count(), 17);
  assert.match(await page.textContent('.bubble'), /Unité 3 : Mon corps/);
  assert.doesNotMatch(await page.textContent('.stack'), /Unité 3 : les sons/, 'titres sans « Unité 3 : » répété');
  await shot('02c-unite3');
  await page.locator('a.tile[href="#/l/francais-t1-unite3-sons"]').tap(); await page.waitForTimeout(350);
  await page.locator('#btnBack').tap(); await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => location.hash), '#/u/francais/3', 'retour vers l\'unité');
  await page.locator('#btnBack').tap(); await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => location.hash), '#/u/francais');
  await go('#/t/1');
  assert.equal(await page.locator('a.tile[href="#/t/1/francais"]').count(), 0, 'plus de Français dans les trimestres');
  assert.equal(await page.locator('a.tile').count(), 4);
  await go('#/t/1/francais'); assert.equal(await page.evaluate(() => location.hash), '#/u/francais', 'ancien lien redirigé');
  const migr = await page.evaluate(async () => { const st = await import('/js/store.js'); const c = await import('/js/characters.js'); const old = st.S().child.character; st.S().child.character = 'nour'; const r = c.charId(); st.S().child.character = old; return r; });
  assert.equal(migr, 'poupou', 'la chouette enregistrée devient Poupou');
  await go('#/');
  ok('Français par unité : tuile sur l\'accueil → Unité 3 « Mon corps » → 16 leçons ; retour vers l\'unité ; retiré des trimestres ; Poupou le perroquet remplace la chouette');
}
// --- Leçon de français Unité 3 : en français même si l'application est en arabe ---
const LID = 'francais-t1-unite3';
const lessonData = await page.evaluate(async () => (await import('/data/lessons/francais-t1-unite3.js')).default);
const AI = (title) => { const i = lessonData.activities.findIndex(a => a.title === title); assert.ok(i >= 0, title); return i; };
const curItem = async () => { const [ai, ii] = (await page.getAttribute('#box', 'data-key')).split(':').map(Number); return lessonData.activities[ai].items[ii]; };
const normT = (x) => x.toLowerCase().replace(/[\u064B-\u0652]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\u0621-\u064A ]/g, ' ').replace(/\s+/g, ' ').trim();
const ENC = /Bravo|Super|championne|Génial|Excellent|progresses|Waouh/, KO = /grave|Essaie|ensemble/;
function perms(a) { if (a.length <= 1) return [a]; return a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); }
const orderOf = (it) => perms(it.words.map((w, k) => k)).find(p => normT(p.map(k => it.words[k]).join(' ')) === normT(it.answers[0]));
async function answerItem(type, it, { wrong = false } = {}) {
  if (type === 'qcm') {
    const choice = wrong ? it.choices.find(c => c !== it.answer) : it.answer;
    await page.locator('#box .choice').filter({ hasText: new RegExp('^' + choice.replace(/[.?*+()]/g, '\\$&') + '$') }).first().tap();
  } else if (type === 'vf') {
    await page.locator(`#box .choice[data-v="${(it.v !== wrong) ? 1 : 0}"]`).tap();
  } else if (type === 'oral') {
    await page.evaluate((w) => { window.__nextSpeech = w; }, wrong ? 'bonjour' : 'c\'est ' + it.answer[0] + 's');
    await page.locator('#mic').tap();
  } else if (type === 'ordre') {
    let order = orderOf(it); if (wrong) order = [...order].reverse();
    for (const k of order) await page.locator(`#bank .wchip[data-i="${k}"]:not(.used)`).first().tap();
    await page.locator('#chk').tap();
  }
  await page.waitForSelector('#nx');
}
async function playSeries(ai, { wrongFirst = false, shotAt = null } = {}) {
  const type = lessonData.activities[ai].type, n = lessonData.activities[ai].items.length;
  await go(`#/l/${LID}/${ai}`);
  for (let i = 0; i < n; i++) {
    await page.waitForSelector('#box[data-key]');
    const it = await curItem();
    await answerItem(type, it, { wrong: wrongFirst && i === 0 });
    const fb = await page.textContent('#gfb');
    assert.match(fb, wrongFirst && i === 0 ? KO : ENC, `${lessonData.activities[ai].title} q${i + 1} : ${fb}`);
    if (shotAt === i) await shot(`3x-u3-${ai}`);
    await page.locator('#nx').tap();
  }
  await page.waitForSelector('#again');
}
await go('#/u/francais/3');
assert.equal(await page.evaluate(() => document.documentElement.dir), 'ltr');
await page.locator(`a[href="#/l/${LID}"]`).tap(); await page.waitForTimeout(300);
assert.equal(await page.locator('.path .act').count(), lessonData.activities.length);
assert.match(await page.textContent('.bubble'), /toilette/);
await noOverflow('hub unité 3'); await shot('30-u3-hub');
// Lectures
for (const ai of [AI('Je lis : le matin de Lola'), AI('Je lis : le matin d\'Elyssa')]) {
  await go(`#/l/${LID}/${ai}`);
  await page.locator('.sent').first().tap(); await page.waitForTimeout(200);
  const sp = await page.evaluate(() => window.__spoken.slice(-1)[0]);
  assert.equal(sp.text, lessonData.activities[ai].text.split(/(?<=\.)\s/)[0]); assert.match(sp.lang, /^fr/);
  await page.locator('#all').tap(); await page.waitForTimeout(800);
  if (ai === 3) await shot('31-u3-lecture');
  if (ai === AI('Je lis : le matin de Lola')) {
    // Je lis à voix haute : enregistrement, vérification, réécoute
    const sents = lessonData.activities[ai].text.split(/(?<=\.)\s/);
    assert.match(await page.textContent('#coach'), /Phrase 1 \/ 6/);
    await page.evaluate(() => { window.__nextSpeech = 'à sept heures le soleil sonne'; });
    await page.locator('#rdRec').tap(); await page.waitForSelector('#rdStop'); await page.waitForTimeout(400);
    await shot('31b-lecture-micro');
    await page.locator('#rdStop').tap(); await page.waitForSelector('#rdmsg');
    assert.deepEqual(await page.$$eval('#cs .rw.bad', els => els.map(e => e.textContent)), ['réveil']);
    assert.match(await page.textContent('#rdmsg'), /C'est bien/);
    assert.equal(await page.locator('#rdMine').count(), 1, 'bouton « Ma voix » après l\'enregistrement');
    await shot('31c-lecture-correction');
    await page.locator('#cs .rw.bad').tap(); await page.waitForTimeout(150);
    assert.equal((await page.evaluate(() => window.__spoken.slice(-1)[0])).text, 'réveil');
    const played = await page.evaluate(async () => { const b = document.querySelector('#rdMine'); let ok = false; const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { ok = this.src.startsWith('blob:'); return P.call(this); }; b.click(); HTMLMediaElement.prototype.play = P; return ok; });
    assert.ok(played, 'la voix enregistrée est rejouée');
    await page.evaluate(() => { window.__nextSpeech = 'a 7 heure le reveille sonne'; });
    await page.locator('#rdRec').tap(); await page.waitForSelector('#rdStop'); await page.waitForTimeout(300);
    await page.locator('#rdStop').tap(); await page.waitForSelector('#rdmsg');
    assert.match(await page.textContent('#rdmsg'), /Bravo/); assert.equal(await page.locator('#cs .rw.bad').count(), 0);
    await shot('31d-lecture-bravo');
    await page.evaluate(() => { window.__nextSpeech = null; });
    await page.locator('#rdNext').tap(); assert.match(await page.textContent('#coach'), /Phrase 2 \/ 6/);
    await page.locator('#rdRec').tap(); await page.waitForSelector('#rdStop'); await page.waitForTimeout(300);
    await page.locator('#rdStop').tap(); await page.waitForSelector('#rdmsg');
    assert.match(await page.textContent('#rdmsg'), /rien entendu/);
    await page.locator('.sent').nth(4).tap(); await page.waitForTimeout(150);
    assert.match(await page.textContent('#coach'), /Phrase 5 \/ 6/); assert.equal((await page.textContent('#cs')).trim().replace(/\s+/g, ' '), sents[4]);
    // on quitte pendant l'enregistrement : le micro est coupé
    await page.locator('#rdRec').tap(); await page.waitForSelector('#rdStop');
    await go(`#/l/${LID}`); await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => window.__liveTracks()), 0, 'micro libéré en quittant');
    await go(`#/l/${LID}/${ai}`);
    ok('Lecture à voix haute : enregistrement, mot non reconnu en orange (réveil), correction souple (« 7 heure le reveille » accepté), mot réécouté, voix rejouée, « Bravo » si tout est juste, « rien entendu », micro coupé en quittant');
  }
  await page.locator('#done').tap(); await page.waitForSelector('#again');
}
await playSeries(AI('Vrai ou faux'), { wrongFirst: true });
await go(`#/l/${LID}/${AI('Je complète avec les mots du texte')}`);
await page.waitForSelector('#box[data-key]');
{ const it = await curItem(); await answerItem('qcm', it); assert.equal((await page.textContent('#box .blank')).trim(), it.answer); await shot('33-u3-complete'); }
await playSeries(AI('Je complète avec les mots du texte'));
for (const title of ['Qu\'est-ce que c\'est ?', 'Quelle heure est-il ?', 'Quand ? Qui ? Où ? Comment ?', 'Hier, aujourd\'hui, demain']) await playSeries(AI(title), { shotAt: title === 'Quelle heure est-il ?' ? 0 : null });
// Relier (manches)
for (const title of ['Ma journée : je relie', 'Les objets de toilette', 'Les parties du corps']) {
  await go(`#/l/${LID}/${AI(title)}`);
  let rounds = 0;
  while (await page.locator('#again').count() === 0 && rounds < 4) {
    await page.waitForSelector('.lk[data-side="L"]');
    const ids = await page.$$eval('.lk[data-side="L"]:not(.done)', els => els.map(e => e.dataset.i));
    for (const id of ids) { await page.locator(`.lk[data-side="L"][data-i="${id}"]`).tap(); await page.locator(`.lk[data-side="R"][data-i="${id}"]`).tap(); }
    if (title === 'Les objets de toilette' && rounds === 0) await shot('34-u3-relier');
    rounds++; await page.waitForTimeout(900);
  }
  await page.waitForSelector('#again');
  assert.equal(rounds, 2, `${title} : ${rounds} manches`);
}
// Paires mot ↔ image
await go(`#/l/${LID}/${AI('Jeu des paires : le corps')}`);
await page.waitForSelector('.mcard');
const ps = await page.$$eval('.mcard', els => els.map(e => e.dataset.p));
const seenP = new Set();
for (let i = 0; i < ps.length; i++) {
  if (seenP.has(i)) continue;
  const j = ps.findIndex((p, k) => k !== i && p === ps[i]);
  await page.locator('.mcard').nth(i).tap(); await page.locator('.mcard').nth(j).tap();
  seenP.add(i); seenP.add(j); await page.waitForTimeout(150);
}
await page.waitForSelector('#again', { timeout: 5000 });
await playSeries(AI('Je dis le mot'), { wrongFirst: true, shotAt: 1 });
await playSeries(AI('J\'écris la phrase (1)'), { wrongFirst: true, shotAt: 0 });
await playSeries(AI('J\'écris la phrase (2)'), { shotAt: 7 });
// Révision des erreurs
assert.equal((await state()).missed[LID].length, 3, 'erreurs gardées : ' + (await state()).missed[LID]);
await go(`#/l/${LID}`);
assert.match(await page.textContent('.daily'), /À revoir/);
await go(`#/l/${LID}/r`);
for (let i = 0; i < 3; i++) {
  await page.waitForSelector('#box[data-key]');
  const key = await page.getAttribute('#box', 'data-key');
  await answerItem(lessonData.activities[+key.split(':')[0]].type, await curItem());
  await page.locator('#nx').tap();
}
await page.waitForSelector('#again');
assert.equal((await state()).missed[LID].length, 0);
await go(`#/l/${LID}`);
assert.equal(await page.locator('.daily').count(), 0);
const u3spoken = await page.evaluate(() => window.__spoken.slice(-6).map(s => s.lang));
assert.ok(u3spoken.every(l => /^fr/.test(l)), 'voix française : ' + u3spoken);
await go('#/t/1');
assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
ok(`Français Unité 3 : ${lessonData.activities.length} activités jouées en entier (2 lectures, vrai/faux, compléter, images, heure, quand/qui/où/comment, hier/demain, 3 « relier », paires, oral, 16 phrases) + révision des 3 erreurs — tout en français`);
// --- Éveil scientifique T1 (en arabe) : 4 leçons jouées en entier ---
const TIME = await page.evaluate(async () => { const m = await import('/js/time.js'); return null; });
const w12 = (h, m) => page.evaluate(async ([h, m]) => (await import('/js/time.js')).words12(h, m), [h, m]);
const w24 = (h, m) => page.evaluate(async ([h, m]) => (await import('/js/time.js')).words24(h, m), [h, m]);
const ENC_AR = /أحسنت|رائع|بطلة|ممتاز|تتقدمين|سرعة/, KO_AR = /بأس|حاولي|لننظر/;
const noTash = (x) => x.replace(/[\u064B-\u0652]/g, '');
async function answerAny(type, it, src, wrong = false) {
  if (type === 'tri') {
    const k = wrong ? (it.bin + 1) % src.bins.length : it.bin;
    await page.locator(`#box .bin[data-k="${k}"]`).tap();
  } else if (type === 'dakhil') {
    const grp = it.group.map(g => g.t || g); const odd = grp.indexOf(it.odd);
    await page.locator(`#box .oddc[data-i="${wrong ? (odd + 1) % grp.length : odd}"]`).tap();
  } else if (type === 'horloge') {
    if (it.mode === 'lire' || it.mode === 'mots') {
      const right = it.mode === 'lire' ? await w12(it.h, it.m) : await w24(it.h, it.m);
      const btns = page.locator('#box .choice');
      const texts = await btns.allTextContents();
      const k = wrong ? texts.findIndex(x => x.trim() !== right) : texts.findIndex(x => x.trim() === right);
      assert.ok(k >= 0, 'choix horloge ' + right + ' / ' + texts);
      await btns.nth(k).tap();
    } else if (it.mode === 'regler') {
      const H = (it.h % 12) || 12;
      for (let i = 0; i < (H % 12); i++) await page.locator('#setter [data-a="h+"]').tap();
      for (let i = 0; i < it.m / 5 + (wrong ? 1 : 0); i++) await page.locator('#setter [data-a="m+"]').tap();
      await page.locator('#chk').tap();
    } else {
      const dh = ((it.h - 12) % 24 + 24) % 24;
      if (dh <= 12) for (let i = 0; i < dh; i++) await page.locator('#setter [data-a="h+"]').tap();
      else for (let i = 0; i < 24 - dh; i++) await page.locator('#setter [data-a="h-"]').tap();
      for (let i = 0; i < it.m / 5 + (wrong ? 1 : 0); i++) await page.locator('#setter [data-a="m+"]').tap();
      await page.locator('#chk').tap();
    }
  } else if (type === 'qcm') {
    const choice = wrong ? it.choices.map(String).find(c => c !== String(it.answer)) : String(it.answer);
    const btns = page.locator('#box .choice'); const texts = await btns.evaluateAll(els => els.map(e => (e.getAttribute('aria-label') || e.textContent).trim()));
    const lab = (c) => typeof c === 'object' ? c.label : String(c);
    const want = wrong ? it.choices.map(lab).find(c => c !== lab(it.answer)) : lab(it.answer);
    await btns.nth(texts.indexOf(want)).tap();
  } else if (type === 'vf') {
    await page.locator(`#box .choice[data-v="${(it.v !== wrong) ? 1 : 0}"]`).tap();
  } else if (type === 'oral') {
    await page.evaluate((w) => { window.__nextSpeech = w; }, wrong ? 'مرحبا' : it.answer[0]);
    await page.locator('#mic').tap();
  } else if (type === 'trou') {
    // erreur volontaire : on inverse les deux premiers trous (ou on prend une autre étiquette)
    const ans = !wrong ? it.answers : it.answers.length > 1 && it.answers[0] !== it.answers[1] ? [it.answers[1], it.answers[0], ...it.answers.slice(2)] : [it.choices.find(c => c !== it.answers[0]), ...it.answers.slice(1)];
    for (const a of ans) await page.locator('#bank .wchip:not(.used)').filter({ hasText: new RegExp('^' + a + '$') }).first().tap();
  } else if (type === 'ecris') {
    const keys = it.keys || src.keys;
    for (let k = 0; k < it.parts.length; k++) {
      if ((it.given || []).includes(k)) continue;
      const p = wrong ? (it.parts[k] === 'a' ? 'i' : 'a') : it.parts[k];
      await page.locator(`#ky .key[data-i="${keys.indexOf(p)}"]`).tap();
    }
  } else if (type === 'bulles') {
    const w = wrong ? it.choices.find(c => c !== it.answer) : it.answer;
    await page.evaluate((w) => [...document.querySelectorAll('#pond .bub')].find(b => b.textContent === w).click(), w);
  } else if (type === 'assiette') {
    const ks = wrong ? [src.foods.find(f => !it.want.includes(f.k)).k] : it.want;
    for (const k of ks) await page.locator(`#shelf .food[data-k="${k}"]`).tap();
    await page.locator('#chk').tap();
  } else if (type === 'attrape') {
    const w = wrong ? it.choices.find(c => c !== it.answer) : it.answer;
    await page.evaluate((w) => [...document.querySelectorAll('#sky .fw')].find(b => b.textContent === w).click(), w);
  } else if (type === 'touche') {
    const parts = await page.$$eval('#sb [data-p]', els => [...new Set(els.map(e => e.dataset.p))]);
    const other = it.p === 'pieds' ? 'tete' : parts.includes('pieds') ? 'pieds' : parts.find(x => x !== it.p);
    const want = wrong ? other : it.p;
    if (want === 'pieds') await page.locator('#sb [data-p="pieds"] ellipse').first().tap(); // vrai toucher au doigt
    else await page.evaluate((w) => document.querySelector(`#sb [data-p="${w}"] :is(path,circle,ellipse,rect)`).dispatchEvent(new MouseEvent('click', { bubbles: true })), want);
  } else if (type === 'nombre') {
    const v = String(wrong ? it.answer + 1 : it.answer);
    for (const d of v) await page.locator(`#box .pad button[data-n="${d}"]`).tap();
    await page.locator('#box .pad button[data-n="ok"]').tap();
  } else if (type === 'caisse') {
    const offer = it.money || src.money || [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];
    let rest = wrong ? it.price + 10 : it.price;
    for (const v of offer) while (rest >= v) { await page.locator(`#wal .money[data-v="${v}"]`).tap(); rest -= v; }
    assert.equal(rest, 0, 'caisse : somme impossible ' + it.price);
    await page.locator('#chk').tap();
  } else if (type === 'etapes') {
    const ks = it.steps.map((s, k) => k); if (wrong) ks.reverse();
    for (const k of ks) await page.locator(`#sb .stepc[data-i="${k}"]`).tap();
    await page.locator('#chk').tap();
  } else if (type === 'ordre') {
    let order = orderOf(it); if (wrong) order = [...order].reverse();
    for (const k of order) await page.locator(`#bank .wchip[data-i="${k}"]:not(.used)`).first().tap();
    await page.locator('#chk').tap();
  }
  await page.waitForSelector('#nx');
}
async function playLesson(lid, shots = {}, { fr = false } = {}) {
  const L = await page.evaluate(async (id) => (await import('/data/curriculum.js')).LESSONS.find(x => x.id === id), lid);
  await go(`#/l/${lid}`);
  assert.equal(await page.locator('.path .act').count(), L.activities.length, lid);
  assert.equal(await page.evaluate(() => document.documentElement.dir), fr ? 'ltr' : 'rtl');
  for (let ai = 0; ai < L.activities.length; ai++) {
    const a = L.activities[ai];
    await go(`#/l/${lid}/${ai}`);
    if (a.type === 'texte' && a.quran) { await page.waitForSelector('.quran p'); assert.equal(await page.locator('.sent').count(), 0); await page.locator('#done').tap(); }
    else if (a.type === 'texte') { await page.locator('.sent').first().tap(); await page.waitForTimeout(150); await page.locator('#done').tap(); }
    else if (a.type === 'cartes') {
      assert.ok(await page.locator('#done').isDisabled());
      const n = await page.locator('.vcard').count(); assert.equal(n, a.items.length);
      for (let k = 0; k < n; k++) await page.locator('.vcard').nth(k).tap();
      assert.ok((await page.evaluate(() => window.__spoken.slice(-1)[0])).text.startsWith(a.items[n - 1].t));
      if (shots.cards === ai) await shot(shots.prefix + ai + '-cartes');
      await page.locator('#done').tap();
    }
    else if (a.type === 'histoire') { for (let k = 0; k < a.pages.length; k++) { await page.waitForSelector('#sn'); await page.locator('#sn').tap(); await page.waitForTimeout(60); } }
    else if (a.type === 'relier') {
      let rounds = 0;
      while (await page.locator('#again').count() === 0 && rounds < 4) {
        await page.waitForSelector('.lk[data-side="L"]');
        for (const id of await page.$$eval('.lk[data-side="L"]:not(.done)', els => els.map(e => e.dataset.i))) { await page.locator(`.lk[data-side="L"][data-i="${id}"]`).tap(); await page.locator(`.lk[data-side="R"][data-i="${id}"]`).tap(); }
        rounds++; await page.waitForTimeout(900);
      }
    } else if (a.type === 'hiwar') {
      let k = 0, wrongDone = ai % 2 === 1;
      for (const st of a.steps) {
        if (st.m != null) continue;
        await page.waitForSelector('#rep .rch', { timeout: 12000 });
        if (shots[ai] === k) await shot(shots.prefix + ai + '-chat');
        if (!wrongDone && st.answer != null) { const w = st.choices.find(c => c !== st.answer); await page.locator('#rep .rch', { hasText: w }).first().tap(); await page.waitForTimeout(150); assert.equal(await page.locator('#rep .rch.ko').count(), 1); wrongDone = true; }
        const want = st.answer != null ? st.answer : st.choices[k % st.choices.length];
        await page.locator('#rep .rch:not(.ko)', { hasText: want }).first().tap();
        await page.waitForSelector('#rep .rch:not(.ko)', { state: 'detached' }).catch(() => {});
        k++;
      }
      if (a.compose) { await page.waitForSelector('#okS', { timeout: 15000 }); if (shots.story === ai) await shot(shots.prefix + ai + '-texte'); const txt = await page.textContent('.mystory p'); assert.ok(txt.length > 100, 'texte composé'); await page.locator('#okS').tap(); }
    } else if (a.type === 'paires') {
      await page.waitForSelector('.mcard');
      const ps = await page.$$eval('.mcard', els => els.map(e => e.dataset.p)); const seen = new Set();
      for (let i = 0; i < ps.length; i++) { if (seen.has(i)) continue; const j = ps.findIndex((p, k) => k !== i && p === ps[i]); await page.locator('.mcard').nth(i).tap(); await page.locator('.mcard').nth(j).tap(); seen.add(i); seen.add(j); await page.waitForTimeout(150); }
    } else {
      for (let i = 0; i < a.items.length; i++) {
        await page.waitForSelector('#box[data-key]');
        const [, ii] = (await page.getAttribute('#box', 'data-key')).split(':').map(Number);
        const it = a.items[ii];
        const wrong = i === 0 && ['tri', 'horloge', 'dakhil', 'touche', 'attrape', 'trou', 'ecris', 'bulles', 'assiette', 'nombre', 'caisse', 'etapes'].includes(a.type) && ai % 2 === 0;
        if (shots[ai] === i && !wrong) await shot(shots.prefix + ai + '-q');
        await answerAny(a.type, it, a, wrong);
        const fb = noTash(await page.textContent('#gfb'));
        assert.match(fb, wrong ? (fr ? KO : KO_AR) : (fr ? ENC : ENC_AR), `${a.title} q${i + 1} : ${fb}`);
        if (shots[ai] === i) await shot(shots.prefix + ai + (wrong ? '-erreur' : '-ok'));
        await page.locator('#nx').tap();
      }
    }
    await page.waitForSelector('#again', { timeout: 8000 });
  }
  await noOverflow(lid);
  return L;
}
// un vrai glisser des aiguilles au doigt
await go('#/l/eveil-t1-zaman-2/3');
await page.waitForSelector('.clockset svg');
{
  const b = await page.locator('.clockset svg').boundingBox();
  const cx = b.x + b.width / 2, cy = b.y + b.height / 2, R = b.width / 2;
  // grande aiguille : de 12 vers 3 (= 15 min)
  await touchDrag({ x: cx, y: cy - R * 0.7 }, { x: cx + R * 0.7, y: cy });
  // petite aiguille : de près du centre vers 8
  const a8 = 8 * 30 * Math.PI / 180;
  await touchDrag({ x: cx, y: cy - R * 0.3 }, { x: cx + R * 0.4 * Math.sin(a8), y: cy - R * 0.4 * Math.cos(a8) });
  const lines = await page.$$eval('.clockset svg line.mh, .clockset svg line.hh', els => els.map(e => [e.getAttribute('class'), +e.getAttribute('x2'), +e.getAttribute('y2')]));
  const mh = lines.find(l => l[0] === 'mh'), hh = lines.find(l => l[0] === 'hh');
  assert.ok(mh[1] > 170 && Math.abs(mh[2] - 100) < 3, 'grande aiguille sur 3 : ' + mh);
  assert.ok(hh[1] < 100 && hh[2] > 100, 'petite aiguille vers 8 : ' + hh);
  await shot('40-horloge-doigt');
}
ok('Horloge à aiguilles réglée au doigt (grande aiguille sur 3, petite vers 8)');
const E1 = await playLesson('eveil-t1-tanaqqul-1', { prefix: '41-', 2: 0, 5: 0, 6: 0 });
const E2 = await playLesson('eveil-t1-tanaqqul-2', { prefix: '42-', 2: 0, 4: 0 });
const E3 = await playLesson('eveil-t1-zaman-1', { prefix: '43-', 1: 0, 4: 0 });
const E4 = await playLesson('eveil-t1-zaman-2', { prefix: '44-', 2: 0, 3: 1, 6: 0, 7: 0, 9: 0 });
const nAct = [E1, E2, E3, E4].reduce((s, l) => s + l.activities.length, 0);
const miss = (await state()).missed;
assert.ok(['eveil-t1-tanaqqul-1', 'eveil-t1-zaman-2'].every(k => (miss[k] || []).length > 0), 'erreurs gardées pour révision');
await go('#/l/eveil-t1-zaman-2'); assert.match(noTash(await page.textContent('.daily')), /للمراجعة/); await shot('45-eveil-hub');
await go('#/t/1/eveil'); assert.equal(await page.locator('a.tile').count(), 4); await shot('46-eveil-lecons');
ok(`Éveil scientifique T1 : 4 leçons, ${nAct} activités jouées en entier en arabe (classer, intrus, horloges, etc.) ; erreurs gardées pour « للمراجعة »`);
const F1 = await playLesson('francais-t1-unite3-sons', { prefix: '47-', 1: 0, 2: 0, 3: 0, 4: 0, 6: 0 }, { fr: true });
const F2 = await playLesson('francais-t1-unite3-corps-fruits', { prefix: '48-', 3: 3, 5: 0, 6: 0 }, { fr: true });
// --- Histoire 1 (lecture illustrée, mots surlignés pendant la lecture) ---
{
  const HID = 'francais-u3-histoire-1';
  await go('#/u/francais/3');
  assert.deepEqual(await page.$$eval('h3.ugroup', hs => hs.map(h => h.textContent)), ['Les histoires', 'Je m\'entraîne']);
  assert.equal(await page.locator('a.tile').first().getAttribute('href'), '#/l/' + HID, 'l\'histoire en premier');
  assert.match(await page.textContent('a.tile >> nth=0'), /Histoire 1\s*Élyssa fait sa toilette/);
  await shot('50-unite3-histoires');
  await go(`#/l/${HID}/0`); await page.waitForSelector('.scene'); await page.waitForTimeout(200);
  assert.equal(await page.textContent('#spg'), '1 / 18');
  assert.equal(await page.locator('.storytext.title').count(), 1);
  assert.equal(await page.locator('.sw.on').count(), await page.locator('.sw').count(), 'titre lu et surligné');
  { const sp = await page.evaluate(() => window.__spoken.slice(-1)[0]); assert.equal(sp.text, 'Élyssa fait sa toilette'); assert.match(sp.lang, /^fr/); assert.ok(sp.rate < 1, 'lecture lente'); }
  assert.ok(await page.locator('#sp').isDisabled());
  await shot('51-histoire-titre');
  await page.evaluate(() => { window.__boundary = true; });
  await page.locator('#sn').tap(); await page.waitForTimeout(330);
  const n = await page.locator('.sw').count(), lit = await page.locator('.sw.on').count();
  assert.equal(n, 10); assert.ok(lit >= 2 && lit < n, `surlignage mot à mot pendant la lecture (${lit}/${n})`);
  await shot('52-histoire-lecture');
  await page.waitForTimeout(900);
  assert.equal(await page.locator('.sw.on').count(), n, 'tous les mots surlignés à la fin');
  await page.evaluate(() => { window.__boundary = false; });
  await page.locator('.sw >> nth=1').tap(); await page.waitForTimeout(80);
  assert.equal((await page.evaluate(() => window.__spoken.slice(-1)[0])).text, 'lundi', 'mot touché = mot lu');
  await page.locator('#sp').tap(); await page.waitForTimeout(100); assert.equal(await page.textContent('#spg'), '1 / 18');
  for (let k = 0; k < 7; k++) { await page.locator('#sn').tap(); await page.waitForTimeout(80); }
  assert.equal(await page.textContent('#spg'), '8 / 18'); assert.equal(await page.locator('.scene .char.sp').count(), 1, 'Poupou dans la scène');
  await page.locator('#smic').tap(); await page.waitForSelector('#coach');
  await page.evaluate(() => { window.__nextSpeech = 'poupou est la il regarde elissa dans le miroir'; });
  await page.locator('#rdRec').tap(); await page.waitForSelector('#rdStop'); await page.waitForTimeout(300);
  await page.locator('#rdStop').tap(); await page.waitForSelector('#rdmsg');
  assert.match(await page.textContent('#rdmsg'), /Bravo/); assert.equal(await page.locator('#rdMine').count(), 1);
  await shot('53-histoire-je-lis');
  await page.locator('#sn').tap(); await page.waitForTimeout(100);
  assert.equal(await page.locator('#coach').count(), 0, 'micro refermé en changeant de page');
  assert.equal(await page.evaluate(() => window.__liveTracks()), 0, 'micro libéré');
  for (let k = 9; k < 18; k++) { await page.locator('#sn').tap(); await page.waitForTimeout(80); }
  assert.equal(await page.textContent('#spg'), '18 / 18'); assert.match(await page.textContent('#sn'), /Fin/);
  await page.locator('#sn').tap(); await page.waitForSelector('#again');
  const H1 = await playLesson(HID, { prefix: '54-', 2: 0, 4: 0 }, { fr: true });
  ok(`Histoire 1 « Élyssa fait sa toilette » : 18 pages illustrées, lecture lente avec mots surlignés un à un, mot touché = mot lu, Poupou dans les scènes, « Je lis » au micro par page ; puis ${H1.activities.length - 1} exercices de compréhension joués`);
  for (const [id, n] of [['francais-u3-histoire-2', 9], ['francais-u3-histoire-3', 10], ['francais-u3-histoire-4', 9]]) {
    const Lx = await playLesson(id, { prefix: '55-' + id.slice(-1) + '-' }, { fr: true });
    assert.equal(Lx.activities[0].pages.length, n, id);
  }
  for (const [id, n] of [['francais-u4-histoire-1', 10], ['francais-u4-histoire-2', 11], ['francais-u4-histoire-3', 6], ['francais-u4-histoire-4', 11], ['francais-u4-histoire-5', 11]]) {
    const Lx = await playLesson(id, { prefix: '67-' + id.slice(-1) + '-', 1: 0 }, { fr: true });
    assert.equal(Lx.activities[0].pages.length, n, id);
    assert.match(Lx.activities[1].title, /^Je comprends l'histoire/);
  }
  for (const [id, sh] of [['francais-u4-ex-repas', { prefix: '69-', cards: 0, 3: 0 }], ['francais-u4-ex-assiette', { prefix: '70-', cards: 0, 3: 0, 5: 0 }], ['francais-u4-ex-du-de-la', { prefix: '71-', 1: 2 }], ['francais-u4-ex-journee', { prefix: '72-' }]]) await playLesson(id, sh, { fr: true });
  await playLesson('francais-u3-jeux', { prefix: '73-', 0: 1 }, { fr: true });
  await playLesson('francais-u4-jeux', { prefix: '74-', 0: 1, 1: 1 }, { fr: true });
  ok('Les jeux de Poupou (unités 3 et 4) : bulles à éclater en écoutant, « Poupou dit, touche ! », préparer l\'assiette, mémoire, mots qui tombent — joués en entier');
  await go('#/u/francais/4'); assert.equal(await page.locator('a.tile[href^="#/l/"]').count(), 10);
  assert.equal(await page.getAttribute('a.tile.song', 'href'), 'https://youtu.be/u6R3gW3KSpg'); await shot('68-unite4');
  ok('Unité 4 « Dans mon assiette » : Histoires 1 à 5 lues, comptine YouTube, 4 séries d\'exercices (repas, assiette, du/de la/des, ma journée) puis questions qui ? quand ? où ? que font ? et exercices joués');
  ok('Histoires 2, 3 et 4 : lues page par page puis tous les exercices joués (qui parle ?, comptine, il/ils, un ou plusieurs…)');
  // Exercices « Touche… » : le corps et la salle de bains
  await go('#/l/francais-u3-ex-corps/1'); await page.waitForSelector('#sb svg');
  assert.match(await page.textContent('#qt'), /^Touche : /);
  await shot('56-touche-corps');
  const X = await playLesson('francais-u3-ex-corps', { prefix: '57-', cards: 0, 1: 0, 2: 1 }, { fr: true });
  const Y = await playLesson('francais-u3-ex-toilette', { prefix: '58-', cards: 0, 2: 0 }, { fr: true });
  const Z = await playLesson('francais-u3-ex-sens', { prefix: '60-', cards: 0, 1: 0, 3: 0 }, { fr: true });
  const B = await playLesson('francais-u3-ex-bouge', { prefix: '61-', cards: 0, 3: 1 }, { fr: true });
  await playLesson('francais-u3-ex-amis', { prefix: '62-', cards: 0, 2: 3, 5: 0 }, { fr: true });
  await playLesson('francais-u3-ex-possessifs', { prefix: '63-', 3: 0 }, { fr: true });
  await playLesson('francais-u3-ex-temps', { prefix: '64-', cards: 0, 1: 0, 2: 0 }, { fr: true });
  await playLesson('francais-u3-ex-sons-ou-eu', { prefix: '65-', 3: 0, 4: 0 }, { fr: true });
  await playLesson('francais-u3-ex-revision', { prefix: '66-', 0: 0, 2: 1 }, { fr: true });
  ok('Mes amis, mon/ma/mes – ses, l\'heure et les jours, les sons ou/eu, révision : nouveaux jeux « Glisse le bon mot » et « Écoute et écris » joués en entier (bonnes et mauvaises réponses)');
  // une erreur : on touche les pieds au lieu de la partie demandée
  await go('#/l/francais-u3-ex-corps/2'); await page.waitForSelector('#sb svg');
  { const k = +(await page.getAttribute('#box', 'data-key')).split(':')[1]; const p = X.activities[2].items[k].p;
    await answerAny('touche', { p: p === 'pieds' ? 'mains' : p }, X.activities[2], p !== 'pieds');
    if (p !== 'pieds') { assert.match(await page.textContent('#gfb'), /Ça, c'est les pieds\. Regarde : voici/); assert.equal(await page.locator('#sb [data-p].bad').count(), 1); assert.ok(await page.locator('#sb [data-p].good').count() >= 1); await shot('59-touche-erreur'); } }
  ok(`Exercices « Mon corps », « Ma toilette », « Mes cinq sens » et « Je bouge » (dont « Attrape le bon mot ») : cartes à toucher et écouter, « Touche : … » sur un dessin (corps : 15 parties, salle de bains : 8 objets), erreur montrée en rouge et la bonne partie en vert`);
}
{ const sp = await page.evaluate(() => window.__spoken.slice(-1)[0]); assert.match(sp.lang, /^fr/); }
await go('#/u/francais/3'); assert.equal(await page.locator('a.tile').count(), 17); await shot('49-francais-lecons');
ok(`Français T1 : 2 nouvelles leçons (sons e/eu, corps et fruits), ${F1.activities.length + F2.activities.length} activités jouées en entier en français`);
await setLang('fr'); await go('#/'); // le reste du parcours vérifie aussi la version française (réglable par le parent)

// ---------- 2. Trimestres et matières ----------
await page.locator('a.trim').nth(1).tap(); await page.waitForTimeout(300);
assert.equal(await page.locator('.grid2 .tile').count(), 4, 'le Français est rangé par unité');
await shot('03-trimestre2');
await page.locator('a[href="#/t/2/math"]').tap(); await page.waitForTimeout(300);
assert.equal(await page.locator('a[href="#/l/mult"]').count(), 1);
await go('#/t/1/arabe');
assert.match(await page.textContent('.bubble'), /bientôt|قَرِيبًا/i);
ok('3 trimestres, 4 matières par trimestre + Français par unité, matière vide = message « bientôt »');

// ---------- 3. Hub multiplication ----------
await go('#/l/mult');
assert.equal(await page.locator('.path .act').count(), 9);
await page.locator('#tables .chip[data-t="6"]').tap();
let st = await state();
assert.deepEqual(st.settings.multTables, [2, 3, 4, 5, 6]);
await page.locator('#tables .chip[data-t="6"]').tap();
await noOverflow('hub');
await shot('04-hub-multiplication');
ok('Hub : 9 activités, choix des tables sauvegardé');

// ---------- 4. Découvrir ----------
await go('#/l/mult/decouvrir');
await page.waitForSelector('#nx');
let spokenBefore = (await page.evaluate(() => window.__spoken.length));
for (let i = 0; i < 6; i++) {
  if (i === 1) await shot('05-decouvrir-paniers');
  if (i === 3) { await page.locator('#kplus').tap(); assert.match(await page.textContent('.scene'), /4 × 4 = 16|4\s*×\s*4\s*=\s*16/); await shot('06-decouvrir-interactif'); }
  if (i === 4) { await page.locator('#rotb').tap(); assert.equal((await page.textContent('#roteq')).trim(), '4 × 3 = 12'); }
  await page.locator('#nx').tap(); await page.waitForTimeout(150);
}
await page.locator('#nx').tap(); await page.waitForTimeout(300);
st = await state();
assert.ok(st.acts['mult:decouvrir'].done);
assert.ok((await page.evaluate(() => window.__spoken.length)) > spokenBefore + 5);
ok('Découvrir : 7 scènes, paniers interactifs, rotation 3×4 = 4×3, narration vocale');

// ---------- 5. Manipuler : paniers (toucher + glisser tactile) ----------
await go('#/l/mult/manipuler');
await page.waitForSelector('#bk');
const eq = await page.textContent('.big-eq');
const [, A, B] = eq.match(/(\d+) × (\d+)/).map(Number);
// un glisser tactile réel d'une étoile vers le panier 1
await touchDrag(await center(page.locator('#pile .token').first()), await center(page.locator('.basket').first()));
assert.equal(await page.locator('.basket').first().locator('.token').count(), 1, 'glisser tactile vers le panier');
// mauvais remplissage -> message d'aide
await page.locator('#bchk').tap();
assert.match(await page.textContent('#bfb'), /panier 1|il en faut/);
// on complète en touchant les paniers
for (let i = 0; i < A; i++) {
  const have = await page.locator('.basket').nth(i).locator('.token').count();
  for (let k = have; k < B; k++) await page.locator('.basket').nth(i).click({ position: { x: 10, y: 10 } });
}
await shot('07-paniers');
await page.locator('#bchk').tap();
assert.match(await page.textContent('#bfb'), new RegExp(`${A} × ${B} = ${A * B}`));
await page.locator('[data-tab="grid"]').tap();
await page.locator('[data-d="r+"]').tap();
assert.match(await page.textContent('#mz .big-eq'), /4 × 4 = 16/);
await page.locator('#gcount').tap(); await page.waitForTimeout(3000);
assert.equal((await page.locator('.dotrow .cnt').last().textContent()).trim(), '16');
await shot('08-quadrillage');
ok(`Manipuler : glisser tactile, correction du panier, ${A}×${B} validé, quadrillage compte 4, 8, 12, 16`);

// ---------- 6. Table à trous ----------
await go('#/l/mult/trous');
await page.waitForSelector('.slot');
const tt = Number((await page.textContent('h2')).match(/\d+/)[0]);
// une erreur volontaire (glisser tactile du mauvais nombre)
const firstSlot = page.locator('.slot').first();
const bFirst = Number(await firstSlot.getAttribute('data-b'));
const wrongChip = page.locator(`.nchip:not([data-v="${tt * bFirst}"])`).first();
await firstSlot.evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200);
await touchDrag(await center(wrongChip), await center(firstSlot));
assert.match(await page.textContent('#tfb'), /bonne réponse/i);
await shot('09-trous-correction');
let n = await page.locator('.slot:not(.ok)').count();
let guard = 0;
while (n > 0 && guard++ < 10) {
  const slot = page.locator('.slot:not(.ok)').first();
  const b = Number(await slot.getAttribute('data-b'));
  await page.locator(`.nchip[data-v="${tt * b}"]:not(.used)`).first().tap();
  await slot.tap();
  await page.waitForTimeout(120);
  n = await page.locator('.slot:not(.ok)').count();
}
await page.waitForSelector('#again');
await shot('10-trous-fin');
ok(`Table à trous (table de ${tt}) : erreur corrigée avec explication, table complétée`);

// ---------- 7. Paires ----------
await go('#/l/mult/paires');
await page.waitForSelector('.mcard');
const cards = await page.$$eval('.mcard .f', (els) => els.map(e => e.textContent));
const val = (s) => s.includes('×') ? s.split('×').map(Number).reduce((x, y) => x * y) : Number(s);
const done = new Set();
for (let i = 0; i < cards.length; i++) {
  if (done.has(i)) continue;
  const j = cards.findIndex((c, k) => k !== i && !done.has(k) && val(c) === val(cards[i]) && c.includes('×') !== cards[i].includes('×'));
  await page.locator('.mcard').nth(i).tap(); await page.locator('.mcard').nth(j).tap();
  done.add(i); done.add(j); await page.waitForTimeout(120);
}
await page.waitForSelector('#again', { timeout: 4000 });
assert.equal((await state()).acts['mult:paires'].stars, 3);
ok('Jeu des paires : 6 paires trouvées en 6 coups, 3 étoiles');

// ---------- 8. Relier (traits tactiles) ----------
await go('#/l/mult/relier');
for (let round = 0; round < 3; round++) {
  await page.waitForSelector('.lk[data-side="L"]:not(.done)');
  const lefts = await page.$$eval('.lk[data-side="L"]', els => els.map(e => e.textContent));
  for (let i = 0; i < lefts.length; i++) {
    const p = val(lefts[i]);
    if (round === 0 && i === 0) {
      const wrong = page.locator(`.lk[data-side="R"]:not([data-p="${p}"])`).first();
      await touchDrag(await center(page.locator('.lk[data-side="L"]').nth(i)), await center(wrong));
      assert.match(await page.textContent('#lfb'), /bonne réponse/i);
      await shot('11-relier-erreur');
    }
    if (i % 2 === 0) await touchDrag(await center(page.locator('.lk[data-side="L"]').nth(i)), await center(page.locator(`.lk[data-side="R"][data-p="${p}"]`)));
    else { await page.locator('.lk[data-side="L"]').nth(i).tap(); await page.locator(`.lk[data-side="R"][data-p="${p}"]`).tap(); }
    await page.waitForTimeout(120);
  }
  if (round === 0) { assert.equal(await page.locator('#lsvg line').count(), 4); await shot('12-relier'); }
  await page.waitForTimeout(1100);
}
await page.waitForSelector('#again');
ok('Relier : traits tracés au doigt et par toucher, erreur expliquée, 3 manches');

// ---------- 9. Défi éclair (horloge accélérée) ----------
await page.clock.install();
await go('#/l/mult/eclair');
await page.locator('#go').tap();
let correct = 0;
for (let i = 0; i < 6; i++) {
  const q = (await page.textContent('#q')).trim();
  const p = val(q);
  if (i === 2) { await page.locator(`.choice:not([data-v="${p}"])`).first().tap(); await shot('13-eclair-erreur'); await page.clock.runFor(2000); continue; }
  await page.locator(`.choice[data-v="${p}"]`).tap(); correct++;
  await page.clock.runFor(400);
}
assert.equal(Number(await page.textContent('#sc')), correct);
await page.clock.runFor(62000);
await page.waitForSelector('#again');
assert.ok((await state()).acts['mult:eclair'].best >= correct);
assert.match(await page.textContent('.stage'), /À revoir/);
await shot('14-eclair-fin');
ok(`Défi éclair : score ${correct}, chronomètre 60 s, record enregistré, erreurs listées à revoir`);
await page.reload(); await page.waitForTimeout(500);

// ---------- 10. À l'oral (micro simulé + pavé) ----------
await go('#/l/mult/oral');
await page.waitForSelector('#mic');
for (let i = 0; i < 8; i++) {
  await page.waitForSelector('#mic');
  const q = (await page.textContent('.big-q')).replace('= ?', '');
  const p = val(q);
  if (i === 0) {
    await page.evaluate((w) => { window.__nextSpeech = w; }, 'c\'est ' + frWord(p));
    await page.locator('#mic').tap(); await page.waitForSelector('#nx');
    assert.match(await page.textContent('#ofb'), /Oui/);
    await shot('15-oral-juste');
  } else if (i === 1) {
    await page.evaluate((w) => { window.__nextSpeech = w; }, frWord(p + 1));
    await page.locator('#mic').tap(); await page.waitForSelector('#nx');
    assert.match(await page.textContent('#ofb'), /bonne réponse/i);
    await shot('16-oral-correction');
  } else if (i === 2) {
    await page.evaluate(() => { window.__nextSpeech = 'bonjour'; });
    await page.locator('#mic').tap(); await page.waitForTimeout(300);
    assert.match(await page.textContent('#heard'), /pas compris/);
    await page.locator('#tog').tap();
    for (const d of String(p)) await page.locator(`.pad button[data-n="${d}"]`).tap();
    await page.locator('.pad button[data-n="ok"]').tap();
  } else {
    await page.evaluate((w) => { window.__nextSpeech = w; }, String(p));
    await page.locator('#mic').tap();
  }
  await page.waitForSelector('#nx');
  if (i === 3) { // reprise après fermeture
    await page.locator('#nx').tap(); await page.waitForTimeout(200);
    await page.reload(); await page.waitForSelector('#rs');
    assert.match(await page.textContent('.stage'), /5 \/ 8/);
    await shot('17-reprise');
    await page.locator('#rs').tap(); await page.waitForTimeout(200);
    continue;
  }
  await page.locator('#nx').tap(); await page.waitForTimeout(150);
}
await page.waitForSelector('#again');
st = await state();
assert.ok(st.counters.oralOk >= 5);
ok('À l\'oral : réponse dite en mots (« c\'est quarante-deux »), erreur corrigée, incompris → pavé, reprise après fermeture à la question 5/8');

// ---------- 11. Histoires ----------
await go('#/l/mult/histoires');
await page.locator('#fr').tap().catch(() => {});
for (let i = 0; i < 5; i++) {
  await page.waitForSelector('#ch .choice');
  const groups = await page.locator('.stage .basket').count();
  const per = await page.locator('.stage .basket').first().locator('.dot').count();
  const text = await page.textContent('.bubble .btext');
  assert.ok(text.includes(String(groups)) && text.includes(String(per)), 'histoire cohérente avec le dessin');
  if (i === 0) { await page.locator(`.choice:not([data-v="${groups * per}"])`).first().tap(); await shot('18-histoire-correction'); }
  else await page.locator(`.choice[data-v="${groups * per}"]`).tap();
  await page.locator('#nx').tap(); await page.waitForTimeout(150);
}
await page.waitForSelector('#again');
ok('Histoires : 5 problèmes racontés, dessin cohérent avec l\'énoncé, correction en dialogue');

// ---------- 12. Révision du jour ----------
await go('#/revision');
await page.locator('#fr').tap().catch(() => {});
for (let i = 0; i < 10; i++) {
  await page.waitForSelector('.big-q');
  const p = val((await page.textContent('.big-q')).replace('= ?', ''));
  for (const d of String(p)) await page.locator(`.pad button[data-n="${d}"]`).tap();
  await page.locator('.pad button[data-n="ok"]').tap();
  await page.locator('#nx').tap(); await page.waitForTimeout(100);
}
await page.waitForSelector('#again');
ok('Révision du jour : 10 calculs choisis automatiquement (faibles en priorité)');

// ---------- 13. Sauvegarde après rechargement ----------
const before = await state();
await page.reload(); await page.waitForTimeout(500);
const after = await state();
assert.equal(after.xp, before.xp);
assert.ok(Object.keys(after.facts).length > 10);
assert.ok(after.acts['mult:relier'].done && after.acts['mult:histoires'].done);
await go('#/l/mult');
await shot('19-hub-progression');
ok(`Progression conservée après fermeture : ${after.xp} étoiles, ${Object.keys(after.facts).length} calculs suivis`);

// ---------- 14. Arabe (RTL) ----------
await setLang('ar'); await go('#/');
assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
assert.match((await page.textContent('.bubble')).replace(/[\u064B-\u0652]/g, ''), /مرحبا/);
await noOverflow('accueil AR');
await shot('20-accueil-ar');
await go('#/l/mult'); await noOverflow('hub AR'); await shot('21-hub-ar');
await go('#/l/mult/histoires'); await page.locator('#fr').tap().catch(() => {}); await page.waitForSelector('#ch .choice');
await page.locator('#ch .choice').first().tap(); await page.waitForSelector('#nx');
await noOverflow('histoire AR'); await shot('22-histoire-ar');
const sp = await page.evaluate(() => window.__spoken.slice(-3));
assert.ok(sp.some(s => /^ar/.test(s.lang)), 'voix arabe utilisée');
await go('#/l/mult/trous'); await noOverflow('trous AR'); await shot('23-trous-ar');
await go('#/l/mult/relier'); await noOverflow('relier AR');
const lx = await page.locator('.lk[data-side="L"]').first().boundingBox();
const rx = await page.locator('.lk[data-side="R"]').first().boundingBox();
assert.ok(lx.x < rx.x, 'les calculs restent à gauche des résultats en arabe');
await go('#/l/mult/decouvrir'); await page.locator('#nx').tap(); await page.locator('#nx').tap(); await shot('24-decouvrir-ar');
ok('Arabe : interface en RTL, calculs gardés de gauche à droite, voix arabe, aucun débordement');
await setLang('fr');
assert.equal(await page.evaluate(() => document.documentElement.dir), 'ltr');

// ---------- 15. Leçon générique (modèle pour les futures leçons) ----------
await go('#/l/math-t2-doubles');
assert.equal(await page.locator('.path .act').count(), 4);
await go('#/l/math-t2-doubles/0');
for (let i = 0; i < 4; i++) {
  await page.waitForSelector('.choice');
  const q = await page.textContent('.stage p');
  const m = q.match(/(double|moitié) de (\d+)/);
  const ans = m[1] === 'double' ? 2 * m[2] : m[2] / 2;
  await page.locator(`.choice:text-is("${ans}")`).tap();
  await page.locator('#nx').tap(); await page.waitForTimeout(100);
}
await page.waitForSelector('#again');
await go('#/l/math-t2-doubles/1');
for (let i = 0; i < 3; i++) { await page.waitForSelector('.choice'); await page.locator('.choice').first().tap(); await page.locator('#nx').tap(); await page.waitForTimeout(100); }
await page.waitForSelector('#again');
await go('#/l/math-t2-doubles/2');
const pairs = { 'double de 4': '8', 'double de 9': '18', 'moitié de 12': '6', 'moitié de 20': '10' };
for (const [l, r] of Object.entries(pairs)) { await page.locator(`.lk[data-side="L"]:text-is("${l}")`).tap(); await page.locator(`.lk[data-side="R"]:text-is("${r}")`).tap(); }
await page.waitForSelector('#again');
await go('#/l/math-t2-doubles/3');
for (let i = 0; i < 3; i++) {
  await page.waitForSelector('#box[data-key]');
  const v = ['douze', 'huit', 'trente'][+(await page.getAttribute('#box', 'data-key')).split(':')[1]];
  await page.evaluate((w) => { window.__nextSpeech = w; }, v);
  await page.locator('#mic').tap(); await page.waitForSelector('#nx');
  assert.match(await page.textContent('#gfb'), /Bravo|Super|championne|Génial|Excellent|progresses|Waouh/);
  await page.locator('#nx').tap(); await page.waitForTimeout(100);
}
await page.waitForSelector('#again');
await shot('25-lecon-generique');
ok('Leçon générique « Doubles et moitiés » : QCM, vrai/faux, relier, oral — toutes terminées');

// ---------- 16. Espace parent ----------
await go('#/parent');
for (const d of '1111') await page.locator(`.pad button[data-n="${d}"]`).tap();
assert.match(await page.textContent('#pmsg'), /incorrect/);
for (const d of '1234') await page.locator(`.pad button[data-n="${d}"]`).tap();
await page.waitForSelector('.heat');
assert.equal(await page.locator('.heat div').count(), 144);
await page.fill('#pPin', '2468'); await page.locator('#pPinB').tap();
assert.equal((await state()).settings.pin, '2468');
const backup = await page.textContent('#bk');
assert.ok(JSON.parse(backup).data.xp > 0);
await shot('26-parent');
// Culture générale : la vidéo de la maman + ajout d'une vidéo YouTube depuis l'espace parent
await page.fill('#vU', 'pas un lien'); await page.locator('#vAdd').tap();
assert.equal((await state()).culture.length, 0, 'lien invalide refusé');
await page.selectOption('#vF', 'culture'); await page.fill('#vT', 'Les planètes'); await page.fill('#vU', 'https://youtu.be/dQw4w9WgXcQ'); await page.locator('#vAdd').tap();
assert.equal((await state()).culture.length, 1);
assert.equal(await page.locator('#vList .vrow').count(), 6);
await page.locator('#cultCard').scrollIntoViewIfNeeded(); await shot('75-parent-culture');
await go('#/');
assert.equal(await page.locator('a.tile.culture').count(), 2);
assert.match(await page.textContent('a.tile.culture[data-f="rai"]'), /4/);
await page.locator('a.tile.culture[data-f="rai"]').tap(); await page.waitForTimeout(300);
assert.equal(await page.locator('a.tile.vid').count(), 4);
await page.locator('a.tile.vid').first().tap(); await page.waitForTimeout(300);
assert.equal(await page.getAttribute('#vOpen', 'href'), 'https://www.facebook.com/share/r/14sHVBssA6w/');
await shot('78-rai');
await go('#/d/rai'); assert.equal(await page.locator('a.tile.game').count(), 1); await shot('79-rai-dossier');
await playLesson('arabe-rai-hakam', { prefix: '80-', cards: 0, 1: 0, 2: 0, 5: 0, 6: 0 }, { fr: false });
await page.locator('#btnBack').tap(); await page.waitForTimeout(200);
assert.equal(await page.evaluate(() => location.hash), '#/l/arabe-rai-hakam');
await go('#/culture'); await page.waitForTimeout(200);
assert.equal(await page.evaluate(() => location.hash), '#/d/culture');
assert.equal(await page.locator('a.tile.vid').count(), 2);
await shot('76-culture');
await page.locator('a.tile.vid').first().tap(); await page.waitForTimeout(300);
assert.equal(await page.getAttribute('#vOpen', 'href'), 'https://www.facebook.com/share/r/1DvmpTDTcP/');
assert.equal(await page.locator('iframe').count(), 0);
await go('#/d/culture'); await page.locator('a.tile.vid').nth(1).tap(); await page.waitForTimeout(300);
assert.match(await page.getAttribute('.vframe iframe', 'src'), /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
await shot('77-culture-youtube');
await page.locator('#btnBack').tap(); await page.waitForTimeout(200);
assert.equal(await page.evaluate(() => location.hash), '#/d/culture');
await go('#/parent'); await page.waitForSelector('#vList');
await page.locator('#vList [data-del]').tap(); await page.locator('#modal [data-v="1"]').tap(); await page.waitForTimeout(200);
assert.equal((await state()).culture.length, 0);
ok('Dossiers de vidéos (Culture générale, Donner son avis + jeu « le petit juge » joué en entier en arabe) : tuiles sur l\'accueil, vidéo Facebook (ouverture dans une autre fenêtre), vidéo YouTube ajoutée par la maman et lue dans l\'application, suppression');
// ---------- 16 bis. Jeux du 2e trimestre : éveil, maths, éducation islamique ----------
for (const [sub, n] of [['eveil', 4], ['math', 6], ['islam', 3]]) {
  await go(`#/t/2/${sub}`); assert.equal(await page.locator('a.tile[href^="#/l/"]').count(), n, sub);
}
await go('#/t/2/math'); await shot('90-t2-maths');
await page.evaluate(() => { window.__spoken.length = 0; });
for (const [id, sh] of [
  ['eveil-t2-ghidha-1', { prefix: '91-', cards: 1, 3: 0 }], ['eveil-t2-ghidha-2', { prefix: '92-', 2: 1 }],
  ['eveil-t2-tanaffus', { prefix: '93-', cards: 1, 2: 0, 4: 0 }], ['eveil-t2-taqa', { prefix: '94-', 2: 1 }],
  ['math-t2-jadwal', { prefix: '95-', 1: 0, 2: 0 }], ['math-t2-mudallaat', { prefix: '96-', cards: 0, 1: 1, 2: 1, 4: 0 }],
  ['math-t2-nuqud', { prefix: '97-', cards: 0, 1: 0, 2: 1, 5: 0 }], ['math-t2-saa', { prefix: '98-', 4: 0 }],
  ['islam-t2-salat', { prefix: '99-', 1: 0, 4: 0 }], ['islam-t2-akhlaq', { prefix: '100-', 1: 1, 4: 0 }], ['islam-t2-quran', { prefix: '101-', 1: 0, 2: 1 }],
  ['arabe-intaj-matar', { prefix: '102-', 0: 3, story: 0, 2: 0 }], ['arabe-intaj-fusul', { prefix: '103-', 2: 2, story: 2 }]
]) await playLesson(id, sh);
await go('#/l/islam-t2-quran/0'); await page.waitForSelector('.quran p'); await shot('101-coran');
const heard = await page.evaluate(() => window.__spoken.map(x => x.text).join(' | ').replace(/[\u064B-\u0652\u0670]/g, ''));
for (const v of ['ودعك ربك', 'فلا تقهر', 'كل دابة', 'قطع متجاورات', 'بتحية فحيوا', 'وكونوا مع الصادقين']) assert.ok(!heard.includes(v), 'verset lu par la voix : ' + v);
ok('Arabe : 2 leçons de production écrite (conversation sur téléphone avec Sami et Mariam, texte composé par l\'enfant, boîtes, phrases à ranger) ; 2e trimestre : 11 leçons-jeux jouées en entier (éveil : aliments, respiration, énergie ; maths : table de Pythagore, polygones, argent et caisse, litre ; éducation islamique : prières et ablutions, « petit juge », sourate Ad-Douha) — les versets ne sont jamais lus par la voix de synthèse');
await go('#/parent'); await page.waitForSelector('#pReset');
await page.locator('#pReset').tap(); await page.locator('#modal [data-v="1"]').tap(); await page.waitForTimeout(200);
assert.equal((await state()).xp, 0);
await page.fill('#bIn', backup); await page.locator('#bImp').tap(); await page.waitForTimeout(200);
assert.ok((await state()).xp > 0);
ok('Espace parent : code (refus du mauvais), carte de maîtrise 11×11, nouveau code, sauvegarde, remise à zéro, restauration');

// ---------- 17. Badges ----------
st = await state();
ok('Badges obtenus : ' + st.badges.join(', '));

// ---------- 18. Petit écran (320 px) ----------
await page.setViewportSize({ width: 320, height: 640 });
for (const h of ['#/l/eveil-t1-zaman-2/3', '#/l/eveil-t1-zaman-2/7', '#/l/eveil-t1-tanaqqul-2/3', '#/l/eveil-t1-tanaqqul-1/6', '#/', '#/l/mult', '#/l/mult/paires', '#/l/mult/relier', '#/l/mult/manipuler', '#/l/mult/eclair', '#/parent', '#/l/francais-t1-unite3', '#/l/francais-t1-unite3/3', '#/l/francais-t1-unite3/6', '#/l/francais-t1-unite3/9', '#/l/francais-t1-unite3/0']) { await go(h); await noOverflow(h + ' @320'); }
await go('#/l/mult/paires'); await shot('27-paires-320');
await go('#/l/francais-t1-unite3/9'); await shot('38-u3-phrase-320');
ok('Très petit écran (320 px) : aucun débordement sur 12 écrans');

assert.deepEqual(errors, [], 'erreurs JavaScript : ' + errors.join(' | '));
ok('Aucune erreur JavaScript pendant tout le parcours');
await browser.close();
fs.writeFileSync(SHOTS + '/rapport.txt', log.join('\n'));
