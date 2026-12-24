// Petits outils d'interface partagés.
import { S } from './store.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const eqs = (s) => esc(s).replace(/([0-9]+(?:\s*[×+−=→←]\s*[0-9]+)+(?:\s*[=]\s*[0-9]+)?)/g, '<span class="eq">$1</span>');
export const sleep = (ms) => new Promise(r => setTimeout(r, ms));

let toastT;
export function toast(msg, ms = 2200) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms);
}

export function confetti(n = 36) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#FF8A3D', '#FFD34E', '#2E6BE6', '#22A45D', '#E94B5F', '#7B5CE0'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i');
    d.className = 'confetti';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = colors[i % colors.length];
    d.style.animationDelay = Math.random() * 0.5 + 's';
    d.style.animationDuration = 1.4 + Math.random() + 's';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3200);
  }
}

// Sons générés (aucun fichier, aucun coût).
let ac;
export function sfx(kind) {
  if (!S().settings.sfx) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const notes = { ok: [660, 880], ko: [300, 220], win: [523, 659, 784, 1046], tap: [520] }[kind] || [440];
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = kind === 'ko' ? 'triangle' : 'sine';
      o.frequency.value = f;
      const t0 = ac.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
      o.connect(g).connect(ac.destination);
      o.start(t0); o.stop(t0 + 0.2);
    });
  } catch (e) {}
}

export const ICON = {
  star: (on = true) => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="${on ? '#FFC21A' : '#D6E2F3'}" stroke="${on ? '#E0A100' : '#C5D3E8'}" stroke-width="1"/></svg>`,
  sound: (on) => on
    ? `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  lock: `<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`,
  mic: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,
  basketStar: `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#FFC21A" stroke="#E0A100" stroke-width="1.2"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" class="apple"><path d="M12 7c-2-2-7-1.5-7 4 0 5 3.5 9 5.5 9 1 0 1-.6 1.5-.6s.5.6 1.5.6c2 0 5.5-4 5.5-9 0-5.5-5-6-7-4z" fill="#E94B5F"/><path d="M12 7c0-2 1-4 3-4" stroke="#6B3E1E" stroke-width="1.6" fill="none"/><path d="M13 5c2-1.5 4-1 4-1s-1 2.4-4 1z" fill="#22A45D"/></svg>`,
  math: `<svg viewBox="0 0 24 24"><path d="M6 6l5 5M11 6l-5 5M14 8.5h6M17 5.5v6M5 17h6M14 15.5h6M14 18.5h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  arabe: `<svg viewBox="0 0 24 24"><text x="12" y="17" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Baloo Bhaijaan 2, Tahoma, sans-serif">ع</text></svg>`,
  francais: `<svg viewBox="0 0 24 24"><text x="12" y="17" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Baloo Bhaijaan 2, sans-serif">Aa</text></svg>`,
  eveil: `<svg viewBox="0 0 24 24"><path d="M12 21c0-6 0-9 6-14-7 0-10 3-10 8 0 2 1.5 3.5 4 6z" fill="#fff"/><path d="M12 21c0-4-2-7-6-9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  islam: `<svg viewBox="0 0 24 24"><path d="M3 6c3-1 6-1 9 1v13c-3-2-6-2-9-1z M21 6c-3-1-6-1-9 1v13c3-2 6-2 9-1z" fill="#fff"/><path d="M12 7v13" stroke="rgba(0,0,0,.2)" stroke-width="1.4"/></svg>`,
  book: `<svg viewBox="0 0 24 24"><path d="M3 5.5C6 4 9 4 12 6c3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="#fff" stroke-width="2.2"/></svg>`,
  discover: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M15.5 15.5L20 20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  hand: `<svg viewBox="0 0 24 24"><path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11V4a1.5 1.5 0 0 1 3 0v7V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L3.8 14a1.6 1.6 0 0 1 2.6-1.8z" fill="#fff"/></svg>`,
  holes: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="4" rx="2" fill="#fff"/><rect x="3" y="10" width="8" height="4" rx="2" fill="#fff"/><rect x="13" y="10" width="8" height="4" rx="2" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="2 2"/><rect x="3" y="16" width="18" height="4" rx="2" fill="#fff"/></svg>`,
  cards: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="9" height="13" rx="2" fill="#fff" transform="rotate(-8 7 11)"/><rect x="12" y="5" width="9" height="13" rx="2" fill="#fff" opacity=".8" transform="rotate(8 17 11)"/></svg>`,
  link: `<svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="2.6" fill="#fff"/><circle cx="19" cy="18" r="2.6" fill="#fff"/><circle cx="5" cy="18" r="2.6" fill="#fff"/><circle cx="19" cy="6" r="2.6" fill="#fff"/><path d="M7 7l10 10M7 17L17 7" stroke="#fff" stroke-width="2"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#fff"/></svg>`,
  chat: `<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="#fff"/><circle cx="9" cy="10.5" r="1.4" fill="#2E6BE6"/><circle cx="12" cy="10.5" r="1.4" fill="#2E6BE6"/><circle cx="15" cy="10.5" r="1.4" fill="#2E6BE6"/></svg>`,
  repeat: `<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  quiz: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.3" fill="#fff"/></svg>`,
  sort: `<svg viewBox="0 0 24 24"><rect x="3" y="13" width="7" height="8" rx="2" fill="#fff"/><rect x="14" y="13" width="7" height="8" rx="2" fill="#fff"/><rect x="8" y="3" width="8" height="6" rx="2" fill="#fff"/><path d="M12 9v2M12 11l-5 2M12 11l5 2" stroke="#fff" stroke-width="1.8" fill="none"/></svg>`,
  odd: `<svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="3.2" fill="#fff"/><circle cx="17" cy="7" r="3.2" fill="#fff"/><circle cx="7" cy="17" r="3.2" fill="#fff"/><rect x="13.8" y="13.8" width="6.4" height="6.4" rx="1" fill="#fff"/><path d="M12 22L22 12" stroke="#fff" stroke-width="2"/></svg>`,
  clock: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M12 7v5l3.5 2" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`,
  race: `<svg viewBox="0 0 24 24"><path d="M5 22V3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M5 4h14l-3 4.5 3 4.5H5z" fill="#fff"/></svg>`,
  hop: `<svg viewBox="0 0 24 24"><path d="M2.5 18c1.5-7 6-7 7.5 0M10 18c1.5-7 6-7 7.5 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 2.5"/><circle cx="2.8" cy="19.5" r="1.8" fill="#fff"/><circle cx="10" cy="19.5" r="1.8" fill="#fff"/><circle cx="17.5" cy="19.5" r="1.8" fill="#fff"/><path d="M19 6l2.5 2.5L19 11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
  grid: `<svg viewBox="0 0 24 24">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${3+c*6.5}" y="${3+r*6.5}" width="5" height="5" rx="1.2" fill="#fff" opacity="${(r*3+c)%3===2?1:.45}"/>`).join('')).join('')}</svg>`,
  puzzle: `<svg viewBox="0 0 24 24"><rect x="3" y="6" width="8" height="12" rx="2.5" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2.5 2"/><text x="7" y="15.5" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif">?</text><path d="M14 9.5h7M14 14.5h7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  medal: `<svg viewBox="0 0 24 24"><path d="M7 2h4l2 6-3 1zM17 2h-4l-2 6 3 1z" fill="#E94B5F"/><circle cx="12" cy="15" r="6" fill="#FFC21A" stroke="#E0A100"/><path d="M12 12l1 2h2l-1.6 1.3.6 2.1-2-1.2-2 1.2.6-2.1L9 14h2z" fill="#fff"/></svg>`
};

export const starsHTML = (n, max = 3) => `<span class="stars" aria-label="${n}/${max}">${Array.from({ length: max }, (_, i) => ICON.star(i < n)).join('')}</span>`;

// Fenêtre de confirmation intégrée (pas de confirm() du navigateur).
export function confirmBox(text, yes, no) {
  return new Promise((resolve) => {
    const m = document.getElementById('modal');
    m.innerHTML = `<div class="card stack"><p style="font-weight:700">${esc(text)}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost small" data-v="0">${esc(no)}</button><button class="btn orange small" data-v="1">${esc(yes)}</button></div></div>`;
    m.hidden = false;
    m.onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b && e.target !== m) return; m.hidden = true; resolve(b ? b.dataset.v === '1' : false); };
  });
}

