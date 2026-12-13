// Culture générale : vidéos éducatives choisies par la maman.
// Pour en ajouter une pour TOUS les appareils : ajouter une ligne ici (id unique, titre en arabe vocalisé, lien).
// La maman peut aussi en ajouter depuis l'espace parent (elles restent alors sur cet appareil).
// Dossiers de vidéos : chacun a sa tuile sur l'accueil.
export const FOLDERS = [
  { id: 'culture', icon: '🌍', color: '#8E5BD6', title: { ar: 'ثَقَافَةٌ عَامَّةٌ', fr: 'Culture générale' },
    hello: { ar: 'فِيدْيُوهَاتٌ لِنَتَعَلَّمَ أَشْيَاءَ كَثِيرَةً! اِخْتَارِي فِيدْيُو.', fr: 'Des vidéos pour apprendre plein de choses ! Choisis une vidéo.' } },
  { id: 'rai', icon: '💬', color: '#E9803A', title: { ar: 'إِبْدَاءُ الرَّأْيِ', fr: 'Donner son avis' },
    hello: { ar: 'مَا رَأْيُكِ؟ شَاهِدِي الْفِيدْيُو ثُمَّ قُولِي رَأْيَكِ: أَنَا أَرَى أَنَّ… لِأَنَّ…', fr: 'Qu\'en penses-tu ? Regarde la vidéo, puis dis ton avis : je pense que… parce que…' } }
];

// cat = dossier (par défaut « culture »).
export const CULTURE = [
  { id: 'v1', cat: 'culture', title: 'فِيدْيُو تَعْلِيمِيٌّ ١', url: 'https://www.facebook.com/share/r/1DvmpTDTcP/' },
  { id: 'r1', cat: 'rai', title: 'إِبْدَاءُ الرَّأْيِ ١', url: 'https://www.facebook.com/share/r/14sHVBssA6w/' },
  { id: 'r2', cat: 'rai', title: 'إِبْدَاءُ الرَّأْيِ ٢', url: 'https://www.facebook.com/share/r/1NEy4Fe4Yv/' },
  { id: 'r3', cat: 'rai', title: 'إِبْدَاءُ الرَّأْيِ ٣', url: 'https://www.facebook.com/share/v/1CagjWt9bz/' },
  { id: 'r4', cat: 'rai', title: 'إِبْدَاءُ الرَّأْيِ ٤', url: 'https://www.facebook.com/share/v/1CQYUXTErU/' }
];

export const folderOf = (v) => v.cat || 'culture';

// Reconnaît le site de la vidéo et, pour YouTube, l'identifiant (lecture dans l'application).
export function videoInfo(url) {
  const u = String(url || '').trim();
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  if (yt) return { site: 'youtube', id: yt[1], icon: '▶️' };
  if (/facebook\.com|fb\.watch/.test(u)) return { site: 'facebook', icon: '📘' };
  if (/instagram\.com/.test(u)) return { site: 'instagram', icon: '📸' };
  if (/tiktok\.com/.test(u)) return { site: 'tiktok', icon: '🎵' };
  return { site: 'web', icon: '🎬' };
}

export function isVideoUrl(url) { return /^https?:\/\/[^\s]+\.[^\s]+$/.test(String(url || '').trim()); }
