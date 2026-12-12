// Corps d'enfant dessiné en SVG (dessin original), avec des zones à toucher.
// Les zones sont imbriquées : toucher les yeux compte aussi pour « le visage » et « la tête ».
export const PARTS = {
  tete: { fr: 'la tête', ar: 'الرَّأْسُ' },
  cheveux: { fr: 'les cheveux', ar: 'الشَّعْرُ' },
  oreilles: { fr: 'les oreilles', ar: 'الْأُذُنَانِ' },
  visage: { fr: 'le visage', ar: 'الْوَجْهُ' },
  yeux: { fr: 'les yeux', ar: 'الْعَيْنَانِ' },
  nez: { fr: 'le nez', ar: 'الْأَنْفُ' },
  bouche: { fr: 'la bouche', ar: 'الْفَمُ' },
  joues: { fr: 'les joues', ar: 'الْخَدَّانِ' },
  cou: { fr: 'le cou', ar: 'الرَّقَبَةُ' },
  epaules: { fr: 'les épaules', ar: 'الْكَتِفَانِ' },
  ventre: { fr: 'le ventre', ar: 'الْبَطْنُ' },
  bras: { fr: 'les bras', ar: 'الذِّرَاعَانِ' },
  mains: { fr: 'les mains', ar: 'الْيَدَانِ' },
  jambes: { fr: 'les jambes', ar: 'السَّاقَانِ' },
  genoux: { fr: 'les genoux', ar: 'الرُّكْبَتَانِ' },
  pieds: { fr: 'les pieds', ar: 'الْقَدَمَانِ' }
};

const SKIN = '#F7D2B0', SKIN2 = '#EBBE98', HAIR = '#7A4A2A', SHIRT = '#E94B5F', SHIRT2 = '#D63E52', SHORTS = '#2E6BE6';
const hit = (x) => x.replace('/>', ' fill="transparent" class="hit"/>');

