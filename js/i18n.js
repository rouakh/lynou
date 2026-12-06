// Textes de l'interface en français et en arabe.
import { S } from './store.js';

const D = {
  fr: {
    appName: 'Lynou', back: 'Retour', hello: 'Bonjour {n} !', helloNoName: 'Bonjour !',
    homeLine: 'On révise un peu ensemble aujourd\'hui ?',
    daily: 'Révision du jour', dailySub: '{n} questions choisies pour toi', dailyNone: 'Quelques questions pour bien retenir',
    trimester: 'Trimestre {n}', lessons: '{n} leçon(s)', noLesson: 'Bientôt',
    subjectsOf: 'Les matières du trimestre {n}',
    comingSoon: 'Les leçons de cette matière arriveront bientôt.',
    comingSoonParent: 'Parent : envoie les leçons à Claude pour les ajouter ici.',
    parent: 'Espace parent', play: 'Jouer', continue: 'Continuer', restart: 'Recommencer', next: 'Suivant', prev: 'Précédent',
    check: 'Vérifier', finish: 'Terminer', again: 'Rejouer', backToLesson: 'Retour à la leçon', listen: 'Écouter', start: 'Commencer',
    chooseTables: 'Choisis tes tables', weak: 'Mes tables difficiles', myProgress: 'Ma progression', table: 'Table de {n}',
    activities: 'Les activités', badges: 'Mes badges',
    a_decouvrir: 'Découvrir', a_manipuler: 'Manipuler', a_trous: 'Table à trous', a_paires: 'Jeu des paires',
    a_relier: 'Relier', a_eclair: 'Défi éclair', a_oral: 'À l\'oral', a_histoires: 'Histoires', a_revision: 'Révision',
    d_decouvrir: 'Comprendre la multiplication', d_manipuler: 'Paniers et quadrillage', d_trous: 'Complète la table',
    d_paires: 'Retrouve les paires', d_relier: 'Relie calcul et résultat', d_eclair: '60 secondes de calcul',
    d_oral: 'Réponds à voix haute', d_histoires: 'Petits problèmes', d_revision: 'Tes calculs à revoir',
    score: 'Score', best: 'Record', time: 'Temps', moves: 'Coups', question: 'Question {i} / {n}',
    wellDone: 'Bravo !', finished: 'Activité terminée !', yourScore: 'Tu as {s} bonne(s) réponse(s) sur {n}.',
    eclairEnd: 'Tu as trouvé {s} bonne(s) réponse(s) en 60 secondes !', newRecord: 'Nouveau record !',
    mistakesToReview: 'À revoir :', perfect: 'Sans faute, magnifique !',
    tapThen: 'Touche un nombre puis une case (ou fais-le glisser).',
    readTable: 'Lire la table', nextTable: 'Table suivante',
    pairsHelp: 'Retourne deux cartes : un calcul et son résultat.',
    linkHelp: 'Touche un calcul puis son résultat (ou trace un trait).',
    basketsHelp: 'Mets {b} étoiles dans chaque panier. Touche un panier pour ajouter une étoile, ou fais glisser.',
    basketsGoal: 'Fais {a} × {b}', basketHas: 'Le panier {i} a {n} étoile(s), il en faut {b}.',
    basketsOk: 'Parfait ! {a} paniers de {b} étoiles : {sum} = {p}', newChallenge: 'Nouveau défi',
    tabBaskets: 'Paniers', tabGrid: 'Quadrillage', rows: 'Lignes', cols: 'Colonnes', count: 'Compter',
    micTap: 'Touche le micro et dis ta réponse', listening: 'Je t\'écoute…', heard: 'J\'ai entendu : « {t} »',
    notUnderstood: 'Je n\'ai pas compris. Réessaie ou écris ta réponse.', typeAnswer: 'Écrire ma réponse', useMic: 'Utiliser le micro',
    micUnsupported: 'Le micro n\'est pas disponible sur ce navigateur : écris ta réponse.',
    micDenied: 'Le micro n\'est pas autorisé. Écris ta réponse (le parent peut l\'autoriser dans les réglages).',
    oralAsk: 'Combien font {a} fois {b} ?', storyGood: 'Exactement ! {a} groupes de {b}, c\'est {a} × {b} = {p}.',
    reviewEmpty: 'Rien à revoir pour l\'instant : bravo ! Voici quelques calculs pour t\'entraîner.',
    // Scènes
    s1: 'Aujourd\'hui, on découvre la multiplication ! C\'est une façon rapide de compter des groupes qui ont tous la même taille.',
    s2: 'Voici 3 paniers. Dans chaque panier, il y a 4 pommes. Comptons : 4 + 4 + 4 = 12.',
    s3: 'Au lieu d\'écrire 4 + 4 + 4, on écrit 3 × 4 = 12. On lit : 3 fois 4 égale 12.',
    s3a: 'nombre de groupes', s3b: 'dans chaque groupe', s3c: 'en tout',
    s4: 'À toi ! Ajoute ou enlève des paniers et regarde le résultat changer.',
    s5: 'Range les pommes en lignes : 3 lignes de 4. Si on tourne, on a 4 lignes de 3. C\'est toujours 12 ! L\'ordre ne change pas le résultat.',
    s5btn: 'Tourner',
    s6: 'Trois règles magiques : fois 1, le nombre ne change pas. Fois 0, on obtient toujours 0. Fois 10, on écrit un 0 à droite.',
    s6a: 'Un seul groupe', s6b: 'Zéro groupe', s6c: 'On ajoute un 0',
    s7: 'Bravo ! Tu as compris la multiplication. Maintenant, place aux jeux !',
    addBasket: 'Ajouter un panier', removeBasket: 'Enlever un panier',
    // encouragements
    enc: ['Bravo !', 'Super, continue !', 'Tu es une championne !', 'Génial !', 'Excellent travail !', 'Tu progresses très bien !', 'Waouh, quelle rapidité !'],
    encKo: ['Ce n\'est pas grave, on apprend en se trompant.', 'Essaie encore, tu vas y arriver !', 'On regarde ensemble ?'],
    streak: 'Série de {n} !',
    // badges
    b_first: 'Première découverte', b_streak10: 'Série de 10', b_master: 'Table maîtrisée', b_allgames: 'Toutes les activités',
    b_speaker: 'Belle voix', b_regular: 'Régulière', badgeWon: 'Nouveau badge : {b} !',
    // onboarding
    welcome: 'Bienvenue !', yourName: 'Comment t\'appelles-tu ?', chooseFriend: 'Choisis ton ami', letsGo: 'C\'est parti !',
    // parent
    pinTitle: 'Code parent', pinHelp: 'Code par défaut : 1234 (à changer ensuite).', pinWrong: 'Code incorrect.',
    pSummary: 'Résumé', pTime: 'Temps d\'utilisation (7 jours)', pMastery: 'Maîtrise des tables (×)', pSettings: 'Réglages',
    pChild: 'Prénom de l\'enfant', pCharacter: 'Personnage', pLang: 'Langue de l\'interface', pVoice: 'Voix du personnage', pSfx: 'Petits sons',
    pRate: 'Vitesse de la voix', pTestVoice: 'Tester la voix', pTestMic: 'Tester le micro', pNewPin: 'Nouveau code (4 chiffres)', pSavePin: 'Changer le code',
    pBackup: 'Sauvegarde', pBackupHelp: 'Copie ce texte et garde-le (notes, e-mail). Il permet de restaurer la progression sur un autre appareil.',
    pCopy: 'Copier', pDownload: 'Télécharger', pImport: 'Restaurer', pImportHelp: 'Colle ici un texte de sauvegarde puis touche Restaurer.',
    pReset: 'Remettre la progression à zéro', pResetConfirm: 'Effacer toute la progression ? Cette action est définitive.', yes: 'Oui', no: 'Non',
    pAddLesson: 'Ajouter des leçons', pAddLessonHelp: 'Prends en photo ou scanne la leçon (cahier, livre, fiche), puis envoie-la à Claude dans le projet « Lynou FR » en indiquant le trimestre et la matière. Claude ajoute la leçon, ses jeux et ses révisions sans effacer le reste.',
    pVoices: 'Voix trouvées sur cet appareil : {fr} en français, {ar} en arabe.', pNoVoice: 'Aucune voix {l} sur cet appareil : le texte reste affiché.',
    copied: 'Copié !', saved: 'Enregistré', restored: 'Progression restaurée', errImport: 'Texte de sauvegarde invalide.',
    pinSaved: 'Nouveau code enregistré', pinInvalid: 'Le code doit avoir 4 chiffres.',
    pStats: '{xp} étoiles · {d} jours d\'utilisation · {m} calculs maîtrisés sur 121',
    minutes: '{n} min', close: 'Fermer', micOk: 'Micro OK, entendu : « {t} »', micFail: 'Micro indisponible : {e}',
    offlineReady: 'Lynou fonctionne aussi hors connexion.', updateReady: 'Nouvelle version installée.',
    toReview: 'À revoir', sentenceHelp: 'Touche les mots dans le bon ordre pour écrire la phrase.', clear: 'Effacer',
    goodSentence: 'La bonne phrase :', pairsHelpWord: 'Retourne deux cartes : un mot et son image.',
    readHelp: 'Touche une phrase pour l\'écouter, ou écoute tout le texte.', readAll: 'Tout écouter', iRead: 'J\'ai lu le texte',
    pLessons: 'Leçons', pMissed: '{n} à revoir', linkHelpGen: 'Touche un mot ou une phrase, puis l\'image qui va avec.',
    pickOdd: 'Trouve l\'intrus', pickOddHelp: 'Touche l\'élément qui ne va pas avec les autres.',
    hoursLbl: 'Heures', minutesLbl: 'Minutes', clockRead: 'Quelle heure indique l\'horloge ?', digiRead: 'Comment lit-on cette heure ?',
    clockSet: 'Place les aiguilles : {w}', digiSet: 'Règle l\'horloge à cases : {w}',
    clockSetHelp: 'Fais tourner la grande aiguille (minutes) et la petite (heures) avec ton doigt.', digiSetHelp: 'Touche ▲ et ▼ pour régler les heures et les minutes.',
    goodTime: 'La bonne heure :'
  },
  ar: {
    appName: 'لينو', back: 'رجوع', hello: 'مرحبًا {n}!', helloNoName: 'مرحبًا!',
    homeLine: 'هل نراجع قليلًا معًا اليوم؟',
    daily: 'مراجعة اليوم', dailySub: '{n} أسئلة اخترناها لكِ', dailyNone: 'بعض الأسئلة لتتذكّري جيّدًا',
    trimester: 'الثلاثي {n}', lessons: 'عدد الدروس: {n}', noLesson: 'قريبًا',
    subjectsOf: 'موادّ الثلاثي {n}',
    comingSoon: 'دروس هذه المادّة ستصل قريبًا.',
    comingSoonParent: 'للوليّ: أرسل الدروس إلى Claude لإضافتها هنا.',
    parent: 'فضاء الوليّ', play: 'العبي', continue: 'واصلي', restart: 'من جديد', next: 'التالي', prev: 'السابق',
    check: 'تحقّقي', finish: 'إنهاء', again: 'العبي مجدّدًا', backToLesson: 'العودة إلى الدرس', listen: 'استمعي', start: 'ابدئي',
    chooseTables: 'اختاري الجداول', weak: 'جداولي الصعبة', myProgress: 'تقدّمي', table: 'جدول {n}',
    activities: 'الأنشطة', badges: 'أوسمتي',
    a_decouvrir: 'اكتشفي', a_manipuler: 'جرّبي بيديكِ', a_trous: 'جدول ناقص', a_paires: 'لعبة الأزواج',
    a_relier: 'اربطي', a_eclair: 'تحدّي البرق', a_oral: 'شفويًّا', a_histoires: 'حكايات', a_revision: 'مراجعة',
    d_decouvrir: 'فهم الضرب', d_manipuler: 'سلال وشبكة', d_trous: 'أكملي الجدول',
    d_paires: 'جدي الأزواج', d_relier: 'اربطي العمليّة بنتيجتها', d_eclair: '60 ثانية من الحساب',
    d_oral: 'أجيبي بصوتكِ', d_histoires: 'مسائل صغيرة', d_revision: 'عمليّات للمراجعة',
    score: 'النقاط', best: 'الرقم القياسي', time: 'الوقت', moves: 'المحاولات', question: 'السؤال {i} / {n}',
    wellDone: 'أحسنتِ!', finished: 'انتهى النشاط!', yourScore: 'أجبتِ إجابة صحيحة عن {s} من {n}.',
    eclairEnd: 'وجدتِ {s} إجابات صحيحة في 60 ثانية!', newRecord: 'رقم قياسي جديد!',
    mistakesToReview: 'للمراجعة:', perfect: 'دون أيّ خطأ، رائع!',
    tapThen: 'المسي عددًا ثمّ خانة (أو اسحبيه).',
    readTable: 'اقرئي الجدول', nextTable: 'الجدول التالي',
    pairsHelp: 'اقلبي بطاقتين: عمليّة ونتيجتها.',
    linkHelp: 'المسي عمليّة ثمّ نتيجتها (أو ارسمي خطًّا).',
    basketsHelp: 'ضعي {b} نجوم في كلّ سلّة. المسي السلّة لإضافة نجمة، أو اسحبيها.',
    basketsGoal: 'كوّني {a} × {b}', basketHas: 'في السلّة {i}: {n}، ونحتاج {b}.',
    basketsOk: 'ممتاز! {a} سلال في كلّ منها {b} نجوم: {sum} = {p}', newChallenge: 'تحدٍّ جديد',
    tabBaskets: 'سلال', tabGrid: 'شبكة', rows: 'الأسطر', cols: 'الأعمدة', count: 'عُدّي',
    micTap: 'المسي الميكروفون وقولي جوابكِ', listening: 'أنا أستمع إليكِ…', heard: 'سمعتُ: «{t}»',
    notUnderstood: 'لم أفهم. أعيدي أو اكتبي جوابكِ.', typeAnswer: 'أكتب جوابي', useMic: 'استعمال الميكروفون',
    micUnsupported: 'الميكروفون غير متوفّر في هذا المتصفّح: اكتبي جوابكِ.',
    micDenied: 'الميكروفون غير مسموح به. اكتبي جوابكِ (يمكن للوليّ السماح به من الإعدادات).',
    oralAsk: 'كم يساوي {a} ضرب {b}؟', storyGood: 'بالضبط! {a} مجموعات من {b}، أي {a} × {b} = {p}.',
    reviewEmpty: 'لا شيء للمراجعة الآن، أحسنتِ! إليكِ بعض العمليّات للتدرّب.',
    s1: 'اليوم نكتشف الضرب! إنّه طريقة سريعة لعدّ مجموعات لها العدد نفسه.',
    s2: 'هذه 3 سلال، وفي كلّ سلّة 4 تفّاحات. لنعدّ: 4 + 4 + 4 = 12.',
    s3: 'بدل أن نكتب 4 + 4 + 4، نكتب 3 × 4 = 12. ونقرأ: 3 ضرب 4 يساوي 12.',
    s3a: 'عدد المجموعات', s3b: 'في كلّ مجموعة', s3c: 'المجموع',
    s4: 'دوركِ! أضيفي سلالًا أو انزعيها، وشاهدي النتيجة تتغيّر.',
    s5: 'لنرتّب التفّاح في أسطر: 3 أسطر في كلّ منها 4. إذا أدرناها نحصل على 4 أسطر في كلّ منها 3. دائمًا 12! الترتيب لا يغيّر النتيجة.',
    s5btn: 'أديري',
    s6: 'ثلاث قواعد سحريّة: ضرب 1 لا يغيّر العدد. ضرب 0 يعطي دائمًا 0. ضرب 10 نكتب 0 على اليمين.',
    s6a: 'مجموعة واحدة', s6b: 'لا مجموعة', s6c: 'نضيف 0',
    s7: 'أحسنتِ! لقد فهمتِ الضرب. والآن، إلى الألعاب!',
    addBasket: 'أضيفي سلّة', removeBasket: 'انزعي سلّة',
    enc: ['أحسنتِ!', 'رائع، واصلي!', 'أنتِ بطلة!', 'ممتاز!', 'عمل رائع!', 'أنتِ تتقدّمين بشكل جميل!', 'واو، يا لها من سرعة!'],
    encKo: ['لا بأس، نتعلّم من أخطائنا.', 'حاولي مرّة أخرى، ستنجحين!', 'لننظر معًا؟'],
    streak: 'سلسلة من {n}!',
    b_first: 'أوّل اكتشاف', b_streak10: 'سلسلة من 10', b_master: 'جدول متقَن', b_allgames: 'كلّ الأنشطة',
    b_speaker: 'صوت جميل', b_regular: 'مواظبة', badgeWon: 'وسام جديد: {b}!',
    welcome: 'أهلًا وسهلًا!', yourName: 'ما اسمكِ؟', chooseFriend: 'اختاري صديقكِ', letsGo: 'هيّا بنا!',
    pinTitle: 'رمز الوليّ', pinHelp: 'الرمز الافتراضيّ: 1234 (غيّره بعد ذلك).', pinWrong: 'الرمز غير صحيح.',
    pSummary: 'ملخّص', pTime: 'مدّة الاستعمال (7 أيّام)', pMastery: 'إتقان جداول الضرب', pSettings: 'الإعدادات',
    pChild: 'اسم الطفلة', pCharacter: 'الشخصيّة', pLang: 'لغة الواجهة', pVoice: 'صوت الشخصيّة', pSfx: 'مؤثّرات صوتيّة',
    pRate: 'سرعة الصوت', pTestVoice: 'تجربة الصوت', pTestMic: 'تجربة الميكروفون', pNewPin: 'رمز جديد (4 أرقام)', pSavePin: 'تغيير الرمز',
    pBackup: 'نسخة احتياطيّة', pBackupHelp: 'انسخ هذا النصّ واحتفظ به. يسمح باسترجاع التقدّم على جهاز آخر.',
    pCopy: 'نسخ', pDownload: 'تنزيل', pImport: 'استرجاع', pImportHelp: 'ألصق هنا نصّ النسخة الاحتياطيّة ثمّ المس «استرجاع».',
    pReset: 'إعادة التقدّم إلى الصفر', pResetConfirm: 'هل تريد محو كلّ التقدّم؟ لا يمكن التراجع.', yes: 'نعم', no: 'لا',
    pAddLesson: 'إضافة دروس', pAddLessonHelp: 'صوّر الدرس (كرّاس، كتاب، ورقة) وأرسله إلى Claude في مشروع «Lynou FR» مع ذكر الثلاثي والمادّة. يضيف Claude الدرس وألعابه ومراجعاته دون محو البقيّة.',
    pVoices: 'الأصوات الموجودة على هذا الجهاز: {fr} بالفرنسيّة، {ar} بالعربيّة.', pNoVoice: 'لا يوجد صوت {l} على هذا الجهاز: يبقى النصّ ظاهرًا.',
    copied: 'تمّ النسخ!', saved: 'تمّ الحفظ', restored: 'تمّ استرجاع التقدّم', errImport: 'نصّ غير صالح.',
    pinSaved: 'تمّ حفظ الرمز الجديد', pinInvalid: 'يجب أن يتكوّن الرمز من 4 أرقام.',
    pStats: '{xp} نجمة · {d} أيّام استعمال · {m} عمليّة متقَنة من 121',
    minutes: '{n} د', close: 'إغلاق', micOk: 'الميكروفون يعمل، سمعتُ: «{t}»', micFail: 'الميكروفون غير متاح: {e}',
    offlineReady: 'لينو يعمل أيضًا دون إنترنت.', updateReady: 'تمّ تثبيت نسخة جديدة.',
    toReview: 'للمراجعة', sentenceHelp: 'المسي الكلمات بالترتيب الصحيح لتكتبي الجملة.', clear: 'امسحي',
    goodSentence: 'الجملة الصحيحة:', pairsHelpWord: 'اقلبي بطاقتين: كلمة وصورتها.',
    readHelp: 'المسي جملة لتسمعيها، أو استمعي إلى النصّ كلّه.', readAll: 'استمعي إلى الكلّ', iRead: 'قرأتُ النصّ',
    pLessons: 'الدروس', pMissed: '{n} للمراجعة', linkHelpGen: 'المسي كلمة أو جملة، ثمّ الصورة المناسبة لها.',
    pickOdd: 'أشطب العنصر الدخيل', pickOddHelp: 'المسي العنصر الذي لا ينتمي إلى المجموعة.',
    hoursLbl: 'الساعات', minutesLbl: 'الدقائق', clockRead: 'ما هو التوقيت الذي تشير إليه الساعة؟', digiRead: 'كيف نقرأ هذا التوقيت بالحروف؟',
    clockSet: 'أسجّل على الساعة: {w}', digiSet: 'أسجّل على الساعة ذات الخانات: {w}',
    clockSetHelp: 'أديري العقرب الطويل (الدقائق) والعقرب القصير (الساعات) بإصبعكِ.', digiSetHelp: 'المسي ▲ و▼ لضبط الساعات والدقائق.',
    goodTime: 'التوقيت الصحيح:'
  }
};

let contentLang = null;
// Les leçons de français s'affichent et se lisent en français, quel que soit le réglage.
export function setContentLang(l) { contentLang = l || null; }
export const lang = () => contentLang || (S().settings.lang === 'fr' ? 'fr' : 'ar');

export function t(k, p = {}) {
  const l = lang();
  let s = D[l][k];
  if (s == null) s = D.fr[k];
  if (s == null) return k;
  if (Array.isArray(s)) return s;
  return s.replace(/\{(\w+)\}/g, (m, key) => (p[key] != null ? p[key] : m));
}

export const tl = (l, k) => D[l][k] ?? D.fr[k];

// Texte localisé d'un contenu de leçon : chaîne ou {fr, ar}.
export function L(x) {
  if (x == null) return '';
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  return x[lang()] ?? x.fr ?? x.ar ?? '';
}

export function applyDir() {
  const l = lang();
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
