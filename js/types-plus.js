// أنواع تمارين إضافية لمحرّك الدروس: وضعية مشكل، سودوكو، جدول المنازل، الأصابع، آلة التصريف.
// Chaque type : (box, it, judge, src) ; judge(ok, explication, html, texte lu).
import { L, t } from './i18n.js';
import { esc, $, $$, eqs, sfx, sleep } from './ui.js';
import { say } from './characters.js';
import { shuffle, speechify } from './mult/logic.js';

export const PLUS = ['mushkil', 'sudoku', 'manazil', 'asabi', 'tasrif'];

const shake = (b) => { b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); };

export function plusTypes(el) {
  const tell = (txt, m = 'happy', read) => say(el, eqs(txt), { m, speakText: speechify((read || txt).replace(/[؟?]/g, ''), 'ar') });

  // ---------- وضعية مشكل: القصّة تبقى ظاهرة ونتقدّم خطوة خطوة ----------
  function mushkil(box, it, judge) {
    let i = 0, errors = 0;
    box.innerHTML = `<div class="mstory"><span class="mpic" aria-hidden="true">${esc(it.img)}</span><p>${eqs(it.text)}</p>
        <button class="btn blue small" id="hear">🔊 ${esc(t('stListen'))}</button></div>
      <ol class="msteps">${it.steps.map(() => '<li></li>').join('')}</ol><div id="mq" class="stack"></div>`;
    $('#hear', box).onclick = () => tell(it.text);
    const step = (first) => {
      const s = it.steps[i], opts = shuffle(s.choices.map(String));
      $$('.msteps li', box).forEach((li, k) => li.classList.toggle('cur', k === i));
      $('#mq', box).innerHTML = `<p class="qtext">${eqs(s.q)}</p><div class="choices ${opts.some(o => o.length > 9) ? 'txt one' : ''}">${opts.map((o, k) => `<button class="choice" data-k="${k}">${eqs(o)}</button>`).join('')}</div>`;
      if (first) tell('اقْرَئِي الْوَضْعِيَّةَ، ثُمَّ أَجِيبِي خُطْوَةً خُطْوَةً.', 'happy', it.text); else tell(s.q);
      let done = false;
      $('#mq .choices', box).onclick = async (e) => {
        const b = e.target.closest('.choice'); if (!b || done || b.disabled) return;
        if (opts[+b.dataset.k] !== String(s.answer)) {
          errors++; b.disabled = true; shake(b); sfx('ko');
          tell(s.why || 'أَعِيدِي قِرَاءَةَ الْوَضْعِيَّةِ وَفَكِّرِي.', 'think'); return;
        }
        done = true; b.classList.add('ok');
        const li = $$('.msteps li', box)[i];
        li.classList.remove('cur'); li.classList.add('ok'); li.innerHTML = eqs(s.done);
        i++;
        if (i < it.steps.length) { sfx('ok'); await sleep(800); if (box.isConnected) step(false); }
        else { $$('button', $('#mq', box)).forEach(x => { x.disabled = true; }); judge(errors < 2, it.explain); }
      };
    };
    step(true);
  }

  // ---------- سودوكو 4 × 4 بالصور ----------
  function sudoku(box, it, judge) {
    const sym = it.sym, sol = it.sol.replace(/\s/g, ''), given = it.grid.replace(/\s/g, '');
    const val = [...given].map(c => (c === '.' ? null : c));
    let cur = val.indexOf(null), errors = 0;
    const face = (c) => (c == null ? '' : esc(sym[+c - 1]));
    box.innerHTML = `<div class="sdk">${val.map((c, k) => `<button data-k="${k}" class="${c ? 'given' : ''}" ${c ? 'disabled' : ''} aria-label="${k + 1}">${face(c)}</button>`).join('')}</div>
      <div class="sdkp">${sym.map((s, k) => `<button data-v="${k + 1}">${esc(s)}</button>`).join('')}</div>`;
    const cells = $$('.sdk button', box);
    const mark = () => cells.forEach((c, k) => c.classList.toggle('cur', k === cur));
    tell(it.q || 'فِي كُلِّ سَطْرٍ، وَفِي كُلِّ عَمُودٍ، وَفِي كُلِّ مُرَبَّعٍ: كُلُّ صُورَةٍ مَرَّةً وَاحِدَةً. الْمِسِي خَانَةً ثُمَّ اخْتَارِي صُورَةً.');
    mark();
    $('.sdk', box).onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled || val[+b.dataset.k]) return; cur = +b.dataset.k; sfx('tap'); mark(); };
    $('.sdkp', box).onclick = (e) => {
      const b = e.target.closest('button'); if (!b || cur < 0) return;
      const v = b.dataset.v, r = Math.floor(cur / 4), c = cur % 4;
      if (v === sol[cur]) {
        val[cur] = v; cells[cur].innerHTML = face(v); cells[cur].classList.add('ok'); sfx('ok');
        cur = val.indexOf(null, cur) >= 0 ? val.indexOf(null, cur) : val.indexOf(null); mark();
        if (cur < 0) { $('.sdkp', box).remove(); judge(errors < 2, 'اكْتَمَلَتِ الشَّبَكَةُ!'); }
        return;
      }
      errors++; sfx('ko'); shake(cells[cur]);
      const hit = (f) => val.some((x, k) => x === v && f(Math.floor(k / 4), k % 4));
      tell(hit((a) => a === r) ? 'هَذِهِ الصُّورَةُ مَوْجُودَةٌ فِي السَّطْرِ نَفْسِهِ.' : hit((a, d) => d === c) ? 'هَذِهِ الصُّورَةُ مَوْجُودَةٌ فِي الْعَمُودِ نَفْسِهِ.'
        : hit((a, d) => a >> 1 === r >> 1 && d >> 1 === c >> 1) ? 'هَذِهِ الصُّورَةُ مَوْجُودَةٌ فِي الْمُرَبَّعِ نَفْسِهِ.' : 'لَيْسَتْ هُنَا. ابْدَئِي بِسَطْرٍ أَوْ عَمُودٍ تَنْقُصُهُ صُورَةٌ وَاحِدَةٌ.', 'think');
    };
  }

  // ---------- جدول المنازل: أرفع أو أنقص كلّ منزلة ----------
  function manazil(box, it, judge, src) {
    const cols = it.cols || src.cols, v = cols.map(() => 0);
    box.innerHTML = `${it.big ? `<div class="mbig">${esc(it.big)}</div>` : ''}<p class="qtext">${eqs(it.q)}</p>
      <div class="mnz" style="--n:${cols.length}">${cols.map((c, k) => `<div class="mc" style="--c:${c.c}"><b>${esc(c.l)}</b><button data-k="${k}" data-d="1" aria-label="+">+</button><output>0</output><button data-k="${k}" data-d="-1" aria-label="−">−</button><span class="mstack"></span></div>`).join('')}</div>
      <button class="btn green wide" id="chk">${esc(t('check'))}</button>`;
    tell(it.q, 'happy', it.say);
    let done = false;
    const mc = $$('.mc', box);
    $('.mnz', box).onclick = (e) => {
      const b = e.target.closest('button'); if (!b || done) return;
      const k = +b.dataset.k; v[k] = (v[k] + +b.dataset.d + 10) % 10; sfx('tap');
      $('output', mc[k]).textContent = v[k]; $('.mstack', mc[k]).innerHTML = '<i></i>'.repeat(v[k]);
    };
    $('#chk', box).onclick = () => {
      if (done) return; done = true; $('#chk', box).disabled = true;
      let ok = true;
      mc.forEach((m, k) => { const g = v[k] === it.ans[k]; ok = ok && g; m.classList.add(g ? 'good' : 'bad'); $('output', m).textContent = it.ans[k]; $('.mstack', m).innerHTML = '<i></i>'.repeat(it.ans[k]); });
      judge(ok, it.explain);
    };
  }

  // ---------- أصابع جدول 5: كلّ إصبع مرفوع يساوي 5 ----------
  function asabi(box, it, judge) {
    const up = new Set(), H = [38, 62, 70, 64, 52];
    const hand = (o) => `<div class="hand ${o ? 'r' : ''}">${H.map((_, i) => { const h = H[o ? 4 - i : i]; return `<button class="fing" data-k="${o * 5 + i}" style="--h:${h}px" aria-label="${o * 5 + i + 1}"><i></i></button>`; }).join('')}<span class="palm"></span></div>`;
    box.innerHTML = `<div class="qtext mathq">5 × ${it.n} = ?</div><div class="hands">${hand(0)}${hand(1)}</div>
      <div class="tbask fcount"><span id="cnt">0</span></div><button class="btn green wide" id="chk">${esc(t('check'))}</button>`;
    tell(`ارْفَعِي ${it.n} أَصَابِعَ، وَعُدِّي خَمْسَةً خَمْسَةً.`);
    let done = false;
    $('.hands', box).onclick = (e) => {
      const b = e.target.closest('.fing'); if (!b || done) return;
      const k = b.dataset.k; up.has(k) ? up.delete(k) : up.add(k); b.classList.toggle('up'); sfx('tap');
      $('#cnt', box).textContent = up.size ? Array.from({ length: up.size }, (_, i) => (i + 1) * 5).join(' · ') : '0';
    };
    $('#chk', box).onclick = () => { if (done) return; done = true; $('#chk', box).disabled = true; judge(up.size === it.n, `${it.n} أَصَابِعَ: 5 × ${it.n} = ${5 * it.n}`); };
  }

  // ---------- آلة التصريف: الضمير + الزمن ← أركّب الفعل المضارع المرفوع ----------
  const LETTER = { 'أَنَا': 'أ', 'نَحْنُ': 'ن', 'هُوَ': 'ي', 'هِيَ': 'ت', 'أَنْتَ': 'ت' };
  function tasrif(box, it, judge) {
    const later = it.time === 'later', want = LETTER[it.pron];
    const form = (x, s) => (s ? 'سَ' : '') + x + it.v + it.stem;
    const right = `${it.pron} ${form(want, later)} ${it.rest}`;
    let pre = null, sin = false;
    box.innerHTML = `<div class="mach"><div class="mtop"><span class="mpron">${esc(it.pron)}</span><span class="mtime ${later ? 'later' : ''}">${later ? '🚀 ' : '⏰ '}${esc(it.when)}</span></div>
        <p class="mverb">الْفِعْلُ: <b>${esc(it.verb)}</b></p>
        <div class="mout" id="out"></div>
        <div class="mkeys">${[['أ', '#E94B5F'], ['ن', '#2E6BE6'], ['ي', '#22A45D'], ['ت', '#7B5CE0']].map(([l, c]) => `<button data-l="${l}" style="--c:${c}">${l}${l === 'أ' ? '' : 'ـ'}</button>`).join('')}</div>
        <button class="msin" id="sin" aria-pressed="false">سَـ</button></div>
      <button class="btn green wide" id="chk" disabled>${esc(t('check'))}</button>`;
    const out = $('#out', box);
    const draw = () => { out.innerHTML = `<b>${pre ? esc(form(pre, sin)) : '؟'}</b> <span>${esc(it.rest)}</span>`; $('#chk', box).disabled = !pre; };
    draw();
    tell(`${it.when}، ${it.pron}… اخْتَارِي حَرْفَ الْمُضَارِعِ. هَلْ نَحْتَاجُ إِلَى السِّينِ؟`);
    let done = false;
    $('.mkeys', box).onclick = (e) => { const b = e.target.closest('button'); if (!b || done) return; pre = b.dataset.l; sfx('tap'); $$('.mkeys button', box).forEach(x => x.classList.toggle('on', x === b)); draw(); };
    $('#sin', box).onclick = (e) => { if (done) return; sin = !sin; sfx('tap'); e.currentTarget.classList.toggle('on', sin); e.currentTarget.setAttribute('aria-pressed', sin); draw(); };
    $('#chk', box).onclick = () => {
      if (done) return; done = true; $$('button', box).forEach(x => { x.disabled = true; });
      const okL = pre === want, okS = sin === later;
      pre = want; sin = later; draw(); $('#chk', box).disabled = true;
      out.classList.add(okL && okS ? 'good' : 'bad');
      const why = !okL ? `مَعَ «${it.pron}» يَبْدَأُ الْفِعْلُ بِـ«${form(want, false).slice(0, 2)}».` : !okS ? (later ? 'هَذَا مُسْتَقْبَلٌ: نَزِيدُ السِّينَ.' : 'هَذَا حَاضِرٌ: لَا نَزِيدُ السِّينَ.') : '';
      judge(okL && okS, `${why} ${it.when} ${right}`.trim());
    };
  }

  return { mushkil, sudoku, manazil, asabi, tasrif };
}
