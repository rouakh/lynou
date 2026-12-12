// Français — Unité 3 : je révise (phrases sur le corps, les gestes, les amis).
export default {
  id: 'francais-u3-ex-revision',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : je révise l\'unité 3',
  objectives: { fr: ['Compléter et construire des phrases', 'Associer une phrase à une image', 'Il saute, ils sautent'] },
  intro: 'Je révise tout ce que j\'ai appris dans l\'unité 3 avec Poupou !',
  activities: [
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '👧👀👄', text: 'Emma a des yeux ___ et une bouche rose.', answers: ['verts'], choices: ['verts', 'joue', 'jolies'] },
        { img: '👧🙌', text: 'Lina lève les ___.', answers: ['bras'], choices: ['bras', 'pieds', 'yeux'] },
        { img: '👧👦', text: 'Ils ___.', answers: ['sautent'], choices: ['saute', 'sautent'] },
        { img: '👧', text: 'Elle ___.', answers: ['saute'], choices: ['saute', 'sautent'] }
      ]
    },
    {
      type: 'relier', title: 'Mets chaque phrase sous la bonne image',
      pairs: [['Lina lève les bras.', { img: '🙌', label: 'lever les bras' }], ['Elle tape dans ses mains.', { img: '👏', label: 'taper dans ses mains' }], ['Elle bouge les jambes.', { img: '🦵', label: 'bouger les jambes' }], ['Elle balance la tête.', { img: '🙆‍♀️', label: 'balancer la tête' }]]
    },
    {
      type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre',
      items: [
        { img: '🤸‍♀️🤸', words: ['sautent.', 'Ils'], answers: ['Ils sautent.'], say: 'Ils sautent.' },
        { img: '👧👀👄', words: ['Emma', 'a', 'yeux', 'bouche', 'des', 'verts', 'et', 'rose.', 'une'], answers: ['Emma a des yeux verts et une bouche rose.'], say: 'Emma a des yeux verts et une bouche rose.' },
        { img: '👏', words: ['Lina', 'dans', 'tape', 'mains.', 'ses'], answers: ['Lina tape dans ses mains.'], say: 'Lina tape dans ses mains.' }
      ]
    },
    {
      type: 'qcm', title: 'Un ou plusieurs ?',
      items: [
        { img: '🤸‍♀️🤸', q: 'Écoute : « Ils sautent. » Combien d\'enfants sautent ?', choices: ['un seul', 'plusieurs'], answer: 'plusieurs', explain: 'Ils sautent : plusieurs enfants.' },
        { img: '🤸‍♀️', q: 'Écoute : « Elle saute. » Combien d\'enfants sautent ?', choices: ['un seul', 'plusieurs'], answer: 'un seul', explain: 'Elle saute : une seule fille.' }
      ]
    }
  ]
};
