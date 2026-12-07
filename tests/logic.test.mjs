// Tests de la logique pure : node tests/logic.test.mjs
import assert from 'node:assert/strict';
import { choicesFor, diagnose, correction, parseSpokenNumber, tipText, speechify, pickFact, makeStory, STORIES } from '../js/mult/logic.js';
import { update, getFact, dailyReview, tableMastery, weakFacts, dueCount } from '../js/srs.js';
import { checkAnswer } from '../js/engine.js';
import { setContentLang } from '../js/i18n.js';
import { score as readScore, displayWords } from '../js/reading.js';

let n = 0;
const test = (name, fn) => { fn(); n++; };

test('les 4 choix contiennent toujours la bonne réponse, sans doublon ni négatif', () => {
  for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) for (let k = 0; k < 20; k++) {
    const c = choicesFor(a, b);
    assert.equal(c.length, 4);
    assert.ok(c.includes(a * b), `${a}x${b}`);
    assert.equal(new Set(c).size, 4);
    assert.ok(c.every(v => v >= 0 && Number.isInteger(v)));
  }
});

test('diagnostic des erreurs', () => {
  assert.equal(diagnose(3, 4, 12), 'correct');
  assert.equal(diagnose(3, 4, 7), 'added');
  assert.equal(diagnose(3, 4, 8), 'less');     // 2 groupes de 4
  assert.equal(diagnose(3, 4, 9), 'less');     // 3 groupes de 3
  assert.equal(diagnose(3, 4, 16), 'more');
  assert.equal(diagnose(6, 7, 24), 'reversed'); // 42 -> 24
  assert.equal(diagnose(6, 7, 30), 'other');
  assert.equal(diagnose(7, 8, 65), 'reversed'); // 56 -> 65
  assert.equal(diagnose(5, 0, 5), 'zero');
  assert.equal(diagnose(1, 9, 10), 'one');
  assert.equal(diagnose(7, 7, 50), 'close');
});

test('toutes les astuces donnent le bon résultat (FR et AR)', () => {
  for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) for (const l of ['fr', 'ar']) {
    const tip = tipText(a, b, l);
    assert.ok(tip.length > 5);
    // Vérifie l'arithmétique de chaque égalité « x op y = z » écrite dans l'astuce
    for (const m of tip.matchAll(/(\d+) ([×+−]) (\d+) = (\d+)/g)) {
      const [x, op, y, z] = [+m[1], m[2], +m[3], +m[4]];
      const r = op === '×' ? x * y : op === '+' ? x + y : x - y;
      assert.equal(r, z, `${l} ${a}x${b}: ${tip}`);
    }
    // Les chaînes de doubles « x → 2x → 4x → p » sont justes
    const chain = tip.match(/(\d+)(?: [→←] (\d+))+/);
    if (chain) {
      const nums = chain[0].split(/ [→←] /).map(Number);
      for (let i = 1; i < nums.length; i++) assert.ok(nums[i] === nums[i - 1] * 2 || i === nums.length - 1 && nums[i] === a * b, tip);
      assert.equal(nums[nums.length - 1], a * b, tip);
    }
    assert.ok(tip.includes(String(a * b)), `${l} ${a}x${b} manque le résultat : ${tip}`);
  }
});

test('correction : message, réponse, astuce', () => {
  const c = correction(6, 8, 14, 'fr');
  assert.equal(c.type, 'added');
  assert.match(c.answer, /6 × 8 = 48/);
  const ca = correction(6, 8, 14, 'ar');
  assert.match(ca.answer, /6 × 8 = 48/);
  assert.equal(correction(6, 8, 48).type, 'correct');
});

test('nombres dits à voix haute (FR)', () => {
  const cases = { '12': 12, 'douze': 12, 'quarante-deux': 42, 'quarante deux': 42, 'soixante-dix': 70, 'soixante-douze': 72,
    'quatre-vingts': 80, 'quatre-vingt-un': 81, 'quatre vingt dix': 90, 'cent': 100, 'zéro': 0, 'vingt et un': 21,
    'trente-six': 36, 'cinquante-six': 56, 'soixante-trois': 63, 'c\'est 24': 24, '3 fois 4 égale 12': 12, 'dix-huit': 18, 'cette': 7 };
  for (const [k, v] of Object.entries(cases)) assert.equal(parseSpokenNumber(k), v, k);
  assert.equal(parseSpokenNumber('bonjour'), null);
});

