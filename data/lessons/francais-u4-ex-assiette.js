// Français — Unité 4 : dans mon assiette (les aliments).
const F = { lait: '🥛', fromage: '🧀', navet: '🫜', beurre: '🧈', chocolat: '🍫', confiture: '🍓🫙', gateau: '🍰', galette: '🥧', roule: '🍥🍰', bretzels: '🥨', cafe: '☕', the: '🍵', sucre: '🍬', steak: '🥩', poulet: '🍗' };
const p = (k, label) => ({ img: F[k], label });
export default {
  id: 'francais-u4-ex-assiette', trimester: 2, unit: 4, subject: 'francais', kind: 'generic',
  title: 'Exercices : dans mon assiette',
  objectives: { fr: ['Les aliments : le lait, le fromage, le beurre, la confiture…', 'Écrire le mot sucre'] },
  intro: 'Voici ce qu\'il y a dans l\'assiette. Touche une carte pour entendre le mot.',
  activities: [
    { type: 'cartes', title: 'Je découvre les aliments', items: [
      { t: 'le lait', img: F.lait }, { t: 'le fromage', img: F.fromage }, { t: 'le navet', img: F.navet }, { t: 'le beurre', img: F.beurre },
      { t: 'le chocolat', img: F.chocolat }, { t: 'la confiture', img: F.confiture }, { t: 'le gâteau', img: F.gateau }, { t: 'la galette', img: F.galette },
      { t: 'le gâteau roulé', img: F.roule }, { t: 'les bretzels', img: F.bretzels }, { t: 'le café', img: F.cafe }, { t: 'le thé', img: F.the },
      { t: 'le sucre', img: F.sucre }, { t: 'le steak', img: F.steak }, { t: 'le poulet', img: F.poulet }
    ] },
    { type: 'paires', title: 'Trouve les paires', pairs: [['la galette', { img: F.galette }], ['le beurre', { img: F.beurre }], ['le thé', { img: F.the }]] },
    { type: 'qcm', title: 'Qu\'est-ce que c\'est ?', items: [
      { img: F.lait, q: 'Qu\'est-ce que c\'est ?', choices: ['le lait', 'le poulet', 'la galette'], answer: 'le lait', explain: 'C\'est le lait.' },
      { img: F.fromage, q: 'Qu\'est-ce que c\'est ?', choices: ['le beurre', 'le fromage', 'le sucre'], answer: 'le fromage', explain: 'C\'est le fromage.' },
      { img: F.steak, q: 'Qu\'est-ce que c\'est ?', choices: ['le steak', 'le thé', 'le chocolat'], answer: 'le steak', explain: 'C\'est le steak.' }
    ] },
    { type: 'qcm', title: 'Poupou dit…', items: [
      { q: 'Poupou dit : touche le café.', say: 'Touche le café.', choices: [p('lait', 'le lait'), p('fromage', 'le fromage'), p('cafe', 'le café'), p('galette', 'la galette'), p('steak', 'le steak'), p('navet', 'le navet')], answer: 'le café', explain: 'Voici le café.' },
      { q: 'Poupou dit : touche le navet.', say: 'Touche le navet.', choices: [p('navet', 'le navet'), p('poulet', 'le poulet'), p('the', 'le thé'), p('sucre', 'le sucre'), p('beurre', 'le beurre'), p('gateau', 'le gâteau')], answer: 'le navet', explain: 'Voici le navet.' },
      { q: 'Poupou dit : touche les bretzels.', say: 'Touche les bretzels.', choices: [p('chocolat', 'le chocolat'), p('bretzels', 'les bretzels'), p('confiture', 'la confiture'), p('lait', 'le lait'), p('roule', 'le gâteau roulé'), p('fromage', 'le fromage')], answer: 'les bretzels', explain: 'Voici les bretzels.' }
    ] },
    { type: 'attrape', title: 'Attrape le bon mot !', items: [
      { img: F.the, answer: 'le thé', choices: ['le lait', 'le thé', 'le beurre', 'le steak'], explain: 'Le thé.' },
      { img: F.galette, answer: 'la galette', choices: ['le gâteau', 'la galette', 'le gâteau roulé', 'le lait'], explain: 'La galette.' },
      { img: F.poulet, answer: 'le poulet', choices: ['le poulet', 'le navet', 'le sucre'], explain: 'Le poulet.' }
    ] },
    { type: 'ecris', title: 'Écoute le mot et écris-le', keys: ['a', 'c', 's', 'r', 'e', 'u', 'l', 'i', 't'], items: [
      { w: 'sucre', parts: ['s', 'u', 'c', 'r', 'e'] }, { w: 'lait', parts: ['l', 'a', 'i', 't'] }
    ] },
    { type: 'ordre', title: 'Remets les mots dans l\'ordre', items: [
      { img: F.confiture, words: ['la', 'confiture.', 'C\'est'], answers: ['C\'est la confiture.'], say: 'C\'est la confiture.' },
      { img: F.fromage, words: ['le', 'C\'est', 'fromage.'], answers: ['C\'est le fromage.'], say: 'C\'est le fromage.' }
    ] }
  ]
};
