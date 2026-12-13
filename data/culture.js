// Culture générale : vidéos éducatives choisies par la maman.
// Pour en ajouter une pour TOUS les appareils : ajouter une ligne ici (id unique, titre en arabe vocalisé, lien).
// La maman peut aussi en ajouter depuis l'espace parent (elles restent alors sur cet appareil).
export const CULTURE = [
  { id: 'v1', title: 'فِيدْيُو تَعْلِيمِيٌّ ١', url: 'https://www.facebook.com/share/r/1DvmpTDTcP/' }
];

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
