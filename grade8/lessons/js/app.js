// كتاب الدراسات الإسلامية التفاعلي — الصف الثاني المتوسط — الجزء الأول
// تصميم: أ. فهد الشيخي — لا صوت آلي في هذا الكتاب (لا TTS)، ولا ذكاء اصطناعي، والمساعد يجيب من إجابات مضمّنة.
import { $, $$, AR, store, star, toast, shuf, pick, bare, loose, good, bad } from './kit.js';
import { tabGames, openTools } from './play.js';
import { ITEMS, UNITS_META, ALLBOT } from './units/index.js';
import { quranRef } from './quran.js';
import { HAD } from './hadith.js';

const main = $('#main');
const EMBED = new URLSearchParams(location.search).has('embed') || location.protocol === 'blob:';
const toBook = p => parent.postMessage({ mb: 'go', p: +p }, '*');
if (EMBED) { document.documentElement.classList.add('embed'); const x = document.createElement('button'); x.className = 'hb'; x.id = 'mbClose'; x.title = 'العودة إلى الكتاب'; x.textContent = '📖'; x.onclick = () => { parent.postMessage({ mb: 'close' }, '*'); }; $('.hrow').appendChild(x); }
const PIMG = p => { try { const M = window.__IMG || (EMBED && parent.__IMG); const k = 'pages/' + p + '.webp'; if (M && M[k]) return M[k]; } catch (e) {} return '../pages/' + p + '.webp'; };
const pg = p => `<button class="pg" data-go="${p}">📖 ص ${AR(p)}</button>`;
const esc = s => String(s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]);
const spk = () => ''; // لا قراءة آلية في هذا الكتاب

/** يستبدل {{q:…}} و{{h:…}} داخل أي نصّ */
export function fx(s) {
  if (typeof s !== 'string' || s.indexOf('{{') < 0) return s;
  const q = t => t.replace(/\{\{q:([^}]+)\}\}/g, (m, spec) => { const r = quranRef(spec); if (!r) { console.error('آية غير معرّفة', spec); return '⚠'; } return `<span class="qv" dir="rtl">﴿ ${r.html} ﴾</span><small class="qsrc">(${r.label})</small>`; })
    .replace(/\{\{b\}\}/g, () => { const r = quranRef('1:1'); return `<span class="qv bsm" dir="rtl">${r.html}</span>`; });
  return q(q(s).replace(/\{\{h:([^}]+)\}\}/g, (m, id) => { const h = HAD[id]; if (!h) { console.error('حديث غير معرّف', id); return '⚠'; } return `<span class="hd">${h.t}</span><small class="qsrc">(${h.src})</small>`; }));
}
const deepFx = o => Array.isArray(o) ? o.map(deepFx) : (o && typeof o === 'object') ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deepFx(v)])) : fx(o);

const UNITS = {};

/* ══════════ التوجيه ══════════ */
function route() {
  const p = (location.hash.slice(1) || '/').split('/').filter(Boolean);
  $$('.gstage').forEach(s => { s._stop && s._stop(); s.remove(); }); document.body.classList.remove('gopen');
  if (p[0] === 'tools') { main.innerHTML = ''; setHead('أدواتُ الصفّ', 'العجلة · الاختيار العشوائي · المجموعات · المؤقّت', '/'); return openTools(GEN, true); }
  if (p[0] === 'memo') return memoHub();
  if (p[0] === 'u' && ITEMS[p[1]]) return openUnit(p[1], p[2]);
  home();
}
addEventListener('hashchange', route);
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); if (EMBED) toBook(g.dataset.go); else showPage(+g.dataset.go); return; }
});
function showPage(p) { const d = document.createElement('div'); d.className = 'pview'; d.innerHTML = `<div class="pvh"><b>صفحة ${AR(p)}</b><button class="btn s sm">إغلاق ✕</button></div><img src="${PIMG(p)}" alt="صفحة ${AR(p)}">`; d.onclick = e => { if (e.target.closest('button') || e.target === d) d.remove(); }; document.body.appendChild(d); }
function setHead(t, s, back, badge) { $('#ht').innerHTML = `${t}<small>${s || ''}</small>`; $('#hbadge').textContent = badge || '١م'; $('#back').style.display = back ? '' : 'none'; $('#back').onclick = () => go(back); $('#tabs').innerHTML = ''; $('#tabs').style.display = 'none'; }

