// أدوات بناء الدروس: كلُّ درسٍ كائنٌ بياناتيّ يُرسَم بكتل المحرّك (انظر app.js › BLOCK)
export const PG = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push({ type: 'page', page: i }); return o; };
export const T = (h, page, html) => ({ type: 'text', h, page, html });
export const MC = (h, page, items) => ({ type: 'mcq', h, page, items });
export const TF = (h, page, items) => ({ type: 'tf', h, page, items });
export const OP = (h, page, items) => ({ type: 'open', h, page, items });
export const BL = (h, page, items, bank) => ({ type: 'blank', h, page, items, bank });
export const MT = (h, page, left, right, extra) => ({ type: 'match', h, page, left, right, ...(extra ? { extra } : {}) });
export const SR = (h, page, bins, items) => ({ type: 'sort', h, page, bins, items });
export const SQ = (h, page, items) => ({ type: 'seq', h, page, items });
export const CM = (h, page, root, branches) => ({ type: 'cmap', h, page, root, branches });
export const CD = (h, page, items) => ({ type: 'cards', h, page, items });
export const CK = (h, page, items) => ({ type: 'check', h, page, items });
export const MEMO = (h, srcs) => ({ type: 'memo', h, srcs });
/** درس: learn (أتعلّم) · do (أتدرّب) · memo (أحفظ) · eval (التقويم) */
export const MK = (id, kind, badge, t, s, p, parts) => {
  const { learn = [], doit = [], memo = [], evalu = [] } = parts;
  return { id, kind, badge, t, s, p,
    tabs: [...(learn.length ? [['learn', '📚', 'أتعلّم']] : []), ...(doit.length ? [['do', '✏️', 'أتدرّب']] : []), ...(memo.length ? [['memo', '🧠', 'أحفظ']] : []), ...(evalu.length ? [['eval', '✅', 'التقويم']] : []), ['book', '📄', 'صفحات الكتاب'], ['games', '🎮', 'ألعاب']],
    blocks: { ...(learn.length ? { learn } : {}), ...(doit.length ? { do: doit } : {}), ...(memo.length ? { memo } : {}), ...(evalu.length ? { eval: evalu } : {}), book: PG(p[0], p[1]) } };
};
