// Programme : trimestres, matières et leçons.
// Pour ajouter une leçon : créer un fichier dans data/lessons/ puis l'ajouter à LESSONS ci-dessous.
import doubles from './lessons/math-t2-doubles.js';
import francaisU3h1 from './lessons/francais-u3-histoire-1.js';
import francaisU3h2 from './lessons/francais-u3-histoire-2.js';
import francaisU3h3 from './lessons/francais-u3-histoire-3.js';
import francaisU3h4 from './lessons/francais-u3-histoire-4.js';
import francaisU3exCorps from './lessons/francais-u3-ex-corps.js';
import francaisU3exToil from './lessons/francais-u3-ex-toilette.js';
import francaisU3exSens from './lessons/francais-u3-ex-sens.js';
import francaisU3exBouge from './lessons/francais-u3-ex-bouge.js';
import francaisU3exAmis from './lessons/francais-u3-ex-amis.js';
import francaisU3exPoss from './lessons/francais-u3-ex-possessifs.js';
import francaisU3exTemps from './lessons/francais-u3-ex-temps.js';
import francaisU3exSons from './lessons/francais-u3-ex-sons-ou-eu.js';
import francaisU3exRev from './lessons/francais-u3-ex-revision.js';
import francaisU4h1 from './lessons/francais-u4-histoire-1.js';
import francaisU4h2 from './lessons/francais-u4-histoire-2.js';
import francaisU4h3 from './lessons/francais-u4-histoire-3.js';
import francaisU4h4 from './lessons/francais-u4-histoire-4.js';
import francaisU4h5 from './lessons/francais-u4-histoire-5.js';
import francaisU4exRepas from './lessons/francais-u4-ex-repas.js';
import francaisU4exAssiette from './lessons/francais-u4-ex-assiette.js';
import francaisU4exDu from './lessons/francais-u4-ex-du-de-la.js';
import francaisU4exJournee from './lessons/francais-u4-ex-journee.js';
import francaisU3jeux from './lessons/francais-u3-jeux.js';
import francaisU4jeux from './lessons/francais-u4-jeux.js';
import francaisVideos from './lessons/francais-videos.js';
import arabeRaiHakam from './lessons/arabe-rai-hakam.js';
import francaisU3 from './lessons/francais-t1-unite3.js';
import francaisU3sons from './lessons/francais-t1-unite3-sons.js';
import francaisU3corps from './lessons/francais-t1-unite3-corps-fruits.js';
import eveilT1a from './lessons/eveil-t1-tanaqqul-1.js';
import eveilT1b from './lessons/eveil-t1-tanaqqul-2.js';
import eveilT1c from './lessons/eveil-t1-zaman-1.js';
import eveilT1d from './lessons/eveil-t1-zaman-2.js';

export const TRIMESTERS = [
  { id: 1, color: '#2E6BE6' },
  { id: 2, color: '#14A3A3' },
  { id: 3, color: '#7B5CE0' }
];

import eveilT2gh1 from './lessons/eveil-t2-ghidha-1.js';
import eveilT2gh2 from './lessons/eveil-t2-ghidha-2.js';
import eveilT2tan from './lessons/eveil-t2-tanaffus.js';
import eveilT2taqa from './lessons/eveil-t2-taqa.js';
import eveilT2takathur from './lessons/eveil-t2-takathur.js';
import eveilT2takathur2 from './lessons/eveil-t2-takathur-2.js';
import mathT2jadwal from './lessons/math-t2-jadwal.js';
import mathT2tables from './lessons/math-t2-tables.js';
import mathT2hiyal from './lessons/math-t2-hiyal.js';
import mathT2arqam from './lessons/math-t2-4arqam.js';
import mathT2atwal from './lessons/math-t2-atwal.js';
import mathT2tafkir from './lessons/math-t2-tafkir.js';
import lughaMadi from './lessons/arabe-lugha-madi.js';
import lughaZaman from './lessons/arabe-lugha-zaman.js';
import lughaMudari from './lessons/arabe-lugha-mudari.js';
import lughaHamza from './lessons/arabe-lugha-hamza.js';
import lughaMarsam from './lessons/arabe-lugha-marsam.js';
import lughaImla from './lessons/arabe-lugha-imla.js';
import lughaRasid from './lessons/arabe-lugha-rasid.js';
import lughaWasf from './lessons/arabe-lugha-wasf.js';
import lughaIntaj from './lessons/arabe-lugha-intaj.js';
import mathT2mud from './lessons/math-t2-mudallaat.js';
import mathT2nuqud from './lessons/math-t2-nuqud.js';
import mathT2mukhattat from './lessons/math-t2-mukhattat.js';
import mathT2mukhattat2 from './lessons/math-t2-mukhattat-2.js';
import mathT2saa from './lessons/math-t2-saa.js';
import islamT2salat from './lessons/islam-t2-salat.js';
import islamT2akhlaq from './lessons/islam-t2-akhlaq.js';
import islamT2quran from './lessons/islam-t2-quran.js';

