// Voix (synthèse vocale du navigateur, gratuite) et micro (reconnaissance vocale).
import { S } from './store.js';

let voices = [];
const listeners = new Set();
function loadVoices() {
  try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  listeners.forEach(f => f(voices));
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}
export const onVoices = (f) => { listeners.add(f); return () => listeners.delete(f); };

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

const PREF = { fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch', 'fr'], ar: ['ar-tn', 'ar-sa', 'ar-eg', 'ar-ae', 'ar-ma', 'ar-dz', 'ar'] };
// Voix de bonne qualité connues, essayées en premier.
const GOOD = /(google|natural|neural|enhanced|premium|amélie|amelie|thomas|audrey|marie|majed|maged|tarik|laila|hoda|zariyah|hamed)/i;

export function voicesFor(l) {
  const pre = PREF[l] || PREF.fr;
  return voices.filter(v => pre.some(p => (v.lang || '').replace('_', '-').toLowerCase().startsWith(p)));
}

export function pickVoice(l) {
  const list = voicesFor(l);
  if (!list.length) return null;
  const pre = PREF[l];
  list.sort((x, y) => {
    const ix = pre.findIndex(p => x.lang.replace('_', '-').toLowerCase().startsWith(p));
    const iy = pre.findIndex(p => y.lang.replace('_', '-').toLowerCase().startsWith(p));
    const gx = GOOD.test(x.name) ? 0 : 1, gy = GOOD.test(y.name) ? 0 : 1;
    return (ix - iy) * 2 + (gx - gy) + (x.localService === y.localService ? 0 : x.localService ? -0.5 : 0.5);
  });
  return list[0];
}

let speakingCb = null;
export function onSpeaking(cb) { speakingCb = cb; }

// Lit un texte. Renvoie une promesse résolue à la fin (ou tout de suite si la voix est coupée).
export function speak(text, { lang = 'fr', pitch = 1, rate = 1, onBoundary = null, onStart = null } = {}) {
  return new Promise((resolve) => {
    if (!S().settings.voice || !ttsSupported() || !text) { resolve(false); return; }
    let done = false;
    const end = (ok) => { if (done) return; done = true; speakingCb && speakingCb(false); resolve(ok); };
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice(lang);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang === 'ar' ? 'ar-SA' : 'fr-FR';
      u.pitch = pitch;
      u.rate = Math.max(0.5, Math.min(1.5, rate * (S().settings.rate || 1)));
      u.onstart = () => { speakingCb && speakingCb(true); onStart && onStart(); };
      if (onBoundary) u.onboundary = (e) => { if (e.name !== 'sentence') onBoundary(e.charIndex); };
      u.onend = () => end(true);
      u.onerror = () => end(false);
      speechSynthesis.speak(u);
      // Sécurité : certains navigateurs n'envoient jamais « onend ».
      setTimeout(() => end(true), 2500 + text.length * 110);
    } catch (e) { end(false); }
  });
}

export function stopSpeaking() { try { ttsSupported() && speechSynthesis.cancel(); } catch (e) {} speakingCb && speakingCb(false); }

// ---- Micro ----
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const srSupported = () => !!SR;
let current = null;

// Écoute une réponse. Renvoie {ok, texts[], error}
export async function listen(lang = 'fr', opts = {}) {
  const r = await listenOnce(lang === 'ar' ? 'ar-TN' : 'fr-FR', opts);
  if (!r.ok && r.error === 'language-not-supported' && lang === 'ar') return listenOnce('ar-SA', opts);
  return r;
}

function listenOnce(code, { timeout = 9000 } = {}) {
  return new Promise((resolve) => {
    if (!SR) { resolve({ ok: false, error: 'unsupported', texts: [] }); return; }
    stopSpeaking();
    try { current && current.abort(); } catch (e) {}
    const rec = new SR();
    current = rec;
    rec.lang = code;
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    let finished = false;
    const fin = (r) => { if (finished) return; finished = true; clearTimeout(tm); try { rec.stop(); } catch (e) {} resolve(r); };
    rec.onresult = (ev) => {
      const texts = [];
      for (const res of ev.results) for (let i = 0; i < res.length; i++) texts.push(res[i].transcript);
      fin({ ok: true, texts });
    };
    rec.onerror = (ev) => fin({ ok: false, error: ev.error || 'error', texts: [] });
    rec.onend = () => fin({ ok: false, error: 'no-speech', texts: [] });
    const tm = setTimeout(() => fin({ ok: false, error: 'timeout', texts: [] }), timeout);
    try { rec.start(); } catch (e) { fin({ ok: false, error: 'start', texts: [] }); }
  });
}

export function stopListening() { try { current && current.abort(); } catch (e) {} }
