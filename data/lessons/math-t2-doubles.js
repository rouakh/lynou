// Leçon modèle au format « générique » : il suffit d'écrire les questions,
// l'application crée les jeux (QCM, vrai/faux, relier, oral).
export default {
  id: 'math-t2-doubles',
  trimester: 2,
  subject: 'math',
  kind: 'generic',
  title: { fr: 'Doubles et moitiés', ar: 'الضِّعْفُ وَالنِّصْفُ' },
  objectives: {
    fr: ['Calculer le double d\'un nombre', 'Calculer la moitié d\'un nombre pair'],
    ar: ['حِسَابُ ضِعْفِ عَدَدٍ', 'حِسَابُ نِصْفِ عَدَدٍ زَوْجِيٍّ']
  },
  intro: {
    fr: 'Le double d\'un nombre, c\'est ce nombre deux fois : le double de 6 est 6 + 6 = 12. La moitié, c\'est partager en deux parts égales : la moitié de 12 est 6.',
    ar: 'ضِعْفُ الْعَدَدِ هُوَ الْعَدَدُ مَرَّتَيْنِ: ضِعْفُ 6 هُوَ 6 + 6 = 12. وَالنِّصْفُ هُوَ الْقِسْمَةُ إِلَى جُزْأَيْنِ مُتَسَاوِيَيْنِ: نِصْفُ 12 هُوَ 6.'
  },
  activities: [
    {
      type: 'qcm', title: { fr: 'Quiz', ar: 'اخْتِبَارٌ' },
      items: [
        { q: { fr: 'Quel est le double de 7 ?', ar: 'مَا هُوَ ضِعْفُ 7؟' }, choices: ['14', '9', '17', '12'], answer: '14', explain: { fr: 'Le double de 7 : 7 + 7 = 14.', ar: 'ضِعْفُ 7: 7 + 7 = 14.' } },
        { q: { fr: 'Quelle est la moitié de 10 ?', ar: 'مَا هُوَ نِصْفُ 10؟' }, choices: ['5', '20', '2', '8'], answer: '5', explain: { fr: '5 + 5 = 10, donc la moitié de 10 est 5.', ar: '5 + 5 = 10، إِذَنْ نِصْفُ 10 هُوَ 5.' } },
        { q: { fr: 'Quel est le double de 25 ?', ar: 'مَا هُوَ ضِعْفُ 25؟' }, choices: ['50', '45', '52', '30'], answer: '50', explain: { fr: '25 + 25 = 50.', ar: '25 + 25 = 50.' } },
        { q: { fr: 'Quelle est la moitié de 18 ?', ar: 'مَا هُوَ نِصْفُ 18؟' }, choices: ['9', '8', '36', '6'], answer: '9', explain: { fr: '9 + 9 = 18, donc la moitié de 18 est 9.', ar: '9 + 9 = 18، إِذَنْ نِصْفُ 18 هُوَ 9.' } }
      ]
    },
    {
      type: 'vf', title: { fr: 'Vrai ou faux', ar: 'صَحِيحٌ أَمْ خَطَأٌ' },
      items: [
        { s: { fr: 'Le double de 8 est 16.', ar: 'ضِعْفُ 8 هُوَ 16.' }, v: true, explain: { fr: '8 + 8 = 16 : c\'est vrai.', ar: '8 + 8 = 16: صَحِيحٌ.' } },
        { s: { fr: 'La moitié de 14 est 8.', ar: 'نِصْفُ 14 هُوَ 8.' }, v: false, explain: { fr: 'La moitié de 14 est 7, car 7 + 7 = 14.', ar: 'نِصْفُ 14 هُوَ 7، لِأَنَّ 7 + 7 = 14.' } },
        { s: { fr: 'Le double de 50 est 100.', ar: 'ضِعْفُ 50 هُوَ 100.' }, v: true, explain: { fr: '50 + 50 = 100 : c\'est vrai.', ar: '50 + 50 = 100: صَحِيحٌ.' } }
      ]
    },
    {
      type: 'relier', title: { fr: 'Relier', ar: 'ارْبِطِي' },
      pairs: [
        [{ fr: 'double de 4', ar: 'ضِعْفُ 4' }, '8'],
        [{ fr: 'double de 9', ar: 'ضِعْفُ 9' }, '18'],
        [{ fr: 'moitié de 12', ar: 'نِصْفُ 12' }, '6'],
        [{ fr: 'moitié de 20', ar: 'نِصْفُ 20' }, '10']
      ]
    },
    {
      type: 'oral', title: { fr: 'À l\'oral', ar: 'شَفَوِيًّا' },
      items: [
        { q: { fr: 'Quel est le double de 6 ?', ar: 'مَا هُوَ ضِعْفُ 6؟' }, answer: 12, explain: { fr: '6 + 6 = 12.', ar: '6 + 6 = 12.' } },
        { q: { fr: 'Quelle est la moitié de 16 ?', ar: 'مَا هُوَ نِصْفُ 16؟' }, answer: 8, explain: { fr: '8 + 8 = 16.', ar: '8 + 8 = 16.' } },
        { q: { fr: 'Quel est le double de 15 ?', ar: 'مَا هُوَ ضِعْفُ 15؟' }, answer: 30, explain: { fr: '15 + 15 = 30.', ar: '15 + 15 = 30.' } }
      ]
    }
  ]
};