/* ══════════ الرئيسة ══════════ */
function home() {
  setHead('الدراسات الإسلامية — الصف الثاني المتوسط', 'الجزء الأوّل · كتابٌ تفاعليّ', null);
  const last = store.get('last'); const lastI = last && ITEMS[last];
  const link = id => { const U = ITEMS[id]; if (!U) return ''; return `<a class="unit ${U.kind === 'entry' ? 'entry' : U.kind === 'review' ? 'test' : 'lesson'}" href="#/u/${id}"><span class="un">${U.badge}</span><span class="ut">${U.t}<small>ص ${AR(U.p[0])}–${AR(U.p[1])}</small></span></a>`; };
  main.innerHTML = `${lastI ? `<a class="resume" href="#/u/${last}">▶ تابعْ من حيثُ توقّفت: <b>${lastI.t}</b></a>` : ''}
    <div class="hero"><img src="${PIMG(1)}" alt=""><div><span class="tag">الصفّ الثاني المتوسط · الجزء الأوّل</span><h2>الدراساتُ الإسلاميّة</h2><p>التوحيد · التفسير · الحديث · الفقه — اقرأْ، وتدرَّبْ، واحفظْ، والعبْ، واختبرْ نفسَك.</p></div></div>
    <div class="hgrid"><a class="hcard fh" href="#/memo">🧠<b>ركنُ الحفظ والتلاوة</b><small>إخفاءُ الكلماتِ تدريجيًّا لحفظِ الآياتِ والأحاديثِ</small></a><a class="hcard tools" href="#/tools">🎡<b>أدواتُ الصفّ</b><small>العجلة · اختيارٌ عشوائيّ · مجموعات · مؤقّت</small></a></div>
    ${UNITS_META.map(M => `<section class="chap" style="--c:${M.c}"><div class="chh"><span class="chn">${M.ic || '★'}</span><div><b>${M.t}</b><small>ص ${AR(M.p[0])}–${AR(M.p[1])}</small></div></div>
      ${(M.groups || [{ items: M.items }]).map(G => `${G.t ? `<div class="sgrp">${G.t}</div>` : ''}<div class="units">${G.items.map(link).join('')}</div>`).join('')}</section>`).join('')}
    <footer>تصميم: أ. فهد الشيخي</footer>`;
}

