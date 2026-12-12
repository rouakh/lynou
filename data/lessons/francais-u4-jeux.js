// Français — Unité 4 : les jeux de Poupou (dans mon assiette).
const FOODS = [
  { k: 'lait', img: '🥛', t: 'le lait' }, { k: 'fromage', img: '🧀', t: 'le fromage' }, { k: 'pain', img: '🍞', t: 'le pain' },
  { k: 'confiture', img: '🍓', t: 'la confiture' }, { k: 'poulet', img: '🍗', t: 'le poulet' }, { k: 'soupe', img: '🍲', t: 'la soupe' },
  { k: 'eau', img: '💧', t: 'l\'eau' }, { k: 'gateau', img: '🍰', t: 'le gâteau' }, { k: 'legumes', img: '🥕', t: 'les légumes' },
  { k: 'cereales', img: '🥣', t: 'les céréales' }, { k: 'jus', img: '🧃', t: 'le jus d\'orange' }, { k: 'fraise', img: '🍓', t: 'la fraise' }
].filter((f, i, a) => a.findIndex(x => x.img === f.img) === i);

export default {
  id: 'francais-u4-jeux', trimester: 2, unit: 4, subject: 'francais', kind: 'generic',
  title: 'Les jeux de Poupou : dans mon assiette',
  objectives: { fr: ['Réviser l\'unité 4 en jouant', 'Préparer une assiette en écoutant', 'Les aliments et les repas'] },
  intro: 'On joue ! Prépare l\'assiette d\'Élyssa, éclate les bulles et attrape les mots.',
  activities: [
    { type: 'assiette', title: 'Prépare l\'assiette d\'Élyssa', foods: FOODS, items: [
      { say: 'Au petit déjeuner, mets des céréales et du lait.', want: ['cereales', 'lait'], explain: 'Des céréales et du lait.' },
      { say: 'Au déjeuner, mets du poulet et des légumes.', want: ['poulet', 'legumes'], explain: 'Du poulet et des légumes.' },
      { say: 'Au goûter, mets un gâteau et du jus d\'orange.', want: ['gateau', 'jus'], explain: 'Un gâteau et du jus d\'orange.' },
      { say: 'Au dîner, mets de la soupe et de l\'eau.', want: ['soupe', 'eau'], explain: 'De la soupe et de l\'eau.' },
      { say: 'Mets du pain, du fromage et de la confiture.', want: ['pain', 'fromage', 'confiture'], explain: 'Du pain, du fromage et de la confiture.' }
    ] },
    { type: 'bulles', title: 'Éclate la bonne bulle : les aliments', items: [
      { answer: 'le fromage', choices: ['le fromage', 'le beurre', 'le lait', 'le sucre'] },
      { answer: 'le poulet', choices: ['le navet', 'le poulet', 'le steak', 'le thé'] },
      { answer: 'la galette', choices: ['le gâteau', 'la confiture', 'la galette', 'le café'] },
      { answer: 'les bretzels', choices: ['les bretzels', 'les céréales', 'les légumes'] }
    ] },
    { type: 'bulles', title: 'Éclate la bonne bulle : les repas', items: [
      { answer: 'le goûter', choices: ['le goûter', 'le dîner', 'le déjeuner', 'le petit déjeuner'] },
      { answer: 'le soir', choices: ['le matin', 'midi', 'le soir'] },
      { answer: 'le petit déjeuner', choices: ['le déjeuner', 'le petit déjeuner', 'le goûter'] }
    ] },
    { type: 'attrape', title: 'Attrape le bon mot !', items: [
      { img: '🧈', answer: 'le beurre', choices: ['le beurre', 'le fromage', 'le sucre', 'le lait'], explain: 'Le beurre.' },
      { img: '🍫', answer: 'le chocolat', choices: ['le café', 'le chocolat', 'le thé'], explain: 'Le chocolat.' },
      { img: '🥩', answer: 'le steak', choices: ['le steak', 'le poulet', 'le navet'], explain: 'Le steak.' }
    ] },
    { type: 'paires', title: 'Le jeu de mémoire', pairs: [['le lait', { img: '🥛' }], ['le fromage', { img: '🧀' }], ['la soupe', { img: '🍲' }], ['le gâteau', { img: '🍰' }]] },
    { type: 'trou', title: 'Glisse le bon mot', items: [
      { img: '🥛', text: 'Je ___ du lait.', answers: ['bois'], choices: ['bois', 'mange'] },
      { img: '🍲', text: 'Au dîner, je mange de la ___.', answers: ['soupe'], choices: ['soupe', 'lait', 'thé'] }
    ] }
  ]
};
