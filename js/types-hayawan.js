// ألعاب الحيوانات: احضني البيضة (أيّام الحضن)، عائلة الحيوان (الذكر والأنثى والصغير).
// Chaque type : (box, it, judge) ; judge(ok, explication, html, texte lu).
import { esc, $, $$, sfx, sleep } from './ui.js';
import { say } from './characters.js';
import { shuffle } from './mult/logic.js';
import { animal } from './animals.js';

export const HAYAWAN = ['hadhn', 'usra'];
const face = (x) => x.startsWith('<svg') ? x : esc(x);
const shake = (b) => { b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); };
// 15 → « 15 يَوْمًا », 6 → « 6 أَيَّامٍ », 1 → « يَوْمٌ وَاحِدٌ »
export const days = (n) => n === 0 ? '0 يَوْمٍ' : n === 1 ? 'يَوْمٌ وَاحِدٌ' : n === 2 ? 'يَوْمَانِ' : n <= 10 ? `${n} أَيَّامٍ` : `${n} يَوْمًا`;

export function hayawanTypes(el) {
  const tell = (txt, m = 'happy') => say(el, esc(txt), { m, speakText: txt.replace(/[«»]/g, '') });

  // ---------- احضني البيضة. it: { bird, name, days, chick, explain } ----------
  function hadhn(box, it, judge) {
    let n = 0, errors = 0, done = false;
    box.innerHTML = `<p class="qtext">أَحْضُنُ بَيْضَةَ ${esc(it.gen)}: كَمْ يَوْمًا؟</p>
      <div class="hatch" id="ht"><span class="hsun" aria-hidden="true">☀️</span><span class="hmum">${animal(it.bird)}</span><span class="hegg">${animal('egg')}</span><span class="hchick">${animal('chick')}</span></div>
      <p class="hcount" aria-live="polite">🗓️ <b id="hn">${days(0)}</b></p>
      <div class="hweek" id="hw">${Array.from({ length: 28 }, () => '<i></i>').join('')}</div>
      <div class="hbtns"><button class="btn ghost" data-d="-1">− 1</button><button class="btn blue" data-d="1">+ 1</button><button class="btn blue" data-d="5">+ 5</button></div>
      <button class="btn green wide" id="hgo">🐣 تَفْقِسُ الْآنَ!</button>`;
    tell(`${it.name} تَحْضُنُ بَيْضَتَهَا. أَضِيفِي الْأَيَّامَ، ثُمَّ الْمِسِي: تَفْقِسُ الْآنَ!`);
    const sync = () => {
      $('#hn', box).textContent = days(n);
      $$('#hw i', box).forEach((x, k) => x.classList.toggle('on', k < n));
      $('#ht', box).classList.toggle('odd', n % 2 === 1);
    };
    $('.hbtns', box).onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b || done) return; n = Math.max(0, Math.min(28, n + +b.dataset.d)); sfx('tap'); sync(); };
    $('#hgo', box).onclick = async () => {
      if (done || !n) return;
      if (n !== it.days && !errors) { // un seul essai de plus, avec un indice
        errors++; sfx('ko'); shake($('#ht', box));
        tell(n < it.days ? 'مَازَالَ الْفَرْخُ صَغِيرًا جِدًّا دَاخِلَ الْبَيْضَةِ. زِيدِي الْأَيَّامَ!' : 'هَذِهِ أَيَّامٌ كَثِيرَةٌ! أَنْقِصِي قَلِيلًا.', 'think');
        return;
      }
      done = true;
      const ok = n === it.days && !errors;
      n = it.days; sync();
      $$('button', box).forEach(b => { b.disabled = true; });
      $('#ht', box).classList.add('open');
      await sleep(900);
      if (box.isConnected) judge(ok, it.explain);
    };
    sync();
  }

  // ---------- عائلة الحيوان. it: { fam, m, f, y, img, imgs?: [♂, ♀, صغير], extra?, explain } ----------
  function usra(box, it, judge) {
    const want = [it.m, it.f, it.y], role = ['الذَّكَرُ', 'الْأُنْثَى', 'الصَّغِيرُ'], ask = ['مَا اسْمُ الذَّكَرِ؟', 'مَا اسْمُ الْأُنْثَى؟', 'مَا اسْمُ الصَّغِيرِ؟'];
    const names = shuffle([...want, ...(it.extra || [])]);
    let i = 0, errors = 0;
    box.innerHTML = `<p class="qtext">${esc(it.fam)}</p>
      <div class="fam">${role.map((r, k) => `<div class="fm" data-r="${k}"><span class="fpic${k === 2 ? ' baby' : ''}" aria-hidden="true">${face(it.imgs ? it.imgs[k] : it.img)}</span><small>${r}</small><b>؟</b></div>`).join('')}</div>
      <p class="muted center" id="fq"></p><div class="fnames">${names.map((w, k) => `<button class="choice" data-k="${k}">${esc(w)}</button>`).join('')}</div>`;
    const slots = $$('.fm', box);
    const step = () => { slots.forEach((s, k) => s.classList.toggle('cur', k === i)); $('#fq', box).textContent = ask[i]; tell(ask[i]); };
    let lock = false;
    $('.fnames', box).onclick = async (e) => {
      const b = e.target.closest('.choice'); if (!b || b.disabled || lock || i > 2) return;
      if (names[+b.dataset.k] !== want[i]) { errors++; sfx('ko'); shake(b); tell(`لَيْسَ «${names[+b.dataset.k]}». ${ask[i]}`, 'think'); return; }
      lock = true; sfx('ok'); b.disabled = true; b.classList.add('used');
      $('b', slots[i]).textContent = want[i]; slots[i].classList.remove('cur'); slots[i].classList.add('good');
      i++;
      if (i > 2) { $('.fnames', box).remove(); $('#fq', box).textContent = '💛 اجْتَمَعَتِ الْأُسْرَةُ!'; return judge(errors === 0, it.explain); }
      tell(want[i - 1], 'cheer'); await sleep(800); lock = false; if (box.isConnected) step();
    };
    step();
  }
  return { hadhn, usra };
}
