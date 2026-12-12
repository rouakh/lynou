// Français — Unité 4 « Dans mon assiette », Histoire 1 : « La surprise ».
// Texte envoyé par la maman (captures d'écran). Images : scènes en emojis (aucune image reprise).
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const CL = '#E6F0FF', CU = '#FCE3C4';

export default {
  id: 'francais-u4-histoire-1',
  trimester: 2,
  unit: 4,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 1 : La surprise',
  objectives: { fr: ['Écouter et lire une histoire', 'Répondre à : qui ? quand ? où ? que font… ?', 'Les mots : gâteaux, biscuits, pizzas, crêpes'] },
  intro: 'Le directeur a une surprise pour la classe… Qui est madame Omelette ?',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('La surprise', '🎁🏫', '#FFF1D6', { title: true, poupou: true }),
        P('Le matin, le directeur de l\'école entre en classe.', '👨‍💼🚪🏫', CL),
        P('Il dit aux élèves :', '👨‍💼💬👧👦', CL),
        P('« J\'ai une surprise pour vous, vous allez passer l\'après-midi dans la classe de Mme Omelette. »', '👨‍💼🎁', CL),
        P('« Qui est madame Omelette, monsieur le directeur ? »', '🙋‍♂️❓', CL),
        P('« C\'est une nouvelle maîtresse. Elle va vous apprendre à préparer des plats et des gâteaux. »', '👩‍🍳🍰', CU),
        P('Tous les élèves sont contents.', '🙌😄🙌', CL),
        P('« On va préparer des gâteaux et des biscuits avec madame Omelette », dit Malo.', '👦🎂🍪', CU),
        P('« Des pizzas et des crêpes aussi ! » s\'écrie Malia.', '👧🍕🥞', CU),
        P('« Miam ! on va se régaler ! » ajoute Élyssa.', '👧😋', CU, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? quand ? où ? que font… ?',
      items: [
        { img: '👨‍💼', q: 'Qui entre en classe ?', choices: ['le directeur', 'madame Omelette', 'Poupou'], answer: 'le directeur', explain: 'Le directeur de l\'école entre en classe.' },
        { img: '🌅', q: 'Quand le directeur entre-t-il en classe ?', choices: ['le matin', 'le soir', 'la nuit'], answer: 'le matin', explain: 'Le matin, le directeur entre en classe.' },
        { img: '🕒', q: 'Quand les élèves vont-ils dans la classe de Mme Omelette ?', choices: ['l\'après-midi', 'le matin', 'dimanche'], answer: 'l\'après-midi', explain: 'Ils vont passer l\'après-midi dans la classe de Mme Omelette.' },
        { img: '👩‍🍳', q: 'Qui est madame Omelette ?', choices: ['une nouvelle maîtresse', 'la maman d\'Élyssa', 'une docteure'], answer: 'une nouvelle maîtresse', explain: 'C\'est une nouvelle maîtresse.' },
        { img: '🍰', q: 'Que va faire madame Omelette ?', choices: ['apprendre à préparer des plats et des gâteaux', 'apprendre à chanter', 'apprendre à nager'], answer: 'apprendre à préparer des plats et des gâteaux', explain: 'Elle va leur apprendre à préparer des plats et des gâteaux.' },
        { img: '😄', q: 'Comment sont les élèves ?', choices: ['contents', 'tristes', 'fâchés'], answer: 'contents', explain: 'Tous les élèves sont contents.' }
      ]
    },
    {
      type: 'tri', title: 'Qui parle ?', q: 'Qui dit cette phrase ?',
      bins: ['Malo 👦', 'Malia 👧', 'Élyssa 👧'],
      items: [
        { t: '« On va préparer des gâteaux et des biscuits. »', img: '🎂🍪', bin: 0, explain: 'C\'est Malo.' },
        { t: '« Des pizzas et des crêpes aussi ! »', img: '🍕🥞', bin: 1, explain: 'C\'est Malia.' },
        { t: '« Miam ! on va se régaler ! »', img: '😋', bin: 2, explain: 'C\'est Élyssa.' }
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux ?',
      items: [
        { q: 'Le directeur a une surprise pour les élèves.', v: true, explain: 'Vrai : « J\'ai une surprise pour vous. »' },
        { q: 'Madame Omelette est une docteure.', v: false, explain: 'Faux : c\'est une nouvelle maîtresse.' },
        { q: 'Les élèves sont tristes.', v: false, explain: 'Faux : tous les élèves sont contents.' },
        { q: 'Malia veut des pizzas et des crêpes.', v: true, explain: 'Vrai.' }
      ]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '🍕', answer: 'pizza', choices: ['pizza', 'crêpe', 'gâteau'], explain: 'Une pizza.' },
        { img: '🥞', answer: 'crêpe', choices: ['biscuit', 'crêpe', 'pizza'], explain: 'Une crêpe.' },
        { img: '🍪', answer: 'biscuit', choices: ['gâteau', 'pizza', 'biscuit'], explain: 'Un biscuit.' },
        { img: '🎂', answer: 'gâteau', choices: ['gâteau', 'crêpe', 'biscuit'], explain: 'Un gâteau.' }
      ]
    },
    {
      type: 'ordre', title: 'Remets les mots dans l\'ordre',
      items: [
        { img: '😄', words: ['sont', 'Tous', 'élèves', 'les', 'contents.'], answers: ['Tous les élèves sont contents.'], say: 'Tous les élèves sont contents.' },
        { img: '😋', words: ['va', 'Miam !', 'régaler !', 'se', 'on'], answers: ['Miam ! on va se régaler !'], say: 'Miam ! On va se régaler !' }
      ]
    }
  ]
};
