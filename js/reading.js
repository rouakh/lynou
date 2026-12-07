// Lecture à voix haute : enregistrer la voix de l'enfant, la réécouter,
// et comparer ce que le micro a compris avec la phrase du texte (mot par mot).
import { stopSpeaking } from './voice.js';

const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const canRecord = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder !== 'undefined';
export const canCheck = () => !!SR;

const FR_NUM = ['zero', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix sept', 'dix huit', 'dix neuf', 'vingt'];

// Mots normalisés : minuscules, sans accents ni tashkeel, sans ponctuation ; « l'école » → « l ecole ».
export function words(s, lang = 'fr') {
  let x = String(s).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْٰ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[’'`\-]/g, ' ');
  if (lang === 'fr') x = x.replace(/\b(\d{1,2})\b/g, (m, n) => (+n <= 20 ? FR_NUM[+n] : m)).replace(/œ/g, 'oe');
  return x.replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean);
}

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Deux mots « pareils » : identiques, ou presque (pluriel, une lettre de différence sur un mot long).
export const close = (a, b) => a === b || (Math.min(a.length, b.length) >= 4 && lev(a, b) <= (Math.max(a.length, b.length) >= 8 ? 2 : 1)) || (a.length >= 3 && (a + 's' === b || b + 's' === a || a + 'x' === b || b + 'x' === a));

// Clé « phonétique » simple pour le français : les mots qui se prononcent presque pareil ont la même clé
// (lettres muettes à la fin, h muet, eau/au/o, ai/ei/è/é/e, qu/c/k, lettres doublées…).
export function fkey(w) {
  let x = w.replace(/^h/, '').replace(/ph/g, 'f').replace(/qu/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k')
    .replace(/g(?=[eiy])/g, 'j').replace(/gu(?=[eiy])/g, 'g').replace(/eau|au/g, 'o').replace(/ai|ei/g, 'e').replace(/y/g, 'i')
    .replace(/([a-z])\1/g, '$1').replace(/(er|ez|et)$/, 'e');
  if (x.length > 2) x = x.replace(/(ent|s|x|t|d|p)$/, '');
  if (x.length > 2) x = x.replace(/e$/, '');
  return x || w;
}
// Variante arabe : sans « و » ni « ال » au début.
const akey = (w) => w.replace(/^و(?=..)/, '').replace(/^(ال|ل)(?=..)/, '');
const SMALL = { fr: new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'a', 'au', 'aux', 'et', 'est', 'en', 'se', 's', 'sa', 'son', 'ses', 'ce', 'c', 'il', 'elle', 'je', 'j', 'me', 'm', 'ne', 'n', 'y', 'ou', 'on', 'qu']), ar: new Set(['في', 'من', 'على', 'الى', 'عن', 'و', 'ثم', 'هو', 'هي']) };
const same = (a, b, lang) => {
  if (close(a, b)) return true;
  const ka = lang === 'ar' ? akey(a) : fkey(a), kb = lang === 'ar' ? akey(b) : fkey(b);
  return ka === kb || (Math.min(ka.length, kb.length) >= 4 && lev(ka, kb) <= (Math.max(ka.length, kb.length) >= 7 ? 2 : 1));
};

// Lecture d'une débutante : un mot est « lu » s'il a été entendu n'importe où dans ce que le micro a compris
// (toutes les variantes), même un peu déformé. Les petits mots (le, la, de…) ne comptent pas, sauf s'il n'y a qu'eux.
export function compare(expected, heardList, lang = 'fr') {
  const E = words(expected, lang);
  const bag = [...new Set((Array.isArray(heardList) ? heardList : [heardList]).flatMap(h => words(h, lang)))];
  const small = SMALL[lang] || SMALL.fr;
  const allSmall = E.every(w => small.has(w));
  return E.map(w => {
    const counts = allSmall || !small.has(w);
    return { w, counts, ok: bag.some(h => same(w, h, lang)) };
  });
}