export function bodySVG() {
  return `<svg viewBox="0 0 240 400" class="bodysvg" role="img" aria-label="corps">
  <ellipse cx="120" cy="392" rx="70" ry="6" fill="#000" opacity=".1"/>
  <g data-p="bras">
    <path d="M84 168 L58 246" stroke="${SKIN}" stroke-width="20" stroke-linecap="round"/>
    <path d="M156 168 L182 246" stroke="${SKIN}" stroke-width="20" stroke-linecap="round"/>
    <path d="M84 168 L58 246" stroke="transparent" stroke-width="34" stroke-linecap="round"/>
    <path d="M156 168 L182 246" stroke="transparent" stroke-width="34" stroke-linecap="round"/>
  </g>
  <g data-p="jambes">
    <path d="M104 262 L100 362" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/>
    <path d="M136 262 L140 362" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/>
    <rect x="84" y="232" width="72" height="36" rx="10" fill="${SHORTS}"/>
  </g>
  <g data-p="genoux"><circle cx="102" cy="312" r="11" fill="${SKIN2}"/><circle cx="138" cy="312" r="11" fill="${SKIN2}"/>
    ${hit('<circle cx="102" cy="312" r="15"/>')}${hit('<circle cx="138" cy="312" r="15"/>')}</g>
  <g data-p="pieds"><ellipse cx="94" cy="372" rx="22" ry="11" fill="#E8679A"/><ellipse cx="146" cy="372" rx="22" ry="11" fill="#E8679A"/>
    <path d="M80 368 h22 M132 368 h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
  <g data-p="ventre"><rect x="80" y="144" width="80" height="100" rx="20" fill="${SHIRT}"/><circle cx="120" cy="214" r="3" fill="${SHIRT2}"/></g>
  <g data-p="epaules"><circle cx="88" cy="158" r="15" fill="${SHIRT2}"/><circle cx="152" cy="158" r="15" fill="${SHIRT2}"/></g>
  <g data-p="cou"><rect x="108" y="128" width="24" height="22" rx="6" fill="${SKIN2}"/></g>
  <g data-p="mains"><circle cx="55" cy="256" r="13" fill="${SKIN}"/><circle cx="185" cy="256" r="13" fill="${SKIN}"/>
    <path d="M48 266 v6 M54 268 v7 M60 267 v6 M180 267 v6 M186 268 v7 M192 266 v6" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>
    ${hit('<circle cx="55" cy="258" r="19"/>')}${hit('<circle cx="185" cy="258" r="19"/>')}</g>
  <g data-p="tete">
    <g data-p="cheveux"><path d="M62 92 Q58 30 120 26 Q182 30 178 92 L184 150 Q170 160 160 140 L80 140 Q70 160 56 150 Z" fill="${HAIR}"/></g>
    <g data-p="oreilles"><ellipse cx="72" cy="94" rx="9" ry="13" fill="${SKIN2}"/><ellipse cx="168" cy="94" rx="9" ry="13" fill="${SKIN2}"/>
      ${hit('<ellipse cx="70" cy="94" rx="13" ry="17"/>')}${hit('<ellipse cx="170" cy="94" rx="13" ry="17"/>')}</g>
    <g data-p="visage">
      <circle cx="120" cy="90" r="47" fill="${SKIN}"/>
      <g data-p="joues"><circle cx="93" cy="108" r="8" fill="#FF8FA3" opacity=".55"/><circle cx="147" cy="108" r="8" fill="#FF8FA3" opacity=".55"/>
        ${hit('<circle cx="92" cy="110" r="12"/>')}${hit('<circle cx="148" cy="110" r="12"/>')}</g>
      <g data-p="yeux"><circle cx="103" cy="90" r="6.5" fill="#2B2B3A"/><circle cx="137" cy="90" r="6.5" fill="#2B2B3A"/>
        <circle cx="105" cy="88" r="2" fill="#fff"/><circle cx="139" cy="88" r="2" fill="#fff"/>
        ${hit('<circle cx="103" cy="90" r="13"/>')}${hit('<circle cx="137" cy="90" r="13"/>')}</g>
      <g data-p="nez"><ellipse cx="120" cy="103" rx="5" ry="4" fill="#E8A27F"/>${hit('<circle cx="120" cy="103" r="9"/>')}</g>
      <g data-p="bouche"><path d="M106 116 Q120 130 134 116 Z" fill="#C94A5B"/>${hit('<ellipse cx="120" cy="120" rx="17" ry="9"/>')}</g>
    </g>
    <g data-p="cheveux"><path d="M73 84 Q76 40 120 40 Q164 40 167 84 Q150 60 120 62 Q90 60 73 84 Z" fill="${HAIR}"/></g>
  </g>
</svg>`;
}

