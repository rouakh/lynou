// Espace parent : code, suivi, réglages, sauvegarde.
import { S, save, exportData, importData, resetProgress, today } from './store.js';
import { t, lang, applyDir } from './i18n.js';
import { esc, $, $$, ICON, toast, confirmBox, sfx } from './ui.js';
import { svg, CHARACTERS, charId } from './characters.js';
import { getFact } from './srs.js';
import { speak, voicesFor, ttsSupported, srSupported, listen, onVoices } from './voice.js';
import { ACTS } from './mult/activities.js';
import { LESSONS, subjectById } from '../data/curriculum.js';
import { missedOf } from './engine.js';
import { CULTURE, FOLDERS, folderOf, videoInfo, isVideoUrl } from '../data/culture.js';

export const VERSION = '1.19.2';
let unlocked = false;

export function renderParent(el, ctx) {
  if (!unlocked) return gate(el, ctx);
  return dashboard(el, ctx);
}

function gate(el, ctx) {
  let code = '';
  el.innerHTML = `<div class="stack" style="max-width:420px;margin:0 auto"><div class="card stack center">
    <h2>${ICON.lock.replace('<svg', '<svg width="28" height="28" style="vertical-align:-4px"')} ${t('pinTitle')}</h2>
    <div class="pin">${'<i></i>'.repeat(4)}</div><p class="muted" id="pmsg">${S().settings.pinChanged ? '' : t('pinHelp')}</p>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button class="del" data-n="del">⌫</button><button data-n="0">0</button><span></span></div></div></div>`;
  const dots = $$('.pin i', el);
  $('.pad', el).onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.n === 'del') code = code.slice(0, -1); else if (code.length < 4) code += b.dataset.n;
    dots.forEach((d, i) => d.classList.toggle('f', i < code.length));
    if (code.length === 4) {
      if (code === String(S().settings.pin)) { unlocked = true; sfx('ok'); dashboard(el, ctx); }
      else { sfx('ko'); $('#pmsg', el).textContent = t('pinWrong'); code = ''; setTimeout(() => dots.forEach(d => d.classList.remove('f')), 300); }
    }
  };
  return null;
}

const COLORS = ['#EEF2F8', '#F9C5CD', '#FFD9A8', '#FFF0A0', '#B8EBC9', '#4CC27E'];

