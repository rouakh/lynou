// Français — « Je regarde et je réponds » : une courte vidéo, puis des questions (qui ? que fait ? que font ? où ? quand ?).
// Les questions portent sur ce que l'on VOIT dans la vidéo ; les images sont tirées de la vidéo elle-même (media/fr/<clé>-<nom>.jpg).
// Pour ajouter une vidéo : déposer media/fr/<clé>.mp4 et .jpg, puis ajouter un bloc V({...}) à la fin de la liste.
const Q = (img, q, answer, others, explain) => ({ img, q, choices: [answer, ...others], answer, explain });
const VF = (s, v, explain) => ({ s, v, explain });
const O = (phrase, img) => ({ img, words: phrase.split(' '), answers: [phrase], say: phrase });

function V({ key, unit, title, intro, goals, qcm, vf, ordre }) {
  const im = (x) => x && /^[a-z]+$/.test(x) ? `media/fr/${key}-${x}.jpg` : x || undefined;
  const fix = (it) => ({ ...it, img: im(it.img) });
  return {
    id: 'francais-video-' + key, trimester: unit === 3 ? 1 : 2, unit, group: 'videos', subject: 'francais', kind: 'generic',
    title, intro, objectives: { fr: goals },
    video: { src: `media/fr/${key}.mp4`, poster: `media/fr/${key}.jpg`, title: 'Je regarde la vidéo' },
    activities: [
      { type: 'qcm', keepOrder: true, title: 'Je réponds aux questions', items: qcm.map(fix) },
      { type: 'vf', title: 'Vrai ou faux ?', items: vf.map(fix) },
      { type: 'ordre', title: 'J\'écris : les mots dans l\'ordre', items: ordre.map(fix) }
    ]
  };
}

