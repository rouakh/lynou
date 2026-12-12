// Français — Unité 3 : exercices « Mes amis » (cheveux, yeux, couleurs, grand / beau / joli).
import { FRIENDS as F, dot } from '../../js/kids.js';

const C = { rouge: '#D33A2C', rose: '#F49AC2', noir: '#222', marron: '#7A4A26', blond: '#EFCB63', brun: '#4A2E1A', roux: '#C8622A', vert: '#3E9B4F', bleu: '#2E7BD6' };
const kid = (k) => ({ img: F[k].svg, label: F[k].name });

export default {
  id: 'francais-u3-ex-amis',
  trimester: 1,
  unit: 3,
  subject: 'francais',
  kind: 'generic',
  title: 'Exercices : mes amis',
  objectives: { fr: ['Décrire un ami : les cheveux et les yeux', 'Les couleurs : roux, blond, brun, noir, marron…', 'Il est grand, elle est grande ; beau, belle ; joli, jolie'] },
  intro: 'Je décris mes amis : les cheveux et les yeux. Puis les couleurs : grand, beau, joli.',
  activities: [
    {
      type: 'cartes', title: 'Je découvre mes amis et les couleurs',
      items: [
        { t: 'Chloé', img: F.chloe.svg, say: 'Elle a les cheveux blonds et les yeux verts.' },
        { t: 'Élyssa', img: F.elyssa.svg, say: 'Elle a les cheveux longs et les yeux marron.' },
        { t: 'Hugo', img: F.hugo.svg, say: 'Il a les cheveux roux et les yeux marron.' },
        { t: 'Yanis', img: F.yanis.svg, say: 'Il a les cheveux noirs et les yeux verts.' },
        { t: 'Louis', img: F.louis.svg, say: 'Il a les cheveux blonds et les yeux bleus.' },
        { t: 'Manon', img: F.manon.svg, say: 'Elle a les cheveux roux et les yeux bleus.' },
        { t: 'rouge', img: dot(C.rouge) }, { t: 'rose', img: dot(C.rose) }, { t: 'noir', img: dot(C.noir) },
        { t: 'marron', img: dot(C.marron) }, { t: 'blond', img: dot(C.blond) }, { t: 'brun', img: dot(C.brun) }, { t: 'roux', img: dot(C.roux) },
        { t: 'Il est grand.', img: '🧍‍♂️' }, { t: 'Elle est grande.', img: '🧍‍♀️' },
        { t: 'Il est beau.', img: F.louis.svg }, { t: 'Elle est belle.', img: F.chloe.svg },
        { t: 'Il est joli.', img: F.yanis.svg }, { t: 'Elle est jolie.', img: F.manon.svg }
      ]
    },
    {
      type: 'qcm', title: 'Comment sont ses cheveux ?',
      items: [
        { img: F.hugo.svg, q: 'Comment sont ses cheveux ?', choices: ['roux', 'noirs', 'blonds'], answer: 'roux', explain: 'Hugo a les cheveux roux.' },
        { img: F.louis.svg, q: 'Comment sont ses cheveux ?', choices: ['blonds', 'roux', 'noirs'], answer: 'blonds', explain: 'Louis a les cheveux blonds.' },
        { img: F.yanis.svg, q: 'Comment sont ses cheveux ?', choices: ['noirs', 'blonds', 'roux'], answer: 'noirs', explain: 'Yanis a les cheveux noirs.' },
        { img: F.louis.svg, q: 'Comment sont ses yeux ?', choices: ['bleus', 'marron', 'verts'], answer: 'bleus', explain: 'Louis a les yeux bleus.' },
        { img: F.chloe.svg, q: 'Comment sont ses yeux ?', choices: ['verts', 'bleus', 'marron'], answer: 'verts', explain: 'Chloé a les yeux verts.' },
        { img: '🦜', q: 'De quelle couleur est Poupou ?', choices: ['rose', 'rouge', 'noir'], answer: 'rouge', explain: 'Poupou est rouge.' }
      ]
    },
    {
      type: 'qcm', title: 'Qui est-ce ?',
      items: [
        { q: 'Qui est-ce ? Elle a les cheveux blonds et les yeux verts.', choices: ['Chloé', 'Yanis', 'Louis'], answer: 'Chloé', explain: 'C\'est Chloé.' },
        { q: 'Qui est-ce ? Il a les cheveux roux et les yeux marron.', choices: ['Hugo', 'Louis', 'Manon'], answer: 'Hugo', explain: 'C\'est Hugo.' },
        { q: 'Qui est-ce ? Il a les cheveux blonds et les yeux bleus.', choices: ['Louis', 'Hugo', 'Élyssa'], answer: 'Louis', explain: 'C\'est Louis.' },
        { q: 'Poupou dit : touche le garçon qui a les cheveux roux et les yeux marron.', say: 'Touche le garçon qui a les cheveux roux et les yeux marron.', choices: [kid('hugo'), kid('manon'), kid('louis'), kid('chloe'), kid('elyssa'), kid('yanis')], answer: 'Hugo', explain: 'C\'est Hugo !' },
        { q: 'Poupou dit : touche la fille qui a les cheveux blonds.', say: 'Touche la fille qui a les cheveux blonds.', choices: [kid('chloe'), kid('manon'), kid('elyssa'), kid('louis'), kid('hugo'), kid('yanis')], answer: 'Chloé', explain: 'C\'est Chloé !' },
        { q: 'Poupou dit : touche le garçon qui a les cheveux noirs.', say: 'Touche le garçon qui a les cheveux noirs.', choices: [kid('yanis'), kid('hugo'), kid('louis'), kid('manon'), kid('chloe'), kid('elyssa')], answer: 'Yanis', explain: 'C\'est Yanis !' }
      ]
    },
    {
      type: 'paires', title: 'Trouve les paires',
      pairs: [['Yanis', { img: F.yanis.svg }], ['Manon', { img: F.manon.svg }], ['Chloé', { img: F.chloe.svg }]]
    },
    {
      type: 'attrape', title: 'Attrape la couleur !',
      items: [
        { img: dot(C.blond), answer: 'blond', choices: ['noir', 'blond', 'roux', 'brun'], explain: 'Blond.' },
        { img: dot(C.marron), answer: 'marron', choices: ['marron', 'noir', 'roux', 'rose'], explain: 'Marron.' },
        { img: dot(C.noir), answer: 'noir', choices: ['blond', 'roux', 'noir', 'brun'], explain: 'Noir.' },
        { img: dot(C.roux), answer: 'roux', choices: ['rouge', 'roux', 'brun', 'blond'], explain: 'Roux.' }
      ]
    },
    {
      type: 'trou', title: 'Glisse le bon mot',
      items: [
        { img: F.hugo.svg, text: 'Hugo a les cheveux ___ et les yeux ___.', answers: ['roux', 'marron'], choices: ['roux', 'marron', 'verts'] },
        { img: F.louis.svg, text: 'Louis a les cheveux ___.', answers: ['blonds'], choices: ['roux', 'blonds', 'noirs'] },
        { img: F.manon.svg, text: 'Manon est ___.', answers: ['jolie'], choices: ['beau', 'jolie', 'joli'] },
        { img: F.louis.svg, text: 'Louis est ___.', answers: ['beau'], choices: ['belle', 'beau', 'jolie'] },
        { img: '🧍‍♀️', text: 'Elle est ___.', answers: ['grande'], choices: ['grand', 'grande'] }
      ]
    }
  ]
};