// Pavé numérique pour répondre sans clavier.
export function keypad(root, { onSubmit, max = 3 }) {
  let val = '';
  root.innerHTML = `<div class="display" data-k="disp">&nbsp;</div><div class="pad" style="margin-top:10px">
    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}
    <button class="del" data-n="del" aria-label="Effacer">⌫</button><button data-n="0">0</button><button class="ok" data-n="ok" aria-label="Valider">OK</button></div>`;
  const disp = root.querySelector('[data-k=disp]');
  const show = () => { disp.innerHTML = val ? esc(val) : '&nbsp;'; };
  root.querySelector('.pad').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const n = b.dataset.n;
    if (n === 'del') val = val.slice(0, -1);
    else if (n === 'ok') { if (val !== '') { const v = Number(val); val = ''; show(); onSubmit(v); } return; }
    else if (val.length < max) val = (val === '0' ? '' : val) + n;
    sfx('tap'); show();
  });
  return { clear() { val = ''; show(); }, set(v) { val = String(v); show(); } };
}

// Glisser-déposer tactile (pointer events) + mode « toucher puis toucher ».
// items : éléments déplaçables ; targetSel : sélecteur des cibles ; onDrop(item, target) -> bool
export function dragDrop(root, { itemSel, targetSel, onDrop, onSelect }) {
  let sel = null;
  root.addEventListener('pointerdown', (e) => {
    const item = e.target.closest(itemSel);
    if (!item || !root.contains(item) || item.classList.contains('used')) return;
    e.preventDefault();
    const r = item.getBoundingClientRect();
    const startX = e.clientX, startY = e.clientY;
    let ghost = null, moved = false, over = null;
    const move = (ev) => {
      const dx = ev.clientX - startX, dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 8) return;
      if (!moved) {
        moved = true;
        ghost = item.cloneNode(true);
        ghost.classList.add('dragging');
        ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px'; ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
        document.body.appendChild(ghost);
        item.style.opacity = '.3';
      }
      ghost.style.left = (r.left + dx) + 'px'; ghost.style.top = (r.top + dy) + 'px';
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const tgt = el && el.closest(targetSel);
      if (over && over !== tgt) over.classList.remove('over');
      over = tgt && root.contains(tgt) ? tgt : null;
      if (over) over.classList.add('over');
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      item.style.opacity = '';
      if (ghost) ghost.remove();
      if (over) over.classList.remove('over');
      if (moved) { if (over) onDrop(item, over); clearSel(); return; }
      // simple toucher : sélection
      if (sel === item) { clearSel(); return; }
      clearSel(); sel = item; item.classList.add('sel'); onSelect && onSelect(item);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
  root.addEventListener('click', (e) => {
    const tgt = e.target.closest(targetSel);
    if (!tgt || !root.contains(tgt)) return;
    if (sel) { const it = sel; clearSel(); onDrop(it, tgt); }
  });
  function clearSel() { if (sel) sel.classList.remove('sel'); sel = null; }
  return { clear: clearSel, get selected() { return sel; } };
}
