// Service worker : permet d'ouvrir Lynou sans connexion.
// Changer VERSION à chaque mise à jour pour que les appareils reçoivent la nouvelle version.
const VERSION = 'lynou-1.20.0';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/app.js', './js/store.js', './js/srs.js', './js/i18n.js', './js/voice.js', './js/characters.js', './js/ui.js',
  './js/engine.js', './js/parent.js', './js/mult/logic.js', './js/mult/activities.js',
  './data/curriculum.js', './data/lessons/math-t2-doubles.js', './data/lessons/francais-u3-histoire-1.js', './data/lessons/francais-u3-histoire-2.js', './data/lessons/francais-u3-histoire-3.js', './data/lessons/francais-u3-histoire-4.js', './data/lessons/francais-u3-ex-corps.js', './data/lessons/francais-u3-ex-toilette.js', './data/lessons/francais-u3-ex-sens.js', './data/lessons/francais-u3-ex-bouge.js', './data/lessons/francais-u3-ex-amis.js', './data/lessons/francais-u3-ex-possessifs.js', './data/lessons/francais-u3-ex-temps.js', './data/lessons/francais-u3-ex-sons-ou-eu.js', './data/lessons/francais-u3-ex-revision.js', './data/lessons/francais-u4-histoire-1.js', './data/lessons/francais-u4-histoire-2.js', './data/lessons/francais-u4-histoire-3.js', './data/lessons/francais-u4-histoire-4.js', './data/lessons/francais-u4-histoire-5.js', './data/lessons/francais-u4-ex-repas.js', './data/lessons/francais-u4-ex-assiette.js', './data/lessons/francais-u4-ex-du-de-la.js', './data/lessons/francais-u4-ex-journee.js', './data/lessons/francais-u3-jeux.js', './data/lessons/francais-u4-jeux.js', './data/lessons/arabe-rai-hakam.js', './js/money.js', './js/shapes.js', './data/lessons/eveil-t2-ghidha-1.js', './data/lessons/eveil-t2-ghidha-2.js', './data/lessons/eveil-t2-tanaffus.js', './data/lessons/eveil-t2-taqa.js', './data/lessons/eveil-t2-takathur.js', './js/animals.js', './js/types-hayawan.js', './js/bar.js', './js/types-mukhattat.js', './css/mukhattat.css', './data/lessons/math-t2-mukhattat.js', './data/lessons/math-t2-mukhattat-2.js', './css/hayawan.css', './data/lessons/eveil-t2-takathur-2.js', './media/takathur.jpg', './data/lessons/math-t2-jadwal.js', './data/lessons/math-t2-mudallaat.js', './data/lessons/math-t2-nuqud.js', './data/lessons/math-t2-saa.js', './data/lessons/islam-t2-salat.js', './data/lessons/islam-t2-akhlaq.js', './data/lessons/islam-t2-quran.js', './data/lessons/arabe-intaj-matar.js', './data/lessons/arabe-intaj-fusul.js', './js/kids.js', './data/culture.js', './data/lessons/francais-t1-unite3.js', './data/lessons/francais-t1-unite3-sons.js', './data/lessons/francais-t1-unite3-corps-fruits.js', './data/lessons/eveil-t1-tanaqqul-1.js', './data/lessons/eveil-t1-tanaqqul-2.js', './data/lessons/eveil-t1-zaman-1.js', './data/lessons/eveil-t1-zaman-2.js', './js/time.js', './js/reading.js', './js/body.js',
  './css/games.css', './css/lugha.css', './css/tables.css', './js/games.js', './js/tables.js', './js/types-lugha.js', './js/types-plus.js', './data/lessons/arabe-lugha-hamza.js', './data/lessons/arabe-lugha-imla.js', './data/lessons/arabe-lugha-intaj.js', './data/lessons/arabe-lugha-madi.js', './data/lessons/arabe-lugha-marsam.js', './data/lessons/arabe-lugha-mudari.js', './data/lessons/arabe-lugha-rasid.js', './data/lessons/arabe-lugha-wasf.js', './data/lessons/arabe-lugha-zaman.js', './data/lessons/francais-videos.js', './data/lessons/math-t2-4arqam.js', './data/lessons/math-t2-atwal.js', './data/lessons/math-t2-hiyal.js', './data/lessons/math-t2-tables.js', './data/lessons/math-t2-tafkir.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Réseau d'abord (pour avoir les nouvelles leçons), sinon le cache.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/\.mp4$/.test(url.pathname)) return; // vidéos : lues directement (Safari demande des morceaux de fichier)
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
