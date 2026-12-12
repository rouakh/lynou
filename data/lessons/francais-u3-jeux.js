// Français — Unité 3 : les jeux de Poupou (révision en s'amusant).
export default {
  id: 'francais-u3-jeux', trimester: 1, unit: 3, subject: 'francais', kind: 'generic',
  title: 'Les jeux de Poupou : mon corps',
  objectives: { fr: ['Réviser l\'unité 3 en jouant', 'Écouter et reconnaître les mots', 'Les parties du corps, la toilette, les verbes'] },
  intro: 'On joue ! Écoute bien Poupou : bulles, « Poupou dit », mots qui tombent…',
  activities: [
    { type: 'bulles', title: 'Éclate la bonne bulle : le corps', items: [
      { answer: 'la tête', choices: ['la tête', 'les pieds', 'le nez', 'les mains'] },
      { answer: 'les oreilles', choices: ['les yeux', 'les oreilles', 'la bouche', 'le cou'] },
      { answer: 'les genoux', choices: ['les genoux', 'les jambes', 'le ventre', 'les bras'] },
      { answer: 'les épaules', choices: ['les cheveux', 'les épaules', 'les joues', 'le nez'] },
      { answer: 'la bouche', choices: ['la bouche', 'les mains', 'la tête', 'les pieds'] }
    ] },
    { type: 'touche', title: 'Poupou dit… touche !', scene: 'corps', items: [
      { p: 'nez' }, { p: 'ventre' }, { p: 'genoux' }, { p: 'cheveux' }, { p: 'mains' }
    ] },
    { type: 'bulles', title: 'Éclate la bonne bulle : la toilette et les verbes', items: [
      { answer: 'le savon', choices: ['le peigne', 'le savon', 'la serviette', 'le miroir'] },
      { answer: 'la brosse à dents', choices: ['la brosse à dents', 'le dentifrice', 'le shampoing'] },
      { answer: 'sauter', choices: ['courir', 'sauter', 'danser', 'marcher'] },
      { answer: 'écouter', choices: ['sentir', 'voir', 'écouter', 'toucher'] }
    ] },
    { type: 'attrape', title: 'Attrape le bon mot !', items: [
      { img: '👃', answer: 'sentir', choices: ['sentir', 'parler', 'voir', 'écouter'], explain: 'J\'ai un nez pour sentir.' },
      { img: '💃', answer: 'danser', choices: ['courir', 'danser', 'sauter'], explain: 'Elle danse.' },
      { img: '🪮', answer: 'le peigne', choices: ['le savon', 'le peigne', 'le miroir'], explain: 'Le peigne.' }
    ] },
    { type: 'paires', title: 'Le jeu de mémoire', pairs: [['les yeux', { img: '👀' }], ['les mains', { img: '🙌' }], ['les pieds', { img: '🦶' }], ['l\'oreille', { img: '👂' }]] },
    { type: 'ecris', title: 'Écoute et écris le mot', keys: ['t', 'ê', 'e', 'n', 'z', 'b', 'r', 'a', 's', 'ou', 'eu', 'c', 'h', 'j'], items: [
      { w: 'tête', parts: ['t', 'ê', 't', 'e'] }, { w: 'nez', parts: ['n', 'e', 'z'] }, { w: 'bras', parts: ['b', 'r', 'a', 's'] }, { w: 'joue', parts: ['j', 'ou', 'e'] }
    ] }
  ]
};
