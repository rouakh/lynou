// Français — Unité 3 : exercices « Mon corps » (cartes à écouter + « Touche… » sur un dessin original).
export default {
  id: 'francais-u3-ex-corps',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : mon corps',
  objectives: { fr: ['Écouter et retenir les mots du visage et du corps', 'Montrer la bonne partie du corps'] },
  intro: 'Révisons le visage et le corps avec Poupou !',
  activities: [
    {
      type: 'cartes', title: 'Je révise le visage et le corps',
      items: [
        { t: 'la tête', img: '🧒' }, { t: 'les cheveux', img: '💇‍♀️' }, { t: 'le visage', img: '😊' },
        { t: 'les oreilles', img: '👂' }, { t: 'les yeux', img: '👀' }, { t: 'le nez', img: '👃' },
        { t: 'la bouche', img: '👄' }, { t: 'la langue', img: '👅' }, { t: 'la dent', img: '🦷' },
        { t: 'le bras', img: '💪' }, { t: 'la main', img: '✋' }, { t: 'le doigt', img: '☝️' },
        { t: 'la jambe', img: '🦵' }, { t: 'le pied', img: '🦶' }, { t: 'le dos', img: '🎒' }
      ]
    },
    {
      type: 'touche', scene: 'corps', title: 'Touche : le visage',
      items: ['tete', 'cheveux', 'yeux', 'nez', 'bouche', 'oreilles', 'joues'].map(p => ({ p }))
    },
    {
      type: 'touche', scene: 'corps', title: 'Touche : le corps',
      items: ['cou', 'epaules', 'ventre', 'bras', 'mains', 'jambes', 'genoux', 'pieds'].map(p => ({ p }))
    }
  ]
};