/* ══════════ الوحدة / الدرس ══════════ */
function openUnit(id, tab) {
  const U = ITEMS[id]; store.set('last', id);
  setHead(U.t, U.s, '/', U.badge);
  const tabs = U.tabs.map(t => Array.isArray(t) ? t : [t.k, t.i, t.t]);
  let ti = tabs.findIndex(t => t[0] === tab); if (ti < 0) ti = Math.min(+tab || 0, tabs.length - 1);
  const T = $('#tabs'); T.style.display = 'flex';
  T.innerHTML = tabs.map(([k, i, t], j) => `<button data-t="${j}" class="${j === ti ? 'on' : ''}"><span>${i}</span>${t}</button>`).join('');
  const show = j => { $$('button', T).forEach((b, k) => b.classList.toggle('on', k === j)); const k = tabs[j][0]; main.innerHTML = ''; const el = document.createElement('div'); el.className = 'tabc'; main.appendChild(el);
    if (k === 'games') tabGames(el, genFor(U), 'islamic8-' + id);
    else renderBlocks(el, (U.blocks && U.blocks[k]) || [], U, k);
    el.insertAdjacentHTML('beforeend', `<div class="nav2">${j > 0 ? `<button class="btn s" data-j="${j - 1}">→ ${tabs[j - 1][2]}</button>` : '<span></span>'}${j < tabs.length - 1 ? `<button class="btn" data-j="${j + 1}">${tabs[j + 1][2]} ←</button>` : '<a class="btn s" href="#/">🏠 الرئيسة</a>'}</div>`);
    $$('.nav2 [data-j]', el).forEach(b => b.onclick = () => { show(+b.dataset.j); window.scrollTo(0, 0); }); };
  $$('button', T).forEach(b => b.onclick = () => { show(+b.dataset.t); b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
  show(ti);
}

/* ══════════ مكوّنات عامّة (من المرجع) ══════════ */
const sayText = () => {}; // لا TTS

/** سؤال اختيار من متعدد */
function mcq(host, q, opts, a, o = {}) {
  const d = document.createElement('div'); d.className = 'pc'; host.appendChild(d);
  d.innerHTML = `<div class="ph">${o.tag ? `<span class="ptag">${o.tag}</span>` : ''}${o.page ? pg(o.page) : ''}${spk(q)}</div><div class="ptext">${q}</div><div class="opts${o.g2 ? ' g2' : ''}">${opts.map((x, i) => `<button data-i="${i}">${o.box ? '<i class="bx"></i>' : ''}${x}</button>`).join('')}</div><div class="fb"></div>`;
  let done = false;
  $$('.opts button', d).forEach(b => b.onclick = () => { if (done) return; const ok = +b.dataset.i === a; b.classList.add(ok ? 'ok' : 'no'); if (ok) { done = true; good(); $('.fb', d).innerHTML = '✓ أحسنت!' + (o.e ? ` <span class="meta">${o.e}</span>` : ''); star(1); $$('.opts button', d).forEach(x => x.disabled = true); } else { bad(); $('.fb', d).textContent = '✗ حاولْ مرّةً أخرى'; } });
  return d;
}
/** سؤال مفتوح بإجابة نموذجية */
function openQ(host, n, q, ans, o = {}) {
  const d = document.createElement('div'); d.className = 'pc oq'; host.appendChild(d);
  d.innerHTML = `<div class="ph"><span class="ptag">${AR(n)}</span>${spk(q)}${o.page ? pg(o.page) : ''}</div><div class="ptext">${q}</div>
    <textarea placeholder="${o.oral ? 'أجبْ شفهيًّا، أو اكتبْ إجابتَك هنا…' : 'اكتبْ إجابتَك…'}"></textarea>
    <div class="row"><button class="btn s sm" data-a="show">👁️ الإجابةُ النموذجيّة</button>${o.jump != null && o.jump >= 0 ? '<button class="lnk" data-a="jump">📍 أين في النصّ؟</button>' : ''}</div><div class="sol" hidden>${ans} ${spk(ans)}</div>`;
  const key = 'oq:' + o.id, ta = $('textarea', d); ta.value = store.get(key, ''); ta.oninput = () => store.set(key, ta.value);
  $('[data-a="show"]', d).onclick = () => { $('.sol', d).hidden = !$('.sol', d).hidden; };
  if (o.jump >= 0 && $('[data-a="jump"]', d)) $('[data-a="jump"]', d).onclick = () => o.onJump(o.jump);
}
/** توصيل: كلمة ↔ معنى (بالنقر) */
function matcher(host, L, R, opt = {}) {
  const d = document.createElement('div'); d.className = 'match'; host.appendChild(d);
  const order = shuf(R.map((r, i) => i)); const extra = opt.extra ? [opt.extra] : [];
  d.innerHTML = `<div class="mcol">${L.map((l, i) => `<button class="ml" data-i="${i}">${l}</button>`).join('')}</div><div class="mcol">${shuf([...order.map(i => `<button class="mr" data-i="${i}">${R[i]}</button>`), ...extra.map(x => `<button class="mr" data-i="-1">${x}</button>`)]).join('')}</div><div class="fb"></div>`;
  let sel = null, n = 0;
  $$('.ml', d).forEach(b => b.onclick = () => { if (b.classList.contains('done')) return; $$('.ml', d).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; sayText(b.textContent); });
  $$('.mr', d).forEach(b => b.onclick = () => { if (!sel || b.classList.contains('done')) { if (!sel) toast('اخترِ الكلمةَ أوّلًا من العمودِ الأيمن'); return; }
    if (b.dataset.i === sel.dataset.i) { good(); [b, sel].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.style.setProperty('--mc', `hsl(${n * 70 + 190},60%,45%)`); }); sel = null; n++; if (n === L.length) { $('.fb', d).innerHTML = '🎉 ممتاز! وصّلتَ الكلماتِ كلَّها.'; star(2); opt.done && opt.done(); } }
    else { bad(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); $('.fb', d).textContent = b.dataset.i === '-1' ? 'هذه الكلمةُ زائدة… ليست معنى أيٍّ من الكلمات.' : 'ليست هذه… حاولْ مرّةً أخرى.'; } });
}
/** فرز إلى سلال */
function sorter(host, bins, items, opt = {}) {
  const d = document.createElement('div'); d.className = 'sorter'; host.appendChild(d);
  const all = shuf(items.map((x, i) => ({ ...x, i })));
  d.innerHTML = `<div class="kw pool">${all.map(x => `<button data-i="${x.i}">${x.w}</button>`).join('')}</div><div class="bins">${bins.map((b, j) => `<div class="bin" data-b="${j}"><b>${b}</b><div class="in"></div></div>`).join('')}</div><div class="fb"></div>`;
  let sel = null, left = items.length;
  $$('.pool button', d).forEach(b => b.onclick = () => { $$('.pool button', d).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; if (opt.speak !== false) sayText(b.textContent); });
  $$('.bin', d).forEach(B => B.onclick = () => { if (!sel) return toast('اخترْ كلمةً أوّلًا ثم السلّة'); const it = items[+sel.dataset.i];
    if (it.b === +B.dataset.b) { good(); $('.in', B).insertAdjacentHTML('beforeend', `<span>${it.w}</span>`); sel.classList.add('used'); sel.disabled = true; sel = null; if (--left === 0) { $('.fb', d).innerHTML = '🎉 أحسنت! صنّفتَ الكلماتِ كلَّها.'; star(2); } }
    else { bad(); sel.classList.add('no'); const s = sel; setTimeout(() => s.classList.remove('no'), 400); $('.fb', d).textContent = it.why || 'ليس في هذه السلّة… فكّرْ مرّةً أخرى.'; } });
}
/** ترتيب عناصر بالنقر */
function orderer(host, items, ok, opt = {}) {
  const d = document.createElement('div'); d.className = 'order'; host.appendChild(d);
  const accept = (Array.isArray(ok) ? ok : [ok]).map(s => bare(s).replace(/\s+/g, ' '));
  const draw = () => { d.innerHTML = `<div class="kw pool">${shuf(items.map((x, i) => i)).map(i => `<button data-i="${i}">${items[i]}</button>`).join('')}</div><div class="line ${opt.list ? 'list' : ''}"><span class="ph0">${opt.ph || 'اضغطِ الكلماتِ بالترتيب…'}</span></div><div class="row"><button class="btn sm" data-a="chk">تحقّق ✓</button><button class="btn s sm" data-a="rst">↺ من جديد</button></div><div class="fb"></div>`;
    const line = $('.line', d); const seq = [];
    $$('.pool button', d).forEach(b => b.onclick = () => { if (b.disabled) return; b.disabled = true; b.classList.add('used'); seq.push(+b.dataset.i); $('.ph0', line)?.remove(); line.insertAdjacentHTML('beforeend', `<button class="tile" data-i="${b.dataset.i}">${opt.list ? AR(seq.length) + ') ' : ''}${items[+b.dataset.i]}</button>`); });
    line.onclick = e => { const t = e.target.closest('.tile'); if (!t) return; const i = +t.dataset.i; seq.splice(seq.indexOf(i), 1); t.remove(); const pb = $(`.pool [data-i="${i}"]`, d); pb.disabled = false; pb.classList.remove('used'); if (opt.list) $$('.tile', line).forEach((x, k) => x.textContent = AR(k + 1) + ') ' + items[+x.dataset.i]); };
    $('[data-a="rst"]', d).onclick = draw;
    $('[data-a="chk"]', d).onclick = () => { if (seq.length < items.length) return toast('استعملِ العناصرَ كلَّها أوّلًا'); const s = bare(seq.map(i => items[i]).join(' ')).replace(/\s+/g, ' ');
      if (accept.includes(s)) { good(); star(2); $('.fb', d).innerHTML = '✓ ترتيبٌ صحيح! ' + (opt.say ? spk(seq.map(i => items[i]).join(' ')) : ''); line.classList.add('ok'); } else { bad(); $('.fb', d).textContent = '✗ ليس هذا الترتيب… أعدِ المحاولة.'; line.classList.add('no'); setTimeout(() => line.classList.remove('no'), 500); } };
  };
  draw();
}
/** فراغٌ يُكمَل بالاختيار */
function blank(host, a, b, ans, opts, o = {}) {
  const d = document.createElement('div'); d.className = 'blank'; host.appendChild(d);
  d.innerHTML = `${o.img ? `<span class="bimg">${o.img}</span>` : ''}<div class="bs">${a} <span class="gap">&nbsp;</span> ${b}</div><div class="kw">${opts.map(x => `<button>${x}</button>`).join('')}</div>`;
  $$('.kw button', d).forEach(btn => btn.onclick = () => { if (d.classList.contains('ok')) return; if (bare(btn.textContent) === bare(ans)) { good(); star(1); d.classList.add('ok'); $('.gap', d).textContent = ans; $('.gap', d).insertAdjacentHTML('afterend', ' ' + spk(a + ' ' + ans + ' ' + b)); } else { bad(); btn.classList.add('no'); setTimeout(() => btn.classList.remove('no'), 400); } });
}
const card = (host, h, html = '', cls = '') => { host.insertAdjacentHTML('beforeend', `<div class="card ${cls}">${h ? `<h2>${h}</h2>` : ''}${html}</div>`); return host.lastElementChild; };