export default [
  // ---------- Unité 3 : mon corps ----------
  V({
    key: 'elyssa', unit: 3, title: 'Élyssa se lève tôt',
    intro: 'Regarde la vidéo et lis avec la voix. Ensuite, réponds aux questions !',
    goals: ['Lire un petit texte', 'Répondre à : qui ? quand ? où ? que fait ?'],
    qcm: [
      Q('miroir', 'Qui se lève tôt ?', 'Élyssa', ['Lina', 'Poupou'], 'Élyssa se lève tôt.'),
      Q('⏰', 'Quand Élyssa se lève-t-elle ?', 'à six heures du matin', ['à midi', 'à huit heures du soir'], 'Il est six heures du matin.'),
      Q('miroir', 'Où est la fille ?', 'dans la salle de bains', ['dans la cuisine', 'dans la classe'], 'La fille est dans la salle de bains.'),
      Q('miroir', 'Que fait Élyssa ?', 'Elle fait sa toilette.', ['Elle mange.', 'Elle dort.'], 'Elle fait sa toilette.')
    ],
    vf: [
      VF('Il est six heures du matin.', true, 'Oui : il est six heures du matin.'),
      VF('Élyssa se lève tard.', false, 'Non : Élyssa se lève tôt.'),
      VF('La fille est dans la cuisine.', false, 'Non : elle est dans la salle de bains.'),
      VF('Élyssa fait sa toilette.', true, 'Oui : elle fait sa toilette.')
    ],
    ordre: [O('Élyssa se lève tôt.', '⏰'), O('Elle fait sa toilette.', 'miroir')]
  }),
  V({
    key: 'lina', unit: 3, title: 'Lina s\'amuse',
    intro: 'Lina est dans la cuisine avec sa famille. Regarde bien ce qu\'elle fait !',
    goals: ['Comprendre une histoire en images', 'Répondre à : qui ? où ? quand ? que fait Lina ?'],
    qcm: [
      Q('famille', 'Où est la famille ?', 'dans la cuisine', ['dans le jardin', 'dans la classe'], 'La famille est dans la cuisine.'),
      Q('famille', 'Que fait la famille ?', 'Elle prend le petit déjeuner.', ['Elle joue au ballon.', 'Elle dort.'], 'La famille prend le petit déjeuner.'),
      Q('🌅🥣', 'Quand prend-on le petit déjeuner ?', 'le matin', ['le soir', 'la nuit'], 'Le petit déjeuner, c\'est le matin.'),
      Q('boude', 'Qui ne veut pas manger ?', 'Lina', ['Papa', 'Maman'], 'Lina ne veut pas manger.'),
      Q('bras', 'Que fait Lina ?', 'Elle lève les bras.', ['Elle lave ses mains.', 'Elle ferme la porte.'], 'Elle lève les bras.'),
      Q('mains', 'Que fait Lina ?', 'Elle tape dans ses mains.', ['Elle boit du lait.', 'Elle se coiffe.'], 'Elle tape dans ses mains.'),
      Q('jambes', 'Que fait Lina sur la chaise ?', 'Elle bouge les jambes.', ['Elle nage.', 'Elle écrit.'], 'Elle bouge les jambes.')
    ],
    vf: [
      VF('La famille est dans la cuisine.', true, 'Oui : la famille est dans la cuisine.'),
      VF('Lina mange tout son bol.', false, 'Non : Lina ne veut pas manger.'),
      VF('Lina lève les bras.', true, 'Oui : elle lève les bras.'),
      VF('Lina est assise sur le lit.', false, 'Non : elle est assise sur une chaise.')
    ],
    ordre: [O('Elle lève les bras.', 'bras'), O('Elle tape dans ses mains.', 'mains'), O('Elle bouge les jambes.', 'jambes')]
  }),
  V({
    key: 'matinee', unit: 3, title: 'Que font les enfants le matin ?',
    intro: 'Regarde l\'horloge et regarde les enfants : que font-ils ?',
    goals: ['Dire l\'heure', 'Dire ce que fait un enfant le matin', 'Répondre à : quand ? que fait ? où ?'],
    qcm: [
      Q('lit', 'Où est le garçon ?', 'dans son lit', ['dans la cuisine', 'dans le jardin'], 'Le garçon est dans son lit : il se réveille.'),
      Q('lit', 'Quand le garçon se réveille-t-il ?', 'à six heures', ['à neuf heures', 'à midi'], 'Il se réveille à six heures.'),
      Q('visage', 'Que fait le garçon ?', 'Il se lave le visage.', ['Il mange du pain.', 'Il dort.'], 'À sept heures, il se lave le visage.'),
      Q('dents', 'Que fait la fille ?', 'Elle se brosse les dents.', ['Elle se lave les pieds.', 'Elle lit un livre.'], 'À huit heures, elle se brosse les dents.'),
      Q('coiffe', 'Que fait la fille ?', 'Elle se coiffe.', ['Elle boit du lait.', 'Elle danse.'], 'À neuf heures, elle se coiffe.'),
      Q('mange', 'Où est le garçon ?', 'dans la cuisine', ['dans la salle de bains', 'dans son lit'], 'À dix heures, il est dans la cuisine : il mange.'),
      Q('habille', 'Que fait la fille ?', 'Elle s\'habille.', ['Elle se réveille.', 'Elle mange une pomme.'], 'À onze heures, elle s\'habille : elle met son pantalon.')
    ],
    vf: [
      { ...VF('À huit heures, la fille se brosse les dents.', true, 'Oui : il est huit heures, elle se brosse les dents.'), img: 'dents' },
      { ...VF('Le garçon se lave le visage dans la cuisine.', false, 'Non : il se lave le visage dans la salle de bains.'), img: 'visage' },
      { ...VF('À dix heures, le garçon mange du pain.', true, 'Oui : il mange du pain.'), img: 'mange' },
      { ...VF('La fille se coiffe à six heures.', false, 'Non : elle se coiffe à neuf heures.'), img: 'coiffe' }
    ],
    ordre: [O('Il se lave le visage.', 'visage'), O('Elle se brosse les dents.', 'dents'), O('Il est dans la cuisine.', 'mange')]
  }),
  V({
    key: 'toilette', unit: 3, title: 'Le savon et ses amis',
    intro: 'Savon, serviette, brosse à dents, baignoire : regarde et répète les mots !',
    goals: ['Nommer les objets de la salle de bains', 'Dire à quoi ils servent'],
    qcm: [
      Q('savon', 'Qui est-ce ?', 'le savon', ['la serviette', 'la baignoire'], 'C\'est le savon.'),
      Q('savon', 'Que fait-on avec le savon ?', 'On se lave les mains.', ['On mange.', 'On écrit.'], 'Avec le savon, on se lave les mains.'),
      Q('serviette', 'Que fait-on avec la serviette ?', 'On se sèche.', ['On se coiffe.', 'On dessine.'], 'Avec la serviette, on se sèche.'),
      Q('brosse', 'Quand utilise-t-on la brosse à dents ?', 'après le repas', ['pendant la classe', 'pendant le match'], 'Après le repas, on se brosse les dents.'),
      Q('baignoire', 'Où est la baignoire dans une maison ?', 'dans la salle de bains', ['dans la cuisine', 'dans le jardin'], 'La baignoire est dans la salle de bains.')
    ],
    vf: [
      { ...VF('Le savon est rose.', true, 'Oui : le savon est rose.'), img: 'savon' },
      { ...VF('La brosse à dents est rouge.', false, 'Non : la brosse à dents est verte.'), img: 'brosse' },
      { ...VF('La baignoire est pleine de mousse.', true, 'Oui : il y a de la mousse dans la baignoire.'), img: 'baignoire' },
      VF('On se brosse les dents avec le savon.', false, 'Non : on se brosse les dents avec la brosse à dents.')
    ],
    ordre: [O('Je me lave avec le savon.', 'savon'), O('Je me brosse les dents.', 'brosse')]
  }),
  V({
    key: 'verbes', unit: 3, title: 'Je mange, je cours, je danse…',
    intro: 'Regarde le petit garçon : que fait-il ? Fais les gestes avec lui !',
    goals: ['Les verbes d\'action', 'Passer de « je » à « il » : je mange, il mange'],
    qcm: [
      Q('mange', 'Que fait le garçon ?', 'Il mange une pomme.', ['Il boit de l\'eau.', 'Il danse.'], 'Il mange une pomme.'),
      Q('boit', 'Que fait le garçon ?', 'Il boit.', ['Il court.', 'Il saute.'], 'Il boit de l\'eau avec une paille.'),
      Q('touche', 'Que touche le garçon ?', 'un lapin', ['un chat', 'un oiseau'], 'Il touche un lapin.'),
      Q('ecoute', 'Qui écoute de la musique ?', 'le garçon', ['le lapin', 'la maman'], 'Le garçon écoute de la musique.'),
      Q('court', 'Que fait le garçon ?', 'Il court.', ['Il nage.', 'Il dort.'], 'Il court.'),
      Q('saute', 'Que fait le garçon ?', 'Il saute.', ['Il mange.', 'Il écoute.'], 'Il saute.'),
      Q('nage', 'Où est le garçon ?', 'dans l\'eau', ['dans la classe', 'dans la cuisine'], 'Il est dans l\'eau : il nage.')
    ],
    vf: [
      { ...VF('Le garçon mange une banane.', false, 'Non : il mange une pomme.'), img: 'mange' },
      { ...VF('Le garçon boit de l\'eau.', true, 'Oui : il boit de l\'eau.'), img: 'boit' },
      { ...VF('Il nage dans la forêt.', false, 'Non : il nage dans l\'eau.'), img: 'nage' },
      { ...VF('Il touche un lapin.', true, 'Oui : il touche un lapin.'), img: 'touche' }
    ],
    ordre: [O('Il mange une pomme.', 'mange'), O('Il touche un lapin.', 'touche'), O('Il nage dans l\'eau.', 'nage')]
  }),
  V({
    key: 'animaux', unit: 3, title: 'Je bouge comme les animaux',
    intro: 'Vole, saute, nage, marche : bouge comme les animaux, puis réponds !',
    goals: ['Les verbes voler, sauter, nager, marcher', 'Répondre à : qui ? où ? que font ?'],
    qcm: [
      Q('vole', 'Qui vole dans le ciel ?', 'l\'oiseau', ['le lapin', 'le poisson'], 'L\'oiseau vole dans le ciel.'),
      Q('saute', 'Que font la fille et le lapin ?', 'Ils sautent.', ['Ils nagent.', 'Ils dorment.'], 'La fille et le lapin sautent.'),
      Q('saute', 'Où est le lapin ?', 'dans l\'herbe', ['dans la mer', 'dans la maison'], 'Le lapin est dans l\'herbe.'),
      Q('nage', 'Où nage le poisson ?', 'dans l\'eau', ['dans le ciel', 'dans l\'herbe'], 'Le poisson nage dans l\'eau.'),
      Q('marche', 'Qui marche sur la glace avec la fille ?', 'le pingouin', ['l\'oiseau', 'le lapin'], 'Le pingouin marche sur la glace.')
    ],
    vf: [
      VF('Le poisson vole dans le ciel.', false, 'Non : le poisson nage dans l\'eau.'),
      { ...VF('Le lapin saute.', true, 'Oui : le lapin saute.'), img: 'saute' },
      { ...VF('La veste de la fille est bleue.', false, 'Non : la veste de la fille est orange.'), img: 'vole' },
      { ...VF('Le pingouin est sur la glace.', true, 'Oui : le pingouin est sur la glace.'), img: 'marche' }
    ],
    ordre: [O('Elle saute comme un lapin.', 'saute'), O('Elle nage comme un poisson.', 'nage'), O('Le pingouin marche sur la glace.', 'marche')]
  }),
  V({
    key: 'perroquet', unit: 3, title: 'Où est le perroquet ?',
    intro: 'Le perroquet se cache partout ! Où est-il ?',
    goals: ['Dire où : dans, sous, devant, derrière', 'Répondre à la question « Où ? »'],
    qcm: [
      Q('arbre', 'Où est le perroquet ?', 'dans l\'arbre', ['sous la chaise', 'derrière la porte'], 'Le perroquet est dans l\'arbre.'),
      Q('porte', 'Où est le perroquet ?', 'derrière la porte', ['dans le sac', 'dans l\'arbre'], 'Le perroquet est derrière la porte.'),
      Q('chaise', 'Où est le perroquet ?', 'sous la chaise', ['sur la chaise', 'derrière la porte'], 'Le perroquet est sous la chaise.'),
      Q('sac', 'Où est le perroquet ?', 'dans le sac', ['sous la chaise', 'devant la boîte'], 'Le perroquet est dans le sac.'),
      Q('boite', 'Où est le perroquet ?', 'devant la boîte', ['sous la boîte', 'dans l\'arbre'], 'Le perroquet est devant la boîte.'),
      Q('arbre', 'Que font le monsieur et la fille ?', 'Ils montrent le perroquet.', ['Ils mangent.', 'Ils dorment.'], 'Ils montrent le perroquet.')
    ],
    vf: [
      { ...VF('Le perroquet est sur la chaise.', false, 'Non : le perroquet est sous la chaise.'), img: 'chaise' },
      { ...VF('Le perroquet est dans le sac.', true, 'Oui : le perroquet est dans le sac.'), img: 'sac' },
      { ...VF('Le perroquet est derrière la porte.', true, 'Oui : le perroquet est derrière la porte.'), img: 'porte' },
      { ...VF('Le perroquet est bleu et blanc.', false, 'Non : le perroquet est surtout rouge.'), img: 'boite' }
    ],
    ordre: [O('Le perroquet est dans l\'arbre.', 'arbre'), O('Le perroquet est sous la chaise.', 'chaise'), O('Le perroquet est dans le sac.', 'sac')]
  }),
  V({
    key: 'amies', unit: 3, title: 'Deux amies dans la classe',
    intro: 'Regarde bien les deux amies, puis réponds aux questions !',
    goals: ['Décrire une personne : cheveux, vêtements, couleurs', 'Répondre à : qui ? où ? que font ?'],
    qcm: [
      Q('debut', 'Où sont les deux filles ?', 'dans la classe', ['dans la cuisine', 'à la mer'], 'Elles sont dans la classe.'),
      Q('classe', 'Qui porte une salopette jaune ?', 'la fille aux cheveux frisés', ['la fille au nœud rose', 'la maîtresse'], 'La fille aux cheveux frisés porte une salopette jaune.'),
      Q('classe', 'Que fait la fille au pull rose ?', 'Elle montre son amie.', ['Elle dort.', 'Elle mange une pomme.'], 'Elle montre son amie avec la main.'),
      Q('debut', 'Que font les deux filles ?', 'Elles sourient.', ['Elles nagent.', 'Elles pleurent.'], 'Elles sourient.'),
      Q('debut', 'De quelle couleur est le pull à fleur ?', 'rose', ['vert', 'bleu'], 'Le pull à fleur est rose.')
    ],
    vf: [
      { ...VF('Les deux filles sont dans la classe.', true, 'Oui : elles sont dans la classe.'), img: 'debut' },
      { ...VF('Les deux filles sont tristes.', false, 'Non : elles sourient.'), img: 'debut' },
      { ...VF('La fille au pull rose a un nœud dans les cheveux.', true, 'Oui : elle a un nœud rose.'), img: 'classe' },
      { ...VF('La salopette est rouge.', false, 'Non : la salopette est jaune.'), img: 'classe' }
    ],
    ordre: [O('Elles sont dans la classe.', 'debut'), O('La fille porte un pull rose.', 'classe')]
  }),
  V({
    key: 'contraires', unit: 3, title: 'Les contraires',
    intro: 'Jeune ou vieux ? Grand ou petit ? Regarde et apprends les contraires !',
    goals: ['Connaître les contraires', 'Dire comment est une personne'],
    qcm: [
      Q('vieux', 'Qui est vieux ?', 'le grand-père', ['le garçon', 'le bébé'], 'Le grand-père est vieux, le garçon est jeune.'),
      Q('petit', 'Qui est petit ?', 'l\'enfant aux cheveux blonds', ['le monsieur en jaune', 'le grand-père'], 'L\'enfant est petit, le monsieur est grand.'),
      Q('fort', 'Que fait l\'homme fort ?', 'Il soulève des poids.', ['Il lit un livre.', 'Il dort.'], 'Il soulève des poids : il est fort.'),
      Q('sale', 'Comment est le garçon ?', 'Il est sale.', ['Il est propre.', 'Il est vieux.'], 'Il a de la boue sur le visage : il est sale.'),
      Q('soleil', 'Que fait le soleil ?', 'Il sourit.', ['Il pleure.', 'Il mange.'], 'Le soleil sourit.'),
      Q('nuage', 'Que fait le nuage ?', 'Il pleure.', ['Il sourit.', 'Il danse.'], 'Le nuage pleure.'),
      Q('↔️', 'Quel est le contraire de « fort » ?', 'faible', ['grand', 'gentil'], 'Fort, faible : ce sont des contraires.')
    ],
    vf: [
      { ...VF('Le grand-père est jeune.', false, 'Non : le grand-père est vieux.'), img: 'vieux' },
      { ...VF('La fille est propre.', true, 'Oui : la fille est propre.'), img: 'propre' },
      VF('Le contraire de « heureux », c\'est « malheureux ».', true, 'Oui : heureux, malheureux.'),
      VF('Le contraire de « grand », c\'est « gentil ».', false, 'Non : le contraire de grand, c\'est petit.')
    ],
    ordre: [O('Le grand-père est vieux.', 'vieux'), O('L\'enfant est petit.', 'petit'), O('Il soulève des poids.', 'fort')]
  }),
  V({
    key: 'pronoms', unit: 3, title: 'Je, tu, il, elle, nous, vous, ils, elles',
    intro: 'Qui parle ? De qui parle-t-on ? Regarde la vidéo, puis choisis le bon petit mot !',
    goals: ['Connaître les pronoms : je, tu, il, elle, nous, vous, ils, elles'],
    qcm: [
      Q('je', 'Le garçon parle de lui. Que dit-il ?', 'je', ['tu', 'ils'], 'Quand je parle de moi, je dis « je ».'),
      Q('🧒👉👧', 'Le garçon parle à son amie. Que dit-il ?', 'tu', ['je', 'elles'], 'Quand je parle à une amie, je dis « tu ».'),
      Q('nous', 'Le garçon parle de lui et de ses amis. Que dit-il ?', 'nous', ['vous', 'il'], 'Moi et mes amis : « nous ».'),
      Q('vous', 'Le garçon parle à plusieurs amis. Que dit-il ?', 'vous', ['tu', 'je'], 'Quand je parle à plusieurs amis, je dis « vous ».'),
      Q('elle', 'On parle de la fille. Que dit-on ?', 'elle', ['il', 'ils'], 'Pour une fille, on dit « elle ».'),
      Q('ils', 'Que font les deux garçons ?', 'Ils jouent.', ['Elles jouent.', 'Il dort.'], 'Deux garçons : « ils ». Ils jouent.'),
      Q('ils', 'Où sont les deux garçons ?', 'sur le tapis', ['dans l\'eau', 'dans le lit'], 'Ils sont sur le tapis.'),
      Q('elles', 'Que font les deux filles ?', 'Elles se tiennent la main.', ['Ils se tiennent la main.', 'Elle dort.'], 'Deux filles : « elles ». Elles se tiennent la main.')
    ],
    vf: [
      { ...VF('Pour deux filles, on dit « elles ».', true, 'Oui : deux filles, c\'est « elles ».'), img: 'elles' },
      { ...VF('Pour deux garçons, on dit « il ».', false, 'Non : pour deux garçons, on dit « ils ».'), img: 'ils' },
      { ...VF('Pour un garçon, on dit « il ».', true, 'Oui : un garçon, c\'est « il ».'), img: 'je' },
      { ...VF('Pour moi et mes amis, on dit « tu ».', false, 'Non : moi et mes amis, c\'est « nous ».'), img: 'nous' }
    ],
    ordre: [O('Ils jouent sur le tapis.', 'ils'), O('Elles se tiennent la main.', 'elles')]
  }),

  // ---------- Unité 4 : dans mon assiette ----------
  V({
    key: 'aliments', unit: 4, title: 'Les aliments',
    intro: 'Le pain, le riz, le poulet, le lait… Regarde et répète les mots !',
    goals: ['Nommer les aliments avec le, la, les', 'Répondre à : qui ? où ? quand ?'],
    qcm: [
      Q('cuisine', 'Où est la fille ?', 'dans la cuisine', ['dans la classe', 'dans le jardin'], 'La fille est dans la cuisine.'),
      Q('fromage', 'Que fait la fille ?', 'Elle montre des aliments.', ['Elle se brosse les dents.', 'Elle joue au ballon.'], 'Elle montre des aliments.'),
      Q('poisson', 'Où vit le poisson ?', 'dans l\'eau', ['dans l\'arbre', 'dans le sac'], 'Le poisson vit dans l\'eau.'),
      Q('oeuf', 'Qui pond l\'œuf ?', 'la poule', ['la vache', 'le poisson'], 'La poule pond l\'œuf.'),
      Q('cuisine', 'Qui nous donne le lait ?', 'la vache', ['la poule', 'le poisson'], 'La vache nous donne le lait.'),
      Q('🌅🥛', 'Quand bois-tu du lait ? Au petit déjeuner, c\'est…', 'le matin', ['la nuit', 'l\'après-midi'], 'Au petit déjeuner, le matin, on boit du lait.')
    ],
    vf: [
      { ...VF('Le fromage est fait avec du lait.', true, 'Oui : on fait le fromage avec du lait.'), img: 'fromage' },
      { ...VF('La fille est dans la salle de bains.', false, 'Non : elle est dans la cuisine.'), img: 'cuisine' },
      { ...VF('Le poisson vit dans l\'eau.', true, 'Oui : le poisson vit dans l\'eau.'), img: 'poisson' },
      { ...VF('Le poulet est une boisson.', false, 'Non : on mange le poulet.'), img: '🍗' }
    ],
    ordre: [O('La fille est dans la cuisine.', 'cuisine'), O('Je mange du poisson.', 'poisson'), O('Le matin, je bois du lait.', '🥛')]
  }),
  V({
    key: 'legumes', unit: 4, title: 'La maison des légumes',
    intro: 'Un garçon entre dans la maison des légumes. Qui va-t-il rencontrer ?',
    goals: ['Nommer les légumes', 'Répondre à : qui ? où ? que fait ? que font ?'],
    qcm: [
      Q('maison', 'Où va le garçon ?', 'à la maison des légumes', ['à l\'école', 'à la mer'], 'Il va à la maison des légumes.'),
      Q('patate', 'Qui est à la porte ?', 'la pomme de terre', ['la tomate', 'le brocoli'], 'La pomme de terre est à la porte.'),
      Q('carotte', 'Qui est-ce ?', 'la carotte', ['l\'aubergine', 'la courgette'], 'C\'est la carotte. Elle est orange.'),
      Q('brocoli', 'Que font le garçon et le brocoli ?', 'Ils se serrent la main.', ['Ils mangent.', 'Ils dorment.'], 'Ils se serrent la main.'),
      Q('aubergine', 'Qui est violette ?', 'l\'aubergine', ['la carotte', 'la tomate'], 'L\'aubergine est violette.'),
      Q('tomate', 'Que fait la tomate ?', 'Elle dit bonjour.', ['Elle pleure.', 'Elle nage.'], 'La tomate lève la main : elle dit bonjour.')
    ],
    vf: [
      { ...VF('Le garçon porte un sac à dos.', true, 'Oui : il porte un sac à dos bleu.'), img: 'carotte' },
      { ...VF('Le brocoli est rouge.', false, 'Non : le brocoli est vert.'), img: 'brocoli' },
      { ...VF('L\'aubergine est violette.', true, 'Oui : l\'aubergine est violette.'), img: 'aubergine' },
      { ...VF('La carotte est bleue.', false, 'Non : la carotte est orange.'), img: 'carotte' }
    ],
    ordre: [O('La carotte est orange.', 'carotte'), O('Ils se serrent la main.', 'brocoli'), O('La tomate dit bonjour.', 'tomate')]
  }),
  V({
    key: 'journee', unit: 4, title: 'Matin, midi, soir et nuit',
    intro: 'Que fait le petit garçon pendant la journée ? Regarde bien !',
    goals: ['Les moments de la journée', 'Répondre à la question « Quand ? »'],
    qcm: [
      Q('matin', 'Quand le garçon se réveille-t-il ?', 'le matin', ['le soir', 'la nuit'], 'Le matin, il se réveille.'),
      Q('midi', 'Que fait le garçon à midi ?', 'Il mange.', ['Il dort.', 'Il prend son bain.'], 'À midi, il mange.'),
      Q('aprem', 'Où joue le garçon l\'après-midi ?', 'dans le jardin', ['dans le lit', 'dans la cuisine'], 'L\'après-midi, il joue dans le jardin.'),
      Q('aprem', 'Que fait le garçon ?', 'Il fait des bulles.', ['Il mange des fraises.', 'Il se réveille.'], 'Il fait des bulles.'),
      Q('🛁', 'Quand le garçon prend-il son bain ?', 'le soir', ['le matin', 'à midi'], 'Le soir, il prend son bain.'),
      Q('nuit', 'Que fait le garçon la nuit ?', 'Il dort.', ['Il joue.', 'Il mange.'], 'La nuit, il dort.')
    ],
    vf: [
      { ...VF('La nuit, le garçon dort.', true, 'Oui : la nuit, il dort.'), img: 'nuit' },
      { ...VF('À midi, le garçon dort.', false, 'Non : à midi, il mange.'), img: 'midi' },
      { ...VF('L\'après-midi, il joue dans le jardin.', true, 'Oui : il fait des bulles dans le jardin.'), img: 'aprem' },
      VF('Le garçon prend son bain le matin.', false, 'Non : il prend son bain le soir.')
    ],
    ordre: [O('Le matin, il se réveille.', 'matin'), O('La nuit, il dort.', 'nuit'), O('Il joue dans le jardin.', 'aprem')]
  }),
  V({
    key: 'ain', unit: 4, title: 'Le son « ain » : pain, main',
    intro: 'A, I, N ensemble : ça fait quel son ? Écoute la maîtresse !',
    goals: ['Lire et écrire le son « ain »', 'Répondre à : qui ? où ? que fait ?'],
    qcm: [
      Q('classe', 'Où sont la maîtresse et l\'élève ?', 'dans la classe', ['dans la cuisine', 'dans le jardin'], 'La maîtresse et l\'élève sont dans la classe.'),
      Q('classe', 'Que fait la maîtresse ?', 'Elle montre les lettres.', ['Elle mange du pain.', 'Elle dort.'], 'Elle montre les lettres A, I, N au tableau.'),
      Q('classe', 'Qui regarde le tableau avec la maîtresse ?', 'l\'élève', ['le boulanger', 'le chat'], 'L\'élève regarde le tableau.'),
      Q('🍞', 'Dans quel mot entends-tu le son « ain » ?', 'pain', ['lait', 'riz'], 'Dans « pain », on entend « ain ».'),
      Q('✋', 'Quel mot s\'écrit avec « ain » ?', 'main', ['pied', 'bras'], 'Main : m, ain.')
    ],
    vf: [
      VF('Dans le mot « main », il y a le son « ain ».', true, 'Oui : m, ain, main.'),
      VF('Dans le mot « poulet », il y a le son « ain ».', false, 'Non : on n\'entend pas « ain » dans poulet.'),
      { ...VF('La maîtresse est devant le tableau.', true, 'Oui : elle est devant le tableau.'), img: 'classe' },
      { ...VF('Sur le tableau, il y a un pain et un pied.', false, 'Non : il y a un pain et une main.'), img: 'tableau' }
    ],
    ordre: [O('Je mange du pain.', '🍞'), O('Je me lave les mains.', '🧼✋')]
  }),

  // ---------- En plus : l'hiver et la météo ----------
  V({
    key: 'habits', unit: 0, title: 'Je m\'habille pour l\'hiver',
    intro: 'Il neige dehors ! Que met la petite fille avant de sortir ?',
    goals: ['Nommer les vêtements d\'hiver', 'Dire où on les met', 'Répondre à : quand ? où ? que fait ?'],
    qcm: [
      Q('pull', 'Que montre la fille ?', 'son pull', ['son cahier', 'sa poupée'], 'Elle montre son pull vert.'),
      Q('echarpe', 'Que fait la fille ?', 'Elle met son écharpe.', ['Elle mange.', 'Elle se lave les mains.'], 'Elle met son écharpe jaune.'),
      Q('bonnet', 'Où met-on le bonnet ?', 'sur la tête', ['sur les mains', 'aux pieds'], 'On met le bonnet sur la tête.'),
      Q('🧤', 'Où met-on les gants ?', 'aux mains', ['aux pieds', 'sur la tête'], 'On met les gants aux mains.'),
      Q('bottes', 'Où met-on les bottes ?', 'aux pieds', ['aux mains', 'autour du cou'], 'On met les bottes aux pieds.'),
      Q('❄️', 'Quand porte-t-on un manteau, un bonnet et des gants ?', 'en hiver', ['en été', 'à la plage'], 'En hiver, il fait froid.')
    ],
    vf: [
      { ...VF('Le pull de la fille est vert.', true, 'Oui : le pull est vert.'), img: 'pull' },
      { ...VF('Elle met le bonnet aux pieds.', false, 'Non : elle met le bonnet sur la tête.'), img: 'bonnet' },
      { ...VF('Dehors, il y a de la neige.', true, 'Oui : dehors, il y a de la neige.'), img: 'bottes' },
      { ...VF('L\'écharpe est noire.', false, 'Non : l\'écharpe est jaune.'), img: 'echarpe' }
    ],
    ordre: [O('Elle met son écharpe.', 'echarpe'), O('Elle met un bonnet bleu.', 'bonnet'), O('En hiver, il fait froid.', '❄️')]
  }),
  V({
    key: 'classe', unit: 0, title: 'Les vêtements au tableau',
    intro: 'La maîtresse montre des vêtements au tableau. Répète avec la classe !',
    goals: ['Lire les mots : le manteau, les bottes, les gants, le bonnet, l\'écharpe', 'Répondre à : qui ? où ? que font ?'],
    qcm: [
      Q('manteau', 'Où est la maîtresse ?', 'devant le tableau', ['sous la table', 'dans le jardin'], 'La maîtresse est devant le tableau.'),
      Q('manteau', 'Qui montre le manteau ?', 'la maîtresse', ['le papa', 'un élève'], 'La maîtresse montre le manteau.'),
      Q('manteau', 'Que font les élèves ?', 'Ils regardent le tableau.', ['Ils jouent au ballon.', 'Ils mangent.'], 'Les élèves regardent le tableau.'),
      Q('echarpe', 'Où met-on l\'écharpe ?', 'autour du cou', ['aux pieds', 'aux mains'], 'On met l\'écharpe autour du cou.'),
      Q('🌧️👢', 'Quand met-on des bottes ?', 'quand il pleut', ['quand on dort', 'quand on nage'], 'Quand il pleut, on met des bottes.')
    ],
    vf: [
      { ...VF('La maîtresse est dans la classe.', true, 'Oui : elle est dans la classe.'), img: 'manteau' },
      { ...VF('Les élèves sont assis.', true, 'Oui : les élèves sont assis.'), img: 'manteau' },
      { ...VF('La maîtresse montre un ballon.', false, 'Non : elle montre une écharpe.'), img: 'echarpe' },
      VF('On met les gants aux pieds.', false, 'Non : on met les gants aux mains.')
    ],
    ordre: [O('La maîtresse montre le manteau.', 'manteau'), O('Les élèves regardent le tableau.', 'echarpe')]
  }),
  V({
    key: 'meteo', unit: 0, title: 'Le soleil, la pluie et la nature',
    intro: 'Quel temps fait-il ? Regarde le ciel, la montagne et la mer !',
    goals: ['Les mots du temps : soleil, nuage, pluie, neige, vent, orage', 'Les mots de la nature : montagne, forêt, rivière, mer'],
    qcm: [
      Q('soleil', 'Où est le soleil ?', 'dans le ciel', ['dans la mer', 'sous l\'arbre'], 'Le soleil est dans le ciel.'),
      Q('☔', 'Quand ouvre-t-on un parapluie ?', 'quand il pleut', ['quand il fait beau', 'quand on dort'], 'Quand il pleut, on ouvre un parapluie.'),
      Q('🌬️', 'Que fait le vent ?', 'Il souffle.', ['Il mange.', 'Il dort.'], 'Le vent souffle.'),
      Q('arc', 'Que montre la dame ?', 'l\'arc-en-ciel', ['la neige', 'la mer'], 'Elle montre l\'arc-en-ciel.'),
      Q('arc', 'Quand voit-on l\'arc-en-ciel ?', 'quand il y a du soleil et de la pluie', ['la nuit', 'quand il neige'], 'Avec le soleil et la pluie, on voit l\'arc-en-ciel.'),
      Q('mer', 'Que fait la dame à la fin ?', 'Elle dit au revoir.', ['Elle nage.', 'Elle mange.'], 'Elle lève la main : elle dit au revoir.')
    ],
    vf: [
      { ...VF('La neige est blanche.', true, 'Oui : la neige est blanche.'), img: 'neige' },
      { ...VF('La pluie tombe du nuage.', true, 'Oui : la pluie tombe du nuage.'), img: 'pluie' },
      { ...VF('Le soleil est noir.', false, 'Non : le soleil est jaune.'), img: 'soleil' },
      VF('Les poissons nagent dans le ciel.', false, 'Non : les poissons nagent dans la mer.')
    ],
    ordre: [O('Le soleil est dans le ciel.', 'soleil'), O('La neige est blanche.', 'neige'), O('Elle montre l\'arc-en-ciel.', 'arc')]
  })
];