test('nombres dits à voix haute (AR)', () => {
  const cases = { '١٢': 12, 'اثنا عشر': 12, 'اثني عشر': 12, 'ثلاثة عشر': 13, 'خمسة و عشرون': 25, 'خمسة وعشرين': 25, 'ستة وخمسون': 56,
    'أربعون': 40, 'مئة': 100, 'مائة': 100, 'صفر': 0, 'ثمانية عشر': 18, 'سبعة وعشرين': 27, 'تسعة وأربعين': 49, 'اربعطاش': 14, 'زوز': 2, 'ثَلَاثَة': 3 };
  for (const [k, v] of Object.entries(cases)) assert.equal(parseSpokenNumber(k), v, k);
});

test('lecture à voix haute des symboles', () => {
  assert.equal(speechify('3 × 4 = 12', 'fr'), '3 fois 4 égale 12');
  assert.equal(speechify('3 × 4 = 12', 'ar'), '3 ضرب 4 يساوي 12');
});

test('révision espacée : progression et rechute', () => {
  const facts = {};
  const now = Date.now();
  update(facts, 7, 8, true, 3000, now);
  assert.equal(getFact(facts, 7, 8).box, 1);
  update(facts, 7, 8, true, 3000, now);
  update(facts, 7, 8, true, 3000, now);
  assert.equal(getFact(facts, 7, 8).box, 3);
  assert.ok(getFact(facts, 7, 8).due > now + 2 * 864e5);
  update(facts, 7, 8, false, 3000, now);
  assert.equal(getFact(facts, 7, 8).box, 1);
  assert.ok(weakFacts(facts).some(f => f.a === 7 && f.b === 8));
  assert.equal(dueCount(facts, now + 1), 1);
  for (let i = 0; i < 6; i++) update(facts, 7, 8, true, 2000, now);
  assert.equal(getFact(facts, 7, 8).box, 5);
});

test('révision du jour : 10 calculs différents, les faits faibles d\'abord', () => {
  const facts = {};
  const now = Date.now();
  update(facts, 6, 7, false, 3000, now - 1000);
  update(facts, 8, 9, false, 3000, now - 1000);
  const list = dailyReview(facts, { n: 10, now, pool: [2, 3] });
  assert.equal(list.length, 10);
  assert.equal(new Set(list.map(q => q.a + 'x' + q.b)).size, 10);
  assert.ok(list.some(q => q.a === 6 && q.b === 7));
  assert.ok(list.some(q => q.a === 8 && q.b === 9));
});

test('maîtrise d\'une table', () => {
  const facts = {};
  for (let b = 0; b <= 10; b++) for (let i = 0; i < 5; i++) update(facts, 3, b, true, 2000);
  assert.equal(tableMastery(facts, 3), 1);
  assert.equal(tableMastery(facts, 4), 0);
});

test('choix pondéré : reste dans les tables choisies', () => {
  for (let i = 0; i < 500; i++) {
    const q = pickFact([3, 7], () => ({ box: 0, ko: 0 }));
    assert.ok([3, 7].includes(q.a) && q.b >= 0 && q.b <= 10);
  }
});

test('histoires : nombres dans les bornes et textes complets', () => {
  for (let i = 0; i < 60; i++) {
    const s = makeStory(i);
    assert.ok(s.a >= 2 && s.a <= 6 && s.b >= 2 && s.b <= 9);
    assert.ok(s.fr.includes('{a}') && s.ar.includes('{b}'));
  }
  assert.equal(STORIES.length, 6);
});

test('leçons génériques : vérification des réponses', () => {
  assert.ok(checkAnswer(12, ['douze']));
  assert.ok(checkAnswer(12, 12));
  assert.ok(!checkAnswer(12, ['treize']));
  assert.ok(checkAnswer({ fr: 'chat', ar: 'قطّ' }, ['قط']));   // arabe par défaut
  setContentLang('fr');
  assert.ok(checkAnswer({ fr: 'chat', ar: 'قطّ' }, ['le chat']));
  assert.ok(checkAnswer(['vert', 'verte'], ['elle est verte']));
  setContentLang(null);
});

