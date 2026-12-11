// حلّ مراجع الآيات من مجموعة البيانات الموثّقة (quran-data.js) — وحدة نقيّة تُختبر أيضًا بـ node
import { QV, SURAH_NAME } from './quran-data.js';
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
// هيكل الكلمة بلا تشكيل ولا علامات وقف (للمطابقة فقط)
export const skel = w => String(w).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ا/g, '');
const STOP = /[\u06D6-\u06DC]+$/;
/** يحلّ مرجعًا من الصيغة S:A أو S:A1-A2 أو S:A:كلمة1:كلمة2 ← {words, text, ayat, label} */
export function quranRef(spec) {
  const [S, A, w1, w2] = spec.split(':');
  const nth = (words, token, from) => { const [w, n] = token.split('@'); let k = +n || 1, i = from; for (; i < words.length; i++) if (skel(words[i]) === skel(w) && --k === 0) return i; return -1; };
  const label = `سورة ${SURAH_NAME[S]}: ${AR(A)}`;
  if (/^\d+-\d+$/.test(A)) {
    const [a1, a2] = A.split('-').map(Number); const parts = []; const words = [];
    for (let a = a1; a <= a2; a++) { const t = QV[S + ':' + a]; if (!t) return null; parts.push(t); }
    const html = parts.map((t, i) => t + ` <span class="ay">${AR(a1 + i)}</span>`).join(' ');
    parts.forEach(t => words.push(...t.split(' ')));
    return { words, html, text: parts.join(' '), label: `سورة ${SURAH_NAME[S]}: ${AR(a1)}–${AR(a2)}` };
  }
  const t = QV[S + ':' + A]; if (!t) return null;
  let words = t.split(' ');
  if (w1) { const i = nth(words, w1, 0); const j = nth(words, w2 || w1, i < 0 ? 0 : i); if (i < 0 || j < 0) return null; words = words.slice(i, j + 1); if (j < t.split(' ').length - 1) words[words.length - 1] = words[words.length - 1].replace(STOP, ''); }
  return { words, html: words.join(' '), text: words.join(' '), label };
}