/* ══════════ كتل المحتوى ══════════ */
const pgs = b => b.page ? ' ' + pg(b.page) : '';
const wordHtml = (w, i, cls) => `<span class="w ${cls || ''}" data-i="${i}">${w}</span>`;

/** مدرّب الحفظ والتلاوة: إخفاء الكلمات تدريجيًّا، وتظليل للقراءة بلا صوت، وعدّاد تكرار */
function memoCard(host, src, key, extra = {}) {
  let words, label, quran = false, page;
  if (src[0] === 'q') { const r = quranRef(src[1]); if (!r) { console.error('memo: آية غير معرّفة', src); return; } words = r.words; label = r.label; quran = true; }
  else { const h = HAD[src[1]]; if (!h) { console.error('memo: حديث غير معرّف', src); return; } words = h.t.replace(/\{\{q:([^}]+)\}\}/g, (m, sp) => { const r = quranRef(sp); return r ? '﴿ ' + r.text + ' ﴾' : ''; }).split(/\s+/); label = h.src; page = h.p; }
  const c = card(host, (extra.h || (quran ? '🧠 أحفظُ الآية' : '🧠 أحفظُ الحديث')) + (page ? ' ' + pg(page) : ''), '', 'memo');
  const seedOf = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
  let seed = seedOf(key), pct = 0, ord = [], shown = new Set(), runT = 0;
  const perm = () => { let x = seed || 1; const r = () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296; const a = words.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  c.insertAdjacentHTML('beforeend', `<p class="meta">${quran ? '﴿ ﴾ ' : ''}${label}${quran ? ' — النصُّ من مصحفِ المدينةِ برواية حفص' : ''}</p>
    <div class="mtxt ${quran ? 'qv big' : 'hd big'}" dir="rtl"></div>
    <div class="mlv" role="group" aria-label="مستوى الإخفاء">${[0, 25, 50, 75, 100].map(p => `<button data-p="${p}" class="${p === 0 ? 'on' : ''}">${AR(p)}٪</button>`).join('')}</div>
    <div class="row mact"><button class="btn s sm" data-a="shuf">🔀 غيّرْ المخفيّ</button><button class="btn s sm" data-a="all">👁️ أظهرْ الكلّ</button><button class="btn sm" data-a="run">▶ أقرأُ مع التظليل</button><button class="btn s sm" data-a="stop" hidden>⏹ إيقاف</button></div>
    <div class="rep"><span>عددُ مرّاتِ التكرار:</span><button class="btn s sm" data-a="minus">−</button><b class="rn">٠</b><button class="btn sm" data-a="plus">+ كرّرتُ</button><span class="rs"></span></div>
    <p class="meta">اقرأْ بصوتِك، ثم أخفِ الكلماتِ شيئًا فشيئًا حتى تحفظَ النصَّ. المسْ الكلمةَ المخفيّةَ لتظهر. لا يوجدُ صوتٌ آليٌّ في هذا الكتاب.</p>`);
  const box = $('.mtxt', c), rn = $('.rn', c), rs = $('.rs', c); const rk = 'rep:' + key;
  const draw = () => { box.innerHTML = words.map((w, i) => { const hid = ord.indexOf(i) < Math.round(words.length * pct / 100) && !shown.has(i); return hid ? `<span class="w hid" data-i="${i}" style="min-width:${Math.max(1.6, w.replace(/[ً-ٰٟۖ-ۭ]/g, '').length * .55)}em" aria-label="كلمة مخفية">…</span>` : wordHtml(w, i); }).join(' '); };
  const reset = () => { ord = perm(); shown = new Set(); draw(); };
  const setRep = n => { n = Math.max(0, n); store.set(rk, n); rn.textContent = AR(n); rs.textContent = n >= 10 ? '🌟 ممتاز! وصلتَ إلى ١٠ تكرارات' : n >= 5 ? '👍 أحسنت' : ''; };
  setRep(store.get(rk, 0)); reset();
  box.onclick = e => { const w = e.target.closest('.w.hid'); if (!w) return; shown.add(+w.dataset.i); w.classList.remove('hid'); w.textContent = words[+w.dataset.i]; w.removeAttribute('style'); };
  $$('.mlv button', c).forEach(b => b.onclick = () => { $$('.mlv button', c).forEach(x => x.classList.toggle('on', x === b)); pct = +b.dataset.p; shown = new Set(); draw(); if (pct === 100) toast('اقرأ الآن من ذاكرتك، ثم المسْ الكلماتِ للتأكّد'); });
  $('[data-a="shuf"]', c).onclick = () => { seed = (seed * 31 + 7) >>> 0; reset(); };
  $('[data-a="all"]', c).onclick = () => { shown = new Set(words.map((_, i) => i)); draw(); };
  $('[data-a="plus"]', c).onclick = () => { setRep(store.get(rk, 0) + 1); good(); if (store.get(rk, 0) === 10) star(2, 'أتممتَ ١٠ تكرارات'); };
  $('[data-a="minus"]', c).onclick = () => setRep(store.get(rk, 0) - 1);
  const stop = () => { clearInterval(runT); runT = 0; $$('.w.cur', box).forEach(x => x.classList.remove('cur')); $('[data-a="run"]', c).hidden = false; $('[data-a="stop"]', c).hidden = true; };
  $('[data-a="stop"]', c).onclick = stop;
  $('[data-a="run"]', c).onclick = () => { stop(); let i = -1; $('[data-a="run"]', c).hidden = true; $('[data-a="stop"]', c).hidden = false; const spans = $$('.w', box); const tick = () => { spans.forEach(x => x.classList.remove('cur')); i++; if (i >= spans.length) { stop(); return; } spans[i].classList.add('cur'); }; runT = setInterval(tick, 620); tick(); };
}

