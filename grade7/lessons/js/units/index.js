// سجلّ أقسام الكتاب: التوحيد · التفسير · الحديث · الفقه
import * as U1 from './u1.js';
import * as U2 from './u2.js';
import * as U3 from './u3.js';
import * as U4 from './u4.js';
import { loose } from '../kit.js';
const MODS = [U1, U2, U3, U4];
export const UNITS_META = MODS.map(m => ({ ...m.UNIT }));
export const ITEMS = {};
MODS.forEach(m => m.ITEMS.forEach(it => { ITEMS[it.id] = { unit: m.UNIT.n, ...it }; }));
UNITS_META.forEach(M => { M.groups = M.groups.map(g => ({ ...g, items: g.items.map(i => (M.px || 't-') + i) })); M.items = M.groups.flatMap(g => g.items); });

/* المساعد: إجاباتٌ مولَّدةٌ من نصوصِ الدروسِ نفسِها (لا ذكاءَ اصطناعيّ): لكلِّ درسٍ ملخّصٌ، ولكلِّ فقرةٍ جواب */
const STOP = new Set(['الدرس','الاول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي','عشر','الثاني','الحديث','تطبيق','تطبيقات','تطبيقه','سلوكي','سلوكيه','معاني','معنا','الكلمات','كلمات','مصطلحات','ارشاداته','تذكر','نشاط','التقويم','الوحده','من','في','علي','الي','عن','ما','هو','هي','الذي','التي','وما','بين','لله','الله']);
const strip = h => String(h).replace(/<br\s*\/?>|<\/(p|li|div)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const keyWords = h => { const out = []; String(h).replace(/\([^)]*\)/g, '').split(/[\s:،؛·\-–—؟?!.,«»"'()]+/).forEach(w => { const l = loose(w).replace(/^(ال|وال|بال|لل)/, ''); if (l.length >= 3 && !STOP.has(loose(w)) && !STOP.has(l) && !out.includes(w.replace(/[ًٌٍَُِّْ]/g, ''))) out.push(w.replace(/[ًٌٍَُِّْ]/g, '')); }); return out; };
const AUTO_OV = [], AUTO = [], GRP = [];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
UNITS_META.forEach(M => M.groups.forEach(g => {
  const k = keyWords(g.t.replace(/^[^:]*:/, '')); const its = g.items.map(id => ITEMS[id]).filter(i => i.kind !== 'entry');
  if (k.length && its.length) GRP.push([k, `<b>${g.t}</b>: ` + its.map(i => `${i.t.replace(/^[^:]*:\s*/, '')} (ص ${ar(i.p[0])})`).join('، ') + '. اسألْ عن أيٍّ منها.']);
}));
Object.values(ITEMS).forEach(it => {
  const tk = keyWords(it.t.replace(/^(الدرسُ|الوحدةُ|الوحدة)\s*[^:]*:/, ''));
  const heads = (it.blocks.learn || []).filter(b => b.type === 'text' || b.type === 'cmap').map(b => (b.h || b.root || '').replace(/\s*\(ص[^)]*\)/, ''));
  if (tk.length && it.kind !== 'entry') AUTO_OV.push([tk, `<b>${it.t}</b> (ص ${it.p[0] === it.p[1] ? ar(it.p[0]) : ar(it.p[0]) + '–' + ar(it.p[1])}). فيه: ${heads.filter(Boolean).join('، ')}. اسألْ عن أيٍّ منها، أو افتحِ الدرسَ.`]);
  (it.blocks.learn || []).forEach(b => {
    if (b.type !== 'text') return;
    const t = strip(b.html); if (t.length < 25) return;
    const hk = keyWords(b.h);
    AUTO.push([[...hk, ...tk.slice(0, 2)].filter((v, i, a) => a.indexOf(v) === i), `<b>${b.h}</b><br>` + t.slice(0, 520) + (t.length > 520 ? '…' : '')]);
  });
});
export const ALLBOT = [].concat(...MODS.map(m => m.BOT || []), AUTO_OV, GRP, AUTO);
