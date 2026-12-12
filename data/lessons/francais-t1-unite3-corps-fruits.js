// Français — Unité 3 : mon corps (vocabulaire) et les fruits
// (fiches « mon corps », « Colle l'étiquette au bon endroit », « Je barre ce qui est faux »).
// Leçon affichée et lue en français.
export default {
  id: 'francais-t1-unite3-corps-fruits',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Unité 3 : mon corps et les fruits',
  objectives: { fr: ['Nommer les parties du corps', 'Choisir le, la, l\' ou les', 'Dire à quoi sert chaque partie du corps', 'Nommer des fruits', 'Lire et écrire une petite phrase'] },
  intro: 'Je connais mon corps : les yeux, le nez, la bouche… et je mange des fruits !',
  activities: [
    {
      type: 'relier', title: 'Je lis et je relie le mot à son image',
      pairs: [
        ['les yeux', { img: '👀', label: 'yeux' }],
        ['le nez', { img: '👃', label: 'nez' }],
        ['les cheveux', { img: '💇‍♀️', label: 'cheveux' }],
        ['la fleur', { img: '🌸', label: 'fleur' }],
        ['la bouche', { img: '👄', label: 'bouche' }],
        ['l\'oreille', { img: '👂', label: 'oreille' }],
        ['la main', { img: '✋', label: 'main' }],
        ['le pied', { img: '🦶', label: 'pied' }]
      ]
    },
    {
      type: 'qcm', title: 'Je colorie la bonne réponse',
      items: [
        { img: '👁️', q: 'Qu\'est-ce que c\'est ?', choices: ['les mains', 'les yeux', 'le pied'], answer: 'les yeux', explain: 'Ce sont les yeux.' },
        { img: '✋', q: 'Qu\'est-ce que c\'est ?', choices: ['la bouche', 'l\'oreille', 'la main'], answer: 'la main', explain: 'C\'est la main.' },
        { img: '👄', q: 'Qu\'est-ce que c\'est ?', choices: ['les mains', 'le nez', 'la bouche'], answer: 'la bouche', explain: 'C\'est la bouche.' },
        { img: '👃', q: 'Qu\'est-ce que c\'est ?', choices: ['la bouche', 'le nez', 'la main'], answer: 'le nez', explain: 'C\'est le nez.' },
        { img: '🦶', q: 'Qu\'est-ce que c\'est ?', choices: ['le pied', 'l\'oreille', 'les yeux'], answer: 'le pied', explain: 'C\'est le pied.' },
        { img: '👂', q: 'Qu\'est-ce que c\'est ?', choices: ['la main', 'le pied', 'l\'oreille'], answer: 'l\'oreille', explain: 'C\'est l\'oreille.' }
      ]
    },
    {
      type: 'paires', title: 'Je colle l\'étiquette : jeu des paires',
      pairs: [
        ['les yeux', { img: '👀' }], ['la bouche', { img: '👄' }], ['la main', { img: '✋' }],
        ['le nez', { img: '👃' }], ['le pied', { img: '🦶' }], ['l\'oreille', { img: '👂' }]
      ]
    },
    {
      type: 'qcm', title: 'Le, la, l\' ou les ?',
      items: [
        { img: '✋', q: '___ main', choices: ['le', 'la', 'l\'', 'les'], answer: 'la', explain: 'la main' },
        { img: '👃', q: '___ nez', choices: ['le', 'la', 'l\'', 'les'], answer: 'le', explain: 'le nez' },
        { img: '🦶🦶', q: '___ pieds', choices: ['le', 'la', 'l\'', 'les'], answer: 'les', explain: 'les pieds : il y en a deux.' },
        { img: '👂', q: '___oreille', choices: ['le', 'la', 'l\'', 'les'], answer: 'l\'', explain: 'l\'oreille : « oreille » commence par une voyelle.' },
        { img: '👄', q: '___ bouche', choices: ['le', 'la', 'l\'', 'les'], answer: 'la', explain: 'la bouche' },
        { img: '👀', q: '___ yeux', choices: ['le', 'la', 'l\'', 'les'], answer: 'les', explain: 'les yeux : il y en a deux.' },
        { img: '💇‍♀️', q: '___ cheveux', choices: ['le', 'la', 'l\'', 'les'], answer: 'les', explain: 'les cheveux' }
      ]
    },
    {
      type: 'qcm', title: 'À quoi ça sert ?',
      items: [
        { img: '👀', q: 'Je vois avec mes ___.', choices: ['yeux', 'oreilles', 'pieds'], answer: 'yeux', explain: 'Je vois avec mes yeux.' },
        { img: '👃', q: 'Je sens avec mon ___.', choices: ['nez', 'pied', 'œil'], answer: 'nez', explain: 'Je sens avec mon nez.' },
        { img: '👂', q: 'J\'entends avec mes ___.', choices: ['oreilles', 'mains', 'yeux'], answer: 'oreilles', explain: 'J\'entends avec mes oreilles.' },
        { img: '👄', q: 'Je mange avec ma ___.', choices: ['bouche', 'main', 'tête'], answer: 'bouche', explain: 'Je mange avec ma bouche.' },
        { img: '🦶', q: 'Je marche avec mes ___.', choices: ['pieds', 'yeux', 'oreilles'], answer: 'pieds', explain: 'Je marche avec mes pieds.' },
        { img: '✍️', q: 'J\'écris avec ma ___.', choices: ['main', 'bouche', 'jambe'], answer: 'main', explain: 'J\'écris avec ma main.' }
      ]
    },
    {
      type: 'qcm', title: 'Je barre ce qui est faux : les fruits',
      items: [
        { img: '🍓', q: 'Quel est le bon mot ?', choices: ['une banane', 'une fraise', 'une pomme'], answer: 'une fraise', explain: 'C\'est une fraise.' },
        { img: '🥝', q: 'Quel est le bon mot ?', choices: ['une banane', 'un kiwi', 'une pomme'], answer: 'un kiwi', explain: 'C\'est un kiwi.' },
        { img: '🍅', q: 'Quel est le bon mot ?', choices: ['un ananas', 'des tomates', 'des carottes'], answer: 'des tomates', explain: 'Ce sont des tomates.' },
        { img: '🍌', q: 'Quel est le bon mot ?', choices: ['une banane', 'une fraise', 'un kiwi'], answer: 'une banane', explain: 'C\'est une banane.' },
        { img: '🍎', q: 'Quel est le bon mot ?', choices: ['une fraise', 'une pomme', 'un ananas'], answer: 'une pomme', explain: 'C\'est une pomme.' },
        { img: '🍍', q: 'Quel est le bon mot ?', choices: ['des carottes', 'une banane', 'un ananas'], answer: 'un ananas', explain: 'C\'est un ananas.' },
        { img: '🥕', q: 'Quel est le bon mot ?', choices: ['des tomates', 'des carottes', 'un kiwi'], answer: 'des carottes', explain: 'Ce sont des carottes.' }
      ]
    },
    {
      type: 'dakhil', title: 'Trouve l\'intrus',
      items: [
        { q: 'Les fruits', group: [{ t: 'une fraise', img: '🍓' }, { t: 'un kiwi', img: '🥝' }, { t: 'une pomme', img: '🍎' }, { t: 'le nez', img: '👃' }], odd: 'le nez', explain: 'Le nez est une partie du corps, pas un fruit.' },
        { q: 'Mon corps', group: [{ t: 'la main', img: '✋' }, { t: 'le pied', img: '🦶' }, { t: 'une banane', img: '🍌' }, { t: 'la bouche', img: '👄' }], odd: 'une banane', explain: 'La banane est un fruit, pas une partie du corps.' },
        { q: 'Les fruits', group: [{ t: 'une banane', img: '🍌' }, { t: 'un ananas', img: '🍍' }, { t: 'des carottes', img: '🥕' }, { t: 'une fraise', img: '🍓' }], odd: 'des carottes', explain: 'La carotte est un légume.' },
        { q: 'Mon visage', group: [{ t: 'les yeux', img: '👀' }, { t: 'le nez', img: '👃' }, { t: 'le pied', img: '🦶' }, { t: 'la bouche', img: '👄' }], odd: 'le pied', explain: 'Le pied n\'est pas sur le visage.' }
      ]
    },
    {
      type: 'oral', title: 'Je dis le mot',
      items: [
        { img: '🍓', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['fraise'], explain: 'C\'est une fraise.' },
        { img: '🥝', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['kiwi'], explain: 'C\'est un kiwi.' },
        { img: '🍅', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['tomate'], explain: 'C\'est une tomate.' },
        { img: '🍌', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['banane'], explain: 'C\'est une banane.' },
        { img: '🍎', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['pomme'], explain: 'C\'est une pomme.' },
        { img: '👀', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['yeux', 'œil', 'oeil'], explain: 'Ce sont les yeux.' },
        { img: '🦶', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['pied'], explain: 'C\'est le pied.' },
        { img: '👂', q: 'Qu\'est-ce que c\'est ? Dis le mot.', answer: ['oreille'], explain: 'C\'est l\'oreille.' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase',
      items: [
        { img: '🍎', words: ['une pomme', 'Lina', 'mange'], answers: ['Lina mange une pomme.'] },
        { img: '🍓', words: ['est', 'La fraise', 'rouge'], answers: ['La fraise est rouge.'] },
        { img: '🥝', words: ['vert', 'Le kiwi', 'est'], answers: ['Le kiwi est vert.'] },
        { img: '👂', words: ['mes oreilles', 'J\'entends', 'avec'], answers: ['J\'entends avec mes oreilles.'] },
        { img: '🦶', words: ['mes pieds', 'avec', 'Je marche'], answers: ['Je marche avec mes pieds.'] }
      ]
    }
  ]
};
