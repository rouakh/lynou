// Français — Unité 3 : les sons ou, eu, j, t, e — écouter, écrire, compléter.
const KEYS = ['a', 'i', 'u', 'o', 'd', 'm', 'r', 'l', 't', 'e', 'j', 'ou', 'eu'];

export default {
  id: 'francais-u3-ex-sons-ou-eu',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : les sons ou, eu, j, t, e',
  objectives: { fr: ['Entendre et écrire le son « ou » (joue, tour, route)', 'Entendre et écrire le son « eu » (jeu, jeudi… bleu)', 'Les lettres j et t'] },
  intro: 'J\'écoute bien : ou comme dans « joue », eu comme dans « jeu ».',
  activities: [
    {
      type: 'cartes', title: 'J\'écoute les sons',
      items: [
        { t: 'joue', img: '🧒⚽', say: 'ou : joue' }, { t: 'tour', img: '🗼', say: 'ou : tour' }, { t: 'route', img: '🛣️', say: 'ou : route' },
        { t: 'rouge', img: '🔴', say: 'ou : rouge' }, { t: 'jeu', img: '🎲', say: 'eu : jeu' }, { t: 'bleu', img: '🔵', say: 'eu : bleu' },
        { t: 'deux', img: '2️⃣', say: 'eu : deux' }, { t: 'jeudi', img: '📅', say: 'j : jeudi' }, { t: 'tête', img: '🙂', say: 't : tête' }
      ]
    },
    {
      type: 'tri', title: 'J\'entends ou ou eu ?', q: 'Dans ce mot, j\'entends « ou » ou « eu » ?',
      bins: ['ou', 'eu'],
      items: [
        { t: 'joue', img: '🧒⚽', bin: 0, explain: 'joue : ou' }, { t: 'jeu', img: '🎲', bin: 1, explain: 'jeu : eu' },
        { t: 'tour', img: '🗼', bin: 0, explain: 'tour : ou' }, { t: 'bleu', img: '🔵', bin: 1, explain: 'bleu : eu' },
        { t: 'route', img: '🛣️', bin: 0, explain: 'route : ou' }, { t: 'deux', img: '2️⃣', bin: 1, explain: 'deux : eu' }
      ]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '🛣️', answer: 'route', choices: ['route', 'doute', 'rouge', 'toute'], explain: 'La route.' },
        { img: '🎲', answer: 'jeu', choices: ['joue', 'jeu', 'jeudi'], explain: 'Le jeu.' },
        { img: '🗼', answer: 'tour', choices: ['jolie', 'tour', 'joue'], explain: 'La tour.' }
      ]
    },
    {
      type: 'ecris', title: 'Écoute le mot et complète-le', keys: KEYS,
      items: [
        { w: 'joue', parts: ['j', 'ou', 'e'], given: [0] },
        { w: 'jeu', parts: ['j', 'eu'], given: [0] },
        { w: 'tour', parts: ['t', 'ou', 'r'], given: [2] },
        { w: 'jeudi', parts: ['j', 'eu', 'd', 'i'], given: [0, 2, 3] }
      ]
    },
    {
      type: 'ecris', title: 'Écoute le mot et écris-le', keys: KEYS,
      items: [
        { w: 'jeu', parts: ['j', 'eu'] },
        { w: 'joue', parts: ['j', 'ou', 'e'] },
        { w: 'route', parts: ['r', 'ou', 't', 'e'] },
        { w: 'midi', parts: ['m', 'i', 'd', 'i'] },
        { w: 'jeudi', parts: ['j', 'eu', 'd', 'i'] }
      ]
    }
  ]
};
