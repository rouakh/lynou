// Français — Unité 4 : ma journée (les verbes).
export default {
  id: 'francais-u4-ex-journee', trimester: 2, unit: 4, subject: 'francais', kind: 'generic',
  title: 'Exercices : ma journée',
  objectives: { fr: ['Les verbes de la journée : se réveiller, manger, boire, goûter, regarder, lire, dormir'] },
  intro: 'Ma journée : je me réveille, je mange, je bois, je goûte, je lis, je dors.',
  activities: [
    { type: 'cartes', title: 'Je découvre les verbes', items: [
      { t: 'se réveiller', img: '⏰🛏️', say: 'Je me réveille.' }, { t: 'se laver', img: '🧼', say: 'Je me lave.' },
      { t: 'manger', img: '🍽️', say: 'Je mange.' }, { t: 'boire', img: '🥤', say: 'Je bois.' },
      { t: 'goûter', img: '🍪', say: 'Je goûte.' }, { t: 'regarder', img: '📺', say: 'Je regarde la télé.' },
      { t: 'lire', img: '📖', say: 'Je lis un livre.' }, { t: 'dormir', img: '😴', say: 'Je dors.' }
    ] },
    { type: 'cartes', title: 'Quatre repas dans la journée', items: [
      { t: 'Au petit déjeuner, je bois du lait.', img: '🌅🥛' }, { t: 'Au déjeuner, je mange du poulet.', img: '🕛🍗' },
      { t: 'Au goûter, je mange un gâteau.', img: '🍰' }, { t: 'Au dîner, je mange de la soupe.', img: '🌙🍲' }
    ] },
    { type: 'qcm', title: 'Quand ? Quel repas ? Que mange Élyssa ?', items: [
      { img: '🥣🥛', q: 'Au petit déjeuner, Élyssa boit…', choices: ['du poulet', 'de la soupe', 'du lait'], answer: 'du lait', explain: 'Au petit déjeuner, Élyssa boit du lait.' },
      { img: '🌅', q: 'Au petit déjeuner, c\'est quand ?', choices: ['le matin', 'midi', 'le soir'], answer: 'le matin', explain: 'Le petit déjeuner, c\'est le matin.' },
      { q: 'Quel repas vient après le petit déjeuner ?', choices: ['le déjeuner', 'le dîner', 'le goûter'], answer: 'le déjeuner', explain: 'Petit déjeuner, déjeuner, goûter, dîner.' },
      { img: '🍖🥕', q: 'Au déjeuner, Élyssa mange…', choices: ['du lait', 'de la viande', 'de la confiture'], answer: 'de la viande', explain: 'Au déjeuner, Élyssa mange de la viande.' }
    ] },
    { type: 'trou', title: 'Glisse le bon mot – les repas', items: [
      { img: '🥛', text: 'Au petit déjeuner, je bois du ___.', answers: ['lait'], choices: ['poulet', 'lait', 'soupe'] },
      { img: '🍗', text: 'Au déjeuner, je mange du ___.', answers: ['poulet'], choices: ['poulet', 'lait', 'gâteau'] }
    ] },
    { type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre', items: [
      { img: '🥛', words: ['je', 'bois', 'petit', 'du', 'Au', 'déjeuner,', 'lait.'], answers: ['Au petit déjeuner, je bois du lait.'], say: 'Au petit déjeuner, je bois du lait.' },
      { img: '🍗', words: ['Au', 'déjeuner,', 'poulet.', 'mange', 'du', 'je'], answers: ['Au déjeuner, je mange du poulet.'], say: 'Au déjeuner, je mange du poulet.' }
    ] },
    { type: 'paires', title: 'Trouve les paires', pairs: [['boire', { img: '🥤' }], ['lire', { img: '📖' }], ['dormir', { img: '😴' }]] },
    { type: 'attrape', title: 'Attrape le bon mot !', items: [
      { img: '📺', answer: 'regarder', choices: ['goûter', 'regarder', 'boire', 'manger'], explain: 'Regarder la télé.' },
      { img: '🥤', answer: 'boire', choices: ['boire', 'lire', 'dormir'], explain: 'Boire.' }
    ] },
    { type: 'qcm', title: 'Que fait Élyssa ?', items: [
      { img: '👧📖', q: 'Que fait Élyssa ?', choices: ['Elle lit.', 'Elle dort.', 'Elle mange.'], answer: 'Elle lit.', explain: 'Elle lit un livre.' },
      { img: '👧😴', q: 'Que fait Élyssa ?', choices: ['Elle boit.', 'Elle dort.', 'Elle regarde la télé.'], answer: 'Elle dort.', explain: 'Elle dort.' }
    ] },
    { type: 'trou', title: 'Glisse le bon mot', items: [
      { img: '⏰', text: 'Le matin, je me ___.', answers: ['réveille'], choices: ['réveille', 'dors', 'lis'] },
      { img: '😴', text: 'Le soir, je ___.', answers: ['dors'], choices: ['bois', 'dors', 'mange'] }
    ] },
    { type: 'ordre', title: 'Remets les mots dans l\'ordre', items: [
      { img: '📖', words: ['un', 'Je', 'livre.', 'lis'], answers: ['Je lis un livre.'], say: 'Je lis un livre.' }
    ] }
  ]
};
