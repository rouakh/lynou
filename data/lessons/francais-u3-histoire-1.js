// Français — Unité 3, Histoire 1 : « Élyssa fait sa toilette ».
// Texte de l'histoire envoyé par la maman (captures d'écran). Les images sont des scènes en emojis
// et Poupou est dessiné par l'application (aucune image reprise).
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const SDB = '#D8EEF8', CUI = '#FCE3C4', CHB = '#F6DCE4';

export default {
  id: 'francais-u3-histoire-1',
  trimester: 1,
  unit: 3,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 1 : Élyssa fait sa toilette',
  objectives: { fr: ['Écouter et lire une histoire', 'Comprendre qui, quand, où', 'Nommer les parties du corps et les gestes de la toilette'] },
  intro: 'Écoute l\'histoire d\'Élyssa et de Poupou !',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Élyssa fait sa toilette', '👧🧼🪥', '#FFF1D6', { title: true, poupou: true }),
        P('C\'est lundi matin. Le réveil sonne. Il est six heures.', '⏰🛏️☀️', CHB),
        P('Amira réveille Élyssa, Amine et Lina.', '👩👧👦👧', CHB),
        P('Élyssa se lève, elle va à la salle de bains.', '👧➡️🚿', SDB),
        P('Elle fait sa toilette : elle se lave les mains et le visage,', '🧼🙌💧', SDB),
        P('elle s\'amuse avec la mousse du savon', '🫧😄🫧', SDB),
        P('et elle se peigne.', '💇‍♀️🪞', SDB),
        P('Poupou est là, il regarde Élyssa dans le miroir.', '🪞👧', SDB, { poupou: true }),
        P('Il fait bouger la tête.', '🎶', SDB, { poupou: true }),
        P('Maintenant, Élyssa est dans la cuisine.', '👧🍳🏠', CUI),
        P('Lina s\'amuse', '👧🎈', CUI, { title: true }),
        P('Elle prend son petit déjeuner avec sa famille.', '👨‍👩‍👧‍👦🥐☕', CUI),
        P('Mais Lina ne veut pas manger.', '👧🙅‍♀️🍞', CUI),
        P('Elle joue.', '👧🧸', CUI),
        P('Elle lève les bras.', '🙆‍♀️', CUI),
        P('Elle tape dans ses mains.', '👏👏', CUI),
        P('Elle bouge les jambes', '🦵🦵', CUI),
        P('et elle balance la tête.', '🙃😄', CUI, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? quand ? où ? que fait… ?',
      items: [
        { img: '⏰', q: 'Quand se passe l\'histoire ?', choices: ['Lundi matin', 'Dimanche soir', 'Mercredi après-midi'], answer: 'Lundi matin', explain: 'C\'est lundi matin, il est six heures.' },
        { img: '👩', q: 'Qui réveille Élyssa, Amine et Lina ?', choices: ['Amira', 'Poupou', 'Papa'], answer: 'Amira', explain: 'Amira réveille les enfants.' },
        { img: '🚿', q: 'Où va Élyssa quand elle se lève ?', choices: ['à la salle de bains', 'à l\'école', 'au jardin'], answer: 'à la salle de bains', explain: 'Elle va à la salle de bains.' },
        { img: '🧼', q: 'Que fait Élyssa dans la salle de bains ?', choices: ['Elle fait sa toilette.', 'Elle dort.', 'Elle mange.'], answer: 'Elle fait sa toilette.', explain: 'Elle se lave les mains et le visage et elle se peigne.' },
        { img: '🍳', q: 'Où prend-elle son petit déjeuner ?', choices: ['dans la cuisine', 'dans la chambre', 'dans la classe'], answer: 'dans la cuisine', explain: 'Élyssa est dans la cuisine avec sa famille.' },
        { img: '🙅‍♀️', q: 'Qui ne veut pas manger ?', choices: ['Lina', 'Élyssa', 'Amine'], answer: 'Lina', explain: 'Lina ne veut pas manger : elle joue.' }
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux ?',
      items: [
        { s: 'C\'est lundi matin.', v: true, explain: 'Oui : c\'est lundi matin.' },
        { s: 'Il est sept heures.', v: false, explain: 'Non : il est six heures.' },
        { s: 'Amira réveille Élyssa, Amine et Lina.', v: true, explain: 'Oui : Amira réveille les enfants.' },
        { s: 'Élyssa fait sa toilette dans la cuisine.', v: false, explain: 'Non : elle fait sa toilette dans la salle de bains.' },
        { s: 'Poupou regarde Élyssa dans le miroir.', v: true, explain: 'Oui : Poupou est là, il regarde Élyssa.' },
        { s: 'Lina mange son petit déjeuner.', v: false, explain: 'Non : Lina ne veut pas manger, elle joue.' }
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire',
      items: [
        { img: '📅', q: 'Quel jour est-ce ?', choices: ['lundi', 'jeudi', 'samedi'], answer: 'lundi', explain: 'C\'est lundi matin.' },
        { img: '⏰', q: 'Quelle heure est-il ?', choices: ['six heures', 'sept heures', 'huit heures'], answer: 'six heures', explain: 'Il est six heures.' },
        { img: '👩', q: 'Qui réveille les enfants ?', choices: ['Amira', 'Poupou', 'Lina'], answer: 'Amira', explain: 'Amira réveille Élyssa, Amine et Lina.' },
        { img: '🚿', q: 'Où Élyssa fait-elle sa toilette ?', choices: ['dans la salle de bains', 'dans la cuisine', 'dans le jardin'], answer: 'dans la salle de bains', explain: 'Elle va à la salle de bains.' },
        { img: '🪞', q: 'Qui regarde Élyssa dans le miroir ?', choices: ['Poupou', 'Amine', 'Lina'], answer: 'Poupou', explain: 'Poupou regarde Élyssa dans le miroir.' },
        { img: '🥐', q: 'Avec qui Élyssa prend-elle son petit déjeuner ?', choices: ['avec sa famille', 'avec Poupou', 'toute seule'], answer: 'avec sa famille', explain: 'Elle prend son petit déjeuner avec sa famille.' },
        { img: '🍞', q: 'Qui ne veut pas manger ?', choices: ['Lina', 'Élyssa', 'Amine'], answer: 'Lina', explain: 'Mais Lina ne veut pas manger.' }
      ]
    },
    {
      type: 'relier', title: 'Je relie le geste à la partie du corps',
      pairs: [
        ['Elle se lave…', { img: '🙌', label: 'les mains' }],
        ['Elle se peigne…', { img: '💇‍♀️', label: 'les cheveux' }],
        ['Elle lève…', { img: '🙆‍♀️', label: 'les bras' }],
        ['Elle bouge…', { img: '🦵', label: 'les jambes' }],
        ['Elle balance…', { img: '🙃', label: 'la tête' }],
        ['Elle tape dans…', { img: '👏', label: 'ses mains' }]
      ]
    },
    {
      type: 'tri', title: 'Dans la salle de bains ou dans la cuisine ?', q: 'Où se passe ce moment de l\'histoire ?',
      bins: ['Dans la salle de bains 🚿', 'Dans la cuisine 🍳'],
      items: [
        { t: 'Élyssa se lave les mains.', img: '🧼', bin: 0, explain: 'Elle fait sa toilette dans la salle de bains.' },
        { t: 'Élyssa s\'amuse avec la mousse.', img: '🫧', bin: 0, explain: 'C\'est dans la salle de bains.' },
        { t: 'Élyssa se peigne.', img: '💇‍♀️', bin: 0, explain: 'C\'est dans la salle de bains.' },
        { t: 'Poupou regarde Élyssa dans le miroir.', img: '🪞', bin: 0, explain: 'Le miroir est dans la salle de bains.' },
        { t: 'La famille prend le petit déjeuner.', img: '🥐', bin: 1, explain: 'C\'est dans la cuisine.' },
        { t: 'Lina ne veut pas manger.', img: '🍞', bin: 1, explain: 'C\'est dans la cuisine.' },
        { t: 'Lina tape dans ses mains.', img: '👏', bin: 1, explain: 'C\'est dans la cuisine.' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase de l\'histoire',
      items: [
        { img: '⏰', words: ['sonne', 'Le réveil'], answers: ['Le réveil sonne.'] },
        { img: '👧', words: ['se lève', 'Élyssa'], answers: ['Élyssa se lève.'] },
        { img: '💇‍♀️', words: ['se peigne', 'Elle'], answers: ['Elle se peigne.'] },
        { img: '🪞', words: ['regarde', 'Élyssa', 'Poupou'], answers: ['Poupou regarde Élyssa.'] },
        { img: '🍞', words: ['manger', 'Lina', 'ne veut pas'], answers: ['Lina ne veut pas manger.'] },
        { img: '👏', words: ['dans ses mains', 'Elle', 'tape'], answers: ['Elle tape dans ses mains.'] }
      ]
    }
  ]
};
