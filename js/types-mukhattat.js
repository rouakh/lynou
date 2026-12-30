// أحلّ المسألة بالمخطط: الشريط يمتلئ بعد كلّ خطوة.
// it: { img, text, prices: [[emoji, nom, prix]], have, sum, segs, steps }
// étape à choix : { q, choices, answer, why, done, show } ; étape à calcul : { q, n, why, why2, done, show }
// show: numéro d'un morceau, ou 'sum'. Trois erreurs sur un calcul : on donne la réponse et on continue.
import { esc, $, $$, eqs, sfx, sleep, keypad } from './ui.js';
import { say } from './characters.js';
import { shuffle, speechify } from './mult/logic.js';
import { barHTML, COLORS } from './bar.js';

export const MUKHATTAT = ['mukhattat', 'rasm', 'wadiya'];
const shake = (b) => { b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); };

export function mukhattatTypes(el) {
  const tell = (txt, m = 'happy', read) => say(el, eqs(txt), { m, speakText: speechify((read || txt).replace(/[؟?«»]/g, ''), 'ar') });
  function mukhattat(box, it, judge) {
    let i = 0, errors = 0;
    const segs = it.segs.map(x => ({ ...x })), o = { have: it.have, sum: it.sum, sumOn: false };
    box.innerHTML = `<div class="mstory"><span class="mpic" aria-hidden="true">${it.img}</span><p>${eqs(it.text)}</p><button class="btn blue small" id="hear">🔊 أَسْتَمِعُ</button></div>
      <div class="ptab">${it.prices.map(([e, t, p]) => `<span><i aria-hidden="true">${e}</i><small>${esc(t)}</small><b>${esc(String(p))}</b></span>`).join('')}</div>
      <div id="mbar"></div><div id="mq" class="stack"></div><ul class="mdone" id="md"></ul>`;
    $('#hear', box).onclick = () => tell(it.text);
    const draw = () => { const s = it.steps[i]; segs.forEach((x, k) => { x.cur = !!s && s.show === k; }); $('#mbar', box).innerHTML = barHTML(segs, o); };
    const pass = async (s) => {
      if (s.show === 'sum') o.sumOn = true; else if (s.show != null) segs[s.show].on = true;
      $('#md', box).insertAdjacentHTML('beforeend', `<li>✔ ${eqs(s.done)}</li>`);
      i++; draw();
      if (i >= it.steps.length) { $('#mq', box).innerHTML = ''; return judge(errors < 3, it.explain); }
      await sleep(900); if (box.isConnected) step();
    };
    const step = () => {
      const s = it.steps[i], q = $('#mq', box); let done = false, bad = 0;
      draw();
      if (i) tell(s.q); else tell('اقْرَئِي الْمَسْأَلَةَ، ثُمَّ نَمْلَأُ الْمُخَطَّطَ مَعًا.', 'happy', it.text + ' ' + s.q);
      if (s.n != null) {
        q.innerHTML = `<p class="qtext">${eqs(s.q)}</p><p class="mhint" id="mh" hidden></p><div id="kp" class="kpw"></div>`;
        const kp = keypad($('#kp', box), { max: 5, onSubmit: async (v) => {
          if (done) return;
          if (v !== s.n) {
            errors++; bad++; sfx('ko'); shake($('.display', box));
            const h = bad > 1 && s.why2 ? s.why2 : s.why;
            $('#mh', box).hidden = false; $('#mh', box).innerHTML = '💡 ' + eqs(h); tell(h, 'think');
            if (bad < 3) return;
          } else sfx('ok');
          done = true; kp.set(s.n); $('.display', box).classList.add(v === s.n ? 'good' : 'bad');
          $$('.pad button', box).forEach(b => { b.disabled = true; });
          if (v !== s.n) await sleep(2200); else tell(s.done, 'cheer');
          if (box.isConnected) pass(s);
        } });
        return;
      }
      const opts = shuffle(s.choices);
      q.innerHTML = `<p class="qtext">${eqs(s.q)}</p><div class="choices ${opts.some(x => x.length > 14) ? 'txt one' : 'txt'}">${opts.map((x, k) => `<button class="choice" data-k="${k}">${eqs(x)}</button>`).join('')}</div>`;
      $('.choices', q).onclick = (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== s.answer) { errors++; b.disabled = true; shake(b); sfx('ko'); tell(s.why, 'think'); return; }
        done = true; b.classList.add('ok'); sfx('ok'); tell(s.done, 'cheer'); pass(s);
      };
    };
    step();
  }

  // ---------- أرسم المخطط بنفسي: كلّ بطاقة إلى « الكلّ » أو « الأجزاء »، ثمّ العمليّة، ثمّ الحساب ----------
  // it: { img, text, whole: { t, v }, parts: [{ t, v }], ops: [bonne, …], n, done, why } ; v: null = « ؟ »
  function rasm(box, it, judge) {
    let errors = 0, sel = null, ready = false;
    const cards = shuffle([{ ...it.whole, z: 'w' }, ...it.parts.map(x => ({ ...x, z: 'p' }))]);
    const val = (x) => `<b>${x.v == null ? '؟' : x.v}</b>`;
    box.innerHTML = `<div class="mstory"><span class="mpic" aria-hidden="true">${it.img}</span><p>${eqs(it.text)}</p><button class="btn blue small" id="hear">🔊 أَسْتَمِعُ</button></div>
      <div class="rz"><button class="rzone w" data-z="w"><small>الْكُلُّ</small></button><div class="rzone p" data-z="p" role="button" tabindex="0"><small>الْأَجْزَاءُ</small><span class="rparts"></span></div></div>
      <div id="mq" class="stack"><p class="qtext" id="rq">الْمِسِي بِطَاقَةً، ثُمَّ مَكَانَهَا فِي الْمُخَطَّطِ.</p><div class="rcards">${cards.map((x, k) => `<button class="rcard" data-k="${k}"><small>${esc(x.t)}</small>${val(x)}</button>`).join('')}</div></div>`;
    tell('اقْرَئِي الْمَسْأَلَةَ، وَفَكِّرِي: مَا هُوَ الْكُلُّ؟ وَمَا هِيَ الْأَجْزَاءُ؟', 'happy', it.text);
    $('#hear', box).onclick = () => tell(it.text);
    let left = cards.length, np = 0;
    const put = (c, z) => {
      const x = cards[+c.dataset.k]; if (!c.isConnected || ready) return;
      if (x.z !== z) {
        errors++; sfx('ko'); shake(c);
        tell(x.z === 'w' ? `فَكِّرِي: «${x.t}» يَجْمَعُ كُلَّ شَيْءٍ. أَيْنَ مَكَانُهُ؟` : `فَكِّرِي: هَلْ «${x.t}» هُوَ كُلُّ شَيْءٍ، أَمْ جُزْءٌ مِنْهُ؟`, 'think'); return;
      }
      sfx('ok'); c.remove(); sel = null; left--;
      const cls = `rin${x.v == null ? ' unk' : ''}`;
      if (z === 'w') $('.rzone.w', box).innerHTML = `<span class="${cls}" style="--c:#FFF1B8"><small>${esc(x.t)}</small>${val(x)}</span>`;
      else { $('.rparts', box).insertAdjacentHTML('beforeend', `<span class="${cls}" style="--c:${COLORS[np++ % 5]}"><small>${esc(x.t)}</small>${val(x)}</span>`); }
      if (!left) { ready = true; op(); }
    };
    box.querySelector('.rcards').addEventListener('click', (e) => { const c = e.target.closest('.rcard'); if (!c) return; if (sel) sel.classList.remove('sel'); sel = c; c.classList.add('sel'); sfx('tap'); });
    $$('.rzone', box).forEach(z => { z.addEventListener('click', () => { if (sel) put(sel, z.dataset.z); }); });
    const op = () => {
      const opts = shuffle(it.ops), q = $('#mq', box); let done = false;
      q.innerHTML = `<p class="qtext">🎉 رَسَمْتِ الْمُخَطَّطَ! كَيْفَ نَجِدُ «؟»</p><div class="choices ${opts.some(x => x.length > 11) ? 'txt one' : 'txt'}">${opts.map((x, k) => `<button class="choice" data-k="${k}">${eqs(x)}</button>`).join('')}</div>`;
      tell('رَسَمْتِ الْمُخَطَّطَ! اُنْظُرِي إِلَيْهِ: كَيْفَ نَجِدُ الْعَدَدَ الْمَجْهُولَ؟', 'cheer');
      $('.choices', q).onclick = async (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== it.ops[0]) { errors++; b.disabled = true; shake(b); sfx('ko'); tell(it.why, 'think'); return; }
        done = true; b.classList.add('ok'); sfx('ok'); await sleep(600); if (box.isConnected) calc(q);
      };
    };
    const calc = (q) => {
      let done = false, bad = 0;
      q.innerHTML = `<p class="qtext">${eqs(it.ops[0])} = ؟</p><p class="mhint" id="mh" hidden></p><div id="kp" class="kpw"></div>`;
      tell('أَحْسُبُ الْآنَ.');
      const kp = keypad($('#kp', box), { max: 5, onSubmit: async (v) => {
        if (done) return;
        const ok = v === it.n;
        if (!ok) { errors++; bad++; sfx('ko'); shake($('.display', box)); $('#mh', box).hidden = false; $('#mh', box).innerHTML = bad > 1 ? '💡 ' + eqs(it.done) : '💡 أَعِيدِي الْحِسَابَ عَلَى وَرَقَةٍ.'; tell(bad > 1 ? it.done : 'أَعِيدِي الْحِسَابَ عَلَى وَرَقَةٍ.', 'think'); if (bad < 3) return; }
        done = true; kp.set(it.n); $('.display', box).classList.add(ok ? 'good' : 'bad');
        $$('.pad button', box).forEach(b => { b.disabled = true; });
        const u = $('.rin.unk', box); u.classList.remove('unk'); $('b', u).textContent = it.n;
        judge(errors < 2, it.done);
      } });
    };
  }

  // ---------- الوضعيّات: مخططان يمتلئان خطوة خطوة ----------
  // it: { img, text, bars: [{ t, v, on, parts: [{ t, v, on }] }], steps, tip }
  // étape : { q, ops: [bonne, …], n, show: ['0.w', '1.0'], hint } ou { q, choices: [bonne, …], done, hint }
  function wadiya(box, it, judge) {
    let i = 0, errors = 0;
    const bars = it.bars.map(b => ({ ...b, parts: b.parts.map(x => ({ ...x })) }));
    const at = (k) => { const [b, x] = k.split('.'); return x === 'w' ? bars[b] : bars[b].parts[x]; };
    box.innerHTML = `<div class="mstory"><span class="mpic" aria-hidden="true">${it.img}</span><p>${eqs(it.text)}</p><button class="btn blue small" id="hear">🔊 أَسْتَمِعُ</button></div>
      <div id="wbs" class="stack"></div><ul class="mdone" id="md"></ul><div id="mq" class="stack"></div>`;
    $('#hear', box).onclick = () => tell(it.text);
    const draw = (cur = []) => {
      $('#wbs', box).innerHTML = bars.map((b, j) => `<div class="wb"><div class="bw"><span class="bl">${esc(b.t)}: <b class="${cur.includes(j + '.w') ? 'wcur' : ''}">${b.on ? b.v : '؟'}</b></span><i class="br up"></i></div>
        <div class="bbar">${b.parts.map((x, k) => `<span class="bs${x.on ? ' on' : ''}${cur.includes(j + '.' + k) ? ' cur' : ''}" style="flex:${Math.max(0.2, x.v / b.v).toFixed(2)} 1 0;--c:${COLORS[k % 5]}"><small>${esc(x.t)}</small><b>${x.on ? x.v : '؟'}</b></span>`).join('')}</div></div>`).join('');
    };
    const pass = async (s, done) => {
      (s.show || []).forEach(k => { at(k).on = true; });
      $('#md', box).insertAdjacentHTML('beforeend', `<li>✔ ${eqs(done)}</li>`);
      i++; draw();
      if (i >= it.steps.length) { $('#mq', box).innerHTML = ''; return judge(errors < 3, it.tip); }
      await sleep(900); if (box.isConnected) step();
    };
    const choose = (s, list, then) => {
      const q = $('#mq', box), opts = shuffle(list); let done = false;
      q.innerHTML = `<p class="wnum">الْخُطْوَةُ ${i + 1} مِنْ ${it.steps.length}</p><p class="qtext">${eqs(s.q)}</p><div class="choices ${opts.some(x => x.length > 13) ? 'txt one' : 'txt'}">${opts.map((x, k) => `<button class="choice" data-k="${k}">${eqs(x)}</button>`).join('')}</div>`;
      $('.choices', q).onclick = async (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== list[0]) { errors++; b.disabled = true; shake(b); sfx('ko'); tell(s.hint, 'think'); return; }
        done = true; b.classList.add('ok'); sfx('ok'); await sleep(500); if (box.isConnected) then();
      };
    };
    const calc = (s) => {
      const q = $('#mq', box), eq = `${s.ops[0]} = ${s.n}`; let done = false, bad = 0;
      q.innerHTML = `<p class="wnum">${esc(s.q)}</p><p class="qtext">${eqs(s.ops[0])} = ؟</p><p class="mhint" id="mh" hidden></p><div id="kp" class="kpw"></div>`;
      const kp = keypad($('#kp', box), { max: 5, onSubmit: async (v) => {
        if (done) return;
        const ok = v === s.n;
        if (!ok) { errors++; bad++; sfx('ko'); shake($('.display', box)); const h = bad > 1 ? eq : 'أَعِيدِي الْحِسَابَ عَلَى وَرَقَةٍ.'; $('#mh', box).hidden = false; $('#mh', box).innerHTML = '💡 ' + eqs(h); tell(h, 'think'); if (bad < 3) return; } else sfx('ok');
        done = true; kp.set(s.n); $('.display', box).classList.add(ok ? 'good' : 'bad');
        $$('.pad button', box).forEach(b => { b.disabled = true; });
        pass(s, `${s.q.replace(/^كَمْ? /, '').replace(/^كَمِ /, '').replace('؟', '')}: ${eq}`);
      } });
    };
    const step = () => {
      const s = it.steps[i]; draw(s.show);
      if (i) tell(s.q); else tell('اقْرَئِي، وَانْظُرِي إِلَى الْمُخَطَّطِ، ثُمَّ فَكِّرِي خُطْوَةً خُطْوَةً.', 'happy', it.text);
      if (s.ops) choose(s, s.ops, () => calc(s)); else choose(s, s.choices, () => pass(s, s.done));
    };
    step();
  }

  return { mukhattat, rasm, wadiya };
}