/** خريطة مفاهيم: عرض ثم اختبار بسحب/نقر الأفكار إلى مواضعها */
function cmapBlock(el, b, U, i) {
  const c = card(el, (b.h || '🗺️ خريطةُ المفاهيم') + pgs(b), '', 'cmapc');
  const all = b.branches.flatMap(x => x.kids.map(k => ({ k, br: x.t })));
  let test = false;
  const draw = () => {
    c.querySelector('.cm')?.remove(); c.querySelector('.cbank')?.remove(); c.querySelector('.fb')?.remove();
    const bank = shuf(all);
    c.insertAdjacentHTML('beforeend', `<div class="cm"><div class="croot">${b.root}</div><div class="cbr">${b.branches.map((x, bi) => `<div class="cb" data-b="${bi}"><div class="cbt">${x.t}</div><div class="ckids">${x.kids.map(k => test ? `<button class="slot" data-b="${bi}">؟</button>` : `<div class="ck1">${k}</div>`).join('')}</div></div>`).join('')}</div></div>${test ? `<div class="cbank kw">${bank.map(x => `<button data-b="${b.branches.findIndex(y => y.t === x.br)}">${x.k}</button>`).join('')}</div><div class="fb"></div>` : ''}`);
    if (test) { let sel = null, left = all.length; const bk = $$('.cbank button', c);
      bk.forEach(x => x.onclick = () => { if (x.disabled) return; bk.forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; });
      $$('.slot', c).forEach(s => s.onclick = () => { if (!sel || s.classList.contains('ok')) { if (!sel) toast('اخترْ فكرةً من الأسفل أوّلًا'); return; }
        if (sel.dataset.b === s.dataset.b) { good(); s.classList.add('ok'); s.textContent = sel.textContent; sel.disabled = true; sel.classList.add('used'); sel = null; if (--left === 0) { $('.fb', c).textContent = '🎉 أحسنت! أكملتَ الخريطة.'; star(2); } }
        else { bad(); s.classList.add('no'); setTimeout(() => s.classList.remove('no'), 400); $('.fb', c).textContent = 'ليست في هذا الفرع… فكّرْ مرّةً أخرى.'; } }); } };
  c.insertAdjacentHTML('afterbegin', `<div class="row cmt"><button class="btn sm on" data-m="0">📖 أتعلّم</button><button class="btn s sm" data-m="1">🧩 أختبرُ نفسي</button></div>`);
  $$('.cmt button', c).forEach(x => x.onclick = () => { test = x.dataset.m === '1'; $$('.cmt button', c).forEach(y => { const on = y === x; y.classList.toggle('s', !on); }); draw(); });
  draw();
}