export function score(expected, candidates, lang = 'fr') {
  const r = compare(expected, candidates || [], lang);
  const c = r.filter(x => x.counts);
  return { ok: c.filter(x => x.ok).length, total: c.length, words: r };
}

// Lien entre les mots affichés de la phrase et les mots normalisés (« l'école » donne 2 mots normalisés).
export function displayWords(sentence, lang = 'fr') {
  return sentence.split(/\s+/).filter(Boolean).map(tok => ({ tok, n: words(tok, lang).length }));
}

// Enregistrement + écoute en même temps. Renvoie un contrôleur { stop(): Promise<{url, texts, error, recError}> }.
export async function startReading(lang = 'fr') {
  stopSpeaking();
  let stream = null, recorder = null, chunks = [], recError = '';
  if (canRecord()) {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const types = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];
      const type = types.find(x => window.MediaRecorder.isTypeSupported?.(x));
      recorder = new window.MediaRecorder(stream, type ? { mimeType: type } : undefined);
      recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      recorder.start();
    } catch (e) { recError = e && e.name === 'NotAllowedError' ? 'denied' : 'record'; stream = null; recorder = null; }
  } else recError = 'unsupported';

  // Reconnaissance continue : on relance si le navigateur s'arrête tout seul pendant la lecture.
  const sessions = [];     // une liste de morceaux par démarrage ; chaque morceau = ses variantes (provisoires ou finales)
  let sr = null, stopped = false, srError = '', restarts = 0;
  const startSR = () => {
    if (!SR || stopped) return;
    try {
      sr = new SR();
      sr.lang = lang === 'ar' ? 'ar-TN' : 'fr-FR';
      sr.continuous = true; sr.interimResults = true; sr.maxAlternatives = 3;
      const cur = []; sessions.push(cur);
      sr.onresult = (ev) => {
        // iPhone et Android n'envoient pas tous « isFinal » de la même façon : on garde la dernière version de chaque morceau.
        for (let k = ev.resultIndex || 0; k < ev.results.length; k++) {
          const res = ev.results[k];
          const alts = []; for (let a = 0; a < res.length; a++) if (res[a].transcript) alts.push(res[a].transcript);
          if (alts.length) cur[k] = alts;
        }
      };
      sr.onerror = (ev) => { srError = ev.error || 'error'; if (srError === 'language-not-supported' && sr.lang === 'ar-TN') { srError = ''; sr.lang = 'ar-SA'; } };
      sr.onend = () => { if (!stopped && restarts < 6 && !['not-allowed', 'service-not-allowed', 'audio-capture'].includes(srError)) { restarts++; startSR(); } };
      const track = stream && stream.getAudioTracks()[0];
      sr.start(track); // les navigateurs récents écoutent la même piste que l'enregistreur ; les autres ignorent l'argument
    } catch (e) { srError = 'start'; }
  };
  startSR();

  return {
    canCheck: !!SR,
    async stop() {
      stopped = true;
      try { sr && sr.stop(); } catch (e) {}
      const url = await new Promise((resolve) => {
        if (!recorder) { resolve(null); return; }
        recorder.onstop = () => resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })) : null);
        try { recorder.state !== 'inactive' ? recorder.stop() : recorder.onstop(); } catch (e) { resolve(null); }
      });
      stream && stream.getTracks().forEach(tr => tr.stop());
      await new Promise(r => setTimeout(r, SR ? 700 : 0)); // laisse arriver le dernier résultat
      try { sr && sr.abort(); } catch (e) {}
      // Tout ce qui a été entendu : chaque variante de chaque morceau.
      const texts = [];
      for (const cur of sessions) for (const alts of cur) if (alts) texts.push(...alts);
      return { url, texts, error: srError, recError };
    },
    cancel() { stopped = true; try { sr && sr.abort(); } catch (e) {} try { recorder && recorder.state !== 'inactive' && recorder.stop(); } catch (e) {} stream && stream.getTracks().forEach(tr => tr.stop()); }
  };
}
