// Français — Unité 4 « Dans mon assiette », Histoire 5 (supplémentaire) : « Les repas d'Élyssa ».
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const MA = '#FFF4CC', MI = '#FCE3C4', GO = '#FDE2EC', SO = '#E4DDF5';

export default {
  id: 'francais-u4-histoire-5',
  trimester: 2,
  unit: 4,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 5 : Les repas d\'Élyssa',
  objectives: { fr: ['Écouter et lire une histoire', 'Les repas : petit déjeuner, déjeuner, goûter, dîner', 'Répondre à : quand ? que mange… ? que boit… ?'] },
  intro: 'Petit déjeuner, déjeuner, goûter, dîner : que mange Élyssa ?',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Les repas d\'Élyssa', '🥣🍽️🍪🍲', '#FFF1D6', { title: true, poupou: true }),
        P('Au petit déjeuner, Élyssa mange des céréales.', '🌅👧🥣', MA),
        P('Elle boit du lait et du jus d\'orange.', '🥛🍊', MA),
        P('À midi, c\'est le déjeuner.', '🕛🍽️', MI),
        P('Élyssa mange de la viande et des légumes.', '🍖🥕🫛', MI),
        P('Elle boit de l\'eau.', '👧💧', MI),
        P('Au goûter, Élyssa mange un biscuit et une fraise.', '🍪🍓', GO),
        P('Elle mange aussi un yaourt.', '👧🥄🍶', GO),
        P('Le soir, c\'est le dîner.', '🌙🍽️', SO),
        P('Élyssa mange de la soupe.', '👧🍲', SO),
        P('Hmm, c\'est bon ! Bonne nuit !', '😋🌙⭐', SO, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : quand ? que mange… ? que boit… ?',
      items: [
        { img: '🥣', q: 'Que mange Élyssa au petit déjeuner ?', choices: ['des céréales', 'de la soupe', 'un yaourt'], answer: 'des céréales', explain: 'Au petit déjeuner, Élyssa mange des céréales.' },
        { img: '🥛🍊', q: 'Que boit Élyssa au petit déjeuner ?', choices: ['du lait et du jus d\'orange', 'de l\'eau', 'du chocolat'], answer: 'du lait et du jus d\'orange', explain: 'Elle boit du lait et du jus d\'orange.' },
        { img: '🕛', q: 'Quand est le déjeuner ?', choices: ['à midi', 'le soir', 'le matin'], answer: 'à midi', explain: 'À midi, c\'est le déjeuner.' },
        { img: '🍖🥕', q: 'Que mange Élyssa à midi ?', choices: ['de la viande et des légumes', 'des céréales', 'un biscuit'], answer: 'de la viande et des légumes', explain: 'Elle mange de la viande et des légumes.' },
        { img: '🍪🍓', q: 'Que mange Élyssa au goûter ?', choices: ['un biscuit, une fraise et un yaourt', 'de la soupe', 'de la viande'], answer: 'un biscuit, une fraise et un yaourt', explain: 'Un biscuit et une fraise, et aussi un yaourt.' },
        { img: '🌙', q: 'Quand est le dîner ?', choices: ['le soir', 'à midi', 'le matin'], answer: 'le soir', explain: 'Le soir, c\'est le dîner.' },
        { img: '🍲', q: 'Que mange Élyssa au dîner ?', choices: ['de la soupe', 'des céréales', 'une fraise'], answer: 'de la soupe', explain: 'Élyssa mange de la soupe.' }
      ]
    },
    {
      type: 'tri', title: 'Quel repas ?', q: 'Élyssa mange cela à quel repas ?',
      bins: ['petit déjeuner 🌅', 'déjeuner 🕛', 'goûter 🍪', 'dîner 🌙'],
      items: [
        { t: 'des céréales', img: '🥣', bin: 0, explain: 'Au petit déjeuner.' },
        { t: 'de la viande et des légumes', img: '🍖🥕', bin: 1, explain: 'Au déjeuner.' },
        { t: 'un biscuit et une fraise', img: '🍪🍓', bin: 2, explain: 'Au goûter.' },
        { t: 'de la soupe', img: '🍲', bin: 3, explain: 'Au dîner.' },
        { t: 'du jus d\'orange', img: '🍊', bin: 0, explain: 'Au petit déjeuner.' }
      ]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '🍓', answer: 'une fraise', choices: ['une fraise', 'un biscuit', 'un yaourt'], explain: 'Une fraise.' },
        { img: '🍲', answer: 'la soupe', choices: ['la viande', 'la soupe', 'le lait'], explain: 'La soupe.' },
        { img: '🥕', answer: 'des légumes', choices: ['des céréales', 'des légumes', 'des biscuits'], explain: 'Des légumes.' }
      ]
    },
    {
      type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre',
      items: [
        { img: '🍽️', words: ['le déjeuner.', 'À midi,', 'c\'est'], answers: ['À midi, c\'est le déjeuner.'], say: 'À midi, c\'est le déjeuner.' },
        { img: '💧', words: ['de l\'eau.', 'boit', 'Elle'], answers: ['Elle boit de l\'eau.'], say: 'Elle boit de l\'eau.' }
      ]
    }
  ]
};
