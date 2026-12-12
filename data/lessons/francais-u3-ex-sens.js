// Français — Unité 3 : exercices « Mes cinq sens » (verbes : voir, regarder, sentir, goûter, toucher, écouter…).
export default {
  id: 'francais-u3-ex-sens',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : mes cinq sens',
  objectives: { fr: ['Les verbes des cinq sens', 'Dire ce que fait Élyssa', 'Relier chaque sens à la partie du corps'] },
  intro: 'Je vois, j\'entends, je sens, je goûte, je touche !',
  activities: [
    {
      type: 'cartes', title: 'Je révise les verbes',
      items: [
        { t: 'voir', img: '👀', say: 'Je vois avec mes yeux.' },
        { t: 'regarder', img: '🔍', say: 'Elle regarde la fleur.' },
        { t: 'manger', img: '🥪', say: 'Elle mange son petit déjeuner.' },
        { t: 'goûter', img: '🥄', say: 'Elle goûte la soupe.' },
        { t: 'parler', img: '🗣️', say: 'Elle parle avec Maman.' },
        { t: 'bavarder', img: '💬', say: 'Poupou se met à bavarder.' },
        { t: 'rire', img: '😂', say: 'Élyssa rit.' },
        { t: 'écouter', img: '👂', say: 'Elle écoute la musique.' },
        { t: 'respirer', img: '🌬️', say: 'Elle respire.' },
        { t: 'sentir', img: '🌸', say: 'Elle sent la fleur.' },
        { t: 'toucher', img: '🧸', say: 'Elle touche l\'ours.' }
      ]
    },
    {
      type: 'qcm', title: 'Que fait Élyssa ?',
      items: [
        { img: '👧🧸', q: 'Que fait Élyssa ?', choices: ['Elle touche l\'ours.', 'Elle voit au loin.', 'Elle regarde la fleur.'], answer: 'Elle touche l\'ours.', explain: 'Elle touche l\'ours avec ses mains.' },
        { img: '👧🔍🌸', q: 'Que fait Élyssa ?', choices: ['Elle regarde la fleur.', 'Elle voit au loin.', 'Elle respire.'], answer: 'Elle regarde la fleur.', explain: 'Elle regarde la fleur avec ses yeux.' },
        { img: '👧👂🎶', q: 'Que fait Élyssa ?', choices: ['Elle écoute.', 'Elle mange.', 'Elle touche l\'ours.'], answer: 'Elle écoute.', explain: 'Elle écoute avec ses oreilles.' },
        { img: '👧👃🌹', q: 'Que fait Élyssa ?', choices: ['Elle sent la fleur.', 'Elle goûte la soupe.', 'Elle parle.'], answer: 'Elle sent la fleur.', explain: 'Elle sent la fleur avec son nez.' },
        { img: '👧🥄🍲', q: 'Que fait Élyssa ?', choices: ['Elle goûte la soupe.', 'Elle écoute.', 'Elle voit au loin.'], answer: 'Elle goûte la soupe.', explain: 'Elle goûte la soupe avec sa langue.' },
        { img: '👧👀⛰️', q: 'Que fait Élyssa ?', choices: ['Elle voit au loin.', 'Elle sent la fleur.', 'Elle rit.'], answer: 'Elle voit au loin.', explain: 'Elle voit au loin avec ses yeux.' },
        { img: '👧😂', q: 'Que fait Élyssa ?', choices: ['Elle rit.', 'Elle respire.', 'Elle touche l\'ours.'], answer: 'Elle rit.', explain: 'Élyssa rit.' }
      ]
    },
    {
      type: 'paires', title: 'Trouve les paires',
      pairs: [['sentir', { img: '🌸' }], ['voir', { img: '👀' }], ['écouter', { img: '👂' }], ['toucher', { img: '🧸' }], ['goûter', { img: '👅' }], ['bavarder', { img: '💬' }]]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '🧸✋', answer: 'toucher', choices: ['bavarder', 'sentir', 'regarder', 'toucher'], explain: 'Toucher : elle touche l\'ours.' },
        { img: '🌸👃', answer: 'sentir', choices: ['sentir', 'écouter', 'parler', 'rire'], explain: 'Sentir : elle sent la fleur.' },
        { img: '👂🎶', answer: 'écouter', choices: ['manger', 'écouter', 'voir', 'toucher'], explain: 'Écouter : avec les oreilles.' },
        { img: '🥄🍲', answer: 'goûter', choices: ['goûter', 'respirer', 'voir', 'bavarder'], explain: 'Goûter : avec la langue.' },
        { img: '👀⛰️', answer: 'voir', choices: ['rire', 'sentir', 'voir', 'parler'], explain: 'Voir : avec les yeux.' }
      ]
    },
    {
      type: 'relier', title: 'Je relie le sens à la partie du corps',
      pairs: [
        ['voir', { img: '👀', label: 'les yeux' }],
        ['écouter', { img: '👂', label: 'les oreilles' }],
        ['sentir', { img: '👃', label: 'le nez' }],
        ['goûter', { img: '👅', label: 'la langue' }],
        ['toucher', { img: '✋', label: 'les mains' }]
      ]
    },
    {
      type: 'ordre', title: 'Remets les mots dans l\'ordre',
      items: [
        { img: '🧸', words: ['touche', 'Elle', 'l\'ours'], answers: ['Elle touche l\'ours.'] },
        { img: '🌸', words: ['la fleur', 'regarde', 'Elle'], answers: ['Elle regarde la fleur.'] },
        { img: '🎶', words: ['écoute', 'la musique', 'Elle'], answers: ['Elle écoute la musique.'] },
        { img: '🌹', words: ['sent', 'Elle', 'la fleur'], answers: ['Elle sent la fleur.'] }
      ]
    }
  ]
};
