// Français — Unité 4 : je mange du…, je bois du… (du, de la, des).
export default {
  id: 'francais-u4-ex-du-de-la', trimester: 2, unit: 4, subject: 'francais', kind: 'generic',
  title: 'Exercices : je mange, je bois – du, de la, des',
  objectives: { fr: ['Je mange du fromage. Je bois du lait.', 'du, de la, des'] },
  intro: 'Je mange du fromage. Je bois du lait. Du, de la, des : on dit combien on en prend.',
  activities: [
    { type: 'cartes', title: 'Je découvre', items: [
      { t: 'Je bois du lait.', img: '🥛' }, { t: 'Je mange du fromage.', img: '🧀' }, { t: 'Je mange de la confiture.', img: '🍓🫙' },
      { t: 'Je mange des bretzels.', img: '🥨🥨' }, { t: 'Je bois du café.', img: '☕' }, { t: 'Je mange du poulet.', img: '🍗' }
    ] },
    { type: 'trou', title: 'Glisse le bon mot', items: [
      { img: '🥛', text: 'Je ___ du lait.', answers: ['bois'], choices: ['bois', 'mange'] },
      { img: '🥩', text: 'Je mange ___ steak.', answers: ['du'], choices: ['du', 'des', 'de la'] },
      { img: '🍓🫙', text: 'Je mange ___ confiture.', answers: ['de la'], choices: ['du', 'des', 'de la'] },
      { img: '🥨🥨', text: 'Je mange ___ bretzels.', answers: ['des'], choices: ['du', 'des', 'de la'] },
      { img: '🍵', text: 'Je ___ du thé.', answers: ['bois'], choices: ['mange', 'bois'] }
    ] },
    { type: 'tri', title: 'du, de la ou des ?', q: 'Quel petit mot va avec ?', bins: ['du', 'de la', 'des'], items: [
      { t: 'lait', img: '🥛', bin: 0, explain: 'du lait' }, { t: 'confiture', img: '🍓🫙', bin: 1, explain: 'de la confiture' },
      { t: 'bretzels', img: '🥨', bin: 2, explain: 'des bretzels' }, { t: 'fromage', img: '🧀', bin: 0, explain: 'du fromage' },
      { t: 'galette', img: '🥧', bin: 1, explain: 'de la galette' }
    ] },
    { type: 'qcm', title: 'Que fait Élyssa ?', items: [
      { img: '👧🍬', q: 'Que fait Élyssa ?', choices: ['Elle mange un navet.', 'Elle mange du sucre.', 'Elle mange du beurre.'], answer: 'Elle mange du sucre.', explain: 'Elle mange du sucre.' },
      { img: '👧🥛', q: 'Que fait Élyssa ?', choices: ['Elle boit du lait.', 'Elle mange du poulet.', 'Elle boit du thé.'], answer: 'Elle boit du lait.', explain: 'Elle boit du lait.' },
      { img: '👧🍗', q: 'Que fait Élyssa ?', choices: ['Elle boit du café.', 'Elle mange du poulet.', 'Elle mange du fromage.'], answer: 'Elle mange du poulet.', explain: 'Elle mange du poulet.' }
    ] },
    { type: 'ordre', title: 'Remets les mots dans l\'ordre', items: [
      { img: '🥛', words: ['Je', 'lait.', 'bois', 'du'], answers: ['Je bois du lait.'], say: 'Je bois du lait.' },
      { img: '🧀', words: ['fromage.', 'mange', 'Je', 'du'], answers: ['Je mange du fromage.'], say: 'Je mange du fromage.' }
    ] }
  ]
};
