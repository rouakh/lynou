// Français — Unité 3 : mon corps, ma toilette, ma journée
// (fiches « Le français avec maîtresse Meriem » + cahier de classe + « Mon outil d'aide »).
// Leçon affichée et lue en français.
const COMB = '<svg viewBox="0 0 64 64"><rect x="6" y="16" width="52" height="13" rx="6" fill="#E8508A"/>' +
  Array.from({ length: 12 }, (_, i) => `<rect x="${9 + i * 4}" y="27" width="2.4" height="20" rx="1" fill="#E8508A"/>`).join('') + '</svg>';
const HAIRBRUSH = '<svg viewBox="0 0 64 64"><rect x="36" y="34" width="10" height="28" rx="5" fill="#8E5CD9" transform="rotate(-30 41 48)"/><ellipse cx="26" cy="24" rx="20" ry="16" fill="#8E5CD9"/><ellipse cx="26" cy="24" rx="15" ry="11" fill="#3B2A5C"/>' +
  [[18, 18], [24, 16], [30, 16], [36, 20], [16, 25], [22, 23], [28, 22], [34, 26], [20, 30], [27, 29], [32, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#E9A8F5"/>`).join('') + '</svg>';
const TOWEL = '<svg viewBox="0 0 64 64"><rect x="8" y="30" width="48" height="22" rx="6" fill="#E9B820"/><rect x="8" y="16" width="48" height="18" rx="6" fill="#F7D046"/><rect x="8" y="24" width="48" height="4" fill="#fff" opacity=".8"/><rect x="8" y="42" width="48" height="4" fill="#fff" opacity=".6"/></svg>';
const PASTE = '<svg viewBox="0 0 64 64"><path d="M8 24 L44 18 L44 46 L8 40 Z" fill="#fff" stroke="#3E8EDE" stroke-width="3"/><path d="M8 24 L20 22 L20 42 L8 40 Z" fill="#3E8EDE"/><rect x="44" y="24" width="12" height="16" rx="3" fill="#E94B5F"/><circle cx="32" cy="32" r="5" fill="#9fd3ff"/></svg>';
const KNEES = '<svg viewBox="0 0 64 64"><rect x="12" y="4" width="40" height="16" rx="5" fill="#3E7CC2"/><rect x="16" y="18" width="12" height="42" rx="6" fill="#F2C29B"/><rect x="36" y="18" width="12" height="42" rx="6" fill="#F2C29B"/><circle cx="22" cy="38" r="7" fill="#E9A47A"/><circle cx="42" cy="38" r="7" fill="#E9A47A"/></svg>';

// Horloge : la grande aiguille sur 12, la petite sur l'heure.
function clock(h, extra = '') {
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1, a = (n * 30 - 90) * Math.PI / 180;
    return `<text x="${(32 + 21 * Math.cos(a)).toFixed(1)}" y="${(34.5 + 21 * Math.sin(a)).toFixed(1)}" font-size="7" font-weight="700" text-anchor="middle" fill="#1E2A44" font-family="Arial,sans-serif">${n}</text>`;
  }).join('');
  const a = ((h % 12) * 30 - 90) * Math.PI / 180;
  return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#fff" stroke="#E9B820" stroke-width="4"/>${nums}` +
    `<line x1="32" y1="32" x2="32" y2="10" stroke="#E94B5F" stroke-width="2.6" stroke-linecap="round"/>` +
    `<line x1="32" y1="32" x2="${(32 + 14 * Math.cos(a)).toFixed(1)}" y2="${(32 + 14 * Math.sin(a)).toFixed(1)}" stroke="#2E6BE6" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="32" cy="32" r="2.6" fill="#1E2A44"/>${extra}</svg>`;
}
const SUN = '<circle cx="54" cy="10" r="7" fill="#FFC21A"/>';

const TEXTE_LOLA = 'À sept heures, le réveil sonne. Lola fait sa toilette dans la salle de bains. Elle se lave le visage et se brosse les dents. Elle s\'habille dans sa chambre. Elle met une belle robe rouge et des chaussures noires. Lola va à l\'école en voiture.';
const TEXTE_ELYSSA = 'C\'est le matin, Elyssa se réveille tôt. Elle se lave le visage. Elle se brosse les dents. Elle s\'habille et elle prend son petit déjeuner. Elle va à l\'école.';
const GOOD_Q = 'Quel mot répond à la question ?';

