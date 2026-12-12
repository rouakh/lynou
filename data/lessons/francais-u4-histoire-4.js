// Français — Unité 4 « Dans mon assiette », Histoire 4 : « La journée d'Élyssa ».
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const MA = '#FFF4CC', MI = '#FCE3C4', SO = '#E4DDF5';

export default {
  id: 'francais-u4-histoire-4',
  trimester: 2,
  unit: 4,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 4 : Une journée d\'Élyssa',
  objectives: { fr: ['Écouter et lire une histoire', 'Répondre à : quand ? où ? que fait… ?', 'Le matin, à midi, le soir'] },
  intro: 'Le matin, à midi, le soir : suis la journée d\'Élyssa !',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Une journée d\'Élyssa', '🌅🍽️🌙', '#FFF1D6', { title: true, poupou: true }),
        P('Le matin, Élyssa se réveille.', '🌅👧🛏️', MA),
        P('Le soleil brille. Il est l\'heure de se lever.', '☀️⏰', MA),
        P('Élyssa lève les bras. Elle est contente.', '🙆‍♀️😄', MA),
        P('À midi, Élyssa est dans la cuisine.', '🕛👧🍳', MI),
        P('Elle déjeune.', '👧🍽️', MI),
        P('Elle mange de la soupe et de la viande.', '🥣🍖', MI),
        P('Elle boit de l\'eau.', '👧🥛💧', MI),
        P('Le soir, Élyssa est dans sa chambre.', '🌙👧🛏️', SO),
        P('Elle se peigne et elle lit un livre.', '👧🪮📖', SO),
        P('Bonne nuit, Élyssa !', '🌙😴⭐', SO, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : quand ? où ? que fait… ?',
      items: [
        { img: '🌅', q: 'Quand Élyssa se réveille-t-elle ?', choices: ['le matin', 'à midi', 'le soir'], answer: 'le matin', explain: 'Le matin, Élyssa se réveille.' },
        { img: '😄', q: 'Comment est Élyssa le matin ?', choices: ['contente', 'triste', 'fâchée'], answer: 'contente', explain: 'Elle lève les bras. Elle est contente.' },
        { img: '🕛', q: 'Où est Élyssa à midi ?', choices: ['dans la cuisine', 'dans sa chambre', 'à l\'école'], answer: 'dans la cuisine', explain: 'À midi, Élyssa est dans la cuisine.' },
        { img: '🥣', q: 'Que mange Élyssa ?', choices: ['de la soupe et de la viande', 'des crêpes', 'des biscuits'], answer: 'de la soupe et de la viande', explain: 'Elle mange de la soupe et de la viande.' },
        { img: '💧', q: 'Que boit Élyssa ?', choices: ['de l\'eau', 'du lait', 'du jus'], answer: 'de l\'eau', explain: 'Elle boit de l\'eau.' },
        { img: '🌙', q: 'Où est Élyssa le soir ?', choices: ['dans sa chambre', 'dans la cuisine', 'au jardin'], answer: 'dans sa chambre', explain: 'Le soir, Élyssa est dans sa chambre.' },
        { img: '📖', q: 'Que fait Élyssa le soir ?', choices: ['Elle se peigne et elle lit un livre.', 'Elle mange.', 'Elle court.'], answer: 'Elle se peigne et elle lit un livre.', explain: 'Elle se peigne et elle lit un livre.' }
      ]
    },
    {
      type: 'tri', title: 'Le matin, à midi ou le soir ?', q: 'Quand Élyssa fait-elle cela ?',
      bins: ['le matin 🌅', 'à midi 🕛', 'le soir 🌙'],
      items: [
        { t: 'Elle se réveille.', img: '🛏️', bin: 0, explain: 'Le matin.' },
        { t: 'Elle déjeune.', img: '🍽️', bin: 1, explain: 'À midi.' },
        { t: 'Elle lit un livre.', img: '📖', bin: 2, explain: 'Le soir.' },
        { t: 'Elle mange de la soupe.', img: '🥣', bin: 1, explain: 'À midi.' },
        { t: 'Bonne nuit !', img: '😴', bin: 2, explain: 'Le soir.' }
      ]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '☀️', text: 'Le soleil ___.', answers: ['brille'], choices: ['brille', 'boit', 'lit'] },
        { img: '💧', text: 'Elle ___ de l\'eau.', answers: ['boit'], choices: ['mange', 'boit', 'lève'] },
        { img: '📖', text: 'Elle se peigne et elle lit un ___.', answers: ['livre'], choices: ['livre', 'lait', 'lit'] }
      ]
    },
    {
      type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre',
      items: [
        { img: '🌅', words: ['se réveille.', 'Le matin,', 'Élyssa'], answers: ['Le matin, Élyssa se réveille.'], say: 'Le matin, Élyssa se réveille.' },
        { img: '🌙', words: ['Élyssa !', 'Bonne nuit,'], answers: ['Bonne nuit, Élyssa !'], say: 'Bonne nuit, Élyssa !' }
      ]
    }
  ]
};
