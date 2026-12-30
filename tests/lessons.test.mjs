// Vérifie toutes les leçons génériques : structure, réponses présentes, durées justes.
import assert from 'node:assert/strict';
import { LESSONS, UNITS, subjectById } from '../data/curriculum.js';
import { SCENES } from '../js/body.js';
import { addMinutes } from '../js/time.js';
const TYPES = ['histoire', 'cartes', 'touche', 'attrape', 'texte', 'qcm', 'vf', 'relier', 'paires', 'oral', 'ordre', 'tri', 'dakhil', 'horloge', 'trou', 'ecris', 'bulles', 'assiette', 'nombre', 'caisse', 'etapes', 'hiwar', 'mushkil', 'sudoku', 'manazil', 'asabi', 'tasrif', 'hamza', 'balalin', 'marsam', 'mashhad', 'hadhn', 'usra', 'mukhattat', 'rasm', 'wadiya'];
let n = 0;
for (const l of LESSONS.filter(l => l.kind === 'generic')) {
  assert.ok(l.id && l.trimester && l.subject && l.title, l.id);
  if (subjectById(l.subject)?.byUnit && l.group !== 'videos') assert.ok((UNITS[l.subject] || []).some(u => u.n === l.unit), `${l.id} : unité inconnue`);
  l.activities.forEach((a, i) => {
    const w = `${l.id} #${i} ${a.title}`;
    assert.ok(TYPES.includes(a.type), w);
    assert.ok(a.title, w);
    if (a.type === 'qcm') a.items.forEach(it => { const k = (c) => typeof c === 'object' ? c.label : String(c); assert.ok(it.choices.map(k).includes(k(it.answer)), `${w}: ${it.q}`); assert.equal(new Set(it.choices.map(k)).size, it.choices.length, `${w} doublon: ${it.q}`); });
    if (a.type === 'vf') a.items.forEach(it => assert.equal(typeof it.v, 'boolean', w));
    if (a.type === 'tri') a.items.forEach(it => assert.ok(Number.isInteger(it.bin) && it.bin >= 0 && it.bin < a.bins.length, `${w}: ${it.t}`));
    if (a.type === 'dakhil') a.items.forEach(it => assert.ok(typeof it.odd === 'number' || it.group.some(g => (g.t || g) === it.odd), `${w}: ${it.odd}`));
    if (a.type === 'relier') { const r = a.pairs.map(p => JSON.stringify(p[1])); assert.equal(new Set(r).size, r.length, `${w}: doublon à droite`); }
    if (a.type === 'horloge') a.items.forEach(it => assert.ok(['lire', 'regler', 'mots', 'numerique'].includes(it.mode) && it.h >= 0 && it.h < 24 && it.m % 5 === 0, w));
    if (a.type === 'ordre') a.items.forEach(it => assert.ok(it.answers.length && it.words.length, w));
    if (a.type === 'ordre') a.items.forEach(it => { const nz = (x) => x.toLowerCase().replace(/[.,!?;:]/g, '').split(/\s+/).filter(Boolean).sort().join(' '); assert.equal(nz(it.words.join(' ')), nz(it.answers[0]), `${w}: ${it.answers[0]}`); });
    if (a.type === 'attrape') a.items.forEach(it => assert.ok(it.choices.includes(it.answer) && new Set(it.choices).size === it.choices.length, `${w}: ${it.answer}`));
    if (a.type === 'trou') a.items.forEach(it => { assert.equal(it.text.split('___').length - 1, it.answers.length, `${w}: ${it.text}`); it.answers.forEach(x => assert.ok(it.choices.includes(x), `${w}: ${x}`)); });
    if (a.type === 'ecris') a.items.forEach(it => { assert.equal(it.parts.join(''), it.w, `${w}: ${it.w}`); it.parts.forEach((p, k) => assert.ok((it.given || []).includes(k) || (it.keys || a.keys).includes(p), `${w}: ${it.w}/${p}`)); });
    if (a.type === 'bulles') a.items.forEach(it => assert.ok(it.choices.includes(it.answer) && new Set(it.choices).size === it.choices.length, `${w}: ${it.answer}`));
    if (a.type === 'assiette') a.items.forEach(it => it.want.forEach(k => assert.ok(a.foods.some(f => f.k === k), `${w}: ${k}`)));
    if (a.type === 'nombre') a.items.forEach(it => assert.ok(Number.isInteger(it.answer) && it.answer >= 0 && String(it.answer).length <= 6 && it.q, `${w}: ${it.q}`));
    if (a.type === 'caisse') a.items.forEach(it => assert.ok(Number.isInteger(it.price) && it.price > 0 && it.price % 10 === 0, `${w}: ${it.price}`));
    if (a.type === 'etapes') a.items.forEach(it => assert.ok(it.steps.length >= 2 && new Set(it.steps).size === it.steps.length, `${w}: ${it.q}`));
    if (a.quran && a.items) a.items.forEach(it => assert.ok(it.explain, `${w}: explication obligatoire (pas de voix sur les versets)`));
    if (a.type === 'texte' && a.quran) assert.ok(a.text.trim(), w);
    if (a.type === 'hiwar') { assert.ok(a.steps.length >= 3, w); a.steps.forEach((st, k) => { if (st.m == null) { assert.ok(st.choices && st.choices.length >= 2 && new Set(st.choices).size === st.choices.length, `${w} étape ${k}`); if (st.answer != null) assert.ok(st.choices.includes(st.answer), `${w} étape ${k}: ${st.answer}`); if (st.answer == null) assert.ok(st.keep, `${w} étape ${k} : choix libre gardé dans le texte`); } }); }
    if (a.type === 'touche') a.items.forEach(it => assert.ok(SCENES[a.scene || 'corps'].parts[it.p], `${w}: ${it.p}`));
    if (a.type === 'cartes') a.items.forEach(it => assert.ok(it.t && (it.img || SCENES.toilette.parts[it.part]), `${w}: ${it.t}`));
    if (a.type === 'histoire') { assert.ok(a.pages.length >= 2, w); a.pages.forEach((p, k) => assert.ok(p.text && p.text.trim(), `${w} page ${k + 1}`)); }
    if (a.type === 'wadiya') a.items.forEach(it => {
      it.bars.forEach(b => assert.equal(b.parts.reduce((s, x) => s + x.v, 0), b.v, `${w}: ${b.t}`));
      const known = new Set(it.bars.flatMap(b => [b, ...b.parts]).filter(x => x.on));
      it.steps.forEach(s => { const list = s.ops || s.choices; assert.equal(new Set(list).size, list.length, s.q); (s.show || []).forEach(k => { const [b, x] = k.split('.'); const c = x === 'w' ? it.bars[b] : it.bars[b].parts[x]; assert.ok(!c.on, `${s.q} déjà connu`); assert.equal(c.v, s.n ?? Number(s.choices[0]), `${w}: ${s.q}`); known.add(c); }); });
      it.bars.forEach(b => [b, ...b.parts].forEach(x => assert.ok(known.has(x), `${w}: « ${x.t} » jamais rempli`)));
    });
    if (a.type === 'rasm') a.items.forEach(it => { const vs = [it.whole, ...it.parts].map(x => x.v ?? it.n); assert.equal(vs[0], vs.slice(1).reduce((s, v) => s + v, 0), `${w}: ${it.text}`); });
    if (a.type === 'mukhattat') a.items.forEach(it => { assert.equal(it.segs.reduce((s, x) => s + x.v, 0), it.have, w); it.steps.forEach(st => assert.ok(st.n != null ? st.n > 0 : st.choices.includes(st.answer) && new Set(st.choices).size === st.choices.length, `${w}: ${st.q}`)); });
    if (a.type === 'hadhn') a.items.forEach(it => assert.ok(it.days > 0 && it.days <= 28 && it.explain.includes(String(it.days)), w));
    if (a.type === 'usra') a.items.forEach(it => assert.equal(new Set([it.m, it.f, it.y, ...(it.extra || [])]).size, 3 + (it.extra || []).length, w));
    if (a.type === 'mushkil') a.items.forEach(it => it.steps.forEach(st => assert.ok(st.choices.map(String).includes(String(st.answer)), `${w}: ${st.q}`)));
    n++;
  });
}
// durées de la leçon « الساعة » : on recalcule chaque réponse
const z = LESSONS.find(l => l.id === 'eveil-t1-zaman-2');
const durees = z.activities.find(a => a.type === 'horloge' && a.items[0].q).items;
const check = [[9, 30, 120], [15, 40, 30], [19, 45, 15], [8, 15, 120], [13, 30, 30], [18, 15, 45], [10, 25, 20], [10, 20, 40]];
durees.forEach((it, i) => { const [h, m, d] = check[i]; assert.deepEqual(addMinutes(h, m, d), { h: it.h, m: it.m }, it.q); });
console.log(`OK — ${n} activités vérifiées dans ${LESSONS.filter(l => l.kind === 'generic').length} leçons`);
