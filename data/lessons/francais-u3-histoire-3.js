// Français — Unité 3, Histoire 3 : « Élyssa chante ».
// Texte de l'histoire envoyé par la maman (captures d'écran). Images : scènes en emojis
// et Poupou dessiné par l'application (aucune image reprise).
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const CHB = '#F6DCE4';

export default {
  id: 'francais-u3-histoire-3',
  trimester: 1,
  unit: 3,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 3 : Élyssa chante',
  objectives: { fr: ['Écouter et lire une histoire', 'Dire à quoi servent le nez, la bouche et les oreilles', 'Lire une comptine'] },
  intro: 'Élyssa chante une comptine… et Poupou veut chanter aussi !',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Élyssa chante', '👧🎵🎶', '#FFF1D6', { title: true, poupou: true }),
        P('Maintenant, Élyssa est dans sa chambre.', '👧🛏️🧸', CHB),
        P('Elle s\'habille et chante « la comptine corporelle ».', '👕👧🎵', CHB),
        P('J\'ai un nez pour sentir.', '👃🌸', CHB),
        P('J\'ai une bouche pour rire,', '👄😄', CHB),
        P('pour manger et pour parler.', '🍎💬', CHB),
        P('J\'ai aussi sur les côtés,', '👂👧👂', CHB),
        P('deux oreilles pour écouter.', '👂👂🎶', CHB),
        P('Poupou écoute Élyssa, il se met à bavarder.', '💬💬', CHB, { poupou: true }),
        P('Élyssa rit.', '👧😂', CHB, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? où ? que fait… ?',
      items: [
        { img: '🛏️', q: 'Où est Élyssa ?', choices: ['dans sa chambre', 'dans la cuisine', 'à l\'école'], answer: 'dans sa chambre', explain: 'Élyssa est dans sa chambre.' },
        { img: '🎵', q: 'Que fait Élyssa ?', choices: ['Elle s\'habille et elle chante.', 'Elle dort.', 'Elle mange.'], answer: 'Elle s\'habille et elle chante.', explain: 'Elle s\'habille et chante la comptine corporelle.' },
        { img: '🦜', q: 'Qui écoute Élyssa ?', choices: ['Poupou', 'Maman', 'Lina'], answer: 'Poupou', explain: 'Poupou écoute Élyssa.' },
        { img: '💬', q: 'Que fait Poupou ?', choices: ['Il bavarde.', 'Il dort.', 'Il mange.'], answer: 'Il bavarde.', explain: 'Poupou se met à bavarder.' },
        { img: '😂', q: 'Que fait Élyssa à la fin ?', choices: ['Elle rit.', 'Elle pleure.', 'Elle court.'], answer: 'Elle rit.', explain: 'Élyssa rit.' }
      ]
    },
    {
      type: 'qcm', title: 'Je complète la comptine',
      items: [
        { img: '👃', q: 'J\'ai un nez pour ___.', choices: ['sentir', 'écouter', 'manger'], answer: 'sentir', explain: 'J\'ai un nez pour sentir.' },
        { img: '😄', q: 'J\'ai une bouche pour ___,', choices: ['rire', 'sentir', 'écouter'], answer: 'rire', explain: 'J\'ai une bouche pour rire.' },
        { img: '🍎', q: 'pour ___ et pour parler.', choices: ['manger', 'sentir', 'courir'], answer: 'manger', explain: 'pour manger et pour parler.' },
        { img: '👂', q: 'deux ___ pour écouter.', choices: ['oreilles', 'yeux', 'mains'], answer: 'oreilles', explain: 'deux oreilles pour écouter.' },
        { img: '👂', q: 'J\'ai aussi sur les ___,', choices: ['côtés', 'pieds', 'bras'], answer: 'côtés', explain: 'J\'ai aussi sur les côtés…' }
      ]
    },
    {
      type: 'relier', title: 'Je relie la partie du corps à ce qu\'elle fait',
      pairs: [
        ['le nez', { img: '🌸', label: 'sentir' }],
        ['la bouche', { img: '🍎', label: 'manger' }],
        ['les oreilles', { img: '🎶', label: 'écouter' }],
        ['les yeux', { img: '👀', label: 'voir' }]
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux ?',
      items: [
        { s: 'Élyssa est dans la cuisine.', v: false, explain: 'Non : elle est dans sa chambre.' },
        { s: 'Élyssa s\'habille et chante.', v: true, explain: 'Oui : elle s\'habille et chante « la comptine corporelle ».' },
        { s: 'J\'ai un nez pour écouter.', v: false, explain: 'Non : j\'ai un nez pour sentir.' },
        { s: 'J\'ai deux oreilles pour écouter.', v: true, explain: 'Oui : deux oreilles pour écouter.' },
        { s: 'Poupou se met à bavarder.', v: true, explain: 'Oui : Poupou écoute Élyssa, il se met à bavarder.' },
        { s: 'Élyssa pleure.', v: false, explain: 'Non : Élyssa rit.' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase de la comptine',
      items: [
        { img: '👃', words: ['pour sentir', 'J\'ai', 'un nez'], answers: ['J\'ai un nez pour sentir.'] },
        { img: '👄', words: ['une bouche', 'pour rire', 'J\'ai'], answers: ['J\'ai une bouche pour rire.'] },
        { img: '👂', words: ['pour écouter', 'deux oreilles', 'J\'ai'], answers: ['J\'ai deux oreilles pour écouter.'] },
        { img: '😂', words: ['rit', 'Élyssa'], answers: ['Élyssa rit.'] }
      ]
    },
    {
      type: 'oral', title: 'Je dis la comptine',
      items: [
        { img: '👃', q: 'Lis : J\'ai un nez pour sentir.', answer: ['nez pour sentir', 'un nez pour sentir'], explain: 'J\'ai un nez pour sentir.' },
        { img: '👄', q: 'Lis : J\'ai une bouche pour rire.', answer: ['bouche pour rire'], explain: 'J\'ai une bouche pour rire.' },
        { img: '👂', q: 'Lis : deux oreilles pour écouter.', answer: ['oreilles pour écouter', 'deux oreilles'], explain: 'deux oreilles pour écouter.' }
      ]
    }
  ]
};
