// Révision espacée (boîtes de Leitner) pour les faits de multiplication.
// box 0 = jamais vu, 1 = à revoir vite, 5 = bien su.
export const INTERVAL_DAYS = [0, 0, 1, 3, 7, 16];
const DAY = 864e5;

export const key = (a, b) => a + 'x' + b;

export function getFact(facts, a, b) {
  return facts[key(a, b)] || { box: 0, due: 0, ok: 0, ko: 0, seen: 0, last: 0 };
}

// Met à jour un fait après une réponse. ms = temps de réponse.
export function update(facts, a, b, correct, ms = 4000, now = Date.now()) {
  const f = { ...getFact(facts, a, b) };
  f.seen++;
  if (correct) {
    f.ok++;
    const fast = ms < 7000;
    if (fast || f.box < 2) f.box = Math.min(5, f.box + 1);
  } else {
    f.ko++;
    f.box = 1;
  }
  f.due = now + INTERVAL_DAYS[f.box] * DAY;
  f.last = now;
  facts[key(a, b)] = f;
  return f;
}

export const mastery = (facts, a, b) => getFact(facts, a, b).box / 5;

export function tableMastery(facts, t) {
  let s = 0;
  for (let b = 0; b <= 10; b++) s += mastery(facts, t, b);
  return s / 11;
}

export const starsFor = (m) => (m >= 0.9 ? 3 : m >= 0.6 ? 2 : m >= 0.3 ? 1 : 0);

// Faits difficiles : erreurs récentes ou boîte basse après avoir été vus.
export function weakFacts(facts, tables = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  const out = [];
  for (const t of tables) for (let b = 0; b <= 10; b++) {
    const f = getFact(facts, t, b);
    if (f.seen > 0 && (f.box <= 2 || f.ko > f.ok)) out.push({ a: t, b, score: f.box - f.ko * 0.5 });
  }
  return out.sort((x, y) => x.score - y.score);
}

// Tables ayant au moins un fait faible.
export function weakTables(facts) {
  const s = new Set(weakFacts(facts).map(f => f.a));
  return [...s].sort((a, b) => a - b);
}

// Révision du jour : faits arrivés à échéance, puis faibles, puis nouveaux.
export function dailyReview(facts, { n = 10, now = Date.now(), pool = [2, 3, 4, 5], rnd = Math.random } = {}) {
  const chosen = [];
  const has = (a, b) => chosen.some(c => c.a === a && c.b === b);
  const due = [];
  for (let t = 0; t <= 10; t++) for (let b = 0; b <= 10; b++) {
    const f = getFact(facts, t, b);
    if (f.seen > 0 && f.due <= now) due.push({ a: t, b, box: f.box, r: rnd() });
  }
  due.sort((x, y) => x.box - y.box || x.r - y.r);
  for (const d of due) { if (chosen.length >= n) break; chosen.push({ a: d.a, b: d.b }); }
  for (const w of weakFacts(facts)) { if (chosen.length >= n) break; if (!has(w.a, w.b)) chosen.push({ a: w.a, b: w.b }); }
  let guard = 0;
  while (chosen.length < n && guard++ < 500) {
    const a = pool[Math.floor(rnd() * pool.length)];
    const b = Math.floor(rnd() * 11);
    const f = getFact(facts, a, b);
    if (!has(a, b) && (f.box < 5 || guard > 200)) chosen.push({ a, b });
  }
  // mélange
  for (let i = chosen.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [chosen[i], chosen[j]] = [chosen[j], chosen[i]]; }
  return chosen;
}

// Nombre de faits à réviser aujourd'hui (pour la pastille de l'accueil).
export function dueCount(facts, now = Date.now()) {
  let c = 0;
  for (const k in facts) { const f = facts[k]; if (f.seen > 0 && f.due <= now) c++; }
  return c;
}
