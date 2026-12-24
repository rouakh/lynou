// ألعاب اللغة: مغناطيس الواو، البالونات، مرسم الأفعال، المشهد الذي يتغيّر.
// Chaque type : (box, it, judge) ; judge(ok, explication, html, texte lu).
import { esc, $, $$, sfx, sleep } from './ui.js';
import { say } from './characters.js';
import { shuffle } from './mult/logic.js';
import { t } from './i18n.js';

export const LUGHA = ['hamza', 'balalin', 'marsam', 'mashhad'];
const shake = (b) => { b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); };

// اللوحة: ستّة أجزاء رماديّة تتلوّن واحدا بعد الآخر.
const SKY = { day: ['#8FD3FF', '#FFD34E', '#7CCB5B'], sunset: ['#FFB58A', '#FF7A59', '#8DBB5A'], night: ['#3B4A8C', '#FFF3B8', '#3F8F6B'] };
function paintingSVG(mood) {
  const [sky, sun, grass] = SKY[mood] || SKY.day;
  const flower = (x, y, c) => `<path d="M${x} ${y}v22" stroke="#3B8F3E" stroke-width="4"/>${[0, 72, 144, 216, 288].map(r => `<circle cx="${x}" cy="${y - 7}" r="6" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="5" fill="#FFD34E"/>`;
  return `<svg viewBox="0 0 320 190" class="paint" role="img" aria-label="اللَّوْحَةُ">
    <g class="pp"><rect width="320" height="190" fill="${sky}"/><path d="M0 138Q80 112 160 134T320 128V190H0Z" fill="${grass}"/></g>
    <g class="pp"><circle cx="52" cy="42" r="22" fill="${sun}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M52 10v-8" stroke="${sun}" stroke-width="5" stroke-linecap="round" transform="rotate(${r} 52 42)"/>`).join('')}</g>
    <g class="pp"><rect x="124" y="82" width="76" height="60" rx="4" fill="#FFF1D6"/><path d="M114 86L162 46l48 40Z" fill="#E94B5F"/><rect x="152" y="108" width="20" height="34" rx="3" fill="#8A5A33"/><rect x="132" y="96" width="15" height="15" fill="#8FD3FF"/><rect x="178" y="96" width="15" height="15" fill="#8FD3FF"/></g>
    <g class="pp"><rect x="258" y="94" width="14" height="52" rx="4" fill="#8A5A33"/><circle cx="265" cy="72" r="32" fill="#2F9E54"/><circle cx="244" cy="86" r="18" fill="#2F9E54"/><circle cx="288" cy="86" r="18" fill="#2F9E54"/><circle cx="256" cy="66" r="5" fill="#E94B5F"/><circle cx="276" cy="82" r="5" fill="#E94B5F"/><circle cx="246" cy="90" r="5" fill="#E94B5F"/></g>
    <g class="pp">${flower(34, 146, '#FF7AA8')}${flower(68, 154, '#FFFFFF')}${flower(98, 146, '#A48BFF')}${flower(222, 156, '#FF8A3D')}</g>
    <g class="pp"><path d="M96 44Q82 24 78 42T96 50Q110 24 114 42T96 50" fill="#7B5CE0"/><path d="M96 38v18" stroke="#1E2A44" stroke-width="3" stroke-linecap="round"/><path d="M202 26q8-9 14 0q8-9 14 0" fill="none" stroke="#1E2A44" stroke-width="3" stroke-linecap="round"/></g>
  </svg>`;
}

