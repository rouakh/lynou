// Portraits d'enfants dessinés (dessins originaux) : cheveux, yeux, fille/garçon.
// kidSVG({ hair, eyes, girl, long, freckles, shirt, skin })
const HAIR = { roux: '#C8622A', blond: '#E9C25A', brun: '#4A2E1A', noir: '#1F1A17', chatain: '#8A5A33' };
const EYES = { marron: '#6B3F1F', bleu: '#2E7BD6', vert: '#3E9B4F', noir: '#222' };

export function kidSVG({ hair = 'brun', eyes = 'marron', girl = false, long = false, freckles = false, shirt = '#4A90D9', skin = '#F4CDA5' } = {}) {
  const h = HAIR[hair] || hair, e = EYES[eyes] || eyes;
  const back = girl && long ? `<path d="M30 70 Q26 140 40 158 L160 158 Q174 140 170 70 Q100 40 30 70Z" fill="${h}"/>`
    : girl ? `<path d="M38 70 Q34 118 48 128 L152 128 Q166 118 162 70 Q100 40 38 70Z" fill="${h}"/>` : '';
  const fringe = girl
    ? `<path d="M46 78 Q52 36 100 32 Q148 36 154 78 Q132 58 100 60 Q70 58 46 78Z" fill="${h}"/>`
    : `<path d="M44 82 Q40 34 100 30 Q160 34 156 82 Q146 60 130 58 L124 48 L114 60 L100 46 L88 60 L76 48 L70 60 Q54 62 44 82Z" fill="${h}"/>`;
  const spots = freckles ? [70, 78, 122, 130].map((x, i) => `<circle cx="${x}" cy="${112 + (i % 2) * 4}" r="2" fill="#C47A4A"/>`).join('') : '';
  return `<svg viewBox="0 0 200 200" class="kid" aria-hidden="true">
    <rect width="200" height="200" rx="24" fill="#DFF1FF"/><rect y="150" width="200" height="50" fill="#BFE3A8"/>
    ${back}
    <path d="M52 200 Q56 156 100 152 Q144 156 148 200Z" fill="${shirt}"/>
    <rect x="88" y="134" width="24" height="22" rx="8" fill="${skin}"/>
    <ellipse cx="100" cy="94" rx="54" ry="58" fill="${skin}"/>
    <ellipse cx="46" cy="98" rx="9" ry="12" fill="${skin}"/><ellipse cx="154" cy="98" rx="9" ry="12" fill="${skin}"/>
    ${fringe}
    <ellipse cx="78" cy="96" rx="11" ry="12" fill="#fff"/><ellipse cx="122" cy="96" rx="11" ry="12" fill="#fff"/>
    <circle cx="79" cy="98" r="7" fill="${e}"/><circle cx="121" cy="98" r="7" fill="${e}"/>
    <circle cx="81" cy="95" r="2.4" fill="#fff"/><circle cx="123" cy="95" r="2.4" fill="#fff"/>
    <circle cx="66" cy="118" r="7" fill="#FF9BAA" opacity=".45"/><circle cx="134" cy="118" r="7" fill="#FF9BAA" opacity=".45"/>${spots}
    <path d="M96 108 Q100 114 104 108" fill="none" stroke="#B9785A" stroke-width="3" stroke-linecap="round"/>
    <path d="M80 124 Q100 142 120 124 Q100 132 80 124Z" fill="#C2410C"/>
  </svg>`;
}

// Pastille de couleur pour apprendre les couleurs.
export const dot = (c) => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="${c}" stroke="#4a4a4a" stroke-width="4"/></svg>`;

// Les amis d'Élyssa (personnages de l'unité).
export const FRIENDS = {
  chloe: { name: 'Chloé', svg: kidSVG({ hair: 'blond', eyes: 'vert', girl: true, shirt: '#F49AC2' }) },
  elyssa: { name: 'Élyssa', svg: kidSVG({ hair: 'chatain', eyes: 'marron', girl: true, long: true, shirt: '#3A6FB0' }) },
  hugo: { name: 'Hugo', svg: kidSVG({ hair: 'roux', eyes: 'marron', freckles: true, shirt: '#F2E2B8' }) },
  yanis: { name: 'Yanis', svg: kidSVG({ hair: 'noir', eyes: 'vert', skin: '#C98F63', shirt: '#3FA55B' }) },
  louis: { name: 'Louis', svg: kidSVG({ hair: 'blond', eyes: 'bleu', shirt: '#F28C38' }) },
  manon: { name: 'Manon', svg: kidSVG({ hair: 'roux', eyes: 'bleu', girl: true, shirt: '#4A90D9' }) }
};
