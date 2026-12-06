// Logique pure du module multiplication (testée dans tests/logic.test.mjs).

export const shuffle = (arr, rnd = Math.random) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const randInt = (lo, hi, rnd = Math.random) => lo + Math.floor(rnd() * (hi - lo + 1));

const reverseDigits = (n) => Number(String(n).split('').reverse().join(''));

// 4 propositions dont la bonne, avec des pièges plausibles.
export function choicesFor(a, b, rnd = Math.random) {
  const p = a * b;
  const cand = [p + a, p - a, p + b, p - b, a + b, p >= 10 ? reverseDigits(p) : p + 2, p + 1, p - 1, p + 10, p - 10, p + 2];
  const seen = new Set([p]);
  const pool = [];
  for (const c of cand) if (c >= 0 && Number.isInteger(c) && !seen.has(c)) { seen.add(c); pool.push(c); }
  const picked = shuffle(pool.slice(0, 6), rnd).slice(0, 3);
  let extra = 3;
  while (picked.length < 3) { const c = p + extra++; if (!picked.includes(c)) picked.push(c); }
  return shuffle([p, ...picked], rnd);
}

// Analyse de l'erreur pour une correction « intelligente ».
export function diagnose(a, b, ans) {
  const p = a * b;
  if (ans === p) return 'correct';
  if (ans == null || Number.isNaN(ans)) return 'other';
  if (a === 0 || b === 0) return 'zero';
  if (a === 1 || b === 1) return 'one';
  if (ans === a + b) return 'added';
  if (ans === p - a || ans === p - b) return 'less';
  if (ans === p + a || ans === p + b) return 'more';
  if (p >= 10 && ans === reverseDigits(p)) return 'reversed';
  if (Math.abs(ans - p) <= 3) return 'close';
  return 'other';
}

const T = {
  fr: {
    added: 'Attention : tu as additionné {a} + {b}. Multiplier, c\'est {a} groupes de {b}.',
    zero: 'Avec 0, le résultat est toujours 0 : des groupes vides, ou aucun groupe, ça fait 0.',
    one: 'Multiplier par 1 ne change pas le nombre.',
    less: 'Presque ! Tu as compté un groupe de moins.',
    more: 'Presque ! Tu as compté un groupe de trop.',
    reversed: 'Tu as inversé les chiffres : c\'est {p}, pas {ans}.',
    close: 'Tout près ! Recompte doucement.',
    other: 'Ce n\'est pas ça, regarde bien.',
    answer: 'La bonne réponse : {a} × {b} = {p}.',
    good: 'Oui ! {a} × {b} = {p}.',
    tip0: 'Tout nombre × 0 = 0 : {x} × 0 = 0.',
    tip1: 'Tout nombre × 1 = le même nombre : {x} × 1 = {p}.',
    tip10: '× 10 : on écrit un 0 à droite du nombre → {x} × 10 = {p}.',
    tip2: '× 2, c\'est le double : {x} + {x} = {p}.',
    tip5: '× 5, c\'est la moitié de × 10 : {x} × 10 = {x10}, et la moitié = {p}.',
    tip9: '× 9 = × 10 moins une fois : {x10} − {x} = {p}.',
    tip4: '× 4, c\'est le double du double : {x} → {x2} → {p}.',
    tip3: '× 3, c\'est le double plus une fois : {x2} + {x} = {p}.',
    tip8: '× 8 : double, double, double : {x} → {x2} → {x4} → {p}.',
    tip6: '× 6 = × 5 plus une fois : {x5} + {x} = {p}.',
    tip7: '× 7 = × 5 plus × 2 : {x5} + {x2} = {p}.'
  },
  ar: {
    added: 'انتبهي: لقد جمعتِ {a} + {b}. الضرب يعني {a} مجموعات، في كلّ مجموعة {b}.',
    zero: 'مع الصفر تكون النتيجة دائمًا 0: مجموعات فارغة أو لا مجموعة، والنتيجة 0.',
    one: 'الضرب في 1 لا يغيّر العدد.',
    less: 'قريبة جدًّا! نسيتِ مجموعة واحدة.',
    more: 'قريبة جدًّا! حسبتِ مجموعة زائدة.',
    reversed: 'قلبتِ الرقمين: الجواب {p} وليس {ans}.',
    close: 'قريبة! أعيدي العدّ بهدوء.',
    other: 'ليس هذا هو الجواب، انظري جيّدًا.',
    answer: 'الجواب الصحيح: {a} × {b} = {p}.',
    good: 'نعم! {a} × {b} = {p}.',
    tip0: 'أيّ عدد × 0 = 0: {x} × 0 = 0.',
    tip1: 'أيّ عدد × 1 = العدد نفسه: {x} × 1 = {p}.',
    tip10: '× 10: نكتب 0 على يمين العدد ← {x} × 10 = {p}.',
    tip2: '× 2 هو الضِّعف: {x} + {x} = {p}.',
    tip5: '× 5 هو نصف × 10: {x} × 10 = {x10}، ونصفه {p}.',
    tip9: '× 9 = × 10 ناقص مرّة: {x10} − {x} = {p}.',
    tip4: '× 4 هو ضعف الضعف: {x} ← {x2} ← {p}.',
    tip3: '× 3 هو الضعف زائد مرّة: {x2} + {x} = {p}.',
    tip8: '× 8: ضعف ثمّ ضعف ثمّ ضعف: {x} ← {x2} ← {x4} ← {p}.',
    tip6: '× 6 = × 5 زائد مرّة: {x5} + {x} = {p}.',
    tip7: '× 7 = × 5 زائد × 2: {x5} + {x2} = {p}.'
  }
};

