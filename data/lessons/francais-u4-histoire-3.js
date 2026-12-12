// Français — Unité 4 « Dans mon assiette », Histoire 3 : « Les ingrédients ».
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const CU = '#FCE3C4';

export default {
  id: 'francais-u4-histoire-3',
  trimester: 2,
  unit: 4,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 3 : Les ingrédients',
  objectives: { fr: ['Écouter et lire une histoire', 'Répondre à : qui ? où ? que fait… ?', 'Les ingrédients : œufs, beurre, confiture, lait, chocolat, sel, sucre, farine'] },
  intro: 'Madame Omelette prépare les ingrédients… Mais où est la farine ?',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Les ingrédients', '🥚🧈🥛🍫', '#FFF1D6', { title: true }),
        P('Madame Omelette et ses élèves sont dans la cuisine de l\'école.', '👩‍🍳👧👦🍳', CU),
        P('Elle donne un tablier et une toque blanche à chaque élève.', '👩‍🍳🤍👧👦', CU),
        P('Elle met des œufs, du beurre, de la confiture, du lait, du chocolat, du sel et du sucre sur une grande table.', '🥚🧈🍓🥛🍫🧂', CU),
        P('« Où est la farine, madame ? » demande Élyssa.', '👧❓🌾', CU),
        P('« Elle est là Élyssa », répond madame Omelette.', '👩‍🍳👉🌾', CU, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? où ? que fait… ?',
      items: [
        { img: '🍳', q: 'Où sont madame Omelette et ses élèves ?', choices: ['dans la cuisine de l\'école', 'dans la cour', 'à la maison'], answer: 'dans la cuisine de l\'école', explain: 'Ils sont dans la cuisine de l\'école.' },
        { img: '🤍', q: 'Que donne madame Omelette à chaque élève ?', choices: ['un tablier et une toque blanche', 'un livre', 'un ballon'], answer: 'un tablier et une toque blanche', explain: 'Elle donne un tablier et une toque blanche à chaque élève.' },
        { img: '🥚🧈', q: 'Où met-elle les ingrédients ?', choices: ['sur une grande table', 'dans le sac', 'par terre'], answer: 'sur une grande table', explain: 'Elle les met sur une grande table.' },
        { img: '🌾', q: 'Qui demande où est la farine ?', choices: ['Élyssa', 'Tao', 'Gustave'], answer: 'Élyssa', explain: '« Où est la farine, madame ? » demande Élyssa.' },
        { img: '👉', q: 'Qui répond à Élyssa ?', choices: ['madame Omelette', 'le directeur', 'Malia'], answer: 'madame Omelette', explain: '« Elle est là », répond madame Omelette.' }
      ]
    },
    {
      type: 'cartes', title: 'Je découvre les ingrédients',
      items: [
        { t: 'des œufs', img: '🥚' }, { t: 'du beurre', img: '🧈' }, { t: 'de la confiture', img: '🍓🫙' }, { t: 'du lait', img: '🥛' },
        { t: 'du chocolat', img: '🍫' }, { t: 'du sel', img: '🧂' }, { t: 'du sucre', img: '🍬' }, { t: 'de la farine', img: '🌾' }
      ]
    },
    {
      type: 'attrape', title: 'Attrape le bon ingrédient !',
      items: [
        { img: '🥚', answer: 'des œufs', choices: ['du lait', 'des œufs', 'du sel'], explain: 'Des œufs.' },
        { img: '🥛', answer: 'du lait', choices: ['du lait', 'du sucre', 'du beurre'], explain: 'Du lait.' },
        { img: '🧈', answer: 'du beurre', choices: ['de la farine', 'du chocolat', 'du beurre'], explain: 'Du beurre.' },
        { img: '🍫', answer: 'du chocolat', choices: ['du chocolat', 'de la confiture', 'du sel'], explain: 'Du chocolat.' }
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux ?',
      items: [
        { q: 'Madame Omelette donne un tablier à chaque élève.', v: true, explain: 'Vrai.' },
        { q: 'Les ingrédients sont sur une petite chaise.', v: false, explain: 'Faux : ils sont sur une grande table.' },
        { q: 'Élyssa cherche la farine.', v: true, explain: 'Vrai : « Où est la farine, madame ? »' }
      ]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '🥚🥛', text: 'Elle met des œufs et du ___ sur la table.', answers: ['lait'], choices: ['lait', 'livre', 'ballon'] },
        { img: '🌾', text: 'Où est la ___, madame ?', answers: ['farine'], choices: ['farine', 'fenêtre', 'fille'] }
      ]
    }
  ]
};
