// Les quatre jeux de chaque leçon : quiz à niveaux, glisser-déposer, chambre des énigmes, défi des équipes.
// Les questions viennent toutes des activités de la leçon : une nouvelle leçon a ses jeux sans rien ajouter.
import { S, save, addXp, recordActivity } from './store.js';
import { t, L, lang, pick } from './i18n.js';
import { esc, $, $$, eqs, starsHTML, confetti, sfx, keypad, dragDrop, sleep } from './ui.js';
import { heroHTML, bindHero, say, talk } from './characters.js';
import { shuffle, speechify, choicesFor } from './mult/logic.js';
import { clockSVG, digitalHTML, readChoices, wordChoices, words12, words24 } from './time.js';
import { toiletteIcon } from './body.js';
import { pic, isPic, checkSentence } from './engine.js';
import { update } from './srs.js';
import { animal } from './animals.js';
import { days } from './types-hayawan.js';

const G = {
  fr: {
    games: 'Les jeux de la leçon',
    gquiz: 'Quiz à niveaux', gquizS: '3 niveaux, 3 médailles',
    gdrag: 'Glisse et dépose', gdragS: 'Chaque carte à sa place',
    gescape: 'La chambre des énigmes', gescapeS: 'Trouve le code du trésor',
    gteam: 'Le défi des équipes', gteamS: 'De 2 à 4 équipes',
    l1: 'Bronze', l2: 'Argent', l3: 'Or',
    quizHi: 'Trois niveaux t\'attendent. Réponds avant la fin du temps !',
    quizRule: 'Plus tu réponds vite, plus tu gagnes de points.', quizPass: 'Il faut {p} bonnes réponses sur {n} pour gagner la médaille.',
    startLevel: 'Commencer', level: 'Niveau {n}', points: 'Points', timeUp: 'Le temps est fini !',
    medalWon: 'Médaille gagnée !', nextLevel: 'Niveau suivant', levelKo: 'Tu y es presque ! Essaie encore ce niveau.', retryLevel: 'Rejouer le niveau',
    quizEnd: 'Tu as gagné les trois médailles !', locked: 'Fermé',
    whichPic: 'Quelle image va avec « {w} » ?', whichGoes: 'Qu\'est-ce qui va avec « {w} » ?', whichWord: 'Quel mot va avec l\'image ?', whichBin: 'Où va cette carte ?',
    vf: 'Vrai ou faux ?', T: 'Vrai', F: 'Faux',
    dragMatch: 'Glisse chaque carte sur celle qui va avec.', dragSort: 'Glisse chaque carte dans la bonne boîte.', dragHoles: 'Glisse les mots dans les trous.', dragPhrase: 'Glisse les mots pour écrire la phrase.',
    dragTap: 'Tu peux aussi toucher la carte, puis sa place.', round: 'Manche {i} sur {n}', dragEnd: 'Toutes les cartes sont à leur place !', tries: 'Erreurs : {n}',
    escHi: 'La porte du trésor est fermée par {n} cadenas. Résous les énigmes pour l\'ouvrir !', escGo: 'J\'entre', lock: 'Cadenas {i} sur {n}',
    hint: 'Indice', startsWith: 'Commence par : {w}', lockOpen: 'Le cadenas s\'ouvre ! Retiens son chiffre.', lockKo: 'Le cadenas reste fermé. Une autre énigme !', opened: 'Continuer', tryOther: 'Autre énigme',
    finalQ: 'Regarde la couleur et la forme, puis écris le code dans cet ordre.', codeKo: 'Ce n\'est pas le bon ordre. Regarde bien les couleurs.', escEnd: 'La porte est ouverte, le trésor est à toi !', order: 'Remets dans l\'ordre.',
    teamHi: 'Combien d\'équipes jouent ?', teamNames: 'Le nom des équipes', tn: ['Les Rouges', 'Les Bleus', 'Les Verts', 'Les Violets'],
    teamPick: '{n}, choisissez une carte !', teamAns: '{n} : à vous de répondre !', steal: 'Raté ! {n} peut répondre pour {v} points.', teamOk: 'Bravo {n} ! +{v}', teamKo: 'Personne n\'a trouvé.',
    win: 'Gagnant : {n} !', tie: 'Égalité !', back: 'Retour aux cartes', results: 'Voir les résultats', newGame: 'Nouvelle partie', verse: 'Lis le verset et complète-le.', missing: 'Complète.',
    none: 'Il n\'y a pas assez de questions dans cette leçon pour ce jeu.'
  },
  ar: {
    games: 'أَلْعَابُ الدَّرْسِ',
    gquiz: 'مُسَابَقَةُ الْمُسْتَوَيَاتِ', gquizS: '3 مُسْتَوَيَاتٍ وَ3 مِيدَالِيَّاتٍ',
    gdrag: 'أَسْحَبُ وَأَضَعُ', gdragS: 'كُلُّ بِطَاقَةٍ فِي مَكَانِهَا',
    gescape: 'غُرْفَةُ الْأَلْغَازِ', gescapeS: 'اِبْحَثِي عَنْ رَمْزِ الْكَنْزِ',
    gteam: 'تَحَدِّي الْفِرَقِ', gteamS: 'مِنْ فَرِيقَيْنِ إِلَى أَرْبَعَةِ فِرَقٍ',
    l1: 'الْبُرُونْزُ', l2: 'الْفِضَّةُ', l3: 'الذَّهَبُ',
    quizHi: 'ثَلَاثَةُ مُسْتَوَيَاتٍ فِي انْتِظَارِكِ. أَجِيبِي قَبْلَ نِهَايَةِ الْوَقْتِ!',
    quizRule: 'كُلَّمَا أَجَبْتِ بِسُرْعَةٍ، رَبِحْتِ نِقَاطًا أَكْثَرَ.', quizPass: 'لِتَرْبَحِي الْمِيدَالِيَّةَ: {p} إِجَابَاتٍ صَحِيحَةٍ عَلَى الْأَقَلِّ مِنْ {n}.',
    startLevel: 'اِبْدَئِي', level: 'الْمُسْتَوَى {n}', points: 'النِّقَاطُ', timeUp: 'اِنْتَهَى الْوَقْتُ!',
    medalWon: 'رَبِحْتِ الْمِيدَالِيَّةَ!', nextLevel: 'الْمُسْتَوَى التَّالِي', levelKo: 'اِقْتَرَبْتِ مِنَ الْفَوْزِ! أَعِيدِي هَذَا الْمُسْتَوَى.', retryLevel: 'أُعِيدُ الْمُسْتَوَى',
    quizEnd: 'رَبِحْتِ الْمِيدَالِيَّاتِ الثَّلَاثَ!', locked: 'مُغْلَقٌ',
    whichPic: 'أَيُّ صُورَةٍ تُنَاسِبُ: «{w}»؟', whichGoes: 'مَا الَّذِي يُنَاسِبُ: «{w}»؟', whichWord: 'مَا الَّذِي يُنَاسِبُ هَذِهِ الصُّورَةَ؟', whichBin: 'أَيْنَ أَضَعُ هَذِهِ الْبِطَاقَةَ؟',
    vf: 'صَحِيحٌ أَمْ خَطَأٌ؟', T: 'صَحِيحٌ', F: 'خَطَأٌ',
    dragMatch: 'اِسْحَبِي كُلَّ بِطَاقَةٍ إِلَى مَا يُنَاسِبُهَا.', dragSort: 'اِسْحَبِي كُلَّ بِطَاقَةٍ إِلَى الصُّنْدُوقِ الْمُنَاسِبِ.', dragHoles: 'اِسْحَبِي الْكَلِمَاتِ إِلَى الْفَرَاغَاتِ.', dragPhrase: 'اِسْحَبِي الْكَلِمَاتِ لِتَكْتُبِي الْجُمْلَةَ.',
    dragTap: 'يُمْكِنُكِ أَيْضًا أَنْ تَلْمِسِي الْبِطَاقَةَ، ثُمَّ مَكَانَهَا.', round: 'الْجَوْلَةُ {i} مِنْ {n}', dragEnd: 'كُلُّ الْبِطَاقَاتِ فِي مَكَانِهَا!', tries: 'الْأَخْطَاءُ: {n}',
    escHi: 'بَابُ الْكَنْزِ مُغْلَقٌ. عَدَدُ الْأَقْفَالِ: {n}. حُلِّي الْأَلْغَازَ لِتَفْتَحِيهِ!', escGo: 'أَدْخُلُ', lock: 'الْقُفْلُ {i} مِنْ {n}',
    hint: 'مُسَاعَدَةٌ', startsWith: 'اِبْدَئِي بِـ: {w}', lockOpen: 'اِنْفَتَحَ الْقُفْلُ! تَذَكَّرِي رَقْمَهُ.', lockKo: 'بَقِيَ الْقُفْلُ مُغْلَقًا. إِلَيْكِ لُغْزًا آخَرَ!', opened: 'أُوَاصِلُ', tryOther: 'لُغْزٌ آخَرُ',
    finalQ: 'اُنْظُرِي إِلَى اللَّوْنِ وَالشَّكْلِ، ثُمَّ اكْتُبِي الرَّمْزَ بِهَذَا التَّرْتِيبِ.', codeKo: 'لَيْسَ هَذَا هُوَ التَّرْتِيبَ الصَّحِيحَ. اُنْظُرِي جَيِّدًا إِلَى الْأَلْوَانِ.', escEnd: 'اِنْفَتَحَ الْبَابُ، وَالْكَنْزُ لَكِ!', order: 'أُرَتِّبُ.',
    teamHi: 'كَمْ فَرِيقًا يَلْعَبُ؟', teamNames: 'أَسْمَاءُ الْفِرَقِ', tn: ['الْفَرِيقُ الْأَحْمَرُ', 'الْفَرِيقُ الْأَزْرَقُ', 'الْفَرِيقُ الْأَخْضَرُ', 'الْفَرِيقُ الْبَنَفْسَجِيُّ'],
    teamPick: '{n}: اِخْتَارُوا بِطَاقَةً!', teamAns: '{n}: الْجَوَابُ لَكُمْ!', steal: 'جَوَابٌ خَاطِئٌ! الْفُرْصَةُ الْآنَ لِـ: {n} (+{v})', teamOk: 'أَحْسَنْتُمْ! {n}: +{v}', teamKo: 'لَمْ يَجِدْ أَحَدٌ الْجَوَابَ.',
    win: 'الْفَائِزُ: {n}!', tie: 'تَعَادُلٌ!', back: 'الْعَوْدَةُ إِلَى الْبِطَاقَاتِ', results: 'النَّتَائِجُ', newGame: 'لُعْبَةٌ جَدِيدَةٌ', verse: 'اِقْرَئِي ثُمَّ أَكْمِلِي.', missing: 'أُكْمِلُ.',
    none: 'لَا تُوجَدُ أَسْئِلَةٌ كَافِيَةٌ فِي هَذَا الدَّرْسِ لِهَذِهِ اللُّعْبَةِ.'
  }
};
const g = (k, p = {}) => { const s = G[lang()][k]; return Array.isArray(s) ? s : s.replace(/\{(\w+)\}/g, (m, x) => p[x] ?? m); };

