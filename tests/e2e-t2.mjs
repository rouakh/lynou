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
const normT = (x) => x.toLowerCase().replace(/[\u064B-\u0652]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\u0621-\u064A ]/g, ' ').replace(/\s+/g, ' ').trim();
const ENC = /Bravo|Super|championne|Génial|Excellent|progresses|Waouh/, KO = /grave|Essaie|ensemble/;
function perms(a) { if (a.length <= 1) return [a]; return a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); }
const orderOf = (it) => perms(it.words.map((w, k) => k)).find(p => normT(p.map(k => it.words[k]).join(' ')) === normT(it.answers[0]));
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
// ---------- 16 bis. Jeux du 2e trimestre : éveil, maths, éducation islamique ----------
for (const [sub, n] of (process.env.ONLY ? [] : [['eveil', 4], ['math', 6], ['islam', 3]])) {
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
].filter(([id]) => !process.env.ONLY || id === process.env.ONLY)) await playLesson(id, sh);
await go('#/l/islam-t2-quran/0'); await page.waitForSelector('.quran p'); await shot('101-coran');
if (!process.env.ONLY) { const heard = await page.evaluate(() => window.__spoken.map(x => x.text).join(' | ').replace(/[\u064B-\u0652\u0670]/g, ''));
for (const v of ['ودعك ربك', 'فلا تقهر', 'كل دابة', 'قطع متجاورات', 'بتحية فحيوا', 'وكونوا مع الصادقين']) assert.ok(!heard.includes(v), 'verset lu par la voix : ' + v); }
ok('Arabe : 2 leçons de production écrite (conversation sur téléphone avec Sami et Mariam, texte composé par l\'enfant, boîtes, phrases à ranger) ; 2e trimestre : 11 leçons-jeux jouées en entier (éveil : aliments, respiration, énergie ; maths : table de Pythagore, polygones, argent et caisse, litre ; éducation islamique : prières et ablutions, « petit juge », sourate Ad-Douha) — les versets ne sont jamais lus par la voix de synthèse');
assert.deepEqual(errors, [], 'erreurs JavaScript : ' + errors.join(' | '));
await browser.close();