export default {
  id: 'francais-t1-unite3',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Unité 3 : mon corps et ma toilette',
  objectives: { fr: ['Lire et comprendre un petit texte (Lola, Elyssa)', 'Nommer les parties du corps', 'Nommer les objets de la toilette', 'Dire l\'heure (six, sept, huit, dix heures, midi, treize heures)', 'Répondre à quand ? qui ? où ? comment ?', 'Utiliser hier, aujourd\'hui, demain', 'Écrire une phrase avec des mots dans le bon ordre'] },
  intro: 'Le matin, on fait sa toilette ! Apprenons les mots du corps, de la toilette et de l\'heure.',
  activities: [
    { type: 'texte', title: 'Je lis : le matin de Lola', text: TEXTE_LOLA },
    {
      type: 'vf', title: 'Vrai ou faux',
      items: [
        { s: 'Le réveil sonne à sept heures.', v: true, explain: 'Oui : « À sept heures, le réveil sonne. »' },
        { s: 'Lola se baigne dans la cuisine.', v: false, explain: 'Non : Lola fait sa toilette dans la salle de bains.' },
        { s: 'Lola va à l\'école en voiture.', v: true, explain: 'Oui : « Lola va à l\'école en voiture. »' },
        { s: 'Lola fait sa toilette dans le jardin.', v: false, explain: 'Non : elle fait sa toilette dans la salle de bains.' },
        { s: 'Elle s\'habille dans sa chambre.', v: true, explain: 'Oui : « Elle s\'habille dans sa chambre. »' },
        { s: 'Lola met des chaussures rouges.', v: false, explain: 'Non : la robe est rouge, les chaussures sont noires.' }
      ]
    },
    {
      type: 'qcm', title: 'Je complète avec les mots du texte',
      items: [
        { img: '⏰', q: 'À sept heures, le ___ sonne.', choices: ['réveil', 'savon', 'peigne', 'nez'], answer: 'réveil', explain: 'À sept heures, le réveil sonne.' },
        { img: '🪥', q: 'Elle se brosse les ___.', choices: ['dents', 'mains', 'robes', 'pieds'], answer: 'dents', explain: 'Elle se brosse les dents.' },
        { img: '👗', q: 'Lola porte une ___ rouge.', choices: ['robe', 'chambre', 'voiture', 'école'], answer: 'robe', explain: 'Lola porte une robe rouge.' },
        { img: '👞', q: 'Lola porte des chaussures ___.', choices: ['noires', 'rouges', 'blanches', 'bleues'], answer: 'noires', explain: 'Lola porte des chaussures noires.' },
        { img: '🛏️', q: 'Lola s\'habille dans sa ___.', choices: ['chambre', 'cuisine', 'voiture', 'robe'], answer: 'chambre', explain: 'Lola s\'habille dans sa chambre.' },
        { img: '🏫', q: 'Lola va à ___ en voiture.', choices: ['l\'école', 'la chambre', 'la cuisine', 'la salle de bains'], answer: 'l\'école', explain: 'Lola va à l\'école en voiture.' }
      ]
    },
    { type: 'texte', title: 'Je lis : le matin d\'Elyssa', text: TEXTE_ELYSSA },
    {
      type: 'relier', title: 'Ma journée : je relie',
      pairs: [
        ['Elle dort.', { img: '😴', label: 'dormir' }],
        ['Elle se lève tôt.', { img: '⏰', label: 'réveil' }],
        ['Elle se lave le visage.', { img: '💦', label: 'eau' }],
        ['Elle s\'habille.', { img: '👗', label: 'habits' }],
        ['Elle se peigne les cheveux.', { img: COMB, label: 'peigne' }],
        ['Elle prend une douche.', { img: '🚿', label: 'douche' }],
        ['Elle se brosse les dents.', { img: '🪥', label: 'brosse à dents' }],
        ['Elle prend son petit déjeuner.', { img: '🥣', label: 'petit déjeuner' }],
        ['Elle va à l\'école.', { img: '🏫', label: 'école' }]
      ]
    },
    {
      type: 'relier', title: 'Les objets de toilette',
      pairs: [
        ['la brosse à dents', { img: '🪥', label: 'brosse à dents' }],
        ['la brosse à cheveux', { img: HAIRBRUSH, label: 'brosse à cheveux' }],
        ['le peigne', { img: COMB, label: 'peigne' }],
        ['le savon', { img: '🧼', label: 'savon' }],
        ['la serviette', { img: TOWEL, label: 'serviette' }],
        ['le shampooing', { img: '🧴', label: 'shampooing' }],
        ['le dentifrice', { img: PASTE, label: 'dentifrice' }]
      ]
    },
    {
      type: 'relier', title: 'Les parties du corps',
      pairs: [
        ['les yeux', { img: '👀', label: 'yeux' }],
        ['les cheveux', { img: '💇‍♀️', label: 'cheveux' }],
        ['les genoux', { img: KNEES, label: 'genoux' }],
        ['la bouche', { img: '👄', label: 'bouche' }],
        ['les mains', { img: '👐', label: 'mains' }],
        ['le visage', { img: '🙂', label: 'visage' }],
        ['la tête', { img: '🧑', label: 'tête' }]
      ]
    },
    {
      type: 'paires', title: 'Jeu des paires : le corps',
      pairs: [
        ['les dents', { img: '🦷' }], ['le nez', { img: '👃' }], ['les oreilles', { img: '👂' }],
        ['la jambe', { img: '🦵' }], ['le pied', { img: '🦶' }], ['les bras', { img: '💪' }]
      ]
    },
    {
      type: 'qcm', title: 'Qu\'est-ce que c\'est ?',
      items: [
        { img: '🛁', q: 'Qu\'est-ce que c\'est ?', choices: ['la salle de bains', 'la chambre', 'la cuisine', 'l\'école'], answer: 'la salle de bains', explain: 'C\'est la salle de bains.' },
        { img: '🛏️', q: 'Qu\'est-ce que c\'est ?', choices: ['une chambre', 'une robe', 'une voiture', 'un savon'], answer: 'une chambre', explain: 'C\'est une chambre.' },
        { img: '👗', q: 'Qu\'est-ce que c\'est ?', choices: ['une robe', 'des chaussures', 'un peigne', 'une serviette'], answer: 'une robe', explain: 'C\'est une robe.' },
        { img: HAIRBRUSH, q: 'Qu\'est-ce que c\'est ?', choices: ['la brosse à cheveux', 'la brosse à dents', 'le savon', 'le shampooing'], answer: 'la brosse à cheveux', explain: 'C\'est la brosse à cheveux.' },
        { img: TOWEL, q: 'Qu\'est-ce que c\'est ?', choices: ['la serviette', 'le savon', 'le dentifrice', 'le peigne'], answer: 'la serviette', explain: 'C\'est la serviette.' },
        { img: '🧴', q: 'Qu\'est-ce que c\'est ?', choices: ['le shampooing', 'la serviette', 'la brosse à dents', 'le peigne'], answer: 'le shampooing', explain: 'C\'est le shampooing.' }
      ]
    },
    {
      type: 'qcm', title: 'Quelle heure est-il ?',
      items: [
        { img: clock(7), q: 'Quelle heure est-il ?', choices: ['Il est sept heures.', 'Il est six heures.', 'Il est dix heures.', 'Il est midi.'], answer: 'Il est sept heures.', explain: 'La petite aiguille est sur le 7 : il est sept heures.' },
        { img: clock(6), q: 'Quelle heure est-il ?', choices: ['Il est six heures.', 'Il est huit heures.', 'Il est sept heures.', 'Il est treize heures.'], answer: 'Il est six heures.', explain: 'La petite aiguille est sur le 6 : il est six heures.' },
        { img: clock(8), q: 'Quelle heure est-il ?', choices: ['Il est huit heures.', 'Il est dix heures.', 'Il est six heures.', 'Il est midi.'], answer: 'Il est huit heures.', explain: 'La petite aiguille est sur le 8 : il est huit heures.' },
        { img: clock(10), q: 'Quelle heure est-il ?', choices: ['Il est dix heures.', 'Il est huit heures.', 'Il est sept heures.', 'Il est treize heures.'], answer: 'Il est dix heures.', explain: 'La petite aiguille est sur le 10 : il est dix heures. C\'est la récréation !' },
        { img: clock(12, SUN), q: 'Quelle heure est-il ?', choices: ['Il est midi.', 'Il est six heures.', 'Il est dix heures.', 'Il est huit heures.'], answer: 'Il est midi.', explain: 'Les deux aiguilles sont sur le 12 : il est midi.' },
        { img: clock(1, SUN), q: 'C\'est l\'après-midi. Quelle heure est-il ?', choices: ['Il est treize heures.', 'Il est midi.', 'Il est sept heures.', 'Il est dix heures.'], answer: 'Il est treize heures.', explain: 'L\'après-midi, une heure, c\'est treize heures.' }
      ]
    },
    {
      type: 'qcm', title: 'Quand ? Qui ? Où ? Comment ?',
      items: [
        { q: '« le matin » répond à la question…', choices: ['Quand ?', 'Où ?', 'Qui ?', 'Comment ?'], answer: 'Quand ?', explain: 'Quand ? → le matin, à sept heures, à midi, l\'après-midi.' },
        { q: '« à sept heures » répond à la question…', choices: ['Quand ?', 'Où ?', 'Qui ?', 'Comment ?'], answer: 'Quand ?', explain: 'Quand ? → à sept heures.' },
        { q: '« la salle de bains » répond à la question…', choices: ['Où ?', 'Quand ?', 'Qui ?', 'Comment ?'], answer: 'Où ?', explain: 'Où ? → la chambre, la salle de bains, la cuisine.' },
        { q: '« la cuisine » répond à la question…', choices: ['Où ?', 'Quand ?', 'Qui ?', 'Comment ?'], answer: 'Où ?', explain: 'Où ? → la cuisine.' },
        { q: '« Elyssa » répond à la question…', choices: ['Qui ?', 'Où ?', 'Quand ?', 'Comment ?'], answer: 'Qui ?', explain: 'Qui ? → Elyssa, Amine, Lina, maman.' },
        { q: '« content » répond à la question…', choices: ['Comment ?', 'Où ?', 'Quand ?', 'Qui ?'], answer: 'Comment ?', explain: 'Comment ? → ravi, content, heureux, joyeux, fâché.' },
        { img: '😠', q: 'Comment est-il ?', choices: ['fâché', 'joyeux', 'ravi', 'content'], answer: 'fâché', explain: 'Il est fâché.' },
        { img: '😄', q: 'Comment est-elle ?', choices: ['joyeuse', 'fâchée'], answer: 'joyeuse', explain: 'Elle est joyeuse : elle est contente.' }
      ]
    },
    {
      type: 'qcm', title: 'Hier, aujourd\'hui, demain',
      items: [
        { q: 'Aujourd\'hui, c\'est samedi. Demain, ce sera ___.', choices: ['dimanche', 'vendredi', 'lundi', 'jeudi'], answer: 'dimanche', explain: 'Après samedi vient dimanche.' },
        { q: 'Aujourd\'hui, c\'est samedi. Hier, c\'était ___.', choices: ['vendredi', 'dimanche', 'mardi', 'mercredi'], answer: 'vendredi', explain: 'Avant samedi vient vendredi.' },
        { q: 'Aujourd\'hui, c\'est lundi. Demain, ce sera ___.', choices: ['mardi', 'dimanche', 'mercredi', 'samedi'], answer: 'mardi', explain: 'Après lundi vient mardi.' },
        { q: 'Aujourd\'hui, c\'est mercredi. Hier, c\'était ___.', choices: ['mardi', 'jeudi', 'lundi', 'vendredi'], answer: 'mardi', explain: 'Avant mercredi vient mardi.' },
        { q: 'Le jour avant aujourd\'hui, c\'est ___.', choices: ['hier', 'demain', 'midi', 'le soir'], answer: 'hier', explain: 'Hier, c\'est le jour avant aujourd\'hui.' },
        { q: 'Le jour après aujourd\'hui, c\'est ___.', choices: ['demain', 'hier', 'le matin', 'midi'], answer: 'demain', explain: 'Demain, c\'est le jour après aujourd\'hui.' }
      ]
    },
    {
      type: 'oral', title: 'Je dis le mot',
      items: [
        { img: '👃', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['nez'], explain: 'C\'est le nez.' },
        { img: '👂', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['oreille'], explain: 'Ce sont les oreilles.' },
        { img: '🦷', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['dent'], explain: 'Ce sont les dents.' },
        { img: '👄', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['bouche'], explain: 'C\'est la bouche.' },
        { img: '✋', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['main'], explain: 'C\'est la main.' },
        { img: '🧼', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['savon'], explain: 'C\'est le savon.' },
        { img: '🚿', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['douche'], explain: 'C\'est une douche.' },
        { img: clock(7), q: 'Quelle heure est-il ? Dis-le.', answer: ['sept heure', '7 heure', '7h'], explain: 'Il est sept heures.' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase (1)',
      items: [
        { img: '⏰', words: ['tôt', 'Elyssa', 'se réveille', 'C\'est le matin'], answers: ['C\'est le matin, Elyssa se réveille tôt.', 'Elyssa se réveille tôt, c\'est le matin.'] },
        { img: '👗', words: ['sa chambre', 'Elyssa', 'dans', 's\'habille'], answers: ['Elyssa s\'habille dans sa chambre.'] },
        { img: '🥣', words: ['petit déjeuner', 'Elyssa', 'son', 'prend'], answers: ['Elyssa prend son petit déjeuner.'] },
        { img: '🏫', words: ['à pied', 'Malia', 'l\'école', 'va', 'à'], answers: ['Malia va à l\'école à pied.'] },
        { img: '🤕', words: ['la tête', 'Amira', 'à', 'a mal'], answers: ['Amira a mal à la tête.'] },
        { img: '🧼', words: ['avec', 'la mousse', 'La fille', 'du savon', 's\'amuse'], answers: ['La fille s\'amuse avec la mousse du savon.'] },
        { img: '👀', words: ['des yeux', 'bleus', 'Elle', 'a'], answers: ['Elle a des yeux bleus.'] },
        { img: '😁', words: ['blanches', 'Amira', 'rose', 'des dents', 'a', 'une bouche', 'et'], answers: ['Amira a une bouche rose et des dents blanches.', 'Amira a des dents blanches et une bouche rose.'] }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase (2)',
      items: [
        { img: '⏰', words: ['tôt', 'Linda', 'C\'est', 'le matin', 'se lève'], answers: ['C\'est le matin, Linda se lève tôt.', 'Linda se lève tôt, c\'est le matin.'] },
        { img: '🛁', words: ['dans la salle de bains', 'Linda', 'fait', 'sa toilette'], answers: ['Linda fait sa toilette dans la salle de bains.'] },
        { img: '🧼', words: ['avec du savon', 'Samy', 'se lave', 'les mains'], answers: ['Samy se lave les mains avec du savon.'] },
        { img: COMB, words: ['avec un peigne', 'Elle', 'se peigne', 'les cheveux'], answers: ['Elle se peigne les cheveux avec un peigne.'] },
        { img: '🚿', words: ['une douche', 'Mourad', 'Le soir', 'prend'], answers: ['Le soir, Mourad prend une douche.', 'Mourad prend une douche le soir.'] },
        { img: '🪥', words: ['les dents', 'Lina', 'Le matin', 'se brosse'], answers: ['Le matin, Lina se brosse les dents.', 'Lina se brosse les dents le matin.'] },
        { img: '🙂', words: ['le visage', 'Elle', 'se lave'], answers: ['Elle se lave le visage.'] },
        { img: clock(7), words: ['sept heures', 'Il', 'est'], answers: ['Il est sept heures.'] }
      ]
    }
  ]
};