export const GAMES = [
  { id: 'gquiz', ico: '🏅', color: '#FF8A3D' },
  { id: 'gdrag', ico: '🧩', color: '#22A45D' },
  { id: 'gescape', ico: '🗝️', color: '#7B5CE0' },
  { id: 'gteam', ico: '🏆', color: '#2E6BE6' }
];
export const isGame = (id) => GAMES.some(x => x.id === id);

// Section « jeux » affichée dans la page de chaque leçon.
export function gamesHTML(lesson) {
  return `<h3 class="ugroup">🎮 ${esc(g('games'))}</h3><div class="path gamepath">${GAMES.map(x => {
    const st = S().acts[lesson.id + ':' + x.id] || {};
    return `<a class="tile act gametile ${st.done ? 'done' : ''}" href="#/l/${esc(lesson.id)}/${x.id}" style="text-decoration:none;background:${x.color}">
      <span class="gico" aria-hidden="true">${x.ico}</span><b>${esc(g(x.id))}</b><span class="small">${esc(g(x.id + 'S'))}</span>${x.id === 'gteam' ? '' : starsHTML(st.stars || 0)}</a>`;
  }).join('')}</div>`;
}

// ---------- Les questions, tirées des activités ----------
const key = (x) => isPic(x) ? x.img : L(x);
const uniq = (arr) => new Set(arr).size === arr.length;

function numberChoices(n) {
  const steps = n >= 1000 ? [100, 1000, 500, 10] : n >= 100 ? [10, 100, 50, 1] : n >= 20 ? [1, 10, 2, 5] : [1, 2, 3, 4];
  const c = [];
  for (const s of steps) for (const v of shuffle([n + s, n - s])) if (v > 0 && v !== n && !c.includes(v)) c.push(v);
  return shuffle([n, ...shuffle(c.slice(0, 5)).slice(0, 3)]);
}

// Module multiplication : des activités fabriquées avec les tables choisies.
function multActivities() {
  const tables = S().settings.multTables?.length ? S().settings.multTables : [2, 3, 4, 5];
  const facts = shuffle(tables.flatMap(a => Array.from({ length: 10 }, (_, i) => [a, i + 1])));
  const take = facts.slice(0, 22);
  const pairs = []; const seen = new Set();
  for (const [a, b] of facts) if (!seen.has(a * b) && pairs.length < 8) { seen.add(a * b); pairs.push([`${a} × ${b}`, String(a * b)]); }
  return [
    { type: 'qcm', items: take.map(([a, b]) => ({ q: `${a} × ${b} = ___`, choices: choicesFor(a, b).map(String), answer: String(a * b), explain: `${a} × ${b} = ${a * b}`, fact: [a, b] })) },
    { type: 'vf', items: shuffle(facts).slice(0, 8).map(([a, b], i) => { const w = i % 2 ? a * b : a * b + (b > 1 ? a : 1); return { s: `${a} × ${b} = ${w}`, v: w === a * b, explain: `${a} × ${b} = ${a * b}`, fact: [a, b] }; }) },
    { type: 'relier', pairs }
  ];
}
const activitiesOf = (lesson) => lesson.kind === 'module' ? multActivities() : lesson.activities;

