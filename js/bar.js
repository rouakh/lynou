// المخطط: شريط « ما أملك » مقسوم إلى المشتريات والباقي (dessin seul, sans dépendance).
// segs: [{ t, img, v, on, cur, left }] ; o: { have, haveOn, sum, sumOn, cut }
const C = ['#CFE3FF', '#FFE0B8', '#D9F2C4', '#FAD1E2', '#E3D8FF'];
const num = (n) => String(n);
export function barHTML(segs, o = {}) {
  const buys = segs.filter(x => !x.left), left = segs.find(x => x.left);
  const w = (x) => (1.1 + Math.min(1, x.v / o.have)).toFixed(2);
  const seg = (x, k) => `<span class="bs${x.on ? ' on' : ''}${x.cur ? ' cur' : ''}${x.left ? ' left' : ''}" style="flex:${w(x)} 1 0;--c:${x.left ? '#E8ECF3' : C[k % 5]}"><i>${x.img}</i><small>${x.t}</small><b>${x.on ? num(x.v) : '؟'}</b></span>`;
  const whole = `<div class="bw"><span class="bl">مَا أَمْلِكُ: <b>${o.haveOn === false ? '؟' : num(o.have)}</b></span><i class="br up"></i></div>`;
  if (o.cut === false) return `<div class="barm">${whole}<div class="bbar"><span class="bs on" style="flex:1;--c:#FFF1B8"><i>💰</i><b>${num(o.have)}</b></span></div></div>`;
  const fl = buys.reduce((a, x) => a + +w(x), 0).toFixed(2);
  return `<div class="barm">${whole}<div class="bbar">${segs.map(seg).join('')}</div>
    <div class="bbot"><span style="flex:${fl} 1 0"><i class="br"></i><span class="bl">جَمِيعُ الْمُشْتَرَيَاتِ: <b>${o.sumOn ? num(o.sum) : '؟'}</b></span></span>${left ? `<span style="flex:${w(left)} 1 0"><i class="br"></i></span>` : ''}</div></div>`;
}
// Petit schéma pour les choix en images : le tout en haut, les parties en bas (null = « ؟ »), de droite à gauche.
export function miniBar(whole, parts) {
  const W = 200, eq = (v) => (v == null ? '؟' : String(v)), w = W / parts.length;
  const cell = (x, y, ww, v, c) => `<rect x="${x + 2}" y="${y}" width="${ww - 4}" height="42" rx="7" fill="${v == null ? '#fff' : c}" stroke="#1E2A44" stroke-width="3"${v == null ? ' stroke-dasharray="7 5"' : ''}/><text x="${x + ww / 2}" y="${y + 30}" text-anchor="middle" font-size="26" font-weight="800" fill="${v == null ? '#D92F45' : '#1E2A44'}">${eq(v)}</text>`;
  return `<svg class="mini" viewBox="0 0 200 104" aria-hidden="true">${cell(0, 4, W, whole, '#FFF1B8')}${parts.map((v, k) => cell(W - (k + 1) * w, 56, w, v, C[k % 5])).join('')}</svg>`;
}
export const COLORS = C;

// Angle de a degrés, tourné de r degrés (activité « الزوايا »).
export function angleSVG(a, r = 0) {
  const pt = (deg, d) => { const x = (deg + r) * Math.PI / 180; return `${(d * Math.cos(x)).toFixed(1)} ${(-d * Math.sin(x)).toFixed(1)}`; };
  const mark = a === 90 ? `M${pt(0, 20)} L${pt(45, 28.3)} L${pt(90, 20)}` : `M${pt(0, 24)} A24 24 0 0 0 ${pt(a, 24)}`;
  return `<svg viewBox="-80 -86 170 112" aria-hidden="true"><path d="M${pt(0, 78)} L0 0 L${pt(a, 78)}" fill="none" stroke="#1E2A44" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${mark}" fill="none" stroke="#D92F45" stroke-width="4"/><circle r="6" fill="#1E2A44"/></svg>`;
}