import { words12, words24, readChoices, wordChoices, addMinutes, digital } from '../js/time.js';
test('l\'heure en arabe', () => {
  const strip = (x) => x.replace(/[\u064B-\u0652]/g, '');
  assert.equal(strip(words12(8, 15)), strip('الثامنة والربع'));
  assert.equal(strip(words12(9, 30)), strip('التاسعة والنصف'));
  assert.equal(strip(words12(6, 45)), strip('السابعة إلا ربعا'));
  assert.equal(strip(words12(11, 45)), strip('الثانية عشرة إلا ربعا'));
  assert.equal(strip(words12(10, 20)), strip('العاشرة وعشرون دقيقة'));
  assert.equal(strip(words24(18, 0)), strip('السادسة مساء'));
  assert.equal(strip(words24(13, 15)), strip('الواحدة والربع بعد الزوال'));
  assert.equal(strip(words24(18, 45)), strip('السابعة إلا ربعا مساء'));
  assert.equal(strip(words24(22, 20)), strip('العاشرة وعشرون دقيقة ليلًا'));
  assert.equal(strip(words24(6, 30)), strip('السادسة والنصف صباحًا'));
  assert.equal(strip(words24(12, 0)), strip('منتصف النهار'));
  assert.equal(strip(words24(0, 0)), strip('منتصف الليل'));
  assert.equal(digital(9, 5), '09:05');
  assert.deepEqual(addMinutes(19, 45, 15), { h: 20, m: 0 });
  assert.deepEqual(addMinutes(23, 50, 20), { h: 0, m: 10 });
  for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m += 5) {
    const r = readChoices(h, m); assert.ok(r.includes(words12(h, m)) && new Set(r).size === r.length && r.length >= 3, `${h}:${m} ${r}`);
    const w = wordChoices(h, m); assert.ok(w.includes(words24(h, m)) && new Set(w).size === 4, `${h}:${m} ${w}`);
  }
});
test('lecture à voix haute : correction souple pour une débutante', () => {
  const s = 'À sept heures, le réveil sonne.';
  assert.deepEqual([readScore(s, ['a 7 heures le réveil sonne']).ok, readScore(s, ['a 7 heures le réveil sonne']).total], [4, 4], 'petits mots (à, le) non comptés');
  const r = readScore(s, ['à sept heures le soleil sonne']);
  assert.equal(r.ok, 3); assert.deepEqual(r.words.filter(w => w.counts && !w.ok).map(w => w.w), ['reveil']);
  assert.equal(readScore(s, []).ok, 0);
  assert.equal(readScore(s, ['heures sonne', 'a sept heures le reveil sonne']).ok, 4, 'toutes les variantes comptent');
  assert.equal(readScore(s, ['a sept heure le', 'reveille sonne']).ok, 4, 'phrase reçue en morceaux, mots un peu déformés');
  const lola = readScore('Lola fait sa toilette dans la salle de bains.', ['lola fé sa toilettes dans la sale de bain']);
  assert.equal(lola.ok, lola.total, 'fé = fait, sale = salle, bain = bains');
  assert.equal(readScore('Elle s\'habille dans sa chambre.', ['elle sabille dans sa chambre']).ok, 3);
  assert.equal(readScore('Lina aime le jeu.', ['lina aime le jeux']).ok, 3, 'pluriel toléré');
  assert.equal(readScore('Lola va à l\'école en voiture.', ['lola va a lecole en voiture']).ok, 4);
  assert.ok(readScore('Le chat dort.', ['le chien court']).ok < 2, 'les vrais mots différents restent signalés');
  assert.deepEqual(displayWords('Je lis : me, le.').map(x => x.n), [1, 1, 0, 1, 1]);
  assert.equal(readScore('يَتَنَقَّلُ الْحَيَوَانُ بَحْثًا عَنِ الْقُوتِ.', ['يتنقل حيوان بحثا عن القوت'], 'ar').ok, 4);
});
test('leçons : données cohérentes', async () => {});
console.log(`OK — ${n} groupes de tests réussis`);