// Une question = { q, img, card, html, choices:[texte ou {img,label}], ans:[index bons], explain, mute, key, fact }
export function buildPool(lesson) {
  const out = [];
  const add = (o, a, ai, ii) => {
    const ks = o.choices.map(key);
    if (o.choices.length < 2 || !uniq(ks) || o.ans < 0) return;
    out.push({ ...o, mute: !!a.quran, key: ii == null ? null : ai + ':' + ii });
  };
  activitiesOf(lesson).forEach((a, ai) => {
    const each = (f) => (a.items || []).forEach((it, ii) => f(it, ii));
    if (a.type === 'qcm') each((it, ii) => add({ q: L(it.q), say: it.say && L(it.say), img: it.img, choices: it.choices, ans: it.choices.findIndex(c => (isPic(c) ? c.label : L(c)) === L(it.answer)), explain: L(it.explain), fact: it.fact }, a, ai, ii));
    if (a.type === 'vf') each((it, ii) => add({ kind: 'vf', head: g('vf'), q: L(it.s ?? it.q), img: it.img, choices: [g('T'), g('F')], ans: it.v ? 0 : 1, explain: L(it.explain), fact: it.fact }, a, ai, ii));
    if (a.type === 'nombre' || a.type === 'oral') each((it, ii) => {
      if (typeof it.answer !== 'number') return;
      const u = L(it.unit || ''), c = numberChoices(it.answer);
      add({ q: L(it.q), img: it.img, choices: c.map(v => u ? `${v} ${u}` : String(v)), ans: c.indexOf(it.answer), explain: L(it.explain) }, a, ai, ii);
    });
    if (a.type === 'tri' && a.bins.length <= 4) each((it, ii) => { const bins = a.bins.map(b => L(b)); add({ kind: 'tri', q: L(a.q) || g('whichBin'), card: L(it.t), img: it.img, choices: bins, ans: typeof it.bin === 'number' ? it.bin : bins.indexOf(L(it.bin)), explain: L(it.explain) }, a, ai, ii); });
    if (a.type === 'dakhil') each((it, ii) => {
      const gr = it.group.map(x => typeof x === 'string' ? { t: x } : x);
      add({ kind: 'odd', q: (L(it.q) ? L(it.q) + ' — ' : '') + t('pickOdd'), choices: gr.map(x => x.img ? { img: x.img, label: L(x.t), show: true } : L(x.t)), ans: typeof it.odd === 'number' ? it.odd : gr.findIndex(x => L(x.t) === L(it.odd)), explain: L(it.explain) }, a, ai, ii);
    });
    if (a.type === 'attrape') each((it, ii) => { if (it.img) add({ q: g('whichWord'), img: it.img, choices: it.choices, ans: it.choices.findIndex(c => L(c) === L(it.answer)), explain: L(it.explain) || L(it.answer) }, a, ai, ii); });
    if (a.type === 'trou') each((it, ii) => { if (it.answers.length === 1) { const w = L(it.answers[0]); add({ q: L(it.text), img: it.img, choices: it.choices, ans: it.choices.findIndex(c => L(c) === w), explain: L(it.explain) || L(it.text).replace('___', w) }, a, ai, ii); } });
    if (a.type === 'horloge') each((it, ii) => {
      const H = it.h, M = it.m || 0, digi = it.mode === 'numerique' || it.mode === 'mots';
      const c = digi ? wordChoices(H, M) : readChoices(H, M), right = digi ? words24(H, M) : words12(H, M);
      add({ q: t(digi ? 'digiRead' : 'clockRead'), html: digi ? digitalHTML(H, M) : clockSVG(H, M, { size: 170 }), choices: c, ans: c.indexOf(right), explain: L(it.explain) || right }, a, ai, ii);
    });
    if (a.type === 'hamza') each((it, ii) => add({ kind: 'tri', q: 'مَا نَوْعُ الْهَمْزَةِ؟', card: it.w, img: it.img, choices: ['هَمْزَةُ قَطْعٍ', 'هَمْزَةُ وَصْلٍ'], ans: it.wasl ? 1 : 0, explain: '' }, a, ai, ii));
    if (a.type === 'marsam') each((it) => it.steps.forEach(([p, f]) => { const c = shuffle([f, ...shuffle(it.steps.map(s => s[1]).filter(x => x !== f)).slice(0, 2)]); add({ q: `«${it.verb}» مَعَ «${p}»: ___`, choices: c, ans: c.indexOf(f), explain: `${p} ${f}` }, a, ai, null); }));
    if (a.type === 'mashhad') each((it) => it.steps.forEach(s => add({ q: s.q, choices: s.choices, ans: s.choices.indexOf(s.answer), explain: s.why }, a, ai, null)));
    if (a.type === 'hiwar') a.steps.forEach(st => { if (st.answer) add({ q: L(st.q), choices: st.choices, ans: st.choices.findIndex(c => L(c) === L(st.answer)), explain: L(st.why) }, a, ai, null); });
    if (a.type === 'wadiya') each((it) => { const s = it.steps.find(x => x.ops); const c = shuffle(s.ops); add({ q: `${it.text} (${s.q})`, img: it.img, choices: c, ans: c.indexOf(s.ops[0]), explain: `${s.ops[0]} = ${s.n}` }, a, ai, null); });
    if (a.type === 'rasm') each((it, ii) => { const c = shuffle(it.ops); add({ q: it.text + ' مَا الْعَمَلِيَّةُ؟', img: it.img, choices: c, ans: c.indexOf(it.ops[0]), explain: it.done }, a, ai, ii); });
    if (a.type === 'mukhattat') each((it) => it.steps.filter(s => s.pool).forEach(s => { const c = numberChoices(s.n); add({ q: s.q, img: it.img, choices: c.map(String), ans: c.indexOf(s.n), explain: s.done }, a, ai, null); }));
    if (a.type === 'hadhn') each((it, ii) => { const c = shuffle(a.items.map(x => x.days)); add({ q: `كَمْ يَوْمًا تَحْضُنُ ${it.name} بَيْضَهَا؟`, img: animal(it.bird), choices: c.map(days), ans: c.indexOf(it.days), explain: it.explain }, a, ai, ii); });
    if (a.type === 'usra') each((it) => [1, 2].forEach(k => { const w = [it.m, it.f, it.y][k], c = shuffle([it.m, it.f, it.y]); add({ q: `${it.fam}: مَا اسْمُ ${k === 1 ? 'الْأُنْثَى' : 'الصَّغِيرِ'}؟`, img: it.img, choices: c, ans: c.indexOf(w), explain: it.explain }, a, ai, null); }));
    if (a.type === 'relier' || a.type === 'paires') pairQuestions(a.pairs).forEach(o => add(o, a, ai, null));
  });
  // Les cartes de vocabulaire ne servent que si la leçon a peu de questions.
  if (out.length < 12) activitiesOf(lesson).forEach((a, ai) => { if (a.type === 'cartes') pairQuestions(cardPairs(a)).forEach(o => add(o, a, ai, null)); });
  const seen = new Set();
  return out.filter(o => { const k = [o.q, o.card, o.img, o.html].join('|') + (o.q.length < 45 && !o.img && !o.html ? key(o.choices[o.ans]) : ''); return !seen.has(k) && seen.add(k); });
}

const cardPairs = (a) => a.items.filter(c => c.img || c.part).map(c => [L(c.t), { img: c.part ? toiletteIcon(c.part) : c.img, label: L(c.t) }]);

// « 2 × 6 » et « 3 × 4 » valent 12 : on ne les propose pas ensemble.
const value = (k) => { const m = /^(\d+) × (\d+)$/.exec(k); return m ? 'v' + m[1] * m[2] : k; };
function cleanPairs(pairs) {
  const l = new Set(), r = new Set();
  return pairs.filter(p => { const a = key(p[0]), b = value(key(p[1])); if (l.has(a) || r.has(b)) return false; l.add(a); r.add(b); return true; });
}
function pairQuestions(raw) {
  const ps = cleanPairs(raw);
  if (ps.length < 3) return [];
  return ps.map((p, i) => {
    const others = shuffle(ps.filter((_, k) => k !== i)).slice(0, 2).map(x => x[1]);
    const choices = shuffle([p[1], ...others]);
    const pl = isPic(p[0]);
    return { q: pl ? g('whichWord') : g(isPic(p[1]) ? 'whichPic' : 'whichGoes', { w: L(p[0]) }), img: pl ? p[0].img : null, choices, ans: choices.indexOf(p[1]), explain: '' };
  });
}