const BLOCK = {
  text(el, b) { card(el, b.h ? b.h + pgs(b) : '', b.html || '', b.cls || ''); },
  mcq(el, b) { const c = card(el, (b.h || 'أختارُ الإجابةَ الصحيحة') + pgs(b)); b.items.forEach(([q, o, a, e, p], i) => mcq(c, q, o, a, { tag: b.num === false ? '' : AR(i + 1), e, page: p, g2: o.length === 2 || b.g2, box: b.box })); },
  tf(el, b) { const c = card(el, (b.h || 'أضعُ علامةَ (✓) أمامَ العبارةِ الصحيحة، وعلامةَ (✗) أمامَ الخطأ') + pgs(b)); b.items.forEach(([q, ok, e], i) => mcq(c, q, ['✓ صحيحة', '✗ خطأ'], ok ? 0 : 1, { tag: AR(i + 1), e, g2: 1 })); },
  open(el, b, U, i) { const c = card(el, (b.h || 'أُجيبُ') + pgs(b), b.intro || ''); b.items.forEach(([q, a], j) => openQ(c, b.nums ? b.nums[j] : j + 1, q, a, { id: U.id + i + '-' + j, oral: b.oral })); },
  match(el, b) { const c = card(el, (b.h || 'أُوصِّلُ') + pgs(b), `<p class="meta">${b.hint || 'اضغطْ ما في العمودِ الأيمنِ ثم ما يناسبُه في الأيسر.'}</p>`); matcher(c, b.left, b.right, { extra: b.extra }); },
  sort(el, b) { const c = card(el, (b.h || 'أُصنِّفُ') + pgs(b), b.hint ? `<p class="meta">${b.hint}</p>` : ''); sorter(c, b.bins, b.items.map(([w, x, why]) => ({ w, b: x, why })), { speak: false }); },
  seq(el, b) { const c = card(el, (b.h || 'أُرتِّبُ الخطواتِ كما وردتْ في الكتاب') + pgs(b), '<p class="meta">اضغطِ العناصرَ من الأوّلِ إلى الأخير.</p>'); orderer(c, b.items, b.items.join(' '), { list: 1, ph: 'الأوّل…' }); },
  blank(el, b) { const c = card(el, (b.h || 'أُكملُ الفراغَ بالكلمةِ المناسبة') + pgs(b), b.bank ? `<div class="bank">( ${b.bank.join(' – ')} )</div>` : ''); b.items.forEach(([x, y, ans, opts]) => blank(c, x, y, ans, opts || shuf(b.bank))); },
  cards(el, b) { const c = card(el, (b.h || '🃏 بطاقات') + pgs(b), `<p class="meta">اقلبِ البطاقةَ لترى المعنى.</p><div class="flips">${b.items.map(([w, m]) => `<div class="flip2" tabindex="0"><div class="fi"><div class="ff">${w}</div><div class="fbk">${m}</div></div></div>`).join('')}</div>`);
    $$('.flip2', c).forEach(f => { f.onclick = () => f.classList.toggle('on'); f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } }; }); },
  write(el, b, U, i) { const key = 'wr:' + U.id + i; const c = card(el, (b.h || '✍️ أكتبُ') + pgs(b), `${b.prompt ? `<p>${b.prompt}</p>` : ''}<textarea class="wta" placeholder="${b.ph || 'أكتبُ هنا…'}"></textarea>${b.model ? `<div class="row"><button class="btn s sm" data-a="model">👁️ الإجابةُ من الكتاب</button></div><div class="sol" hidden>${b.model}</div>` : ''}<p class="meta">تُحفظُ كتابتُك على هذا الجهاز.</p>`);
    const ta = $('.wta', c); ta.value = store.get(key, ''); ta.oninput = () => store.set(key, ta.value);
    const m = $('[data-a="model"]', c); if (m) m.onclick = () => { $('.sol', c).hidden = !$('.sol', c).hidden; }; },
  check(el, b, U, i) { const key = 'ck:' + U.id + i, st = store.get(key, {}); const c = card(el, (b.h || '✅ أُقيِّمُ نفسي') + pgs(b), `<div class="cklist">${b.items.map((t, j) => `<label class="ck"><input type="checkbox" data-j="${j}" ${st[j] ? 'checked' : ''}> <span>${t}</span></label>`).join('')}</div>`);
    $$('input', c).forEach(x => x.onchange = () => { st[x.dataset.j] = x.checked; store.set(key, st); if (x.checked) good(); }); },
  page(el, b) { card(el, (b.h || '📖 صفحةُ الكتاب') + pgs(b), `${b.note ? `<p class="meta">${b.note}</p>` : ''}<img class="bookimg" src="${PIMG(b.page)}" alt="صفحة ${AR(b.page)}" loading="lazy">`); },
  memo(el, b, U, i) { b.srcs.forEach((s, j) => memoCard(el, s, U.id + '-' + i + '-' + j, { h: b.h })); },
  cmap: cmapBlock,
};
function renderBlocks(el, blocks, U, tabKey) { blocks.forEach((b, i) => { const f = BLOCK[b.type]; if (!f) { console.warn('unknown block', b.type); return; } try { f(el, deepFx(b), U, tabKey + i); } catch (e) { console.error('block', U.id, tabKey, i, e); } }); }
const PAGES_MEMO = () => Object.values(ITEMS).filter(U => U.blocks && U.blocks.memo);
function memoHub() {
  setHead('🧠 ركنُ الحفظ والتلاوة', 'الآياتُ والأحاديثُ من الكتاب — تدرَّبْ على الحفظ', '/', '🧠');
  main.innerHTML = `<div class="card"><h2>اختر الدرس</h2><p class="meta">في كلِّ درسٍ تبويبُ «أحفظ» فيه آياتُه وأحاديثُه من الكتاب.</p></div>` + UNITS_META.map(M => { const its = M.items.map(id => ITEMS[id]).filter(U => U && U.blocks && U.blocks.memo); return its.length ? `<section class="chap" style="--c:${M.c}"><div class="chh"><span class="chn">${M.ic || '★'}</span><div><b>${M.t}</b></div></div><div class="units">${its.map(U => `<a class="unit lesson" href="#/u/${U.id}/memo"><span class="un">${U.badge}</span><span class="ut">${U.t}<small>ص ${AR(U.p[0])}–${AR(U.p[1])}</small></span></a>`).join('')}</div></section>` : ''; }).join('');
}

