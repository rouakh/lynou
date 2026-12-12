// Français — Unité 3 : exercices « Je bouge » (verbes de mouvement).
export default {
  id: 'francais-u3-ex-bouge',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : je bouge',
  objectives: { fr: ['Les verbes de mouvement : marcher, courir, sauter, danser…', 'Dire ce que fait Élyssa', 'Écrire une petite phrase'] },
  intro: 'Je marche, je cours, je saute… je bouge avec Poupou !',
  activities: [
    {
      type: 'cartes', title: 'Je révise les verbes de mouvement',
      items: [
        { t: 'taper', img: '🥁', say: 'Elle tape sur le tambour.' },
        { t: 'marcher', img: '🚶‍♀️', say: 'Elle marche.' },
        { t: 'courir', img: '🏃‍♀️', say: 'Elle court.' },
        { t: 'bouger', img: '🙆‍♀️', say: 'Elle bouge les bras.' },
        { t: 'danser', img: '💃', say: 'Elle danse.' },
        { t: 'sauter', img: '🤸‍♀️', say: 'Elle saute.' },
        { t: 'jouer', img: '⚽', say: 'Elle joue au ballon.' },
        { t: 'applaudir', img: '👏', say: 'Elle applaudit.' },
        { t: 'écrire', img: '✏️', say: 'Elle écrit.' },
        { t: 'peindre', img: '🎨', say: 'Elle peint.' },
        { t: 'lever', img: '🙌', say: 'Elle lève les bras.' },
        { t: 'baisser', img: '🙇‍♀️', say: 'Elle se baisse.' },
        { t: 'frapper', img: '🚪✊', say: 'Elle frappe à la porte.' }
      ]
    },
    {
      type: 'qcm', title: 'Que fait Élyssa ?',
      items: [
        { img: '👧🥁', q: 'Que fait Élyssa ?', choices: ['Elle tape sur le tambour.', 'Elle marche.', 'Elle danse.'], answer: 'Elle tape sur le tambour.', explain: 'Elle tape sur le tambour.' },
        { img: '🚶‍♀️', q: 'Que fait Élyssa ?', choices: ['Elle marche.', 'Elle joue au ballon.', 'Elle tape sur le tambour.'], answer: 'Elle marche.', explain: 'Elle marche.' },
        { img: '💃🎵', q: 'Que fait Élyssa ?', choices: ['Elle danse.', 'Elle écrit.', 'Elle court.'], answer: 'Elle danse.', explain: 'Elle danse.' },
        { img: '🤸‍♀️', q: 'Que fait Élyssa ?', choices: ['Elle saute.', 'Elle peint.', 'Elle marche.'], answer: 'Elle saute.', explain: 'Elle saute.' },
        { img: '👧⚽', q: 'Que fait Élyssa ?', choices: ['Elle joue au ballon.', 'Elle applaudit.', 'Elle écrit.'], answer: 'Elle joue au ballon.', explain: 'Elle joue au ballon.' },
        { img: '👧✏️📒', q: 'Que fait Élyssa ?', choices: ['Elle écrit.', 'Elle saute.', 'Elle danse.'], answer: 'Elle écrit.', explain: 'Elle écrit.' },
        { img: '👧🚪✊', q: 'Que fait Élyssa ?', choices: ['Elle frappe à la porte.', 'Elle court.', 'Elle peint.'], answer: 'Elle frappe à la porte.', explain: 'Elle frappe à la porte.' }
      ]
    },
    {
      type: 'paires', title: 'Trouve les paires',
      pairs: [['frapper', { img: '🚪✊' }], ['baisser', { img: '🙇‍♀️' }], ['sauter', { img: '🤸‍♀️' }], ['danser', { img: '💃' }], ['écrire', { img: '✏️' }], ['courir', { img: '🏃‍♀️' }]]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '👧✏️📒', answer: 'écrire', choices: ['lever', 'écrire', 'baisser', 'marcher'], explain: 'Écrire : elle écrit dans son cahier.' },
        { img: '👧🚪✊', answer: 'frapper', choices: ['bouger', 'frapper', 'taper', 'jouer'], explain: 'Frapper : elle frappe à la porte.' },
        { img: '👧🥁', answer: 'taper', choices: ['taper', 'courir', 'peindre', 'sauter'], explain: 'Taper : elle tape sur le tambour.' },
        { img: '🎨🖌️', answer: 'peindre', choices: ['danser', 'peindre', 'écrire', 'applaudir'], explain: 'Peindre : elle peint.' },
        { img: '👏👏', answer: 'applaudir', choices: ['applaudir', 'marcher', 'lever', 'frapper'], explain: 'Applaudir : elle applaudit.' }
      ]
    },
    {
      type: 'ordre', title: 'Remets les mots dans l\'ordre',
      items: [
        { img: '🥁', words: ['tape', 'le tambour', 'Elle', 'sur'], answers: ['Elle tape sur le tambour.'] },
        { img: '🚶‍♀️', words: ['marche', 'Elle'], answers: ['Elle marche.'] },
        { img: '⚽', words: ['au ballon', 'joue', 'Elle'], answers: ['Elle joue au ballon.'] },
        { img: '🙌', words: ['les bras', 'Elle', 'lève'], answers: ['Elle lève les bras.'] },
        { img: '🚪', words: ['à la porte', 'frappe', 'Elle'], answers: ['Elle frappe à la porte.'] }
      ]
    },
    {
      type: 'oral', title: 'Je dis ce que fait Élyssa',
      items: [
        { img: '💃', q: 'Que fait Élyssa ? Dis : elle danse.', answer: ['danse', 'danser'], explain: 'Elle danse.' },
        { img: '🏃‍♀️', q: 'Que fait Élyssa ? Dis : elle court.', answer: ['court', 'courir', 'cours'], explain: 'Elle court.' },
        { img: '🤸‍♀️', q: 'Que fait Élyssa ? Dis : elle saute.', answer: ['saute', 'sauter'], explain: 'Elle saute.' },
        { img: '👏', q: 'Que fait Élyssa ? Dis : elle applaudit.', answer: ['applaudit', 'applaudir', 'applaudi'], explain: 'Elle applaudit.' }
      ]
    }
  ]
};
