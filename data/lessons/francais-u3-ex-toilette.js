// Français — Unité 3 : exercices « Ma toilette » (cartes à écouter + « Touche… » dans la salle de bains, dessin original).
export default {
  id: 'francais-u3-ex-toilette',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : ma toilette',
  objectives: { fr: ['Nommer les objets de la toilette', 'Dire ce qu\'on fait pour sa toilette'] },
  intro: 'Dans la salle de bains, je trouve tout pour ma toilette !',
  activities: [
    {
      type: 'cartes', title: 'Je regarde, j\'écoute : les objets',
      items: [
        { t: 'la trousse de toilette', part: 'trousse' }, { t: 'la brosse à dents', part: 'brosse' }, { t: 'le dentifrice', part: 'dentifrice' },
        { t: 'le shampoing', part: 'shampoing' }, { t: 'le savon', part: 'savon' }, { t: 'le peigne', part: 'peigne' },
        { t: 'le miroir', part: 'miroir' }, { t: 'la serviette', part: 'serviette' }
      ]
    },
    {
      type: 'cartes', title: 'Je regarde, j\'écoute : je fais ma toilette',
      items: [
        { t: 'Je me lave les mains.', img: '🧼🙌' }, { t: 'Je me lave le visage.', img: '💦😊' },
        { t: 'Je prends une douche.', img: '🚿' }, { t: 'Je me brosse les dents.', img: '🪥🦷' },
        { t: 'Je me peigne.', img: '💇‍♀️' }, { t: 'Je me sèche avec une serviette.', img: '🧖‍♀️' }
      ]
    },
    {
      type: 'touche', scene: 'toilette', title: 'Touche dans la salle de bains',
      items: ['trousse', 'brosse', 'dentifrice', 'shampoing', 'savon', 'peigne', 'miroir', 'serviette'].map(p => ({ p }))
    },
    {
      type: 'qcm', title: 'Avec quoi ?',
      items: [
        { img: '🦷', q: 'Je me brosse les dents avec ___.', choices: ['la brosse à dents', 'le peigne', 'le savon'], answer: 'la brosse à dents', explain: 'Je me brosse les dents avec la brosse à dents.' },
        { img: '🙌', q: 'Je me lave les mains avec ___.', choices: ['le savon', 'le miroir', 'le peigne'], answer: 'le savon', explain: 'Je me lave les mains avec le savon.' },
        { img: '💇‍♀️', q: 'Je me peigne avec ___.', choices: ['le peigne', 'la serviette', 'le dentifrice'], answer: 'le peigne', explain: 'Je me peigne avec le peigne.' },
        { img: '💧', q: 'Je me sèche avec ___.', choices: ['la serviette', 'le savon', 'le miroir'], answer: 'la serviette', explain: 'Je me sèche avec la serviette.' },
        { img: '👀', q: 'Je me regarde dans ___.', choices: ['le miroir', 'la trousse', 'le savon'], answer: 'le miroir', explain: 'Je me regarde dans le miroir.' },
        { img: '🧴', q: 'Je me lave les cheveux avec ___.', choices: ['le shampoing', 'le dentifrice', 'la serviette'], answer: 'le shampoing', explain: 'Je me lave les cheveux avec le shampoing.' },
        { img: '🪥', q: 'Je mets ___ sur ma brosse à dents.', choices: ['le dentifrice', 'le shampoing', 'le savon'], answer: 'le dentifrice', explain: 'Je mets le dentifrice sur ma brosse à dents.' }
      ]
    }
  ]
};
