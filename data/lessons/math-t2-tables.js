// الرياضيات — الثلاثي الثاني — كتاب الجداول: 4 ألعاب لكل جدول من 2 إلى 9 (js/tables.js)
export const TABLES = [2, 3, 4, 5, 6, 7, 8, 9];
export const TABLE_GAMES = [
  { id: 'abwab', ico: '🚪', color: '#FF8A3D', title: 'الْأَبْوَابُ السِّرِّيَّةُ', sub: 'أَفْتَحُ وَأَكْتَشِفُ' },
  { id: 'duda', ico: '🐛', color: '#22A45D', title: 'الدُّودَةُ اللَّطِيفَةُ', sub: 'أُرَتِّبُ الْأَعْدَادَ' },
  { id: 'raqm', ico: '🎨', color: '#D6457A', title: 'الرَّقْمُ الْكَبِيرُ', sub: 'أُلَوِّنُ وَأَحْذَرُ الدُّخَلَاءَ' },
  { id: 'ajala', ico: '🎡', color: '#2E6BE6', title: 'الْعَجَلَةُ', sub: 'أُدِيرُ وَأَحْسُبُ' }
];

export default {
  id: 'math-t2-tables',
  trimester: 2,
  subject: 'math',
  lang: 'ar',
  kind: 'tables',
  title: 'أَلْعَابُ جَدَاوِلِ الضَّرْبِ',
  objectives: { ar: ['أَحْفَظُ جَدَاوِلَ الضَّرْبِ مِنْ 2 إِلَى 9'] },
  intro: 'اخْتَارِي جَدْوَلًا. فِي كُلِّ جَدْوَلٍ أَرْبَعُ أَلْعَابٍ!',
  // une entrée par jeu et par table : la progression se calcule comme pour les autres leçons
  activities: TABLES.flatMap(n => TABLE_GAMES.map(g => ({ type: 'table', n, game: g.id, title: g.title })))
};
