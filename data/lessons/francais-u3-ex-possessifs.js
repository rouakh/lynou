// Français — Unité 3 : mon, ma, mes / ton, ta, tes / son, sa, ses — en haut, en bas — il joue, ils jouent.
export default {
  id: 'francais-u3-ex-possessifs',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : mon, ma, mes – ses',
  objectives: { fr: ['Mon, ma, mes : c\'est à moi', 'Ton, ta, tes : c\'est à toi', 'Son, sa, ses : c\'est à lui ou à elle', 'En haut, en bas — il joue, ils jouent'] },
  intro: 'Mon, ma, mes : c\'est à moi. Ton, ta, tes : c\'est à toi. Son, sa, ses : c\'est à lui ou à elle. En haut, en bas. Il joue, ils jouent.',
  activities: [
    {
      type: 'cartes', title: 'Je découvre',
      items: [
        { t: 'C\'est ta main ?', img: '✋', say: 'Oui, c\'est ma main.' },
        { t: 'C\'est ta tête ?', img: '👧', say: 'Oui, c\'est ma tête.' },
        { t: 'mes oreilles', img: '👂👂', say: 'Ce sont mes oreilles : à moi.' },
        { t: 'ses oreilles', img: '👧👂', say: 'Ce sont ses oreilles : à elle.' },
        { t: 'en haut', img: '🙌', say: 'Je lève les bras en haut.' },
        { t: 'en bas', img: '🧍‍♀️', say: 'Je baisse les bras en bas.' },
        { t: 'Elle joue au judo.', img: '🥋', say: 'Elle joue : une seule.' },
        { t: 'Ils jouent au ballon.', img: '👦⚽👧', say: 'Ils jouent : plusieurs.' }
      ]
    },
    {
      type: 'qcm', title: 'Réponds à la question',
      items: [
        { img: '🦶', q: 'C\'est ta main ?', choices: ['Non, c\'est mon pied.', 'Oui, c\'est ma main.', 'Non, c\'est ma jambe.'], answer: 'Non, c\'est mon pied.', explain: 'Non, c\'est mon pied.' },
        { img: '👧', q: 'C\'est ta main ?', choices: ['Non, c\'est ma jambe.', 'Non, c\'est ma tête.', 'Oui, c\'est ma main.'], answer: 'Non, c\'est ma tête.', explain: 'Non, c\'est ma tête.' },
        { img: '✋', q: 'C\'est ta main ?', choices: ['Oui, c\'est ma main.', 'Non, c\'est mon pied.', 'Non, c\'est ma tête.'], answer: 'Oui, c\'est ma main.', explain: 'Oui, c\'est ma main.' },
        { img: '👦⚽👧', q: 'Écoute : « Ils jouent au judo. » Combien d\'enfants jouent ?', choices: ['un seul', 'plusieurs'], answer: 'plusieurs', explain: 'Ils jouent : plusieurs enfants.' },
        { img: '🥋', q: 'Écoute : « Elle joue au judo. » Combien d\'enfants jouent ?', choices: ['un seul', 'plusieurs'], answer: 'un seul', explain: 'Elle joue : une seule fille.' },
        { img: '🪑👧', q: 'Élyssa est assise. Où sont ses mains ?', choices: ['sur les genoux', 'en haut', 'en bas'], answer: 'sur les genoux', explain: 'Ses mains sont sur les genoux.' }
      ]
    },
    {
      type: 'paires', title: 'Trouve les paires',
      pairs: [['être assise', { img: '🪑' }], ['lever les bras', { img: '🙌' }], ['baisser les bras', { img: '🙇‍♀️' }]]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: '✋', text: 'Non, c\'est ___ main.', answers: ['ma'], choices: ['ma', 'mon', 'ta'] },
        { img: '🦶', text: 'C\'est ___ pied.', answers: ['mon'], choices: ['ma', 'mon', 'mes'] },
        { img: '🙌', text: 'Tu lèves ___ bras.', answers: ['tes'], choices: ['ses', 'mes', 'tes'] },
        { img: '🙋‍♀️', text: 'Je lève ___ bras.', answers: ['mes'], choices: ['tes', 'mes', 'ses'] },
        { img: '👧🙌', text: 'Élyssa lève ___ bras.', answers: ['ses'], choices: ['mes', 'ses', 'tes'] },
        { img: '👧⚽', text: 'Elle ___ au ballon.', answers: ['joue'], choices: ['joue', 'jouent'] },
        { img: '👦⚽👧', text: 'Ils ___ au ballon.', answers: ['jouent'], choices: ['joue', 'jouent'] }
      ]
    },
    {
      type: 'attrape', title: 'Attrape le bon mot !',
      items: [
        { img: '🙌', answer: 'en haut', choices: ['en bas', 'en haut', 'assise'], explain: 'Les bras sont en haut.' },
        { img: '🧍‍♀️', answer: 'en bas', choices: ['en haut', 'en bas', 'debout'], explain: 'Les bras sont en bas.' },
        { img: '👦⚽👧', answer: 'jouent', choices: ['joue', 'jouent', 'jeu'], explain: 'Ils jouent.' }
      ]
    },
    {
      type: 'ordre', title: 'Remets les mots dans l\'ordre',
      items: [
        { img: '🥋', words: ['joue', 'Elle', 'judo.', 'au'], answers: ['Elle joue au judo.'] },
        { img: '👦⚽👧', words: ['au ballon.', 'Ils', 'jouent'], answers: ['Ils jouent au ballon.'] },
        { img: '🙌', words: ['bras.', 'lève', 'mes', 'Je'], answers: ['Je lève mes bras.'] }
      ]
    }
  ]
};