export const fill = (s, p) => s.replace(/\{(\w+)\}/g, (m, k) => (p[k] != null ? p[k] : m));

// Trouve l'astuce la plus utile pour a × b.
export function tipKey(a, b) {
  const order = [0, 1, 10, 2, 5, 9, 4, 3, 8, 6, 7];
  for (const f of order) {
    if (a === f) return { f, x: b };
    if (b === f) return { f, x: a };
  }
  return { f: 7, x: a };
}

export function tipText(a, b, lang = 'fr') {
  const { f, x } = tipKey(a, b);
  return fill(T[lang]['tip' + f], { x, p: a * b, x2: 2 * x, x4: 4 * x, x5: 5 * x, x10: 10 * x });
}

// Texte complet de correction.
export function correction(a, b, ans, lang = 'fr') {
  const type = diagnose(a, b, ans);
  const p = a * b;
  const L = T[lang];
  if (type === 'correct') return { type, msg: fill(L.good, { a, b, p }), answer: '', tip: '' };
  return {
    type,
    msg: fill(L[type], { a, b, p, ans }),
    answer: fill(L.answer, { a, b, p }),
    tip: tipText(a, b, lang)
  };
}

// Texte → parole (les symboles sont lus en mots).
export function speechify(text, lang = 'fr') {
  const w = lang === 'ar'
    ? { '×': ' ضرب ', '−': ' ناقص ', '+': ' زائد ', '=': ' يساوي ', '→': '، ', '←': '، ' }
    : { '×': ' fois ', '−': ' moins ', '+': ' plus ', '=': ' égale ', '→': ', ', '←': ', ' };
  return text.replace(/[×−+=→←]/g, (c) => w[c]).replace(/\s+/g, ' ').trim();
}

// --------- Reconnaissance des nombres dits à voix haute ---------
const FR = {
  zero: 0, 'zéro': 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10,
  onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40,
  cinquante: 50, soixante: 60, cent: 100, cents: 100,
  // confusions fréquentes de la reconnaissance vocale
  cette: 7, set: 7, sete: 7, dis: 10, vin: 20, vins: 20, cens: 100, sang: 100, uit: 8, cinque: 5
};

const AR_RAW = {
  'صفر': 0, 'واحد': 1, 'واحده': 1, 'احد': 1, 'احدي': 1, 'اثنان': 2, 'اثنين': 2, 'اثنا': 2, 'اثني': 2, 'اثنتان': 2, 'اثنتين': 2, 'زوز': 2,
  'ثلاثه': 3, 'ثلاث': 3, 'تلاته': 3, 'ثلاثا': 3, 'اربعه': 4, 'اربع': 4, 'اربعا': 4, 'خمسه': 5, 'خمس': 5, 'خمسا': 5,
  'سته': 6, 'ست': 6, 'سبعه': 7, 'سبع': 7, 'ثمانيه': 8, 'ثمان': 8, 'ثماني': 8, 'ثمنيه': 8, 'تمنيه': 8, 'ثمانيا': 8,
  'تسعه': 9, 'تسع': 9, 'عشره': 10, 'عشر': 10,
  'حداش': 11, 'اطناش': 12, 'طناش': 12, 'ثلطاش': 13, 'طلطاش': 13, 'اربعطاش': 14, 'خمسطاش': 15, 'ستاش': 16, 'سبعطاش': 17, 'ثمنطاش': 18, 'تسعطاش': 19,
  'عشرون': 20, 'عشرين': 20, 'ثلاثون': 30, 'ثلاثين': 30, 'اربعون': 40, 'اربعين': 40, 'خمسون': 50, 'خمسين': 50,
  'ستون': 60, 'ستين': 60, 'سبعون': 70, 'سبعين': 70, 'ثمانون': 80, 'ثمانين': 80, 'تسعون': 90, 'تسعين': 90,
  'مائه': 100, 'مئه': 100, 'ميه': 100, 'مية': 100, 'ميا': 100
};

