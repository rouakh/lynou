# Lynou – compagnon de révision (3e année primaire)

Application web installable (PWA), en français et en arabe, sans serveur ni abonnement.

## Mettre en ligne gratuitement (GitHub Pages)
1. Sur github.com (compte rouakh) : **+ → New repository**, nom `lynou`, **Public**, **Create repository**.
2. Sur la page du dépôt : lien **uploading an existing file** → glisser tout le contenu de ce dossier (index.html, css, js, data, icons, manifest.webmanifest, sw.js) → **Commit changes**. À faire depuis un ordinateur.
3. **Settings → Pages** → Source : *Deploy from a branch* → `main` / `(root)` → **Save**.
4. Après 1 à 2 minutes, l'application est à l'adresse : `https://rouakh.github.io/lynou/`

## Installer sur l'écran d'accueil
- **iPhone** : ouvrir le lien dans Safari → bouton Partager → « Sur l'écran d'accueil » → Ajouter.
- **Android** : ouvrir dans Chrome → menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **Ordinateur** : ouvrir le lien dans Chrome ou Edge (icône « Installer » dans la barre d'adresse si on veut une fenêtre dédiée).

## Espace parent
Code par défaut : **1234** (à changer dans l'espace parent). On y trouve : suivi, carte de maîtrise des tables, temps d'utilisation, réglages (prénom, personnage, langue, voix, vitesse), test de la voix et du micro, sauvegarde/restauration de la progression.

## Voix et micro
- Voix : synthèse vocale intégrée au téléphone/navigateur, gratuite. Si aucune voix arabe n'est installée :
  iPhone → Réglages → Accessibilité → Contenu énoncé → Voix → Arabe ; Android → Paramètres → Synthèse vocale → Google → installer l'arabe.
- Micro : reconnaissance vocale du navigateur (Chrome Android, Chrome/Edge ordinateur, Safari iPhone avec la dictée activée). Si elle n'est pas disponible, l'enfant répond avec le pavé numérique.

## Ajouter une leçon
Envoyer la leçon (photo/scan) à Claude dans le projet « Lynou FR » en précisant trimestre et matière. Côté technique : un fichier dans `data/lessons/` (voir `math-t2-doubles.js`, types `qcm`, `vf`, `relier`, `oral`), ajouté à `LESSONS` dans `data/curriculum.js`, puis changer `VERSION` dans `sw.js`. La progression des enfants (stockée sur l'appareil) n'est pas touchée.

## Structure
- `js/app.js` navigation et écrans · `js/mult/` module multiplication (logique + 9 activités) · `js/engine.js` leçons génériques
- `js/srs.js` révision espacée (boîtes de Leitner) · `js/voice.js` voix et micro · `js/characters.js` personnages
- `js/store.js` sauvegarde locale · `js/parent.js` espace parent · `js/i18n.js` textes FR/AR
- Tests : `node tests/logic.test.mjs` ; `python3 -m http.server 8765` puis `node tests/e2e.mjs`
