// Français — Unité 3, Histoire 4 : « Élyssa s'amuse ».
// Texte de l'histoire envoyé par la maman (captures d'écran). Images : scènes en emojis
// et Poupou dessiné par l'application (aucune image reprise).
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const SPO = '#DDEFD6';

export default {
  id: 'francais-u3-histoire-4',
  trimester: 1,
  unit: 3,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 4 : Élyssa s\'amuse',
  objectives: { fr: ['Écouter et lire une histoire', 'Les verbes du mouvement : courir, sauter, danser, jouer', 'Il / ils : un ou plusieurs'] },
  intro: 'À la salle de sport, Élyssa et son frère bougent beaucoup !',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Élyssa s\'amuse', '👧🏃‍♀️⚽', '#FFF1D6', { title: true }),
        P('L\'après-midi, Élyssa va avec son frère à la salle de sport.', '👧👦🏟️', SPO),
        P('Ils courent.', '🏃‍♀️🏃', SPO),
        P('Ils sautent.', '🤸‍♀️🤸', SPO),
        P('Ils dansent.', '💃🕺🎵', SPO, { poupou: true }),
        P('Puis, ils jouent à la corde', '🪢🤾‍♀️', SPO),
        P('et au ballon.', '⚽🏀', SPO),
        P('Les enfants s\'amusent.', '👧👦😄', SPO, { poupou: true }),
        P('Ils sont très contents.', '😃😃💧', SPO, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? quand ? où ? que font… ?',
      items: [
        { img: '🕒', q: 'Quand Élyssa va-t-elle à la salle de sport ?', choices: ['l\'après-midi', 'le matin', 'la nuit'], answer: 'l\'après-midi', explain: 'L\'après-midi, Élyssa va à la salle de sport.' },
        { img: '👦', q: 'Avec qui va Élyssa ?', choices: ['avec son frère', 'avec Maman', 'avec Poupou'], answer: 'avec son frère', explain: 'Elle va avec son frère.' },
        { img: '🏟️', q: 'Où vont les enfants ?', choices: ['à la salle de sport', 'à la cuisine', 'à la plage'], answer: 'à la salle de sport', explain: 'Ils vont à la salle de sport.' },
        { img: '🏃‍♀️🏃', q: 'Que font les enfants ?', choices: ['Ils courent, sautent et dansent.', 'Ils dorment.', 'Ils mangent.'], answer: 'Ils courent, sautent et dansent.', explain: 'Ils courent, ils sautent, ils dansent, puis ils jouent à la corde et au ballon.' },
        { img: '😄', q: 'Comment sont les enfants ?', choices: ['très contents', 'tristes', 'fatigués'], answer: 'très contents', explain: 'Ils sont très contents.' }
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire',
      items: [
        { img: '🕑', q: 'Quand Élyssa va-t-elle à la salle de sport ?', choices: ['l\'après-midi', 'le matin', 'la nuit'], answer: 'l\'après-midi', explain: 'L\'après-midi, Élyssa va à la salle de sport.' },
        { img: '👦', q: 'Avec qui va-t-elle ?', choices: ['avec son frère', 'avec Maman', 'avec Poupou'], answer: 'avec son frère', explain: 'Elle va avec son frère.' },
        { img: '🏟️', q: 'Où vont-ils ?', choices: ['à la salle de sport', 'à la cuisine', 'à l\'école'], answer: 'à la salle de sport', explain: 'Ils vont à la salle de sport.' },
        { img: '🪢', q: 'À quoi jouent-ils ?', choices: ['à la corde et au ballon', 'aux cartes', 'à la poupée'], answer: 'à la corde et au ballon', explain: 'Ils jouent à la corde et au ballon.' },
        { img: '😃', q: 'Comment sont les enfants ?', choices: ['très contents', 'tristes', 'fatigués'], answer: 'très contents', explain: 'Ils sont très contents.' }
      ]
    },
    {
      type: 'relier', title: 'Je relie la phrase à l\'image',
      pairs: [
        ['Ils courent.', { img: '🏃‍♀️', label: 'courir' }],
        ['Ils sautent.', { img: '🤸', label: 'sauter' }],
        ['Ils dansent.', { img: '💃', label: 'danser' }],
        ['Ils jouent au ballon.', { img: '⚽', label: 'ballon' }],
        ['Ils jouent à la corde.', { img: '🪢', label: 'corde' }]
      ]
    },
    {
      type: 'qcm', title: 'Il ou ils ?',
      items: [
        { img: '🏃', q: '___ court.', say: 'Un enfant court. Il ou ils ?', choices: ['Il', 'Ils'], answer: 'Il', explain: 'Un seul enfant : il court.' },
        { img: '🏃‍♀️🏃', q: '___ courent.', say: 'Deux enfants courent. Il ou ils ?', choices: ['Il', 'Ils'], answer: 'Ils', explain: 'Deux enfants : ils courent.' },
        { img: '💃🕺', q: '___ dansent.', say: 'Ils dansent ou il danse ?', choices: ['Il', 'Ils'], answer: 'Ils', explain: 'Ils dansent : « -ent » à la fin, il y en a plusieurs.' },
        { img: '🤸', q: '___ saute.', say: 'Un enfant saute. Il ou ils ?', choices: ['Il', 'Ils'], answer: 'Il', explain: 'Il saute : un seul enfant.' },
        { img: '👧👦', q: '___ sont très contents.', say: 'Les enfants sont très contents. Il ou ils ?', choices: ['Il', 'Ils'], answer: 'Ils', explain: 'Ils sont très contents.' }
      ]
    },
    {
      type: 'tri', title: 'Un ou plusieurs ?', q: 'Cette phrase parle d\'un enfant ou de plusieurs ?',
      bins: ['Un enfant 🧒', 'Plusieurs enfants 👧👦'],
      items: [
        { t: 'Il court.', img: '🏃', bin: 0, explain: 'Il court : un seul.' },
        { t: 'Ils courent.', img: '🏃‍♀️🏃', bin: 1, explain: 'Ils courent : plusieurs.' },
        { t: 'Elle danse.', img: '💃', bin: 0, explain: 'Elle danse : une seule.' },
        { t: 'Ils sautent.', img: '🤸', bin: 1, explain: 'Ils sautent : plusieurs.' },
        { t: 'Les enfants s\'amusent.', img: '😄', bin: 1, explain: 'Les enfants : plusieurs.' },
        { t: 'Élyssa rit.', img: '😂', bin: 0, explain: 'Élyssa : une seule.' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase de l\'histoire',
      items: [
        { img: '🏃', words: ['courent', 'Ils'], answers: ['Ils courent.'] },
        { img: '🪢', words: ['à la corde', 'Ils', 'jouent'], answers: ['Ils jouent à la corde.'] },
        { img: '😄', words: ['s\'amusent', 'Les enfants'], answers: ['Les enfants s\'amusent.'] },
        { img: '😃', words: ['très contents', 'Ils', 'sont'], answers: ['Ils sont très contents.'] }
      ]
    }
  ]
};