/** أسئلةُ الألعاب من محتوى الدرس */
function genFor(U, raw) {
  const P = [], add = (q, r, w) => { w = [...new Set(w.filter(x => x && bare(x) !== bare(r)))]; if (w.length) P.push([q, r, w]); };
  Object.values(U.blocks || {}).flat().forEach(b => {
    if (b.type === 'mcq') b.items.forEach(([q, o, a]) => add(q, o[a], o.filter((_, j) => j !== a)));
    if (b.type === 'tf') b.items.forEach(([q, ok]) => add(q + ' (صحيحة أم خطأ؟)', ok ? 'صحيحة' : 'خطأ', [ok ? 'خطأ' : 'صحيحة']));
    if (b.type === 'blank') b.items.forEach(([x, y, ans, o]) => add(`${x} ـــــ ${y}`, ans, o || b.bank || []));
    if (b.type === 'match') b.left.forEach((l, i) => add(`${b.gq || 'ما يناسبُ'} (${l}):`, b.right[i], b.right.filter((_, j) => j !== i).concat(b.extra || [])));
    if (b.type === 'cards') b.items.forEach(([w, m], i) => add(`مَعْنَى (${w}):`, m, b.items.filter((_, j) => j !== i).map(x => x[1])));
    if (b.type === 'sort') b.items.forEach(([w, x]) => add(`(${w}) ${b.gq || 'تُصنَّفُ ضمن'}:`, b.bins[x], b.bins.filter((_, j) => j !== x)));
  });
  (U.gq || []).forEach(([q, o, a]) => add(q, o[a], o.filter((_, j) => j !== a)));
  if (raw) return P;
  if (P.length < 4) return GEN;
  let bag = [];
  return () => { if (!bag.length) bag = shuf(P.map((_, i) => i)); const [q, r, w] = P[bag.pop()]; const opts = shuf([r, ...shuf(w).slice(0, 3)]); return { q, opts, a: opts.indexOf(r), e: '✓ ' + r }; };
}

