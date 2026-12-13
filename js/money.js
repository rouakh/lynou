// L'argent tunisien en dessins originaux (SVG) : pièces et billets, en millimes.
// 1 دينار (د) = 1000 مليم (مي).
export const MONEY = [
  { v: 20000, bill: true, color: '#7E5BD6' },
  { v: 10000, bill: true, color: '#E9803A' },
  { v: 5000, ring: true },
  { v: 2000 }, { v: 1000 }, { v: 500 },
  { v: 200 }, { v: 100 }, { v: 50 }, { v: 20 }, { v: 10 }
];

const SILVER = ['#E3E8EF', '#8A94A3'], GOLD = ['#F6CF5A', '#B8892A'];

// Écriture d'une somme : 3250 → « 3 د 250 مي », 2000 → « 2 د », 450 → « 450 مي »
export function fmt(m) {
  const d = Math.floor(m / 1000), r = m % 1000;
  if (!d) return `${r} مي`;
  return r ? `${d} د ${r} مي` : `${d} د`;
}

const label = (v) => v >= 1000 ? { big: v === 500 ? '½' : String(v / 1000), small: 'د' } : v === 500 ? { big: '½', small: 'د' } : { big: String(v), small: 'مي' };

// Une pièce ou un billet, centré en (cx, cy). Renvoie des éléments SVG (sans balise <svg>).
function piece(m, cx, cy) {
  const L = label(m.v);
  if (m.bill) {
    return `<g><rect x="${cx - 44}" y="${cy - 24}" width="88" height="48" rx="7" fill="${m.color}" stroke="#00000033" stroke-width="2"/>
      <rect x="${cx - 37}" y="${cy - 17}" width="74" height="34" rx="5" fill="none" stroke="#ffffff88" stroke-width="2"/>
      <text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">${L.big} ${L.small}</text></g>`;
  }
  const r = m.v >= 1000 ? 26 : m.v >= 100 ? 23 : 19;
  const [fill, stroke] = m.v >= 500 ? SILVER : GOLD;
  const ring = m.ring ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${GOLD[0]}" stroke="${GOLD[1]}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="${SILVER[0]}" stroke="${SILVER[1]}" stroke-width="1.5"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 2"/>`;
  return `<g>${ring}<text x="${cx}" y="${cy + (L.big.length > 2 ? 3 : 4)}" text-anchor="middle" font-size="${L.big.length > 2 ? 14 : 18}" font-weight="800" fill="#3A3A3A">${L.big}</text>
    <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="9" font-weight="700" fill="#3A3A3A">${L.small}</text></g>`;
}

const find = (v) => MONEY.find(m => m.v === v) || { v };
const wOf = (m) => m.bill ? 96 : m.v >= 1000 ? 58 : m.v >= 100 ? 52 : 44;

// Une seule pièce ou un seul billet (pour les boutons de la caisse)
export function moneySVG(v) {
  const m = find(v), w = wOf(m);
  return `<svg viewBox="0 0 ${w} 56" xmlns="http://www.w3.org/2000/svg" style="width:${w}px;height:56px" aria-hidden="true">${piece(m, w / 2, 28)}</svg>`;
}

// Plusieurs pièces et billets côte à côte, sur une ou deux lignes (pour « combien y a-t-il ? »)
export function moneyRow(values) {
  const list = values.map(find);
  const perRow = list.length > 5 ? Math.ceil(list.length / 2) : list.length;
  const rows = [];
  for (let k = 0; k < list.length; k += perRow) rows.push(list.slice(k, k + perRow));
  const W = Math.max(...rows.map(r => r.reduce((s, m) => s + wOf(m) + 4, 0)));
  const H = rows.length * 58;
  const body = rows.map((r, j) => {
    let x = (W - r.reduce((s, m) => s + wOf(m) + 4, 0)) / 2;
    return r.map(m => { const w = wOf(m); const g = piece(m, x + w / 2 + 2, j * 58 + 29); x += w + 4; return g; }).join('');
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:min(100%,${Math.min(340, W * 1.15)}px);height:auto" aria-hidden="true">${body}</svg>`;
}

export const sumOf = (values) => values.reduce((s, v) => s + v, 0);
