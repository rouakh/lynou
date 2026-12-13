// Dessins originaux (SVG) pour les maths et l'éveil : polygones, angles, table de Pythagore, respiration.
const wrap = (body, vb = '0 0 100 100', style = '') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"${style ? ` style="${style}"` : ''} aria-hidden="true">${body}</svg>`;

const P = {
  tri: [[50, 10], [92, 86], [8, 86]],
  triR: [[14, 14], [14, 86], [88, 86]],
  carre: [[18, 18], [82, 18], [82, 82], [18, 82]],
  rect: [[6, 26], [94, 26], [94, 74], [6, 74]],
  trapeze: [[30, 22], [70, 22], [94, 80], [6, 80]],
  losange: [[50, 6], [90, 50], [50, 94], [10, 50]],
  quad: [[10, 30], [80, 12], [92, 72], [24, 88]],
  penta: [[50, 6], [94, 38], [77, 90], [23, 90], [6, 38]],
  maison: [[50, 8], [90, 40], [90, 90], [10, 90], [10, 40]],
  fleche: [[8, 28], [62, 28], [94, 50], [62, 72], [8, 72]],
  hexa: [[28, 10], [72, 10], [94, 50], [72, 90], [28, 90], [6, 50]],
  hexaL: [[6, 30], [40, 14], [94, 22], [94, 72], [40, 86], [6, 70]]
};
export const SIDES = { tri: 3, triR: 3, carre: 4, rect: 4, trapeze: 4, losange: 4, quad: 4, penta: 5, maison: 5, fleche: 5, hexa: 6, hexaL: 6 };
const COLORS = ['#4F8DF5', '#F5A23C', '#55B96E', '#E66A8B', '#9C6ADE', '#F2C230'];

// Un polygone. dots : marque les sommets (رُؤُوس).
export function shape(name, { color, dots = false } = {}) {
  const pts = P[name];
  const c = color || COLORS[(SIDES[name] - 3) % COLORS.length];
  return wrap(`<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${c}" fill-opacity=".85" stroke="#2B3A55" stroke-width="3" stroke-linejoin="round"/>` +
    (dots ? pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#E2374B" stroke="#fff" stroke-width="1.5"/>`).join('') : ''));
}

// Un angle : droit (قَائِمَةٌ), aigu (حَادَّةٌ), obtus (مُنْفَرِجَةٌ).
export function angle(kind) {
  const deg = kind === 'droit' ? 90 : kind === 'aigu' ? 40 : 135;
  const O = [18, 82], len = 72, a = deg * Math.PI / 180;
  const B = [O[0] + len * Math.cos(-a), O[1] + len * Math.sin(-a)];
  const mark = kind === 'droit'
    ? `<polyline points="${O[0] + 14},${O[1]} ${O[0] + 14},${O[1] - 14} ${O[0]},${O[1] - 14}" fill="none" stroke="#E2374B" stroke-width="3"/>`
    : `<path d="M ${O[0] + 18} ${O[1]} A 18 18 0 0 0 ${O[0] + 18 * Math.cos(-a)} ${O[1] + 18 * Math.sin(-a)}" fill="none" stroke="#E2374B" stroke-width="3"/>`;
  return wrap(`<line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + len}" y2="${O[1]}" stroke="#2B3A55" stroke-width="4" stroke-linecap="round"/>
    <line x1="${O[0]}" y1="${O[1]}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#2B3A55" stroke-width="4" stroke-linecap="round"/>${mark}
    <circle cx="${O[0]}" cy="${O[1]}" r="4" fill="#2B3A55"/>`, kind === 'obtus' ? '-40 0 140 100' : '0 0 100 100');
}

// Table de Pythagore de 1 à n, avec une case « ? » (ligne r, colonne c) et des cases déjà cachées.
export function multTable(n, r, c, { hidden = [] } = {}) {
  const s = 34, W = (n + 1) * s;
  const hid = (i, j) => hidden.some(([a, b]) => a === i && b === j);
  let g = '';
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      const x = j * s, y = i * s, head = i === 0 || j === 0, q = i === r && j === c;
      const fill = q ? '#FFE07A' : head ? (i === 0 && j === 0 ? '#E9EDF3' : '#DDE8FF') : (i === r || j === c) ? '#F2F7FF' : '#fff';
      const txt = i === 0 && j === 0 ? '×' : i === 0 ? j : j === 0 ? i : q ? '?' : hid(i, j) ? '' : i * j;
      g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fill}" stroke="#9AA8BF" stroke-width="1"/>` +
        `<text x="${x + s / 2}" y="${y + s / 2 + 6}" text-anchor="middle" font-size="${q ? 20 : 15}" font-weight="${head || q ? 800 : 600}" fill="${head ? (i === 0 ? '#D9353F' : '#2E8B3A') : '#2B3A55'}">${txt}</text>`;
    }
  }
  return wrap(g, `0 0 ${W} ${W}`, `width:min(100%,${Math.max(200, W)}px);height:auto;direction:ltr`);
}

// Le buste : poumons gonflés (شَهِيقٌ, l'air entre) ou dégonflés (زَفِيرٌ, l'air sort).
export function chest(mode) {
  const inn = mode === 'in';
  const lw = inn ? 19 : 14, lh = inn ? 30 : 24, cy = inn ? 66 : 70;
  const arrow = inn
    ? `<path d="M 4 20 L 34 26" stroke="#2F7DE1" stroke-width="4" stroke-linecap="round"/><path d="M 28 19 L 36 26 L 27 31" fill="none" stroke="#2F7DE1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M 36 28 L 6 34" stroke="#8A5BD6" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 4"/><path d="M 12 27 L 4 34 L 13 39" fill="none" stroke="#8A5BD6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ribs = [0, 1, 2, 3].map(k => `<path d="M ${50 - (inn ? 30 : 25)} ${54 + k * 9} Q 50 ${(inn ? 46 : 50) + k * 9} ${50 + (inn ? 30 : 25)} ${54 + k * 9}" fill="none" stroke="#E7C9A8" stroke-width="2.5"/>`).join('');
  return wrap(`<circle cx="50" cy="20" r="13" fill="#F6D2B0" stroke="#B98B66" stroke-width="2"/>
    <rect x="45" y="31" width="10" height="9" fill="#F6D2B0"/>
    <path d="M ${inn ? 14 : 20} 44 Q 50 ${inn ? 34 : 38} ${inn ? 86 : 80} 44 L ${inn ? 84 : 78} 98 L ${inn ? 16 : 22} 98 Z" fill="#FBE3CC" stroke="#B98B66" stroke-width="2"/>
    ${ribs}
    <rect x="48" y="36" width="4" height="22" rx="2" fill="#E89BA8"/>
    <ellipse cx="${50 - lw / 2 - 3}" cy="${cy}" rx="${lw / 2 + 2}" ry="${lh / 2}" fill="#F08C9C" stroke="#C55A6C" stroke-width="2"/>
    <ellipse cx="${50 + lw / 2 + 3}" cy="${cy}" rx="${lw / 2 + 2}" ry="${lh / 2}" fill="#F08C9C" stroke="#C55A6C" stroke-width="2"/>
    ${arrow}`);
}