/* ══════════ مولّد أسئلة الألعاب ══════════ */
const POOL = (() => {
  const P = []; Object.values(ITEMS).forEach(U => { const g = genFor(U, true); if (Array.isArray(g)) P.push(...g.map(([q, r, w]) => [q, r, w, ''])); });
  if (P.length < 12) { // كتابٌ دروسُه بلا أنشطةٍ مؤلَّفة: أسئلةٌ من فهرس الكتاب نفسِه (عناوين الدروس وصفحاتها)
    const L = Object.values(ITEMS).filter(i => i.kind === 'lesson'); const t = i => i.t.replace(/^[^:]*:\s*/, '');
    L.forEach(i => { const others = shuf(L.filter(x => x !== i)).slice(0, 4);
      P.push([`يبدأُ الدرسُ «${t(i)}» في الصفحة:`, 'ص ' + AR(i.p[0]), others.map(x => 'ص ' + AR(x.p[0])), '']);
      P.push([`الدرسُ الذي يبدأُ في صفحة ${AR(i.p[0])} هو:`, t(i), others.map(t), '']); });
  }
  return P;
})();
let bag = [];
export function GEN() { if (!bag.length) bag = shuf(POOL.map((_, i) => i)); const [q, r, w, e] = POOL[bag.pop()]; const opts = shuf([r, ...shuf(w).slice(0, 3)]); return { q, opts, a: opts.indexOf(r), e: e || '✓ ' + r }; }


/* ══════════ المساعد: إجاباتٌ مضمّنة من الكتاب فقط، بلا ذكاء اصطناعي ══════════ */
function botAns(q) { const s = loose(q); let best = null, sc = 0; for (const [keys, a] of ALLBOT) { const n = keys.filter(k => s.includes(loose(k))).length; if (n > sc) { sc = n; best = a; } } return best || 'لم أجدْ هذا في الكتابِ 🙂 جرّبْ كلمةً مثل: التوحيد، الشرك، الوضوء، الأذان، الصبر، الخلق الحسن.'; }
function botSay(t, who = 'a') { $('#botLog').insertAdjacentHTML('beforeend', `<div class="m ${who}">${t}</div>`); $('#botLog').scrollTop = 1e6; }
$('#botBtn').onclick = () => { $('#bot').classList.add('open'); if (!$('#botLog').children.length) botSay('أهلًا! أنا مساعدُ الدراساتِ الإسلاميّة 🤖 أجيبُ من إجاباتٍ مضمّنةٍ من الكتابِ فقط، ودونَ إنترنت. اخترْ سؤالًا أو اكتبْ كلمة.'); };
$('#botX').onclick = () => $('#bot').classList.remove('open');
$$('#botQ button').forEach(b => b.onclick = () => { botSay(b.textContent, 'u'); botSay(fx(botAns(b.dataset.q))); });
$('#botIn').onkeydown = e => { if (e.key !== 'Enter' || !e.target.value.trim()) return; const v = e.target.value; e.target.value = ''; botSay(esc(v), 'u'); botSay(fx(botAns(v))); };

/* ══════════ عامّ ══════════ */
$('#stars').textContent = '⭐ ' + AR(store.get('stars', 0));
$('#present').onclick = () => { document.body.classList.toggle('present'); toast(document.body.classList.contains('present') ? '🖥️ وضعُ العرضِ على السبّورة' : 'الوضعُ العاديّ'); };
route();
