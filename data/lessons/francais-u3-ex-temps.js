// Français — Unité 3 : l'heure, les jours de la semaine et les verbes des cinq sens.
import { clockSVG } from '../../js/time.js';
const H = (h) => clockSVG(h, 0, { size: 150 });

export default {
  id: 'francais-u3-ex-temps',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : l\'heure, les jours, les verbes',
  objectives: { fr: ['Dire l\'heure : il est huit heures', 'Les jours de la semaine dans l\'ordre', 'J\'ai un nez pour sentir, des oreilles pour écouter…'] },
  intro: 'Quelle heure est-il ? Quel jour sommes-nous ? Et avec quoi je sens, j\'écoute, je parle ?',
  activities: [
    {
      type: 'cartes', title: 'Je découvre l\'heure et les jours',
      items: [
        { t: 'Il est trois heures.', img: H(3) }, { t: 'Il est six heures.', img: H(6) },
        { t: 'Il est huit heures.', img: H(8) }, { t: 'Il est neuf heures.', img: H(9) },
        { t: 'lundi', img: '1️⃣' }, { t: 'mardi', img: '2️⃣' }, { t: 'mercredi', img: '3️⃣' }, { t: 'jeudi', img: '4️⃣' },
        { t: 'vendredi', img: '5️⃣' }, { t: 'samedi', img: '6️⃣' }, { t: 'dimanche', img: '7️⃣' }
      ]
    },
    {
      type: 'qcm', title: 'Quelle heure est-il ?',
      items: [
        { img: H(8), q: 'Quelle heure est-il ?', choices: ['Il est huit heures.', 'Il est trois heures.', 'Il est six heures.'], answer: 'Il est huit heures.', explain: 'La petite aiguille montre le 8 : il est huit heures.' },
        { img: H(3), q: 'Quelle heure est-il ?', choices: ['Il est neuf heures.', 'Il est trois heures.', 'Il est six heures.'], answer: 'Il est trois heures.', explain: 'Il est trois heures.' },
        { img: H(6), q: 'Quelle heure est-il ?', choices: ['Il est six heures.', 'Il est huit heures.', 'Il est neuf heures.'], answer: 'Il est six heures.', explain: 'Il est six heures.' },
        { img: '👂', q: 'Avec quoi j\'écoute ?', choices: ['le nez', 'les oreilles', 'la bouche'], answer: 'les oreilles', explain: 'J\'écoute avec les oreilles.' },
        { img: '👃', q: 'Avec quoi je sens ?', choices: ['le nez', 'les yeux', 'les mains'], answer: 'le nez', explain: 'Je sens avec le nez.' }
      ]
    },
    {
      type: 'attrape', title: 'Attrape la bonne heure !',
      items: [
        { img: H(9), answer: 'neuf heures', choices: ['neuf heures', 'trois heures', 'huit heures', 'sept heures'], explain: 'Il est neuf heures.' },
        { img: H(6), answer: 'six heures', choices: ['trois heures', 'six heures', 'sept heures', 'huit heures'], explain: 'Il est six heures.' },
        { img: '🍽️', answer: 'manger', choices: ['sentir', 'manger', 'écouter'], explain: 'Je mange avec la bouche.' }
      ]
    },
    {
      type: 'ordre', title: 'Remets les jours dans l\'ordre',
      items: [
        { img: '📅', words: ['mercredi', 'mardi', 'lundi', 'jeudi'], answers: ['lundi mardi mercredi jeudi'] },
        { img: '📅', words: ['samedi', 'vendredi', 'dimanche'], answers: ['vendredi samedi dimanche'] },
        { img: '📅', words: ['jeudi', 'vendredi', 'mercredi'], answers: ['mercredi jeudi vendredi'] }
      ]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '👃', text: 'J\'ai un nez pour ___.', answers: ['sentir'], choices: ['parler', 'sentir', 'écouter'] },
        { img: '👂', text: 'J\'ai des oreilles pour ___.', answers: ['écouter'], choices: ['écouter', 'voir', 'sentir'] },
        { img: '👀', text: 'J\'ai des yeux pour ___.', answers: ['voir'], choices: ['parler', 'voir', 'toucher'] },
        { img: '👄', text: 'J\'ai une bouche pour ___.', answers: ['parler'], choices: ['parler', 'écouter', 'sentir'] },
        { img: '📅', text: 'Après lundi, c\'est ___.', answers: ['mardi'], choices: ['jeudi', 'mardi', 'dimanche'] }
      ]
    }
  ]
};
