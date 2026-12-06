// Programme : trimestres, matières et leçons.
// Pour ajouter une leçon : créer un fichier dans data/lessons/ puis l'ajouter à LESSONS ci-dessous.
import doubles from './lessons/math-t2-doubles.js';
import francaisU3 from './lessons/francais-t1-unite3.js';
import eveilT1a from './lessons/eveil-t1-tanaqqul-1.js';
import eveilT1b from './lessons/eveil-t1-tanaqqul-2.js';
import eveilT1c from './lessons/eveil-t1-zaman-1.js';
import eveilT1d from './lessons/eveil-t1-zaman-2.js';

export const TRIMESTERS = [
  { id: 1, color: '#2E6BE6' },
  { id: 2, color: '#14A3A3' },
  { id: 3, color: '#7B5CE0' }
];

export const SUBJECTS = [
  { id: 'math', fr: 'Mathématiques', ar: 'الرياضيات', color: '#2E6BE6', icon: 'math' },
  { id: 'arabe', fr: 'Arabe', ar: 'العربية', color: '#E94B5F', icon: 'arabe' },
  { id: 'francais', fr: 'Français', ar: 'الفرنسية', color: '#FF8A3D', icon: 'francais', lang: 'fr' },
  { id: 'eveil', fr: 'Éveil scientifique', ar: 'الإيقاظ العلمي', color: '#22A45D', icon: 'eveil' },
  { id: 'islam', fr: 'Éducation islamique', ar: 'التربية الإسلامية', color: '#7B5CE0', icon: 'islam' }
];

export const LESSONS = [
  {
    id: 'mult', trimester: 2, subject: 'math', kind: 'module',
    title: { fr: 'La multiplication de 0 à 10', ar: 'الضرب من 0 إلى 10' },
    objectives: { fr: ['Comprendre le sens de la multiplication', 'Connaître les tables de 0 à 10', 'Calculer vite de tête'], ar: ['فهم معنى الضرب', 'حفظ جداول الضرب من 0 إلى 10', 'الحساب الذهنيّ بسرعة'] }
  },
  doubles,
  francaisU3,
  eveilT1a, eveilT1b, eveilT1c, eveilT1d
];

export const lessonsOf = (trimester, subject) => LESSONS.filter(l => l.trimester === trimester && l.subject === subject);
export const lessonById = (id) => LESSONS.find(l => l.id === id);
export const subjectById = (id) => SUBJECTS.find(s => s.id === id);
