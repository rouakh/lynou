// Personnages virtuels : dessins originaux en SVG, humeurs et voix.
import { S } from './store.js';
import { lang } from './i18n.js';
import { speak, onSpeaking } from './voice.js';
import { speechify } from './mult/logic.js';

export const CHARACTERS = {
  poupou: { name: { fr: 'Poupou le perroquet', ar: 'بُوبُو الْبَبَّغَاءُ' }, short: { fr: 'Poupou', ar: 'بُوبُو' }, pitch: 1.3, rate: 0.95, female: false },
  bip: { name: { fr: 'Bip le robot', ar: 'بِيب الرُّوبُوتُ' }, short: { fr: 'Bip', ar: 'بِيب' }, pitch: 0.85, rate: 0.95, female: false },
  mimi: { name: { fr: 'Mimi la chatte', ar: 'مِيمِي الْقِطَّةُ' }, short: { fr: 'Mimi', ar: 'مِيمِي' }, pitch: 1.3, rate: 1.0, female: true }
};

// « nour » (l'ancienne chouette) est devenue Poupou le perroquet.
export const charId = () => { const c = S().child.character; return CHARACTERS[c] ? c : 'poupou'; };
export const charName = (id = charId()) => CHARACTERS[id].short[lang()];

export function svg(id) {
  if (id === 'bip') return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="114" rx="34" ry="5" fill="#000" opacity=".12"/>
    <line x1="60" y1="18" x2="60" y2="6" stroke="#5B6785" stroke-width="4"/><circle cx="60" cy="6" r="6" fill="#FF8A3D"/>
    <rect x="22" y="18" width="76" height="56" rx="18" fill="#7FB2FF"/><rect x="22" y="18" width="76" height="14" rx="7" fill="#A9CBFF"/>
    <rect x="30" y="30" width="60" height="34" rx="12" fill="#1E2A44"/>
    <g class="blink"><circle cx="46" cy="44" r="7" fill="#5CF2C2"/><circle cx="74" cy="44" r="7" fill="#5CF2C2"/></g>
    <rect class="mouth" x="50" y="54" width="20" height="5" rx="2.5" fill="#5CF2C2"/>
    <rect x="34" y="76" width="52" height="34" rx="12" fill="#5B8FE8"/><circle cx="60" cy="92" r="7" fill="#FFD34E"/>
    <rect x="14" y="80" width="14" height="24" rx="7" fill="#7FB2FF"/><rect x="92" y="80" width="14" height="24" rx="7" fill="#7FB2FF"/>
  </svg>`;
  if (id === 'mimi') return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="114" rx="34" ry="5" fill="#000" opacity=".12"/>
    <path d="M86 100 q22 -6 18 -30" fill="none" stroke="#F29A4A" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="60" cy="92" rx="30" ry="22" fill="#F29A4A"/><ellipse cx="60" cy="96" rx="17" ry="14" fill="#FFE2C2"/>
    <path d="M26 30 L34 6 L50 24 Z M94 30 L86 6 L70 24 Z" fill="#F29A4A"/><path d="M31 25 L35 13 L43 23 Z M89 25 L85 13 L77 23 Z" fill="#FFB7C5"/>
    <circle cx="60" cy="46" r="34" fill="#F7A85A"/>
    <path d="M44 20 q16 6 32 0" fill="none" stroke="#D97F2E" stroke-width="4" stroke-linecap="round"/>
    <g class="blink"><ellipse cx="47" cy="44" rx="6" ry="8" fill="#1E2A44"/><ellipse cx="73" cy="44" rx="6" ry="8" fill="#1E2A44"/>
    <circle cx="49" cy="41" r="2.2" fill="#fff"/><circle cx="75" cy="41" r="2.2" fill="#fff"/></g>
    <path d="M56 56 h8 l-4 5 z" fill="#E9667A"/>
    <ellipse class="mouth" cx="60" cy="65" rx="5" ry="3" fill="#B23A50"/>
    <circle cx="38" cy="58" r="5" fill="#FF9BAA" opacity=".6"/><circle cx="82" cy="58" r="5" fill="#FF9BAA" opacity=".6"/>
    <path d="M22 54 h14 M22 61 h14 M84 54 h14 M84 61 h14" stroke="#8A5A2B" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
  // Poupou le perroquet (dessin original)
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="114" rx="30" ry="5" fill="#000" opacity=".12"/>
    <path d="M52 96 L40 118 L50 116 L56 100 Z" fill="#2E6BE6"/><path d="M60 98 L56 120 L65 116 L66 100 Z" fill="#FFB020"/><path d="M66 96 L76 118 L68 117 L62 100 Z" fill="#E94B5F"/>
    <path d="M58 8 q-6 -6 -14 -2 q8 2 10 8 z M62 7 q2 -8 10 -8 q-4 6 -4 11 z M66 10 q8 -5 14 0 q-8 1 -10 6 z" fill="#E94B5F"/>
    <ellipse cx="60" cy="70" rx="30" ry="34" fill="#25B865"/>
    <ellipse cx="60" cy="80" rx="18" ry="22" fill="#FFE27A"/>
    <path d="M30 58 q-12 22 4 42 q14 -6 14 -26 q-4 -14 -18 -16z" fill="#1A9A52"/><path d="M90 58 q12 22 -4 42 q-14 -6 -14 -26 q4 -14 18 -16z" fill="#1A9A52"/>
    <path d="M34 72 q8 4 12 14 M86 72 q-8 4 -12 14" fill="none" stroke="#2E6BE6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="40" r="28" fill="#2FCB72"/>
    <ellipse cx="45" cy="40" rx="11" ry="12" fill="#fff"/><ellipse cx="75" cy="40" rx="11" ry="12" fill="#fff"/>
    <g class="blink"><circle cx="46" cy="41" r="6" fill="#1E2A44"/><circle cx="74" cy="41" r="6" fill="#1E2A44"/>
    <circle cx="48" cy="38.5" r="2.2" fill="#fff"/><circle cx="76" cy="38.5" r="2.2" fill="#fff"/></g>
    <circle cx="36" cy="54" r="5" fill="#FF9BAA" opacity=".55"/><circle cx="84" cy="54" r="5" fill="#FF9BAA" opacity=".55"/>
    <path d="M50 50 q10 -6 20 0 q-2 14 -10 18 q-8 -4 -10 -18z" fill="#FF8A3D"/>
    <path class="mouth" d="M54 58 q6 4 12 0 q-2 6 -6 8 q-4 -2 -6 -8z" fill="#C2570C"/>
    <path d="M48 112 v4 M54 112 v4 M66 112 v4 M72 112 v4" stroke="#FF8A3D" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

// Bloc « personnage + bulle ». Renvoie le HTML ; brancher ensuite avec bindHero().
export function heroHTML(text, { big = false, id = charId() } = {}) {
  return `<div class="hero ${big ? 'big' : ''}"><div class="char" data-char="${id}">${svg(id)}</div>
    <div class="bubble"><button class="say" aria-label="Écouter"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><span class="btext">${text}</span></div></div>`;
}

let activeChar = null;
onSpeaking((on) => { if (activeChar) activeChar.classList.toggle('talk', on); });

export function mood(root, m) {
  const el = root.querySelector('.char');
  if (!el) return;
  el.classList.remove('happy', 'cheer', 'think', 'sad');
  void el.offsetWidth;
  if (m) el.classList.add(m);
}

// Le personnage dit un texte (bulle + voix).
export function say(root, html, { speakText, speakNow = true, m } = {}) {
  const hero = root.querySelector('.hero');
  if (!hero) return Promise.resolve();
  const span = hero.querySelector('.btext');
  span.innerHTML = html;
  const spoken = speakText ?? speechify(span.textContent, lang());
  hero.dataset.speech = spoken;
  if (m) mood(root, m);
  if (speakNow) return talk(hero, spoken);
  return Promise.resolve();
}

export function talk(hero, text) {
  const c = CHARACTERS[charId()];
  activeChar = hero.querySelector('.char');
  return speak(text, { lang: lang(), pitch: c.pitch, rate: c.rate });
}

export function bindHero(root) {
  const hero = root.querySelector('.hero');
  if (!hero) return;
  const span = hero.querySelector('.btext');
  hero.dataset.speech = speechify(span.textContent, lang());
  hero.querySelector('.say').onclick = () => talk(hero, hero.dataset.speech);
}