function normAr(s) {
  return s.replace(/[ً-ْـ]/g, '')       // voyelles et tatweel
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
}
const AR = {};
for (const k in AR_RAW) AR[normAr(k)] = AR_RAW[k];

export function parseSpokenNumber(text) {
  if (text == null) return null;
  let s = String(text).toLowerCase();
  // chiffres arabes orientaux → occidentaux
  s = s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  const digits = s.match(/\d+/g);
  if (digits) return Number(digits[digits.length - 1]);
  s = normAr(s).replace(/[-'’.,!?،؟]/g, ' ');
  const toks = s.split(/\s+/).filter(Boolean);
  let total = 0, found = false;
  for (let i = 0; i < toks.length; i++) {
    let t = toks[i];
    let v = FR[t];
    if (v == null) v = AR[t];
    if (v == null && t.length > 2 && t[0] === 'و' && AR[t.slice(1)] != null) v = AR[t.slice(1)];
    if (v == null) continue;
    // « quatre-vingt(s) » = 80
    if (t === 'quatre' && (toks[i + 1] === 'vingt' || toks[i + 1] === 'vingts')) { total += 80; i++; found = true; continue; }
    if (v === 100 && found && total > 0 && total < 10) { total *= 100; continue; }
    total += v; found = true;
  }
  return found ? total : null;
}

// --------- Choix des questions ---------
// Pondère vers les faits peu maîtrisés.
export function pickFact(tables, getFactFn, rnd = Math.random, avoid = null) {
  const items = [];
  for (const t of tables) for (let b = 0; b <= 10; b++) {
    if (avoid && avoid.a === t && avoid.b === b) continue;
    const f = getFactFn(t, b);
    const w = 1 + 3 * (1 - f.box / 5) + (f.ko > 0 ? 2 : 0) + (b === 0 || b === 1 ? -1 : 0);
    items.push({ a: t, b, w: Math.max(0.3, w) });
  }
  const sum = items.reduce((s, x) => s + x.w, 0);
  let r = rnd() * sum;
  for (const it of items) { r -= it.w; if (r <= 0) return { a: it.a, b: it.b }; }
  return { a: items[0].a, b: items[0].b };
}

// --------- Histoires (dialogue avec le personnage) ---------
export const STORIES = [
  { fr: '{c} a {a} sacs. Dans chaque sac, il y a {b} billes. Combien de billes en tout ?', ar: 'عند {c} {a} أكياس، وفي كلّ كيس {b} كريات. كم كريةً في المجموع؟', obj: 'marble' },
  { fr: 'Dans la classe, il y a {a} tables. Autour de chaque table, il y a {b} enfants. Combien d\'enfants en tout ?', ar: 'في القسم {a} طاولات، وحول كلّ طاولة {b} أطفال. كم طفلًا في القسم؟', obj: 'kid' },
  { fr: 'Maman achète {a} boîtes. Dans chaque boîte, il y a {b} gâteaux. Combien de gâteaux en tout ?', ar: 'اشترت أمّي {a} علب، وفي كلّ علبة {b} حلويات. كم حلوى اشترت؟', obj: 'cake' },
  { fr: 'Le jardinier plante {a} rangées de fleurs. Dans chaque rangée, il y a {b} fleurs. Combien de fleurs en tout ?', ar: 'زرع البستانيّ {a} صفوف من الأزهار، وفي كلّ صفّ {b} أزهار. كم زهرةً زرع؟', obj: 'flower' },
  { fr: 'Il y a {a} étagères. Sur chaque étagère, il y a {b} livres. Combien de livres en tout ?', ar: 'هناك {a} رفوف، وعلى كلّ رفّ {b} كتب. كم كتابًا على الرفوف؟', obj: 'book' },
  { fr: '{c} prépare {a} assiettes. Sur chaque assiette, elle pose {b} fraises. Combien de fraises en tout ?', ar: 'حضّرت {c} {a} صحون، ووضعت في كلّ صحن {b} حبّات فراولة. كم حبّةً في المجموع؟', obj: 'berry', female: true }
];

export function makeStory(i, rnd = Math.random) {
  const s = STORIES[i % STORIES.length];
  return { ...s, a: randInt(2, 6, rnd), b: randInt(2, 9, rnd) };
}