// Énigmes « remettre dans l'ordre »
function buildOrders(lesson) {
  const out = [];
  activitiesOf(lesson).forEach(a => {
    if (a.type === 'etapes') a.items.forEach(it => { if (it.steps.length <= 6) out.push({ order: it.steps.map(s => L(s)), q: L(it.q) || g('order'), steps: true, mute: !!a.quran, ok: (o) => o.every((v, i) => v === i), right: it.steps.map(s => L(s)).join(' ← '), first: L(it.steps[0]) }); });
    if (a.type === 'ordre') a.items.forEach(it => {
      const w = it.words.map(x => L(x)); if (w.length > 8) return;
      const low = (s) => s.toLowerCase();
      out.push({ order: w, q: t('sentenceHelp'), img: it.img, ok: (o) => checkSentence(it.answers, o.map(i => w[i]).join(' ')), right: it.answers[0], first: w.filter(x => low(it.answers[0]).startsWith(low(x))).sort((x, y) => y.length - x.length)[0] || '' });
    });
  });
  return out;
}

// ---------- Morceaux d'affichage ----------
const letters = (s) => String(s).replace(/[ً-ْٰ]/g, '').length;
const choiceLen = (c) => isPic(c) ? 4 : letters(L(c));
const formula = (s) => /^[\d\s×+−=؟?._]+$/.test(s);
const BLANK = '<span class="blank">&nbsp;?&nbsp;</span>';
const qHTML = (s) => formula(s) ? `<span class="mathq">${esc(s.replace('؟', '?')).replace('___', BLANK)}</span>` : s.includes('___') ? esc(s).replace('___', BLANK) : eqs(s);

function mcqHTML(q) {
  const pics = q.choices.some(isPic), long = q.choices.some(c => choiceLen(c) > 22);
  return `${q.head ? `<p class="center muted ghead">${esc(q.head)}</p>` : ''}${q.card != null ? `<p class="qtext">${esc(q.q)}</p><div class="tricard gcard">${q.img ? pic(q.img) : ''}<b>${esc(q.card)}</b></div>`
    : `${q.img ? pic(q.img) : ''}${q.html ? `<div class="center">${q.html}</div>` : ''}<p class="qtext">${qHTML(q.q)}</p>`}
    <div class="choices ${pics ? 'pics' : 'txt'} ${pics && q.choices.length % 3 === 1 ? 'two' : ''} ${long && !pics ? 'one' : ''}">${shuffle(q.choices.map((c, i) => i)).map(i => { const c = q.choices[i]; return `<button class="choice${isPic(c) ? ' picch' : ''}" data-i="${i}" ${isPic(c) ? `aria-label="${esc(c.label || '')}"` : ''}>${isPic(c) ? pic(c.img, 'pic sm') + (c.show ? `<span class="plabel">${esc(c.label)}</span>` : '') : `<bdi>${esc(L(c))}</bdi>`}</button>`; }).join('')}</div>`;
}
// Pose une question à choix. onPick(ok, bouton) peut renvoyer « false » pour laisser jouer encore (équipes).
function askMcq(box, q, onPick) {
  box.innerHTML = mcqHTML(q);
  let done = false;
  const show = () => $$('.choice', box).forEach(b => { b.disabled = true; if (+b.dataset.i === q.ans) b.classList.add('ok'); });
  $('.choices', box).onclick = (e) => {
    const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
    const ok = +b.dataset.i === q.ans;
    b.classList.add(ok ? 'ok' : 'ko'); b.disabled = true;
    if (onPick(ok, b) === false) return;
    done = true; show();
  };
  return {
    stop() { if (!done) { done = true; show(); } },
    hint() { const w = shuffle($$('.choice', box).filter(b => +b.dataset.i !== q.ans && !b.disabled)); const n = Math.max(1, q.choices.length - 2); w.slice(0, q.choices.length > 2 ? n : 0).forEach(b => { b.disabled = true; b.classList.add('gone'); }); return q.choices.length > 2; }
  };
}
function askOrder(box, q, onPick) {
  const placed = [];
  const bank = shuffle(q.order.map((w, i) => i));
  box.innerHTML = `${q.img ? pic(q.img) : ''}<p class="qtext">${esc(q.q)}</p><div class="${q.steps ? 'gsteps' : 'sentence'}" id="gput"></div>
    <div class="${q.steps ? 'stepbank' : 'chips wordbank'}" id="gbank">${bank.map(i => `<button class="${q.steps ? 'stepc' : 'wchip'}" data-i="${i}">${esc(q.order[i])}</button>`).join('')}</div>`;
  let done = false;
  const sync = () => {
    $('#gput', box).innerHTML = placed.map((i, k) => `<button class="${q.steps ? 'stepc' : 'wchip'} on" data-k="${k}">${q.steps ? `<i>${k + 1}</i>` : ''}${esc(q.order[i])}</button>`).join('') || '&nbsp;';
    $$('#gbank button', box).forEach(b => { b.hidden = q.steps && placed.includes(+b.dataset.i); b.classList.toggle('used', placed.includes(+b.dataset.i)); });
  };
  $('#gbank', box).onclick = (e) => {
    const b = e.target.closest('button'); if (!b || done || placed.includes(+b.dataset.i)) return;
    placed.push(+b.dataset.i); sfx('tap'); sync();
    if (placed.length < q.order.length) return;
    done = true; const ok = q.ok(placed);
    $('#gput', box).classList.add(ok ? 'good' : 'bad');
    $$('button', box).forEach(x => { x.disabled = true; });
    onPick(ok);
  };
  $('#gput', box).onclick = (e) => { const b = e.target.closest('button'); if (!b || done) return; placed.splice(+b.dataset.k, 1); sfx('tap'); sync(); };
  sync();
  return { stop() { done = true; }, hint() { if (!q.first) return false; const h = document.createElement('p'); h.className = 'center ghint'; h.textContent = '💡 ' + g('startsWith', { w: q.first }); box.insertBefore(h, $('#gput', box)); return true; } };
}
const spoken = (q) => q.say || speechify([q.head, q.q.replace('___', '…'), q.card].filter(Boolean).join(' … '), lang());
const fb = (ok, text, head) => `<div class="feedback ${ok ? 'ok' : 'ko'}" role="status"><b>${esc(head || pick(t(ok ? 'enc' : 'encKo')))}</b>${text ? `<div>${eqs(text)}</div>` : ''}</div>`;

