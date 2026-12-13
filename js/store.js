// Sauvegarde locale de la progression (sur l'appareil de l'enfant).
const KEY = 'lynou.v1';

export function defaults() {
  return {
    v: 1,
    settings: { lang: 'ar', langV: 2, voice: true, sfx: true, rate: 0.95, pin: '1234', pinChanged: false, multTables: [2, 3, 4, 5], weakOnly: false },
    child: { name: '', character: 'poupou', onboarded: false },
    xp: 0,
    badges: [],
    facts: {},     // multiplication : "a x b" -> {box, due, ok, ko, seen, last}
    acts: {},      // "lesson:activity" -> {stars, plays, done, best}
    resume: {},    // activités en cours
    missed: {},    // leçons génériques : questions ratées à revoir
    days: {},      // "AAAA-MM-JJ" -> secondes d'utilisation
    counters: { oralOk: 0, bestStreak: 0 },
    culture: [],   // vidéos ajoutées par la maman sur cet appareil {id, title, url}
    lastRoute: ''
  };
}

let state = defaults();

function merge(d, s) {
  for (const k of Object.keys(s || {})) {
    const sv = s[k], dv = d[k];
    if (sv && typeof sv === 'object' && !Array.isArray(sv) && dv && typeof dv === 'object' && !Array.isArray(dv)) d[k] = merge(dv, sv);
    else d[k] = sv;
  }
  return d;
}

export function load(storage = globalThis.localStorage) {
  try {
    const raw = storage && storage.getItem(KEY);
    state = raw ? merge(defaults(), JSON.parse(raw)) : defaults();
    // v1.1 : l'application passe en arabe par défaut
    if (state.settings.langV !== 2) { state.settings.lang = 'ar'; state.settings.langV = 2; }
  } catch (e) { state = defaults(); }
  return state;
}

export function save(storage = globalThis.localStorage) {
  try { storage && storage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
}

export const S = () => state;

export function exportData() { return JSON.stringify({ app: 'lynou', exported: new Date().toISOString(), data: state }); }

export function importData(txt) {
  const o = JSON.parse(txt);
  const data = o && o.data ? o.data : o;
  if (!data || data.v !== 1) throw new Error('format');
  state = merge(defaults(), data);
  save();
  return state;
}

export function resetProgress() {
  const keep = { settings: state.settings, child: state.child };
  state = defaults();
  state.settings = keep.settings; state.child = keep.child;
  save();
}

export function today(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

export function addTime(sec) { const d = today(); state.days[d] = (state.days[d] || 0) + sec; }

export function addXp(n) { state.xp = Math.max(0, (state.xp || 0) + n); }

export function recordActivity(id, stars, extra = {}) {
  const a = state.acts[id] || { stars: 0, plays: 0, done: false, best: 0 };
  a.plays++; a.done = true; a.stars = Math.max(a.stars, stars);
  if (extra.best != null) a.best = Math.max(a.best || 0, extra.best);
  a.last = Date.now();
  state.acts[id] = a;
  save();
  return a;
}

export function setResume(id, data) { if (data) state.resume[id] = data; else delete state.resume[id]; save(); }
export function getResume(id) { return state.resume[id]; }

// Demande au navigateur de ne pas effacer les données (si possible).
export async function persist() {
  try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) {}
  return false;
}