export function lughaTypes(el) {
  const tell = (txt, m = 'happy', read) => say(el, esc(txt), { m, speakText: (read || txt).replace(/[«»]/g, '') });

  // ---------- مغناطيس الواو. it: { w, rest, h, wasl?, img? } ----------
  function hamza(box, it, judge) {
    let errors = 0;
    const joined = 'وَ' + (it.wasl ? it.wj || 'ا' + it.rest : it.w);
    box.innerHTML = `${it.img ? `<span class="pic" aria-hidden="true">${esc(it.img)}</span>` : ''}
      <div class="hzline"><span class="hzw"><i id="hat">؟</i>${esc(it.rest)}</span><button class="hzwa" id="wa" aria-label="الْوَاوُ">وَ</button></div>
      <p class="qtext" id="hq">الْمِسِي الْوَاوَ لِتَلْتَصِقَ بِالْكَلِمَةِ 🧲</p><div id="hz" class="stack"></div>`;
    tell('الْمِسِي الْوَاوَ، ثُمَّ اسْتَمِعِي جَيِّدًا.');
    const hear = () => tell('اسْتَمِعِي وَكَرِّرِي مَعِي.', 'happy', joined);
    const end = () => {
      $('#hat', box).textContent = it.h; $('.hzw', box).classList.add('good');
      judge(errors === 0, it.wasl ? `«${it.w}»: سَقَطَتِ الْهَمْزَةُ بَعْدَ الْوَاوِ، فَهِيَ هَمْزَةُ وَصْلٍ (ا).` : `«${it.w}»: بَقِيَتِ الْهَمْزَةُ بَعْدَ الْوَاوِ، فَهِيَ هَمْزَةُ قَطْعٍ (${it.h}).`);
    };
    const ask = (q, opts, right, why, then) => {
      $('#hq', box).textContent = q;
      $('#hz', box).innerHTML = `<div class="choices ${opts.length > 2 ? 'three' : ''} txt">${opts.map((o, k) => `<button class="choice" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
      let done = false;
      $('#hz .choices', box).onclick = async (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== right) { errors++; b.disabled = true; shake(b); sfx('ko'); tell(why, 'think'); return; }
        done = true; b.classList.add('ok'); sfx('ok'); $$('#hz .choice', box).forEach(x => { x.disabled = true; });
        await sleep(450); if (box.isConnected) then();
      };
    };
    $('#wa', box).onclick = () => {
      if (box.dataset.stuck) return hear();
      box.dataset.stuck = '1'; $('.hzline', box).classList.add('stuck'); sfx('tap'); hear();
      const yes = '👂 نَعَمْ، أَسْمَعُهَا', no = '🤫 لَا، سَقَطَتْ';
      ask('هَلْ تَسْمَعِينَ الْهَمْزَةَ بَعْدَ الْوَاوِ؟', [yes, no], it.wasl ? no : yes, 'قُولِيهَا بِصَوْتٍ عَالٍ، وَالْمِسِي الْوَاوَ لِتَسْمَعِيهَا مِنْ جَدِيدٍ.',
        () => it.wasl ? end() : ask('أَيُّ هَمْزَةٍ أَكْتُبُ؟', ['أَ', 'أُ', 'إِ'], it.h, 'الْفَتْحَةُ وَالضَّمَّةُ فَوْقَ الْأَلِفِ، وَالْكَسْرَةُ تَحْتَهَا.', end));
    };
  }

  // ---------- البالونات. it: { q, good: [...], bad: [...], explain } ----------
  function balalin(box, it, judge) {
    const C = ['#E94B5F', '#2E6BE6', '#22A45D', '#7B5CE0', '#C75A12', '#0F7F7F'];
    const all = shuffle([...it.good.map(w => ({ w, ok: true })), ...it.bad.map(w => ({ w }))]);
    let left = it.good.length, errors = 0;
    box.innerHTML = `<p class="qtext">${esc(it.q)}</p><p class="center bcount">🎈 <b id="bl">${left}</b></p>
      <div class="balloons">${all.map((x, k) => `<button class="bal" data-k="${k}" style="--c:${C[k % 6]};--d:${(k % 4) * -0.7}s"><span>${esc(x.w)}</span></button>`).join('')}</div>`;
    tell(it.q);
    $('.balloons', box).onclick = (e) => {
      const b = e.target.closest('.bal'); if (!b || b.disabled || !left) return;
      const x = all[+b.dataset.k];
      if (!x.ok) { errors++; sfx('ko'); shake(b); tell(it.hint || it.explain, 'think'); return; }
      b.disabled = true; b.classList.add('pop'); sfx('ok'); left--; $('#bl', box).textContent = left;
      if (left) return tell(x.w, 'cheer');
      $$('.bal', box).forEach(y => { y.disabled = true; });
      judge(errors < 2, it.explain);
    };
  }

  // ---------- مرسم الأفعال. it: { verb, mood, steps: [[الضمير، الصيغة، النهاية، جذع]], ends } ----------
  function marsam(box, it, judge) {
    const POT = { 'تُ': '#E94B5F', 'نَا': '#2E6BE6', 'تَ': '#22845A', 'تِ': '#7B5CE0', 'تْ': '#C2417F', 'تُمْ': '#0F7F7F', 'تُنَّ': '#8A5A33', 'وا': '#C75A12', 'نَ': '#4B5563', '✋': '#1E2A44' };
    let i = 0, errors = 0;
    box.innerHTML = `${paintingSVG(it.mood)}<div class="mrow"><span class="mpron" id="mp"></span><span class="mform" id="mf"></span></div>
      <p class="qtext" id="mh">أَيُّ لَوْنٍ يُكْمِلُ الْفِعْلَ «${esc(it.verb)}»؟</p>
      <div class="pots" style="--n:${it.ends.length % 4 ? 3 : 4}">${it.ends.map(x => `<button class="pot" data-e="${x}" style="--c:${POT[x]}">${x === '✋' ? 'لَا أَزِيدُ شَيْئًا' : x}</button>`).join('')}</div>`;
    const parts = $$('.pp', box);
    const step = () => { $('#mp', box).textContent = it.steps[i][0]; $('#mf', box).innerHTML = `${esc(it.stem)}<i>؟</i>`; tell(`${it.steps[i][0]}… أَكْمِلِي الْفِعْلَ.`); };
    let lock = false;
    $('.pots', box).onclick = async (e) => {
      const b = e.target.closest('.pot'); if (!b || lock || i >= it.steps.length) return;
      const [p, form, end] = it.steps[i];
      if (b.dataset.e !== end) { errors++; sfx('ko'); shake(b); tell(`هَلْ نَقُولُ هَكَذَا مَعَ «${p}»؟ جَرِّبِي لَوْنًا آخَرَ.`, 'think'); return; }
      lock = true; sfx('ok');
      $('#mf', box).innerHTML = `<b style="color:${POT[end]}">${esc(form)}</b>`;
      // توزيع الأجزاء الستّة على عدد الخطوات
      const upto = Math.round((i + 1) * parts.length / it.steps.length);
      parts.slice(0, upto).forEach(x => x.classList.add('on'));
      i++;
      if (i >= it.steps.length) { $('.pots', box).remove(); $('#mh', box).textContent = '🖼️ اكْتَمَلَتِ اللَّوْحَةُ!'; return judge(errors < 2, it.steps.map(s => `${s[0].replace(/ .*/, '')} ${s[1]}`).join('، ') + '.'); }
      tell(`${p} ${form}`, 'cheer');
      await sleep(1300); lock = false; if (box.isConnected) step();
    };
    step();
  }

  // ---------- المشهد: كلّ جملة صحيحة تغيّر المكان وتدخل في النصّ ----------
  // it: { sky, ground, intro, things: [[emoji, x%, y%, taille, visible]], steps: [{ q, choices, answer, why, show, hide }] }
  function mashhad(box, it, judge) {
    let i = 0, errors = 0; const story = [];
    box.innerHTML = `<div class="mscene" style="--sky:${it.sky};--gr:${it.ground}">${it.things.map(([e, x, y, s, on]) => `<span class="th ${on ? 'on' : ''}" style="left:${x}%;top:${y}%;font-size:${s}px" aria-hidden="true">${esc(e)}</span>`).join('')}</div>
      <p class="mytext" id="mt"></p><div id="mq" class="stack"></div>`;
    const th = $$('.th', box);
    const step = () => {
      const s = it.steps[i], opts = shuffle(s.choices);
      $('#mq', box).innerHTML = `<p class="qtext">${esc(s.q)}</p><div class="choices txt one">${opts.map((o, k) => `<button class="choice" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
      tell(i ? s.q : `${it.intro} ${s.q}`);
      let done = false;
      $('#mq .choices', box).onclick = async (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== s.answer) { errors++; b.disabled = true; shake(b); sfx('ko'); tell(s.why, 'think'); return; }
        done = true; b.classList.add('ok'); sfx('ok');
        (s.hide || []).forEach(k => th[k].classList.remove('on')); (s.show || []).forEach(k => th[k].classList.add('on'));
        if (s.mood) { const sc = $('.mscene', box).style; sc.setProperty('--sky', s.mood[0]); sc.setProperty('--gr', s.mood[1]); }
        story.push(s.answer); $('#mt', box).textContent = story.join(' ');
        i++;
        if (i < it.steps.length) { await sleep(1100); if (box.isConnected) step(); return; }
        $('#mq', box).innerHTML = ''; judge(errors < 2, it.explain || 'هَذَا نَصُّكِ! اقْرَئِيهِ بِصَوْتٍ وَاضِحٍ.', '', story.join(' '));
      };
    };
    step();
  }

  return { hamza, balalin, marsam, mashhad };
}
