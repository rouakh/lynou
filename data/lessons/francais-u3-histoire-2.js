// Français — Unité 3, Histoire 2 : « Où est ma brosse à dents ? ».
// Texte de l'histoire envoyé par la maman (captures d'écran). Images : scènes en emojis
// et Poupou dessiné par l'application (aucune image reprise).
const P = (text, scene, bg, extra = {}) => ({ text, scene, bg, ...extra });
const SDB = '#D8EEF8', CUI = '#FCE3C4';

export default {
  id: 'francais-u3-histoire-2',
  trimester: 1,
  unit: 3,
  group: 'histoires',
  subject: 'francais',
  kind: 'generic',
  title: 'Histoire 2 : Où est ma brosse à dents ?',
  objectives: { fr: ['Écouter et lire une histoire', 'Comprendre qui parle', 'Lire les mots brosse, dents, bêtise, tard'] },
  intro: 'Élyssa cherche sa brosse à dents… Qui l\'a prise ?',
  activities: [
    {
      type: 'histoire', title: 'J\'écoute et je lis l\'histoire',
      pages: [
        P('Où est ma brosse à dents ?', '👧🪥❓', '#FFF1D6', { title: true, poupou: true }),
        P('Lina ne veut pas manger.', '👧🙅‍♀️🥣', CUI),
        P('Maman lui dit :', '👩💬👧', CUI),
        P('« Lina, fais vite. Il est tard. »', '👩⏰💨', CUI),
        P('Élyssa va à la salle de bains pour se brosser les dents.', '👧➡️🪥', SDB),
        P('Mais elle ne trouve pas sa brosse.', '👧❓🪥', SDB),
        P('« Maman, où est ma brosse à dents ? »', '👧📣👩', SDB),
        P('Maman entre dans la salle de bains,', '👩🚪🚿', SDB),
        P('« Encore une bêtise de Poupou ! », dit la mère.', '🪥😅', SDB, { poupou: true })
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire : qui ? où ? que fait… ?',
      items: [
        { img: '🪥', q: 'Que cherche Élyssa ?', choices: ['sa brosse à dents', 'son peigne', 'son savon'], answer: 'sa brosse à dents', explain: 'Élyssa cherche sa brosse à dents.' },
        { img: '🚿', q: 'Où va Élyssa pour se brosser les dents ?', choices: ['à la salle de bains', 'à la cuisine', 'à l\'école'], answer: 'à la salle de bains', explain: 'Elle va à la salle de bains.' },
        { img: '🥣', q: 'Qui ne veut pas manger ?', choices: ['Lina', 'Maman', 'Poupou'], answer: 'Lina', explain: 'Lina ne veut pas manger.' },
        { img: '⏰', q: 'Que dit Maman à Lina ?', choices: ['« Fais vite. Il est tard. »', '« Bonne nuit ! »', '« Va jouer ! »'], answer: '« Fais vite. Il est tard. »', explain: 'Maman dit : « Lina, fais vite. Il est tard. »' },
        { img: '🦜', q: 'Qui a fait la bêtise ?', choices: ['Poupou', 'Lina', 'Élyssa'], answer: 'Poupou', explain: '« Encore une bêtise de Poupou ! »' }
      ]
    },
    {
      type: 'vf', title: 'Vrai ou faux ?',
      items: [
        { s: 'Lina ne veut pas manger.', v: true, explain: 'Oui : Lina ne veut pas manger.' },
        { s: 'Maman dit : « Il est tôt. »', v: false, explain: 'Non : Maman dit « Il est tard. »' },
        { s: 'Élyssa va à la cuisine pour se brosser les dents.', v: false, explain: 'Non : elle va à la salle de bains.' },
        { s: 'Élyssa trouve tout de suite sa brosse.', v: false, explain: 'Non : elle ne trouve pas sa brosse.' },
        { s: 'Élyssa appelle Maman.', v: true, explain: 'Oui : « Maman, où est ma brosse à dents ? »' },
        { s: 'C\'est encore une bêtise de Poupou.', v: true, explain: 'Oui : « Encore une bêtise de Poupou ! », dit la mère.' }
      ]
    },
    {
      type: 'qcm', title: 'Je comprends l\'histoire',
      items: [
        { img: '🥣', q: 'Qui ne veut pas manger ?', choices: ['Lina', 'Élyssa', 'Poupou'], answer: 'Lina', explain: 'Lina ne veut pas manger.' },
        { img: '👩', q: 'Que dit Maman à Lina ?', choices: ['Fais vite. Il est tard.', 'Va dormir.', 'Bonne nuit.'], answer: 'Fais vite. Il est tard.', explain: '« Lina, fais vite. Il est tard. »' },
        { img: '🚿', q: 'Où va Élyssa ?', choices: ['à la salle de bains', 'à l\'école', 'au jardin'], answer: 'à la salle de bains', explain: 'Élyssa va à la salle de bains.' },
        { img: '🪥', q: 'Pourquoi va-t-elle à la salle de bains ?', choices: ['pour se brosser les dents', 'pour se peigner', 'pour jouer'], answer: 'pour se brosser les dents', explain: 'Elle va se brosser les dents.' },
        { img: '❓', q: 'Qu\'est-ce qu\'Élyssa ne trouve pas ?', choices: ['sa brosse à dents', 'son savon', 'sa serviette'], answer: 'sa brosse à dents', explain: 'Elle ne trouve pas sa brosse.' },
        { img: '🚪', q: 'Qui entre dans la salle de bains ?', choices: ['Maman', 'Papa', 'Lina'], answer: 'Maman', explain: 'Maman entre dans la salle de bains.' },
        { img: '😅', q: 'Qui a fait la bêtise ?', choices: ['Poupou', 'Lina', 'Amine'], answer: 'Poupou', explain: 'Encore une bêtise de Poupou !' }
      ]
    },
    {
      type: 'tri', title: 'Qui parle ?', q: 'Qui dit cette phrase ?',
      bins: ['Maman 👩', 'Élyssa 👧'],
      items: [
        { t: '« Lina, fais vite. »', img: '💨', bin: 0, explain: 'C\'est Maman qui parle à Lina.' },
        { t: '« Il est tard. »', img: '⏰', bin: 0, explain: 'C\'est Maman.' },
        { t: '« Maman, où est ma brosse à dents ? »', img: '🪥', bin: 1, explain: 'C\'est Élyssa qui appelle Maman.' },
        { t: '« Encore une bêtise de Poupou ! »', img: '😅', bin: 0, explain: '« … », dit la mère : c\'est Maman.' }
      ]
    },
    {
      type: 'qcm', title: 'Je complète avec le mot de l\'histoire',
      items: [
        { img: '🪥', q: 'Où est ma ___ à dents ?', choices: ['brosse', 'serviette', 'tête'], answer: 'brosse', explain: 'Où est ma brosse à dents ?' },
        { img: '⏰', q: 'Fais vite. Il est ___.', choices: ['tard', 'lundi', 'bleu'], answer: 'tard', explain: 'Il est tard.' },
        { img: '🚿', q: 'Élyssa va à la salle de ___.', choices: ['bains', 'classe', 'jeux'], answer: 'bains', explain: 'la salle de bains' },
        { img: '😅', q: 'Encore une ___ de Poupou !', choices: ['bêtise', 'brosse', 'chemise'], answer: 'bêtise', explain: 'Encore une bêtise de Poupou !' },
        { img: '👧', q: 'Elle ne ___ pas sa brosse.', choices: ['trouve', 'mange', 'chante'], answer: 'trouve', explain: 'Elle ne trouve pas sa brosse.' }
      ]
    },
    {
      type: 'oral', title: 'Je lis les mots de l\'histoire',
      items: [
        { img: '🪥', q: 'Lis ce mot : brosse', answer: ['brosse', 'brosses'], explain: 'brosse' },
        { img: '🦷', q: 'Lis ce mot : dents', answer: ['dents', 'dent'], explain: 'dents' },
        { img: '😅', q: 'Lis ce mot : bêtise', answer: ['bêtise', 'betise', 'bêtises'], explain: 'bêtise' },
        { img: '⏰', q: 'Lis ce mot : tard', answer: ['tard'], explain: 'tard' },
        { img: '💨', q: 'Lis ce mot : vite', answer: ['vite'], explain: 'vite' },
        { img: '👩', q: 'Lis ce mot : maman', answer: ['maman', 'mamans'], explain: 'maman' }
      ]
    },
    {
      type: 'ordre', title: 'J\'écris la phrase de l\'histoire',
      items: [
        { img: '🥣', words: ['manger', 'Lina', 'ne veut pas'], answers: ['Lina ne veut pas manger.'] },
        { img: '💨', words: ['vite', 'Fais'], answers: ['Fais vite.'] },
        { img: '⏰', words: ['tard', 'Il est'], answers: ['Il est tard.'] },
        { img: '❓', words: ['sa brosse', 'Elle', 'ne trouve pas'], answers: ['Elle ne trouve pas sa brosse.'] },
        { img: '🚪', words: ['dans la salle de bains', 'Maman', 'entre'], answers: ['Maman entre dans la salle de bains.'] },
        { img: '😅', words: ['de Poupou', 'Encore', 'une bêtise'], answers: ['Encore une bêtise de Poupou !'] }
      ]
    }
  ]
};
