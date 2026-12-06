// Personnages virtuels : dessins originaux en SVG, humeurs et voix.
import { S } from './store.js';
import { lang } from './i18n.js';
import { speak, onSpeaking } from './voice.js';
import { speechify } from './mult/logic.js';

export const CHARACTERS = {
  nour: { name: { fr: 'Nour la chouette', ar: 'نُور الْبُومَةُ' }, short: { fr: 'Nour', ar: 'نُور' }, pitch: 1.15, rate: 0.95, female: true },
  bip: { name: { fr: 'Bip le robot', ar: 'بِيب الرُّوبُوتُ' }, short: { fr: 'Bip', ar: 'بِيب' }, pitch: 0.85, rate: 0.95, female: false },
  mimi: { name: { fr: 'Mimi la chatte', ar: 'مِيمِي الْقِطَّةُ' }, short: { fr: 'Mimi', ar: 'مِيمِي' }, pitch: 1.3, rate: 1.0, female: true }
};

export const charId = () => (CHARACTERS[S().child.character] ? S().child.character : 'nour');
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
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="114" rx="34" ry="5" fill="#000" opacity=".12"/>
    <path d="M28 26 L36 8 L48 22 Z M92 26 L84 8 L72 22 Z" fill="#6A4CC9"/>
    <ellipse cx="60" cy="66" rx="40" ry="46" fill="#7B5CE0"/>
    <ellipse cx="60" cy="82" rx="26" ry="26" fill="#E9E1FF"/>
    <path d="M44 74 q4 4 8 0 M56 84 q4 4 8 0 M68 74 q4 4 8 0 M48 94 q4 4 8 0 M62 94 q4 4 8 0" fill="none" stroke="#B8A6F2" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M20 64 q-6 24 14 38 q2 -20 -14 -38z M100 64 q6 24 -14 38 q-2 -20 14 -38z" fill="#5E42BF"/>
    <circle cx="42" cy="44" r="17" fill="#fff"/><circle cx="78" cy="44" r="17" fill="#fff"/>
    <g class="blink"><circle cx="44" cy="45" r="8" fill="#1E2A44"/><circle cx="76" cy="45" r="8" fill="#1E2A44"/>
    <circle cx="47" cy="42" r="2.6" fill="#fff"/><circle cx="79" cy="42" r="2.6" fill="#fff"/></g>
    <path class="mouth" d="M53 56 L67 56 L60 67 Z" fill="#FFB020"/>
    <path d="M44 110 v4 M50 110 v4 M70 110 v4 M76 110 v4" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/>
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
