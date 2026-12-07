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

// Alignement mot à mot. Renvoie, pour chaque mot de la phrase : { w, ok }.
export function compare(expected, heard, lang = 'fr') {
  const E = words(expected, lang), H = words(heard, lang);
  const n = E.length, m = H.length;
  const c = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) c[i][j] = close(E[i], H[j]) ? 1 + c[i + 1][j + 1] : Math.max(c[i + 1][j], c[i][j + 1]);
  const res = E.map(w => ({ w, ok: false }));
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (close(E[i], H[j])) { res[i].ok = true; i++; j++; }
    else if (c[i + 1][j] >= c[i][j + 1]) i++;
    else j++;
  }
  return res;
}

export function score(expected, candidates, lang = 'fr') {
  let best = null;
  for (const h of candidates.length ? candidates : ['']) {
    const r = compare(expected, h, lang);
    const ok = r.filter(x => x.ok).length;
    if (!best || ok > best.ok) best = { ok, total: r.length, words: r, heard: h };
  }
  return best;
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
  const finals = [];       // une entrée par morceau : ses variantes
  let sr = null, stopped = false, srError = '', restarts = 0;
  const startSR = () => {
    if (!SR || stopped) return;
    try {
      sr = new SR();
      sr.lang = lang === 'ar' ? 'ar-TN' : 'fr-FR';
      sr.continuous = true; sr.interimResults = false; sr.maxAlternatives = 3;
      sr.onresult = (ev) => {
        for (let k = ev.resultIndex || 0; k < ev.results.length; k++) {
          const res = ev.results[k];
          if (res.isFinal === false) continue;
          const alts = []; for (let a = 0; a < res.length; a++) alts.push(res[a].transcript);
          finals.push(alts);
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
      // Candidats : les premières variantes mises bout à bout, puis chaque variante d'un morceau unique.
      const texts = [];
      if (finals.length) texts.push(finals.map(a => a[0]).join(' '));
      if (finals.length === 1) texts.push(...finals[0].slice(1));
      return { url, texts, error: srError, recError };
    },
    cancel() { stopped = true; try { sr && sr.abort(); } catch (e) {} try { recorder && recorder.state !== 'inactive' && recorder.stop(); } catch (e) {} stream && stream.getTracks().forEach(tr => tr.stop()); }
  };
}
