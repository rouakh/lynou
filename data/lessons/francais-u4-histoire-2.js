// Français — Unité 4 « Dans mon assiette », Histoire 2 : « Dans la classe de madame Omelette ».
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const CU = '#FCE3C4';

export default {
  id: 'francais-u4-histoire-2',
  trimester: 2,
  unit: 4,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 2 : Dans la classe de madame Omelette',
  objectives: { fr: ['Écouter et lire une histoire', 'Répondre à : qui ? où ? que fait… ? que font… ?', 'Les mots : toque, tablier, crêpes, chocolat, concours, chef'] },
  intro: 'Dans la cuisine de l\'école, madame Omelette propose un concours de crêpes !',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Dans la classe de madame Omelette', '👩‍🍳🏫', '#FFF1D6', { title: true }),
        P('Madame Omelette amène ses élèves à la cuisine de l\'école.', '👩‍🍳👧👦➡️🍳', CU),
        P('Tout le monde regarde la toque blanche sur sa tête et son tablier blanc.', '👀👩‍🍳🤍', CU),
        P('« Oh ! Comme elle est belle madame Omelette ! » chuchote Malia.', '👧🤫😍', CU),
        P('« Bonjour les enfants ! Aujourd\'hui, on va préparer des crêpes au chocolat », dit Mme Omelette.', '👩‍🍳🥞🍫', CU),
        P('« Oh ! j\'aime le chocolat ! C\'est délicieux ! » dit Gustave.', '👦🍫😋', CU),
        P('« C\'est un concours », ajoute la maîtresse.', '👩‍🍳🏅', CU),
        P('« Un concours ! c\'est quoi un concours, madame ? » dit Tao.', '👦❓🏅', CU),
        P('« Eh bien ! Tao, si ta crêpe est la plus délicieuse, tu seras le chef. »', '👩‍🍳🥞👨‍🍳', CU),
        P('« Hourra ! C\'est génial ! » crient tous les enfants.', '🙌🎉🙌', CU, { poupou: true }),
        P('Tout le monde prépare les crêpes.', '👧👦🥣🍳🥞', CU)
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? où ? que fait… ? que font… ?',
      items: [
        { img: '🍳', q: 'Où madame Omelette amène-t-elle ses élèves ?', choices: ['à la cuisine de l\'école', 'au jardin', 'à la salle de sport'], answer: 'à la cuisine de l\'école', explain: 'Elle amène ses élèves à la cuisine de l\'école.' },
        { img: '👩‍🍳', q: 'Que porte madame Omelette ?', choices: ['une toque blanche et un tablier blanc', 'un chapeau rouge', 'une robe bleue'], answer: 'une toque blanche et un tablier blanc', explain: 'Une toque blanche sur sa tête et un tablier blanc.' },
        { img: '🥞', q: 'Que vont préparer les enfants ?', choices: ['des crêpes au chocolat', 'des pizzas', 'des biscuits'], answer: 'des crêpes au chocolat', explain: 'Aujourd\'hui, on va préparer des crêpes au chocolat.' },
        { img: '🍫', q: 'Qui aime le chocolat ?', choices: ['Gustave', 'Tao', 'Malia'], answer: 'Gustave', explain: '« Oh ! j\'aime le chocolat ! » dit Gustave.' },
        { img: '❓', q: 'Qui demande « c\'est quoi un concours ? »', choices: ['Tao', 'Malo', 'Élyssa'], answer: 'Tao', explain: 'C\'est Tao.' },
        { img: '👨‍🍳', q: 'Que sera l\'enfant qui fait la crêpe la plus délicieuse ?', choices: ['le chef', 'le directeur', 'le maître'], answer: 'le chef', explain: 'Il sera le chef.' },
        { img: '🥣', q: 'Que font tous les enfants à la fin ?', choices: ['Ils préparent les crêpes.', 'Ils dorment.', 'Ils jouent au ballon.'], answer: 'Ils préparent les crêpes.', explain: 'Tout le monde prépare les crêpes.' }
      ]
    },
    {
      type: 'tri', title: 'Qui parle ?', q: 'Qui dit cette phrase ?',
      bins: ['Malia 👧', 'Gustave 👦', 'Tao 👦', 'Mme Omelette 👩‍🍳'],
      items: [
        { t: '« Oh ! Comme elle est belle madame Omelette ! »', img: '😍', bin: 0, explain: 'C\'est Malia.' },
        { t: '« Oh ! j\'aime le chocolat ! »', img: '🍫', bin: 1, explain: 'C\'est Gustave.' },
        { t: '« C\'est quoi un concours, madame ? »', img: '❓', bin: 2, explain: 'C\'est Tao.' },
        { t: '« Aujourd\'hui, on va préparer des crêpes. »', img: '🥞', bin: 3, explain: 'C\'est madame Omelette.' }
      ]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '👩‍🍳', text: 'Madame Omelette a une toque ___ et un ___ blanc.', answers: ['blanche', 'tablier'], choices: ['blanche', 'tablier', 'rouge'] },
        { img: '🥞🍫', text: 'On va préparer des crêpes au ___.', answers: ['chocolat'], choices: ['chocolat', 'fromage', 'lait'] },
        { img: '🏅', text: 'C\'est un ___.', answers: ['concours'], choices: ['gâteau', 'concours', 'chef'] }
      ]
    },
    {
      type: 'ordre', title: 'Écoute la phrase, puis remets les mots dans l\'ordre',
      items: [
        { img: '🥣', words: ['prépare', 'Tout le monde', 'crêpes.', 'les'], answers: ['Tout le monde prépare les crêpes.'], say: 'Tout le monde prépare les crêpes.' },
        { img: '🍫', words: ['le chocolat !', 'J\'aime'], answers: ['J\'aime le chocolat !'], say: 'J\'aime le chocolat !' }
      ]
    }
  ]
};