import arabeIntajMatar from './lessons/arabe-intaj-matar.js';
import arabeIntajFusul from './lessons/arabe-intaj-fusul.js';
export const SUBJECTS = [
  { id: 'math', fr: 'Mathématiques', ar: 'الرِّيَاضِيَّاتُ', color: '#2E6BE6', icon: 'math' },
  { id: 'arabe', fr: 'Arabe', ar: 'الْعَرَبِيَّةُ', color: '#E94B5F', icon: 'arabe', lang: 'ar' },
  { id: 'francais', fr: 'Français', ar: 'الْفَرَنْسِيَّةُ', color: '#FF8A3D', icon: 'francais', lang: 'fr', byUnit: true, inTrimester: 2 },
  { id: 'eveil', fr: 'Éveil scientifique', ar: 'الْإِيقَاظُ الْعِلْمِيُّ', color: '#22A45D', icon: 'eveil', lang: 'ar' },
  { id: 'islam', fr: 'Éducation islamique', ar: 'التَّرْبِيَةُ الْإِسْلَامِيَّةُ', color: '#7B5CE0', icon: 'islam', lang: 'ar' }
];

// Dossiers dans une matière : une leçon s'y range avec box: '…'.
export const BOXES = {
  lugha: { title: { fr: 'اللُّغَةُ', ar: 'اللُّغَةُ' }, icon: '🧠', color: '#C2354A', hello: { fr: 'هَيَّا نَلْعَبُ بِالْكَلِمَاتِ!', ar: 'هَيَّا نَلْعَبُ بِالْكَلِمَاتِ!' } }
};

// Le site GitHub est public : les vidéos d'autres créateurs restent dans l'artefact privé.
const PUBLIC_SITE = typeof location !== 'undefined' && /\.github\.io$/.test(location.hostname);
if (PUBLIC_SITE) delete islamT2salat.video;

export const LESSONS = [
  {
    id: 'mult', trimester: 2, subject: 'math', kind: 'module',
    title: { fr: 'La multiplication de 0 à 10', ar: 'الضَّرْبُ مِنْ 0 إِلَى 10' },
    objectives: { fr: ['Comprendre le sens de la multiplication', 'Connaître les tables de 0 à 10', 'Calculer vite de tête'], ar: ['فَهْمُ مَعْنَى الضَّرْبِ', 'حِفْظُ جَدَاوِلِ الضَّرْبِ مِنْ 0 إِلَى 10', 'الْحِسَابُ الذِّهْنِيُّ بِسُرْعَةٍ'] }
  },
  mathT2tables, mathT2hiyal, mathT2tafkir, mathT2arqam, mathT2atwal, doubles, mathT2jadwal, mathT2mud, mathT2nuqud, mathT2mukhattat, mathT2mukhattat2, mathT2saa,
  eveilT2gh1, eveilT2gh2, eveilT2tan, eveilT2taqa, eveilT2takathur, eveilT2takathur2,
  islamT2salat, islamT2akhlaq, islamT2quran, lughaHamza, lughaMarsam, lughaImla, lughaRasid, lughaWasf, lughaIntaj, lughaMadi, lughaZaman, lughaMudari, arabeIntajMatar, arabeIntajFusul,
  francaisU3h1, francaisU3h2, francaisU3h3, francaisU3h4, francaisU3exCorps, francaisU3exToil, francaisU3exSens, francaisU3exBouge, francaisU3exAmis, francaisU3exPoss, francaisU3exTemps, francaisU3exSons, francaisU3exRev, francaisU3jeux, francaisU4h1, francaisU4h2, francaisU4h3, francaisU4h4, francaisU4h5, francaisU4exRepas, francaisU4exAssiette, francaisU4exDu, francaisU4exJournee, francaisU4jeux, arabeRaiHakam, francaisU3, francaisU3sons, francaisU3corps,
  ...(PUBLIC_SITE ? [] : francaisVideos),
  eveilT1a, eveilT1b, eveilT1c, eveilT1d
];

// Matières rangées par unité (comme le manuel) au lieu des trimestres.
export const UNITS = {
  francais: [
    { n: 3, title: 'Mon corps', img: '🧍', color: '#FF8A3D' },
    { n: 4, title: 'Dans mon assiette', img: '🍽️', color: '#3FA55B', song: 'https://youtu.be/u6R3gW3KSpg' }
  ]
};

export const lessonsOf = (trimester, subject) => LESSONS.filter(l => l.trimester === trimester && l.subject === subject && !l.folder);
export const lessonsOfFolder = (f) => LESSONS.filter(l => l.folder === f);
export const lessonsOfUnit = (subject, n) => LESSONS.filter(l => l.subject === subject && l.unit === n);
export const videoLessonsOf = (subject) => LESSONS.filter(l => l.subject === subject && l.group === 'videos');
export const lessonById = (id) => LESSONS.find(l => l.id === id);
export const subjectById = (id) => SUBJECTS.find(s => s.id === id);
