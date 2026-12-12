// Français — Unité 4 : le matin, à midi, le soir — les repas.
const KEYS = ['a', 's', 'oi', 'r', 'i', 'm', 'd', 'n'];
export default {
  id: 'francais-u4-ex-repas', trimester: 2, unit: 4, subject: 'francais', kind: 'generic',
  title: 'Exercices : le matin, midi, le soir – les repas',
  objectives: { fr: ['Le matin, à midi, le soir', 'Les repas : le petit déjeuner, le déjeuner, le goûter, le dîner'] },
  intro: 'Le matin, à midi, le soir. Puis les repas. Touche une carte pour entendre.',
  activities: [
    { type: 'cartes', title: 'Je découvre', items: [
      { t: 'le matin', img: '🌅' }, { t: 'midi', img: '🕛' }, { t: 'le soir', img: '🌙' },
      { t: 'le petit déjeuner', img: '🥣🥛' }, { t: 'le déjeuner', img: '🍖🥕' }, { t: 'le goûter', img: '🍪🍓' }, { t: 'le dîner', img: '🍲🌙' }
    ] },
    { type: 'paires', title: 'Trouve les paires', pairs: [['le matin', { img: '🌅🛏️' }], ['midi', { img: '🕛🍽️' }], ['le soir', { img: '🌙📖' }]] },
    { type: 'qcm', title: 'C\'est quand ?', items: [
      { img: '🌅🙆‍♀️', q: 'C\'est quand ?', choices: ['le matin', 'midi', 'le soir'], answer: 'le matin', explain: 'Le matin, Élyssa se réveille.' },
      { img: '🕛🍽️', q: 'C\'est quand ?', choices: ['le matin', 'midi', 'le soir'], answer: 'midi', explain: 'À midi, Élyssa déjeune.' },
      { img: '🌙📖', q: 'C\'est quand ?', choices: ['le matin', 'midi', 'le soir'], answer: 'le soir', explain: 'Le soir, Élyssa lit un livre.' }
    ] },
    { type: 'qcm', title: 'Quel repas est-ce ?', items: [
      { img: '🥣🥛🍊', q: 'Quel repas est-ce ?', choices: ['le petit déjeuner', 'le déjeuner', 'le goûter'], answer: 'le petit déjeuner', explain: 'Des céréales et du lait : le petit déjeuner.' },
      { img: '🍖🥕💧', q: 'Quel repas est-ce ?', choices: ['le dîner', 'le déjeuner', 'le goûter'], answer: 'le déjeuner', explain: 'À midi, c\'est le déjeuner.' },
      { img: '🍪🍓', q: 'Quel repas est-ce ?', choices: ['le goûter', 'le dîner', 'le petit déjeuner'], answer: 'le goûter', explain: 'Un biscuit et une fraise : le goûter.' },
      { img: '🍲🌙', q: 'Quel repas est-ce ?', choices: ['le dîner', 'le déjeuner', 'le goûter'], answer: 'le dîner', explain: 'Le soir, c\'est le dîner.' }
    ] },
    { type: 'trou', title: 'Glisse le bon mot', items: [
      { img: '🌅', text: 'Le ___, je me lève.', answers: ['matin'], choices: ['soir', 'midi', 'matin'] },
      { img: '🌙', text: 'Le ___, je dors.', answers: ['soir'], choices: ['soir', 'matin', 'midi'] },
      { img: '🕛', text: 'À ___, c\'est le déjeuner.', answers: ['midi'], choices: ['soir', 'midi', 'matin'] }
    ] },
    { type: 'attrape', title: 'Attrape le bon mot !', items: [
      { img: '🌙📖', answer: 'le soir', choices: ['midi', 'le matin', 'le soir', 'le déjeuner'], explain: 'Le soir.' },
      { img: '🍖🥕', answer: 'le déjeuner', choices: ['le dîner', 'le déjeuner', 'le matin'], explain: 'Le déjeuner.' },
      { img: '🍪🍓', answer: 'le goûter', choices: ['le goûter', 'le petit déjeuner', 'le soir', 'midi'], explain: 'Le goûter.' }
    ] },
    { type: 'ecris', title: 'Écoute le mot et écris-le', keys: KEYS, items: [
      { w: 'soir', parts: ['s', 'oi', 'r'] }, { w: 'midi', parts: ['m', 'i', 'd', 'i'] }
    ] },
    { type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre', items: [
      { img: '🌅', words: ['réveille.', 'se', 'Le matin,', 'Élyssa'], answers: ['Le matin, Élyssa se réveille.'], say: 'Le matin, Élyssa se réveille.' }
    ] }
  ]
};