function dashboard(el, ctx) {
  const s = S();
  const mastered = Object.values(s.facts).filter(f => f.box >= 4).length;
  const daysUsed = Object.keys(s.days).filter(d => s.days[d] >= 60).length;
  const week = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = today(d); week.push({ k, m: Math.round((s.days[k] || 0) / 60), lbl: d.toLocaleDateString(lang() === 'ar' ? 'ar-TN' : 'fr-FR', { weekday: 'short' }) }); }
  const maxM = Math.max(10, ...week.map(w => w.m));
  const toggle = (id, on, label) => `<div class="switch"><span>${label}</span><button class="toggle ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${on}"></button></div>`;
  el.innerHTML = `<div class="stack">
    <div class="card stack"><h2>${t('pSummary')}</h2><p style="font-weight:700">${esc(t('pStats', { xp: s.xp || 0, d: daysUsed, m: mastered }))}</p>
      <h3>${t('pTime')}</h3>
      <div class="week">${week.map(w => `<div><span>${esc(t('minutes', { n: w.m }))}</span><i style="height:${Math.round(w.m / maxM * 70)}px"></i><span>${esc(w.lbl)}</span></div>`).join('')}</div>
      <h3>${t('pMastery')}</h3>
      <div class="heat">${'<div class="h">×</div>' + Array.from({ length: 11 }, (_, b) => `<div class="h">${b}</div>`).join('')}
        ${Array.from({ length: 11 }, (_, a) => `<div class="h">${a}</div>` + Array.from({ length: 11 }, (_, b) => { const f = getFact(s.facts, a, b); return `<div title="${a}×${b}" style="background:${COLORS[f.box]}">${f.ko ? '!' : ''}</div>`; }).join('')).join('')}</div>
      <p class="small muted">${lang() === 'ar' ? 'رمادي: لم يُرَ بعد · أحمر: للمراجعة · أخضر: متقَن · ! أخطاء سابقة' : 'Gris : pas encore vu · rouge : à revoir · vert : bien su · ! : erreurs passées'}</p>
      <div class="stack small">${ACTS.map(a => { const st = s.acts['mult:' + a.id]; return `<div class="row" style="justify-content:space-between"><span>${esc(t('a_' + a.id))}</span><span>${st ? `${st.plays} × · ${'★'.repeat(st.stars)}${st.best ? ' · ' + t('best') + ' ' + st.best : ''}` : '–'}</span></div>`; }).join('')}</div>
    </div>

    <div class="card stack"><h2>${t('pLessons')}</h2>
      ${LESSONS.filter(l => l.kind === 'generic').map(l => {
        const done = l.activities.filter((a, i) => s.acts[l.id + ':' + i]?.done).length;
        const miss = missedOf(l.id).length;
        return `<div class="row" style="justify-content:space-between"><span><b>${esc(typeof l.title === 'string' ? l.title : (l.title[lang()] || l.title.fr))}</b><br><span class="small muted">${esc(subjectById(l.subject)[lang()])} · ${esc(l.group === 'videos' ? t('myVideos') : subjectById(l.subject).byUnit ? t('unit', { n: l.unit }) : t('trimester', { n: l.trimester }))}</span></span>
          <span class="small">${done} / ${l.activities.length}${miss ? ' · ' + esc(t('pMissed', { n: miss })) : ''}</span></div>`;
      }).join('')}
    </div>

    <div class="card stack"><h2>${t('pSettings')}</h2>
      <label class="field"><b>${t('pChild')}</b><input id="pName" maxlength="20" value="${esc(s.child.name)}"></label>
      <b>${t('pCharacter')}</b>
      <div class="charpick">${Object.keys(CHARACTERS).map(id => `<button data-c="${id}" class="${id === charId() ? 'on' : ''}"><div class="char">${svg(id)}</div>${esc(CHARACTERS[id].short[lang()])}</button>`).join('')}</div>
      <div class="switch"><span>${t('pLang')}</span><span class="row"><button class="chip ${s.settings.lang === 'ar' ? 'on' : ''}" data-l="ar">العربية</button><button class="chip ${s.settings.lang === 'fr' ? 'on' : ''}" data-l="fr">Français</button></span></div>
      ${toggle('tVoice', s.settings.voice, t('pVoice'))}
      ${toggle('tSfx', s.settings.sfx, t('pSfx'))}
      <label class="field"><span>${t('pRate')} : <b id="rv">${s.settings.rate}</b></span><input type="range" id="pRate" min="0.6" max="1.3" step="0.05" value="${s.settings.rate}"></label>
      <div class="row"><button class="btn small" id="tv">${ICON.sound(true)} ${t('pTestVoice')}</button><button class="btn small orange" id="tm">${ICON.mic} ${t('pTestMic')}</button></div>
      <p class="small muted" id="vinfo"></p>
      <div class="row"><label class="field" style="flex:1"><span>${t('pNewPin')}</span><input id="pPin" inputmode="numeric" maxlength="4" pattern="[0-9]*"></label><button class="btn small ghost" id="pPinB" style="align-self:end">${t('pSavePin')}</button></div>
    </div>

    <div class="card stack" id="cultCard"><h2>🌍 ${t('pCulture')}</h2><p class="small">${esc(t('pCultureHelp'))}</p>
      <label class="field"><span>${t('pVidFolder')}</span><select id="vF">${FOLDERS.map(f => `<option value="${f.id}">${f.icon} ${esc(f.title[lang()] || f.title.ar)}</option>`).join('')}</select></label>
      <label class="field"><span>${t('pVidTitle')}</span><input id="vT" maxlength="60" dir="auto"></label>
      <label class="field"><span>${t('pVidUrl')}</span><input id="vU" inputmode="url" dir="ltr" placeholder="https://…"></label>
      <button class="btn small green" id="vAdd">${t('pVidAdd')}</button>
      <div class="stack" id="vList"></div>
    </div>

    <div class="card stack"><h2>${t('pAddLesson')}</h2><p>${esc(t('pAddLessonHelp'))}</p></div>

    <div class="card stack"><h2>${t('pBackup')}</h2><p class="small">${esc(t('pBackupHelp'))}</p>
      <pre class="code" id="bk"></pre>
      <div class="row"><button class="btn small" id="bCopy">${t('pCopy')}</button><button class="btn small ghost" id="bDl">${t('pDownload')}</button></div>
      <label class="field"><span class="small">${esc(t('pImportHelp'))}</span><textarea id="bIn" rows="3"></textarea></label>
      <button class="btn small ghost" id="bImp">${t('pImport')}</button>
    </div>

    <button class="btn ghost" id="pReset" style="color:var(--red)">${t('pReset')}</button>
    <p class="center small muted">Lynou v${VERSION}</p>
  </div>`;

  const vlist = () => {
    const mine = s.culture || [];
    $('#vList', el).innerHTML = [...CULTURE.map(v => ({ ...v, fixed: true })), ...mine].map(v => `<div class="row vrow"><span style="font-size:22px">${FOLDERS.find(f => f.id === folderOf(v))?.icon || ''}${videoInfo(v.url).icon}</span><span style="flex:1;font-weight:700">${esc(v.title)}</span>${v.fixed ? `<span class="small muted">${esc(t('pVidFixed'))}</span>` : `<button class="btn small ghost" data-del="${esc(v.id)}" style="color:var(--red)">${t('pVidDel')}</button>`}</div>`).join('');
    $$('[data-del]', el).forEach(b => b.onclick = async () => {
      if (!(await confirmBox(t('pVidDelQ')))) return;
      s.culture = (s.culture || []).filter(v => v.id !== b.dataset.del); save(); vlist(); toast(t('saved'));
    });
  };
  vlist();
  $('#vAdd', el).onclick = () => {
    const url = $('#vU', el).value.trim(), title = $('#vT', el).value.trim();
    if (!isVideoUrl(url)) { toast(t('pVidBad')); return; }
    s.culture = s.culture || [];
    const n = [...CULTURE, ...s.culture].filter(v => folderOf(v) === $('#vF', el).value).length + 1;
    s.culture.push({ id: 'm' + Date.now().toString(36), cat: $('#vF', el).value, title: title || (lang() === 'ar' ? 'فِيدْيُو ' + n : 'Vidéo ' + n), url });
    save(); $('#vU', el).value = ''; $('#vT', el).value = ''; vlist(); toast(t('saved')); sfx('ok');
  };
  $('#bk', el).textContent = exportData();
  $('#pName', el).onchange = (e) => { s.child.name = e.target.value.trim().slice(0, 20); save(); toast(t('saved')); };
  $$('.charpick button', el).forEach(b => b.onclick = () => { s.child.character = b.dataset.c; save(); $$('.charpick button', el).forEach(x => x.classList.toggle('on', x === b)); toast(t('saved')); });
  $$('[data-l]', el).forEach(b => b.onclick = () => { s.settings.lang = b.dataset.l; save(); applyDir(); ctx.refreshBar(); dashboard(el, ctx); });
  const tg = (id, key) => { $('#' + id, el).onclick = (e) => { s.settings[key] = !s.settings[key]; save(); e.currentTarget.classList.toggle('on', s.settings[key]); e.currentTarget.setAttribute('aria-checked', s.settings[key]); ctx.refreshBar(); }; };
  tg('tVoice', 'voice'); tg('tSfx', 'sfx');
  $('#pRate', el).oninput = (e) => { s.settings.rate = +e.target.value; $('#rv', el).textContent = s.settings.rate; save(); };
  const vinfo = () => {
    if (!ttsSupported()) { $('#vinfo', el).textContent = t('pNoVoice', { l: '' }); return; }
    const fr = voicesFor('fr').length, ar = voicesFor('ar').length;
    let txt = t('pVoices', { fr, ar });
    if (!ar) txt += ' ' + t('pNoVoice', { l: lang() === 'ar' ? 'عربيّ' : 'arabe' });
    $('#vinfo', el).textContent = txt;
  };
  vinfo();
  const off = onVoices(vinfo);
  $('#tv', el).onclick = () => {
    vinfo();
    const c = CHARACTERS[charId()];
    speak(lang() === 'ar' ? 'مرحبًا! أنا ' + c.short.ar + '. 3 ضرب 4 يساوي 12.' : 'Bonjour ! Je suis ' + c.short.fr + '. 3 fois 4 égale 12.', { lang: lang(), pitch: c.pitch, rate: c.rate });
  };
  $('#tm', el).onclick = async () => {
    if (!srSupported()) { toast(t('micUnsupported'), 3500); return; }
    toast(t('listening'), 9000);
    const r = await listen(lang());
    toast(r.ok ? t('micOk', { t: r.texts[0] }) : t('micFail', { e: r.error }), 4000);
  };
  $('#pPinB', el).onclick = () => {
    const v = $('#pPin', el).value.trim();
    if (!/^\d{4}$/.test(v)) { toast(t('pinInvalid')); return; }
    s.settings.pin = v; s.settings.pinChanged = true; save(); $('#pPin', el).value = ''; toast(t('pinSaved'));
  };
  $('#bCopy', el).onclick = async () => {
    try { await navigator.clipboard.writeText(exportData()); toast(t('copied')); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($('#bk', el)); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
  };
  $('#bDl', el).onclick = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'lynou-sauvegarde-' + today() + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $('#bImp', el).onclick = () => {
    try { importData($('#bIn', el).value.trim()); toast(t('restored')); applyDir(); ctx.refreshBar(); dashboard(el, ctx); }
    catch (e) { toast(t('errImport')); }
  };
  $('#pReset', el).onclick = async () => {
    if (await confirmBox(t('pResetConfirm'), t('yes'), t('no'))) { resetProgress(); ctx.refreshBar(); dashboard(el, ctx); toast(t('saved')); }
  };
  return () => off();
}
