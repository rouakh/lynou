// Français — Unité 3 : lecture, les sons « e » et « eu »
// (fiches « lecture : le son e », « lecture : le son eu », « Les sons e / eu »).
// Leçon affichée et lue en français.
const W = (t, img, bin, explain) => ({ t, img, bin, explain });
const E = 'J\'entends le son e', EU = 'J\'entends le son eu', NI = 'Ni e ni eu';
const L3 = ['e', 'eu', 'ou'];

export default {
  id: 'francais-t1-unite3-sons',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Unité 3 : les sons e et eu',
  objectives: { fr: ['Entendre le son e et le son eu dans un mot', 'Voir les lettres e et eu dans un mot', 'Compléter un mot avec e ou eu', 'Compléter une phrase avec le bon mot', 'Lire des mots avec e et eu'] },
  intro: 'Ouvre bien tes oreilles : on écoute le son e et le son eu !',
  activities: [
    {
      type: 'texte', title: 'J\'écoute et je lis',
      text: 'Le son e : le melon, le renard, la chemise, la fenêtre. Je lis : me, le, de, re. Le son eu : le feu, le jeu, bleu, deux. Je lis : les yeux, les cheveux, jeudi, la fleur.'
    },
    {
      type: 'tri', title: 'J\'entends e ou eu ?', q: 'Écoute le mot. Qu\'est-ce que tu entends ?',
      bins: [E, EU, NI],
      items: [
        W('renard', '🦊', 0, 're-nard : j\'entends le son e.'),
        W('melon', '🍈', 0, 'me-lon : j\'entends le son e.'),
        W('chemise', '👔', 0, 'che-mise : j\'entends le son e.'),
        W('fenêtre', '🪟', 0, 'fe-nêtre : j\'entends le son e.'),
        W('feu', '🔥', 1, 'feu : j\'entends le son eu.'),
        W('jeu', '🎲', 1, 'jeu : j\'entends le son eu.'),
        W('fleur', '🌸', 1, 'fleur : j\'entends le son eu.'),
        W('deux', '2️⃣', 1, 'deux : j\'entends le son eu.'),
        W('loup', '🐺', 2, 'loup : j\'entends le son ou, pas e ni eu.'),
        W('chat', '🐱', 2, 'chat : j\'entends le son a, pas e ni eu.'),
        W('vélo', '🚲', 2, 'vé-lo : j\'entends é et o, pas e ni eu.'),
        W('moto', '🏍️', 2, 'mo-to : j\'entends le son o, pas e ni eu.')
      ]
    },
    {
      type: 'dakhil', title: 'Je vois e ou eu : l\'intrus',
      items: [
        { q: 'Les mots avec eu', group: [{ t: 'jeu', img: '🎲' }, { t: 'feu', img: '🔥' }, { t: 'bleu', img: '🔵' }, { t: 'moto', img: '🏍️' }], odd: 'moto', explain: 'Dans « moto », il n\'y a pas eu.' },
        { q: 'Les mots avec eu', group: [{ t: 'deux', img: '2️⃣' }, { t: 'lune', img: '🌙' }, { t: 'jeu', img: '🎲' }, { t: 'bleu', img: '🔵' }], odd: 'lune', explain: 'Dans « lune », il n\'y a pas eu.' },
        { q: 'Les mots avec eu', group: [{ t: 'cheveux', img: '💇‍♀️' }, { t: 'yeux', img: '👀' }, { t: 'loup', img: '🐺' }, { t: 'deux', img: '2️⃣' }], odd: 'loup', explain: 'Dans « loup », il y a ou, pas eu.' },
        { q: 'Les mots avec e', group: [{ t: 'melon', img: '🍈' }, { t: 'renard', img: '🦊' }, { t: 'moto', img: '🏍️' }, { t: 'chemise', img: '👔' }], odd: 'moto', explain: 'Dans « moto », il n\'y a pas e.' },
        { q: 'Les mots avec e', group: [{ t: 'chemise', img: '👔' }, { t: 'loup', img: '🐺' }, { t: 'melon', img: '🍈' }, { t: 'renard', img: '🦊' }], odd: 'loup', explain: 'Dans « loup », il n\'y a pas e.' },
        { q: 'Les mots avec e', group: [{ t: 'fenêtre', img: '🪟' }, { t: 'chat', img: '🐱' }, { t: 'melon', img: '🍈' }, { t: 'renard', img: '🦊' }], odd: 'chat', explain: 'Dans « chat », il n\'y a pas e.' }
      ]
    },
    {
      type: 'tri', title: 'Le son e, le son eu ou les deux ?', q: 'Dans ce mot, je vois…',
      bins: ['e', 'eu', 'e et eu'],
      items: [
        W('se lever', '🛏️', 0, 'se le-ver : je vois e.'),
        W('se laver', '🧼', 0, 'se la-ver : je vois e.'),
        W('melon', '🍈', 0, 'me-lon : je vois e.'),
        W('chemise', '👔', 0, 'che-mise : je vois e.'),
        W('yeux', '👀', 1, 'yeux : je vois eu.'),
        W('deux', '2️⃣', 1, 'deux : je vois eu.'),
        W('jeu', '🎲', 1, 'jeu : je vois eu.'),
        W('jeudi', '📅', 1, 'jeu-di : je vois eu.'),
        W('fleur', '🌸', 1, 'fleur : je vois eu.'),
        W('cheveux', '💇‍♀️', 2, 'che-veux : je vois e puis eu.'),
        W('neveu', '👦', 2, 'ne-veu : je vois e puis eu.')
      ]
    },
    {
      type: 'qcm', title: 'Je complète avec e ou eu',
      items: [
        { img: '🔥', q: 'f___', say: 'Le feu. Il manque quelles lettres ?', choices: L3, answer: 'eu', explain: 'f + eu = feu' },
        { img: '🎲', q: 'j___', say: 'Le jeu. Il manque quelles lettres ?', choices: L3, answer: 'eu', explain: 'j + eu = jeu' },
        { img: '🔵', q: 'bl___', say: 'Bleu. Il manque quelles lettres ?', choices: L3, answer: 'eu', explain: 'bl + eu = bleu' },
        { img: '2️⃣', q: 'd___x', say: 'Deux. Il manque quelles lettres ?', choices: L3, answer: 'eu', explain: 'd + eu + x = deux' },
        { img: '🍈', q: 'm___lon', say: 'Le melon. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'm + e + lon = melon' },
        { img: '🦊', q: 'r___nard', say: 'Le renard. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'r + e + nard = renard' },
        { img: '👔', q: 'ch___mise', say: 'La chemise. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'ch + e + mise = chemise' },
        { img: '🪟', q: 'f___nêtre', say: 'La fenêtre. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'f + e + nêtre = fenêtre' },
        { img: '🛏️', q: 'se l___ver', say: 'Se lever. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'se lever' },
        { img: '🧼', q: 'se lav___r', say: 'Se laver. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'se laver' },
        { img: '🪥', q: 'se brosser les d___nts', say: 'Se brosser les dents. Il manque quelle lettre ?', choices: L3, answer: 'e', explain: 'les dents' },
        { img: '💇‍♀️', q: 'les ch___veux', say: 'Les cheveux. Il manque quelle lettre au début ?', choices: L3, answer: 'e', explain: 'ch + e + veux = cheveux' },
        { img: '💇‍♀️', q: 'les chev___x', say: 'Les cheveux. Il manque quelles lettres à la fin ?', choices: L3, answer: 'eu', explain: 'che + v + eu + x = cheveux' }
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux : j\'écoute bien',
      items: [
        { s: 'Dans « feu », j\'entends eu.', v: true, explain: 'Oui : f-eu.' },
        { s: 'Dans « moto », j\'entends e.', v: false, explain: 'Non : dans « moto », j\'entends o.' },
        { s: 'Dans « renard », j\'entends e.', v: true, explain: 'Oui : re-nard.' },
        { s: 'Dans « loup », j\'entends eu.', v: false, explain: 'Non : dans « loup », j\'entends ou.' },
        { s: 'Dans « fleur », j\'entends eu.', v: true, explain: 'Oui : fl-eu-r.' },
        { s: 'Dans « vélo », j\'entends e.', v: false, explain: 'Non : dans « vélo », j\'entends é.' },
        { s: 'Dans « jeudi », j\'entends eu.', v: true, explain: 'Oui : jeu-di.' }
      ]
    },
    {
      type: 'qcm', title: 'Je complète la phrase',
      items: [
        { img: '🎲', q: 'Lina aime le ___.', choices: ['jeu', 'feu', 'bleu'], answer: 'jeu', explain: 'Lina aime le jeu.' },
        { img: '🍈', q: 'Le ___ est jaune.', choices: ['melon', 'renard', 'loup'], answer: 'melon', explain: 'Le melon est jaune.' },
        { img: '👀', q: 'Je vois avec mes ___.', choices: ['nez', 'yeux', 'jeudi'], answer: 'yeux', explain: 'Je vois avec mes yeux.' },
        { img: '👃', q: 'Je sens avec mon ___.', choices: ['nez', 'yeux', 'jeudi'], answer: 'nez', explain: 'Je sens avec mon nez.' },
        { img: '📅', q: 'Aujourd\'hui, c\'est ___.', choices: ['nez', 'yeux', 'jeudi'], answer: 'jeudi', explain: 'Aujourd\'hui, c\'est jeudi.' },
        { img: '🔥', q: 'Le ___ est chaud.', choices: ['feu', 'jeu', 'deux'], answer: 'feu', explain: 'Le feu est chaud.' },
        { img: '🦊', q: 'Le ___ est roux.', choices: ['renard', 'melon', 'chemise'], answer: 'renard', explain: 'Le renard est roux.' },
        { img: '✌️', q: 'J\'ai ___ mains.', choices: ['deux', 'bleu', 'feu'], answer: 'deux', explain: 'J\'ai deux mains.' }
      ]
    },
    {
      type: 'oral', title: 'Je lis le mot à voix haute',
      items: [
        { img: '🔥', q: 'Lis ce mot : feu', answer: ['feu', 'feux'], explain: 'feu' },
        { img: '🎲', q: 'Lis ce mot : jeu', answer: ['jeu', 'jeux'], explain: 'jeu' },
        { img: '🔵', q: 'Lis ce mot : bleu', answer: ['bleu', 'bleus'], explain: 'bleu' },
        { img: '2️⃣', q: 'Lis ce mot : deux', answer: ['deux', '2'], explain: 'deux' },
        { img: '🍈', q: 'Lis ce mot : melon', answer: ['melon', 'melons'], explain: 'melon' },
        { img: '🦊', q: 'Lis ce mot : renard', answer: ['renard', 'renards'], explain: 'renard' },
        { img: '👔', q: 'Lis ce mot : chemise', answer: ['chemise', 'chemises'], explain: 'chemise' },
        { img: '💇‍♀️', q: 'Lis ce mot : cheveux', answer: ['cheveux', 'cheveu'], explain: 'cheveux' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase',
      items: [
        { img: '🎲', words: ['le jeu', 'Lina', 'aime'], answers: ['Lina aime le jeu.'] },
        { img: '🍈', words: ['est', 'Le melon', 'jaune'], answers: ['Le melon est jaune.'] },
        { img: '👀', words: ['mes yeux', 'Je vois', 'avec'], answers: ['Je vois avec mes yeux.'] },
        { img: '👃', words: ['mon nez', 'Je sens', 'avec'], answers: ['Je sens avec mon nez.'] },
        { img: '📅', words: ['jeudi', 'c\'est', 'Aujourd\'hui'], answers: ['Aujourd\'hui, c\'est jeudi.', 'Aujourd\'hui c\'est jeudi.'] },
        { img: '👔', words: ['bleue', 'La chemise', 'est'], answers: ['La chemise est bleue.'] }
      ]
    }
  ]
};