// ---------- Salle de bains : étagères avec les objets de la toilette ----------
export const TOILETTE = {
  trousse: { fr: 'la trousse de toilette', ar: 'مِحْفَظَةُ أَدَوَاتِ النَّظَافَةِ', box: '22 62 80 62',
    svg: '<path d="M30 118 Q26 84 44 80 L88 80 Q104 84 98 118 Z" fill="#EADBC4" stroke="#B8A588" stroke-width="2"/><path d="M38 88 Q64 82 92 88" stroke="#9C8A6E" stroke-width="3" fill="none"/><rect x="44" y="66" width="12" height="18" rx="3" fill="#8FC7D6"/><rect x="62" y="64" width="10" height="20" rx="3" fill="#B7A6E0" transform="rotate(14 67 74)"/>' },
  brosse: { fr: 'la brosse à dents', ar: 'فُرْشَاةُ الْأَسْنَانِ', box: '104 40 42 82',
    svg: '<path d="M126 100 L120 52" stroke="#D9425A" stroke-width="6" stroke-linecap="round"/><rect x="113" y="44" width="10" height="16" rx="3" fill="#fff" stroke="#ccc"/><path d="M110 96 h32 l-4 24 h-24 z" fill="#F2A7A0"/>' },
  dentifrice: { fr: 'le dentifrice', ar: 'مَعْجُونُ الْأَسْنَانِ', box: '150 50 42 72',
    svg: '<path d="M156 58 h30 l-4 56 h-22 z" fill="#F7FBFF" stroke="#9DB8D6" stroke-width="2"/><path d="M160 78 Q172 70 182 82 M159 94 Q171 86 181 98" stroke="#5B9BD5" stroke-width="4" fill="none"/><rect x="163" y="114" width="16" height="8" rx="2" fill="#5B9BD5"/>' },
  peigne: { fr: 'le peigne', ar: 'الْمُشْطُ', box: '20 168 82 66',
    svg: '<g transform="rotate(-35 60 200)"><rect x="26" y="192" width="70" height="12" rx="5" fill="#4A7BD8"/><path d="M32 204 v12 M38 204 v12 M44 204 v12 M50 204 v12 M56 204 v12 M62 204 v12 M68 204 v12 M74 204 v12 M80 204 v12 M86 204 v12" stroke="#4A7BD8" stroke-width="3"/></g>' },
  savon: { fr: 'le savon', ar: 'الصَّابُونُ', box: '100 198 56 36',
    svg: '<rect x="104" y="208" width="48" height="22" rx="10" fill="#F6E7B8" stroke="#D9C38A" stroke-width="2"/><circle cx="148" cy="204" r="4" fill="#fff" stroke="#BCD" /><circle cx="140" cy="200" r="3" fill="#fff" stroke="#BCD"/>' },
  shampoing: { fr: 'le shampoing', ar: 'الشَّامْبُو', box: '160 150 46 84',
    svg: '<rect x="174" y="154" width="18" height="14" rx="3" fill="#3C7F8C"/><path d="M168 168 h30 q6 0 6 10 v52 h-42 v-52 q0 -10 6 -10z" fill="#8FC7C0" stroke="#5E9A94" stroke-width="2"/><ellipse cx="183" cy="198" rx="10" ry="16" fill="#D8EFEC"/>' },
  miroir: { fr: 'le miroir', ar: 'الْمِرْآةُ', box: '224 30 72 148',
    svg: '<rect x="230" y="36" width="60" height="136" rx="6" fill="#B07A45"/><rect x="238" y="44" width="44" height="120" rx="3" fill="#CFE8F7"/><path d="M246 70 L270 50 M246 92 L276 66" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' },
  serviette: { fr: 'la serviette', ar: 'الْمِنْشَفَةُ', box: '224 238 72 96',
    svg: '<rect x="228" y="246" width="64" height="6" rx="3" fill="#8A8F99"/><path d="M234 250 h52 v70 q-26 8 -52 0z" fill="#7CC9A0"/><path d="M234 300 h52 M234 308 h52" stroke="#fff" stroke-width="4"/>' }
};

export function toiletteSVG() {
  const item = (k) => `<g data-p="${k}">${TOILETTE[k].svg}</g>`;
  return `<svg viewBox="0 0 300 340" class="bodysvg" role="img" aria-label="salle de bains">
  <rect width="300" height="340" fill="#F3E6D6"/><rect y="250" width="300" height="90" fill="#CFE3EC"/>
  <path d="M0 270 H300 M0 295 H300 M0 320 H300 M50 250 V340 M100 250 V340 M150 250 V340 M200 250 V340" stroke="#B9D3DE" stroke-width="2"/>
  <rect x="18" y="122" width="190" height="10" rx="3" fill="#C8925A"/><path d="M40 132 v14 h10 M180 132 v14 h10" stroke="#A8743F" stroke-width="5" fill="none"/>
  <rect x="18" y="232" width="190" height="10" rx="3" fill="#C8925A"/><path d="M40 242 v12 h10 M180 242 v12 h10" stroke="#A8743F" stroke-width="5" fill="none"/>
  ${Object.keys(TOILETTE).map(item).join('')}
</svg>`;
}
// Petit dessin d'un seul objet (pour les cartes).
export const toiletteIcon = (k) => `<svg viewBox="${TOILETTE[k].box}" class="cardsvg" aria-hidden="true">${TOILETTE[k].svg}</svg>`;

export const SCENES = {
  corps: { svg: bodySVG, parts: PARTS },
  toilette: { svg: toiletteSVG, parts: TOILETTE }
};