// ---------- Lancement ----------
export function runGame(lesson, id, el, ctx) {
  const life = { alive: true, timers: new Set() };
  const later = (f, ms) => { const x = setTimeout(() => { life.timers.delete(x); if (life.alive) f(); }, ms); life.timers.add(x); };
  el.innerHTML = `<div class="stack game-${id}">${heroHTML(esc(g(id)))}<div id="act" class="stack"></div></div>`;
  bindHero(el);
  const act = $('#act', el);
  const recId = lesson.id + ':' + id;
  const ask = (q) => { // Poupou lit la question ; les versets sont seulement affichés.
    window.scrollTo(0, 0);
    const line = q.mute ? g('verse') : q.order ? q.q : q.q.replace('___', '…');
    return say(el, esc(line), { speakText: q.mute ? g('verse') : spoken(q), m: 'happy' });
  };
  const missed = (q) => {
    if (q.fact) update(S().facts, q.fact[0], q.fact[1], false);
    else if (q.key && lesson.kind !== 'module') { const m = (S().missed[lesson.id] = S().missed[lesson.id] || []); if (!m.includes(q.key)) m.push(q.key); }
    save();
  };
  const won = (q, ms) => { if (q.fact) { update(S().facts, q.fact[0], q.fact[1], true, ms); save(); } };
  const endCard = (title, body, stars, again, extra = '') => {
    act.innerHTML = `<div class="stage stack center gend"><h2>${esc(title)}</h2>${stars == null ? '' : `<div class="bigstars">${starsHTML(stars)}</div>`}${body}
      <div class="row" style="justify-content:center">${extra}<button class="btn orange" id="again">${esc(t('again'))}</button><a class="btn ghost" href="#/l/${esc(lesson.id)}" style="text-decoration:none">${esc(t('backToLesson'))}</a></div></div>`;
    $('#again', act).onclick = again;
    say(el, esc(title), { m: 'cheer' }); confetti(50); sfx('win'); ctx.checkBadges(); window.scrollTo(0, 0);
  };
  const none = () => { act.innerHTML = `<div class="stage center stack"><p>${esc(g('none'))}</p><a class="btn" href="#/l/${esc(lesson.id)}" style="text-decoration:none">${esc(t('backToLesson'))}</a></div>`; };
  const env = { lesson, el, act, life, later, ask, missed, won, endCard, none, recId, ctx };
  ({ gquiz: quiz, gdrag: drag, gescape: escape, gteam: team })[id](env);
  return () => { life.alive = false; life.timers.forEach(clearTimeout); clearInterval(life.tick); };
}

// ---------- 1. Quiz à niveaux ----------
const MEDAL = ['🥉', '🥈', '🥇'];
function quiz({ lesson, el, act, life, ask, missed, won, endCard, none, recId, ctx }) {
  const pool = shuffle(buildPool(lesson));
  if (pool.length < 4) return none();
  const n = Math.min(5, Math.max(4, Math.floor(pool.length / 3)));
  const pass = Math.ceil(n * 0.6);
  const speed = [2, 1.5, 1.1];
  let total = 0, got = 0, at = 0;
  const nextQs = () => { const r = []; while (r.length < n) { if (at >= pool.length) at = 0; r.push(pool[at++]); } return r; };
  const podium = (cur) => `<div class="levels">${MEDAL.map((m, i) => `<div class="lvl ${i < got ? 'won' : i === cur ? 'cur' : 'off'}"><span>${i <= Math.max(got, cur) ? m : '🔒'}</span><b>${esc(g('l' + (i + 1)))}</b></div>`).join('')}</div>`;
  const intro = (lv) => {
    act.innerHTML = `<div class="stage stack center">${podium(lv)}<h2>${esc(g('level', { n: lv + 1 }))} — ${esc(g('l' + (lv + 1)))}</h2>
      <p>${esc(g('quizPass', { p: pass, n }))}</p>${lv ? '' : `<p class="muted">${esc(g('quizRule'))}</p>`}<button class="btn orange wide" id="go">${esc(g('startLevel'))}</button></div>`;
    $('#go', act).onclick = () => { sfx('tap'); play(lv); };
    if (!lv) say(el, esc(g('quizHi')), { m: 'happy' });
  };
  const play = (lv) => {
    const qs = nextQs(); let i = 0, good = 0, pts = 0;
    const step = () => {
      if (!life.alive) return;
      if (i >= n) return end();
      const q = qs[i];
      const len = letters(q.q) + letters(q.card || '') + q.choices.reduce((a, c) => a + choiceLen(c), 0);
      const max = Math.round((10 + len * 0.15) * speed[lv]);
      act.innerHTML = `<div class="score"><span>${MEDAL[lv]} ${i + 1} / ${n}</span><span>⭐ <b id="pts">${total + pts}</b></span></div>
        <div class="qtimer"><div class="timer"><i id="bar" style="width:100%"></i></div><b id="sec">${max}</b></div><div class="stage stack" id="box"></div><div id="gfb"></div>`;
      let left = max, t0 = Date.now(), over = false;
      const close = (ok, late) => {
        over = true; clearInterval(life.tick);
        const gain = ok ? 10 + Math.round(10 * left / max) : 0;
        pts += gain; if (ok) { good++; won(q, Date.now() - t0); } else missed(q);
        sfx(ok ? 'ok' : 'ko'); $('#pts', act).textContent = total + pts;
        const head = ok ? `${pick(t('enc'))} +${gain} ⭐` : late ? g('timeUp') : null;
        $('#gfb', act).innerHTML = fb(ok, q.explain, head) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx">${esc(t('next'))}</button>`;
        const h = ok ? pick(t('enc')) : late ? g('timeUp') : pick(t('encKo'));
        say(el, esc(h), { speakText: speechify(h + (q.mute ? '' : ' ' + (q.explain || '')), lang()), m: ok ? 'cheer' : 'think' });
        $('#nx', act).onclick = () => { i++; step(); };
        $('#nx', act).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      const a = askMcq($('#box', act), q, (ok) => close(ok, false));
      // Le temps commence quand Poupou a fini de lire (8 secondes au plus).
      Promise.race([ask(q), sleep(8000)]).then(() => {
        if (over || !life.alive || i >= n || qs[i] !== q) return;
        t0 = Date.now(); clearInterval(life.tick);
        life.tick = setInterval(() => {
          if (document.hidden) return;
          left--; const s = $('#sec', act); if (!s) return clearInterval(life.tick);
          s.textContent = left; $('#bar', act).style.width = (100 * left / max) + '%'; $('.qtimer', act).classList.toggle('low', left <= 5);
          if (left <= 0) { a.stop(); close(false, true); }
        }, 1000);
      });
    };
    const end = () => {
      if (good < pass) {
        act.innerHTML = `<div class="stage stack center">${podium(lv)}<h2>${good} / ${n}</h2><p>${esc(g('levelKo'))}</p><button class="btn orange wide" id="go">${esc(g('retryLevel'))}</button><a class="btn ghost" href="#/l/${esc(lesson.id)}" style="text-decoration:none">${esc(t('backToLesson'))}</a></div>`;
        $('#go', act).onclick = () => play(lv);
        say(el, esc(g('levelKo')), { m: 'think' }); return;
      }
      total += pts; got = lv + 1; addXp(5); recordActivity(recId, got, { best: total }); ctx.refreshBar();
      if (got === 3) return endCard(g('quizEnd'), `${podium(3)}<p class="gscore">⭐ ${total}</p>`, 3, () => { total = got = at = 0; pool.splice(0, pool.length, ...shuffle(buildPool(lesson))); intro(0); });
      act.innerHTML = `<div class="stage stack center"><div class="bigmedal">${MEDAL[lv]}</div><h2>${esc(g('medalWon'))}</h2><p class="gscore">${good} / ${n} · ⭐ ${total}</p><button class="btn green wide" id="go">${esc(g('nextLevel'))}</button></div>`;
      $('#go', act).onclick = () => intro(got);
      say(el, esc(g('medalWon')), { m: 'cheer' }); confetti(30); sfx('win');
    };
    step();
  };
  intro(0);
}

// ---------- 2. Glisser-déposer ----------
// Range les mots d'une phrase mélangée d'après la bonne réponse (null si on ne la retrouve pas).
function wordOrder(words, answer) {
  const flat = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
  const go = (rest, left) => {
    if (!left.length) return rest ? null : [];
    for (let i = 0; i < left.length; i++) { const w = flat(left[i]); if (w && rest.startsWith(w)) { const o = go(rest.slice(w.length), left.filter((_, k) => k !== i)); if (o) return [left[i], ...o]; } }
    return null;
  };
  return go(flat(answer), words);
}
export function buildRounds(lesson) {
  const match = [], sort = [], vf = [], holes = [], phrases = [], acts = activitiesOf(lesson);
  const chunks = (arr, k) => { const r = []; for (let i = 0; i + 3 <= arr.length; i += k) r.push(arr.slice(i, i + k)); return r; };
  acts.forEach(a => {
    if (a.type === 'relier' || a.type === 'paires') { const p = cleanPairs(shuffle(a.pairs)); chunks(p, 4).forEach(x => match.push({ kind: 'match', pairs: x })); }
    if (a.type === 'tri' && a.bins.length <= 4) {
      const bins = a.bins.map(b => L(b));
      const its = shuffle(a.items).map(it => ({ t: L(it.t), img: it.img, bin: typeof it.bin === 'number' ? it.bin : bins.indexOf(L(it.bin)) }));
      for (let i = 0; i < its.length; i += 6) if (its.length - i >= 3) sort.push({ kind: 'sort', q: L(a.q), bins, items: its.slice(i, i + 6) });
    }
    if (a.type === 'vf') { const its = shuffle(a.items.map(it => ({ t: L(it.s ?? it.q), img: it.img, bin: it.v ? 0 : 1 }))); if (its.length >= 3) vf.push({ kind: 'sort', q: g('vf'), bins: [g('T'), g('F')], items: its.slice(0, 4) }); }
    if (a.type === 'trou') a.items.forEach(it => holes.push({ kind: 'holes', text: L(it.text), img: it.img, answers: it.answers.map(x => L(x)), choices: it.choices.map(x => L(x)), mute: a.quran }));
    if (a.type === 'ordre') a.items.forEach(it => { const w = it.words.map(x => L(x)), o = w.length < 8 && wordOrder(w, it.answers[0]); if (o) phrases.push({ kind: 'phrase', text: o.map(() => '___').join(' '), img: it.img, answers: o, choices: w }); });
    if (a.type === 'horloge') {
      const its = a.items.filter(it => !it.mode || it.mode === 'lire' || it.mode === 'regler');
      chunks(cleanPairs(shuffle(its.map(it => [words12(it.h, it.m || 0), { img: clockSVG(it.h, it.m || 0, { size: 90 }), label: '' }]))), 4).forEach(x => match.push({ kind: 'match', pairs: x }));
    }
  });
  if (!match.length) acts.forEach(a => { if (a.type === 'cartes') chunks(cleanPairs(shuffle(cardPairs(a))), 4).slice(0, 3).forEach(x => match.push({ kind: 'match', pairs: x })); });
  const q = [shuffle(match), shuffle(sort), shuffle(holes), shuffle(vf), shuffle(phrases)], out = [];
  while (out.length < 4 && q.some(x => x.length)) for (const x of q) if (x.length && out.length < 4) out.push(x.pop());
  return out;
}
function drag({ lesson, el, act, life, later, endCard, none, recId }) {
  const rounds = buildRounds(lesson);
  if (!rounds.length) return none();
  let ri = 0, errors = 0, cards = 0;
  const face = (x) => isPic(x) ? pic(x.img, 'pic sm') + `<span class="sr">${esc(x.label || '')}</span>` : `<bdi>${esc(L(x))}</bdi>`;
  const next = () => {
    if (!life.alive) return;
    if (ri >= rounds.length) {
      const r = cards / (cards + errors), stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1;
      recordActivity(recId, stars); addXp(5); save();
      return endCard(g('dragEnd'), `<p class="gscore">${esc(g('tries', { n: errors }))}</p>`, stars, () => drag({ lesson, el, act, life, later, endCard, none, recId }));
    }
    const r = rounds[ri], help = g(r.kind === 'match' ? 'dragMatch' : r.kind === 'sort' ? 'dragSort' : r.kind === 'phrase' ? 'dragPhrase' : 'dragHoles');
    let items, body;
    if (r.kind === 'match') {
      items = shuffle(r.pairs.map((p, i) => ({ i, html: face(p[0]), say: isPic(p[0]) ? '' : L(p[0]) })));
      body = `<div class="dzones">${shuffle(r.pairs.map((p, i) => i)).map(i => `<div class="dzone" data-z="${i}"><span class="zl">${face(r.pairs[i][1])}</span><span class="zs"></span></div>`).join('')}</div>`;
    } else if (r.kind === 'sort') {
      const same = r.items.every(x => x.t === r.items[0].t); // même texte partout : l'image suffit
      items = r.items.map((x, i) => ({ i, z: x.bin, html: (x.img ? pic(x.img, 'pic sm') : '') + (same && x.img ? '' : `<span>${eqs(x.t)}</span>`), say: same ? '' : x.t }));
      body = `${r.q ? `<p class="qtext">${esc(r.q)}</p>` : ''}<div class="dbins">${r.bins.map((b, k) => `<div class="dbin" data-z="${k}"><b>${esc(b)}</b><div class="zs"></div></div>`).join('')}</div>`;
    } else {
      items = shuffle(r.choices.map((w, i) => ({ i, w, html: `<bdi>${esc(w)}</bdi>`, say: r.mute ? '' : w })));
      const parts = r.text.split('___');
      body = `${r.img ? pic(r.img) : ''}<div class="trou">${parts.map((p, k) => esc(p) + (k < r.answers.length ? `<span class="hole dhole" data-z="${k}">&nbsp;</span>` : '')).join('')}</div>`;
    }
    const need = r.answers ? r.answers.length : items.length;
    cards += need;
    const longest = Math.max(...items.map(x => letters(x.html.replace(/<svg[\s\S]*<\/svg>|<[^>]+>/g, ''))));
    act.innerHTML = `<div class="score"><span>${esc(g('round', { i: ri + 1, n: rounds.length }))}</span></div><div class="stage stack dstage"><p class="center muted">${esc(help)}</p>
      <div class="dcards ${longest > 26 ? 'long' : ''}">${items.map(x => `<button class="dcard" data-i="${x.i}">${x.html}</button>`).join('')}</div>${body}</div>`;
    say(el, esc(help), { speakText: ri ? help : help + ' ' + g('dragTap'), m: 'happy' });
    const st = $('.dstage', act); let placed = 0;
    const fits = (i, z) => r.kind === 'match' ? i === z : r.kind === 'sort' ? r.items[i].bin === z : r.choices[i] === r.answers[z];
    dragDrop(st, {
      itemSel: '.dcard', targetSel: '[data-z]',
      onSelect: (c) => { const x = items.find(y => y.i === +c.dataset.i); sfx('tap'); if (x.say) talk(el.querySelector('.hero'), speechify(x.say, lang())); },
      onDrop: (c, z) => {
        if (c.classList.contains('used') || z.classList.contains('full')) return;
        if (!fits(+c.dataset.i, +z.dataset.z)) {
          errors++; sfx('ko'); [c, z].forEach(x => { x.classList.remove('shk'); void x.offsetWidth; x.classList.add('shk'); }); return;
        }
        sfx('ok'); placed++;
        if (r.answers) { z.textContent = r.answers[+z.dataset.z]; z.classList.add('good', 'full'); }
        else { $('.zs', z).insertAdjacentHTML('beforeend', `<span class="dput">${items.find(y => y.i === +c.dataset.i).html}</span>`); if (r.kind === 'match') z.classList.add('full'); }
        c.classList.add('used');
        if (placed === need) { say(el, esc(pick(t('enc'))), { m: 'cheer' }); ri++; later(next, 1300); }
      }
    });
  };
  next();
}

// ---------- 3. La chambre des énigmes ----------
const GEMS = [['#E94B5F', 'M0-13A13 13 0 1 0 .1-13Z'], ['#FFC21A', 'M0-15L4.5-5 15-4 7 3.500 9.500 14 0 8.500-9.500 14-7 3.500-15-4-4.500-5Z'], ['#22A45D', 'M0-14L14 11H-14Z'], ['#2E9BE6', 'M-12-12H12V12H-12Z'], ['#B565E8', 'M0-16L13 0 0 16-13 0Z']];
const gem = (i, size = 34) => `<svg viewBox="-18 -18 36 36" width="${size}" height="${size}" aria-hidden="true"><path d="${GEMS[i][1]}" fill="${GEMS[i][0]}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`;
function doorSVG(n, code, solved, open) {
  const brick = []; for (let r = 0; r < 9; r++) for (let c = -1; c < 8; c++) brick.push(`<rect x="${c * 52 + (r % 2) * 26}" y="${r * 24}" width="49" height="21" rx="4" fill="${(r * 7 + c * 5) % 4 ? '#5A4A86' : '#66559A'}"/>`);
  const torch = (x) => `<g transform="translate(${x} 92)"><circle r="34" cy="-18" fill="#FFB52E" opacity=".18"/><path d="M-5 0h10l-3 34h-4z" fill="#8A5A33"/><path class="flame" d="M0-34C10-20 11-12 8-4A9 9 0 0 1-8-4C-11-12-4-18 0-34Z" fill="#FF8A3D"/><path d="M0-20C5-12 5-8 3-3A4 4 0 0 1-3-3C-5-8-2-12 0-20Z" fill="#FFD34E"/></g>`;
  const coins = [[150, 178], [168, 182], [186, 176], [204, 182], [160, 168], [178, 165], [196, 168]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#FFC21A" stroke="#D99A00" stroke-width="1.500"/>`).join('');
  const pos = n === 5 ? [[128, 72], [228, 72], [128, 118], [228, 118], [178, 154]] : n === 4 ? [[128, 78], [228, 78], [128, 130], [228, 130]] : [[128, 80], [228, 80], [178, 140]];
  const plates = pos.slice(0, n).map(([x, y], i) => `<g transform="translate(${x} ${y})" class="${i < solved ? 'lit' : ''}"><circle r="21" fill="${i < solved ? '#FFF6D6' : '#3B2A1A'}" stroke="${GEMS[i][0]}" stroke-width="4"/>${i < solved
    ? `<text y="9" text-anchor="middle" font-size="26" font-weight="800" fill="#1E2A44">${code[i]}</text><g transform="translate(17 -15) scale(.6)"><path d="${GEMS[i][1]}" fill="${GEMS[i][0]}" stroke="#fff" stroke-width="2"/></g>`
    : `<rect x="-9" y="-3" width="18" height="14" rx="3" fill="${GEMS[i][0]}"/><path d="M-5-3v-5a5 5 0 0 1 10 0v5" fill="none" stroke="${GEMS[i][0]}" stroke-width="3"/>`}</g>`).join('');
  return `<svg viewBox="0 0 356 206" class="door ${open ? 'open' : ''}" role="img" aria-label="${esc(g('lock', { i: Math.min(solved + 1, n), n }))}">
    <rect width="356" height="206" fill="#463872"/>${brick.join('')}<rect y="190" width="356" height="16" fill="#2E2350"/>${torch(46)}${torch(310)}
    <path d="M84 192V70Q84 22 178 22T272 70V192Z" fill="#2E2350"/><path d="M94 192V72Q94 32 178 32T262 72V192Z" fill="#FFE9A8"/>
    <g><path d="M128 186V150Q128 130 178 130T228 150V186Z" fill="#A5602A"/><path d="M128 150Q128 130 178 130T228 150Z" fill="#C67A3A"/><rect x="128" y="148" width="100" height="6" fill="#FFC21A"/><rect x="170" y="143" width="16" height="20" rx="3" fill="#FFC21A"/>${coins}<g transform="translate(178 92)"><path d="${GEMS[1][1]}" transform="scale(1.800)" fill="#FFC21A" stroke="#E0A100"/></g></g>
    <clipPath id="arch"><path d="M94 192V72Q94 32 178 32T262 72V192Z"/></clipPath>
    <g clip-path="url(#arch)"><g class="leafs"><g class="leaf a"><rect x="94" y="30" width="84" height="164" fill="#8A5A33"/><path d="M122 30V194M150 30V194" stroke="#6E4425" stroke-width="3"/></g><g class="leaf b"><rect x="178" y="30" width="84" height="164" fill="#8A5A33"/><path d="M206 30V194M234 30V194" stroke="#6E4425" stroke-width="3"/></g></g>${open ? '' : plates}</g></svg>`;
}
function escape({ lesson, el, act, life, ask, missed, won, endCard, none, recId }) {
  const again = () => escape({ lesson, el, act, life, ask, missed, won, endCard, none, recId });
  const orders = shuffle(buildOrders(lesson)), pool = shuffle(buildPool(lesson));
  // On varie les énigmes : une sur deux ou trois est une remise en ordre, le vrai/faux est limité.
  const hard = pool.filter(q => q.kind !== 'vf'), easy = pool.filter(q => q.kind === 'vf');
  const base = hard.concat(easy), queue = [];
  base.forEach((q, i) => { if (i % 3 === 1 && orders.length) queue.push(orders.pop()); queue.push(q); });
  queue.push(...orders);
  if (queue.length < 3) return none();
  const n = Math.min(5, queue.length);
  const code = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n);
  let solved = 0, at = 0, errors = 0, hints = 2;
  const frame = (inner) => { act.innerHTML = `<div class="doorbox small">${doorSVG(n, code, solved, false)}</div>${inner}`; };
  const riddle = () => {
    if (!life.alive) return;
    if (solved >= n) return final();
    const q = queue[at++ % queue.length], t0 = Date.now();
    frame(`<div class="score"><span>${gem(solved, 26)} ${esc(g('lock', { i: solved + 1, n }))}</span><button class="btn ghost small" id="hint" ${hints ? '' : 'disabled'}>💡 ${esc(g('hint'))} (${hints})</button></div><div class="stage stack" id="box"></div><div id="gfb"></div>`);
    const onPick = (ok) => {
      $('#hint', act).disabled = true;
      if (ok) { solved++; won(q, Date.now() - t0); } else { errors++; missed(q); }
      sfx(ok ? 'ok' : 'ko');
      if (ok) $('.doorbox', act).innerHTML = doorSVG(n, code, solved, false);
      $('#gfb', act).innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}" role="status"><b>${ok ? `${gem(solved - 1, 30)} <span class="digit">${code[solved - 1]}</span>` : ''}${esc(g(ok ? 'lockOpen' : 'lockKo'))}</b>${!ok && q.order ? `<div>${esc(q.right)}</div>` : q.explain ? `<div>${eqs(q.explain)}</div>` : ''}</div><button class="btn ${ok ? 'green' : ''} wide" id="nx">${esc(g(ok ? 'opened' : 'tryOther'))}</button>`;
      say(el, esc(g(ok ? 'lockOpen' : 'lockKo')), { m: ok ? 'cheer' : 'think' });
      $('#nx', act).onclick = riddle; $('#nx', act).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    const a = (q.order ? askOrder : askMcq)($('#box', act), q, onPick);
    $('#hint', act).onclick = (e) => { if (!a.hint()) { e.currentTarget.disabled = true; return; } hints--; sfx('tap'); e.currentTarget.disabled = true; e.currentTarget.textContent = `💡 ${g('hint')} (${hints})`; };
    ask(q);
  };
  const final = () => {
    let ord = shuffle(code.map((_, i) => i)); if (ord.every((v, i) => v === i)) ord.reverse();
    const want = Number(ord.map(i => code[i]).join(''));
    frame(`<div class="stage stack"><div class="codeslots">${ord.map(i => `<span style="border-color:${GEMS[i][0]}">${gem(i, 40)}</span>`).join('')}</div><div id="kp" class="kpw"></div><div id="gfb"></div></div>`);
    window.scrollTo(0, 0); say(el, esc(g('finalQ')), { m: 'happy' });
    keypad($('#kp', act), { max: n, onSubmit: (v) => {
      if (v !== want) { sfx('ko'); $('#gfb', act).innerHTML = `<div class="feedback ko" role="status"><b>${esc(g('codeKo'))}</b></div>`; say(el, esc(g('codeKo')), { m: 'think' }); return; }
      const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
      recordActivity(recId, stars); addXp(10); save();
      endCard(g('escEnd'), `<div class="doorbox">${doorSVG(n, code, n, true)}</div>`, stars, again);
    } });
  };
  frame(`<div class="stage stack center"><p class="qtext">${esc(g('escHi', { n }))}</p><button class="btn orange wide" id="go">🗝️ ${esc(g('escGo'))}</button></div>`);
  say(el, esc(g('escHi', { n })), { m: 'happy' });
  $('#go', act).onclick = () => { sfx('tap'); riddle(); };
}

// ---------- 4. Le défi des équipes ----------
const TCOL = ['#E23D54', '#2E6BE6', '#1C8F4E', '#7B5CE0'];
function team({ lesson, el, act, life, ask, endCard, none, recId }) {
  const full = buildPool(lesson);
  if (full.length < 4) return none();
  let names = g('tn').slice(), n = 2;
  const setup = () => {
    act.innerHTML = `<div class="stage stack"><p class="qtext">${esc(g('teamHi'))}</p><div class="chips" style="justify-content:center">${[2, 3, 4].filter(k => k <= full.length).map(k => `<button class="chip ${k === n ? 'on' : ''}" data-n="${k}">${k}</button>`).join('')}</div>
      <b>${esc(g('teamNames'))}</b>${names.slice(0, n).map((x, i) => `<label class="tname" style="--c:${TCOL[i]}"><i></i><input data-i="${i}" maxlength="22" autocomplete="off" aria-label="${esc(g('teamNames'))} ${i + 1}" value="${esc(x)}"></label>`).join('')}
      <button class="btn orange wide" id="go">${esc(g('startLevel'))}</button></div>`;
    $$('input', act).forEach(x => { x.oninput = () => { names[+x.dataset.i] = x.value.trim() || g('tn')[+x.dataset.i]; }; });
    $('.chips', act).onclick = (e) => { const b = e.target.closest('.chip'); if (b) { n = +b.dataset.n; sfx('tap'); setup(); } };
    $('#go', act).onclick = start;
  };
  const start = () => {
    const size = Math.floor(Math.min(12, full.length) / n) * n;
    const qs = shuffle(full).slice(0, size);
    const values = shuffle(Array.from({ length: size }, (_, i) => [10, 20, 30][i % 3]));
    const pts = Array(n).fill(0), used = new Set(); let turn = 0;
    const board = (cur) => `<div class="teams" style="--n:${n}">${names.slice(0, n).map((x, i) => `<div class="team ${i === cur ? 'on' : ''}" style="--c:${TCOL[i]}"><span>${esc(x)}</span><b>${pts[i]}</b></div>`).join('')}</div>`;
    const grid = () => {
      if (!life.alive) return;
      if (used.size >= size) return end();
      act.innerHTML = `${board(turn)}<p class="qtext turn" style="color:${TCOL[turn]}">${esc(g('teamPick', { n: names[turn] }))}</p><div class="tcards">${qs.map((_, i) => `<button class="tcard" data-i="${i}" ${used.has(i) ? 'disabled' : ''}>${used.has(i) ? '✓' : i + 1}</button>`).join('')}</div>`;
      window.scrollTo(0, 0); say(el, esc(g('teamPick', { n: names[turn] })), { m: 'happy' });
      $('.tcards', act).onclick = (e) => { const b = e.target.closest('.tcard'); if (b && !b.disabled) { sfx('tap'); question(+b.dataset.i); } };
    };
    const question = (k) => {
      used.add(k);
      const q = qs[k]; let who = turn, v = values[k], tries = 0;
      act.innerHTML = `<div id="tb">${board(who)}</div><p class="qtext turn" id="tl" style="color:${TCOL[who]}">${esc(g('teamAns', { n: names[who] }))} <span class="tval">${v} ⭐</span></p><div class="stage stack tq" id="box"></div><div id="gfb"></div>`;
      const close = (ok) => {
        if (ok) pts[who] += v;
        $('#tb', act).innerHTML = board(ok ? who : -1);
        const line = ok ? g('teamOk', { n: names[who], v }) : g('teamKo');
        turn = (turn + 1) % n;
        $('#tl', act).textContent = '';
        $('#gfb', act).innerHTML = fb(ok, q.explain, line) + `<button class="btn ${ok ? 'green' : ''} wide" id="nx">${esc(g(used.size >= size ? 'results' : 'back'))}</button>`;
        say(el, esc(line), { speakText: speechify(line.replace('+', ' ') + (q.mute ? '' : ' ' + (q.explain || '')), lang()), m: ok ? 'cheer' : 'think' });
        $('#nx', act).onclick = grid; $('#nx', act).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      askMcq($('#box', act), q, (ok) => {
        sfx(ok ? 'ok' : 'ko');
        // Mauvaise réponse : l'équipe suivante peut répondre pour la moitié des points (s'il reste un vrai choix).
        if (!ok && tries === 0 && q.choices.length > 2) {
          tries++; who = (who + 1) % n; v = v / 2;
          $('#tb', act).innerHTML = board(who); const l = $('#tl', act); l.style.color = TCOL[who]; l.textContent = g('steal', { n: names[who], v });
          say(el, esc(g('steal', { n: names[who], v })), { m: 'think' });
          return false;
        }
        close(ok);
      });
      ask(q);
    };
    const end = () => {
      const top = Math.max(...pts), first = pts.filter(x => x === top).length;
      recordActivity(recId, 0); addXp(5); save();
      const rows = names.slice(0, n).map((x, i) => ({ x, i, p: pts[i] })).sort((a, b) => b.p - a.p);
      endCard(first > 1 ? g('tie') : g('win', { n: names[pts.indexOf(top)] }), `<div class="ranks">${rows.map(r => `<div style="--c:${TCOL[r.i]};--w:${top ? Math.max(8, 100 * r.p / top) : 8}%"><span>${r.p === top ? '🏆 ' : ''}${esc(r.x)}</span><b>${r.p}</b><i></i></div>`).join('')}</div>`, null, start, `<button class="btn green" id="newg">${esc(g('newGame'))}</button>`);
      $('#newg', act).onclick = setup;
    };
    grid();
  };
  setup(); say(el, esc(g('teamHi')), { m: 'happy' });
}
