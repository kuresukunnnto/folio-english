// 問題の台帳: 教材から問題を組み立て、長文・文法・模試・英作文を同じ形で取り出す(画面には依存しない)
import { UNITS, ESS, ERAS, plain } from '../data/index.js';
import { WAZA, WAZA_BY_ID } from '../data/waza.js';
import { state } from './store.js';
export { UNITS, ESS, ERAS, WAZA, WAZA_BY_ID, plain };
export const LINES = { r: '長文', g: '文法', c: '英作文' };
export const LV = ['', '基本', '標準', '発展', '難関'];
/** 学習レベルを、問題の難しさ4段階に直す */
const eraLv = e => [1, 1, 2, 2, 3, 4][ERAS.indexOf(e)];
export const UNIT = Object.fromEntries(UNITS.map(u => [u.id, u]));
export const byLine = Object.fromEntries(Object.keys(LINES).map(l => [l, UNITS.filter(u => u.line === l)]));
/** 長文の形式を、さがしやすい4つにまとめる */
export const FORMS = { 論説: ['論説', '説明文', 'ニュース記事', '伝記'], 物語: ['物語', '小説', '随筆', 'ブログ・随筆'], 会話: ['会話', '討論', 'インタビュー', '2つの意見', 'メール'], 資料: ['グラフ・資料', '案内・広告', '案内と時刻表', '複数資料', 'レビュー比較', 'データと報告', '発表準備'] };
export const formOf = u => Object.keys(FORMS).find(k => FORMS[k].includes(u.form));
export const ESS_BY_ID = Object.fromEntries(ESS.map(e => [e.id, e]));
export const cut = (s, n) => s.length > n ? s.slice(0, n) + '…' : s;
export const wordCount = s => (String(s).match(/[A-Za-z0-9][A-Za-z0-9'’.,%-]*/g) || []).length;

/** 同じ種(seed)からは、いつも同じ問題をつくる */
export function rng(seed) {
  let a = seed >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { f, int: n => Math.floor(f() * n), shuffle: L => { const o = [...L]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; } };
}
const choice = (r, ans, wrong) => { const c = r.shuffle([ans, ...wrong]); return { type: 'choice', choices: c, ans: String(c.indexOf(ans)) }; };

/** 根拠の文がある段落の番号(1から)。表やグラフなら0 */
export const evPara = (u, q) => q.ev === '*' ? 0 : u.body.filter(b => b.t === 'p').findIndex(b => plain(b.en).includes(plain(q.ev))) + 1;
const TIP = { 図表: '条件に番号をつけて、表やグラフに1つずつ当てはめましょう。', 計算: '必要な数字だけを本文から抜き出し、式にしてから計算しましょう。', 指示語: '直前の1〜2文から候補を選び、下線部に入れて読んでみましょう。', 空所: '空所の前後の文が、逆・理由・言いかえ・例のどれでつながるかを決めましょう。', 主旨: '例や数字ではなく、くり返し出てくる主張と、最後の段落を見ましょう。', 順序: 'いちばん最初と、いちばん最後だけを先に決めましょう。', 心情: '気持ちを表す単語より、行動や体の様子を見ましょう。', 推測: '書いてあることを2つ組み合わせて、言えることだけを選びましょう。' };
const ALLEX = UNITS.flatMap(u => u.exs);
const G = {
  q: { name: '長文の設問', n: u => u.qs.length, make(u, i, r) { const q = u.qs[i], p = evPara(u, q); return { pass: u, tag: q.kind, ev: q.ev, q: q.q, fields: [choice(r, q.a, q.w)], hint: TIP[q.kind] || (p ? `第${p}段落をもう一度読みましょう。` : '表やグラフを見直しましょう。'), sol: [q.s, ...(p ? [`根拠(第${p}段落): ${plain(q.ev)}`] : [])] }; } },
  o: { name: '語句を並べかえる', n: u => u.os.length, make(u, i, r) { const o = u.os[i]; let c = r.shuffle(o.parts); for (let t = 0; t < 9 && c.join(' ') === o.parts.join(' '); t++) c = r.shuffle(o.parts); return { q: `日本語に合うように、語句を並べかえなさい。\n**${o.ja}**`, fields: [{ type: 'order', parts: c, ans: o.parts.join(' ') }], hint: `最初は「${o.parts[0]}」です。次に、動詞をさがしましょう。`, sol: [o.s] }; } },
  e: { name: '英作文で使う表現', n: u => u.exs.length, make(u, i, r) { const [ja, en] = u.exs[i], w = r.shuffle(ALLEX.filter(x => x[1] !== en)).slice(0, 3); return { q: `「${ja}」を表すとき、使える表現はどれか。`, fields: [choice(r, en, w.map(x => x[1]))], hint: '日本語を、主語と動詞のある形に言いかえてから選びましょう。', sol: [`**${en}**…${ja}`, 'ほかの選択肢: ' + w.map(x => `${x[1]}…${x[0]}`).join('　')] }; } },
};
/** 例題の型。1題ずつ、指針・解説・注意がつく */
const exGen = (x, i) => ({ id: 'x' + (i + 1), ex: x, lv: x.lv, name: cut(x.q, 46), count: 1, make: (u, _, r) => ({ q: x.q, fields: [choice(r, x.a, x.w)], hint: x.g, sol: [x.s], warn: x.n, guide: x.g }) });
UNITS.forEach(u => {
  u.lv = eraLv(u.era);
  u.gens = [...Object.entries(G).filter(([, g]) => g.n(u) > 0).map(([id, g]) => ({ id, name: g.name, lv: u.lv, count: g.n(u), make: g.make })), ...u.xs.map(exGen)];
});
export const GEN = {}; UNITS.forEach(u => u.gens.forEach(g => { GEN[u.id + '.' + g.id] = { u, g }; }));
export const COUNT = Object.values(GEN).reduce((a, { g }) => a + g.count, 0);
/** 例題の通し番号 */
export const EX = []; export const EXNO = {};
UNITS.forEach(u => u.gens.filter(g => g.ex).forEach(g => { const k = u.id + '.' + g.id; EXNO[k] = EX.length + 1; EX.push({ k, u, g, no: EX.length + 1 }); }));
export const wazaOf = k => WAZA.filter(w => w.drill === k);
export const wazaUnit = id => WAZA.filter(w => w.unit === id);

/** 種(seed)は「項目番号*1000+乱数」。まだ解いていない項目と、まちがえた項目を多めに選ぶ */
export function newSeed(k, avoid = []) {
  const n = GEN[k]?.g.count || 1, bk = state().bk[k] || {}, W = Array.from({ length: n }, (_, i) => avoid.includes(i) ? 0.001 : bk[i] === 2 ? .25 : bk[i] === 1 ? 2 : 1.2);
  let x = Math.random() * W.reduce((a, b) => a + b, 0), i = 0; while (i < n - 1 && (x -= W[i]) > 0) i++; return i * 1000 + 1 + Math.floor(Math.random() * 998);
}
export const itemOf = seed => Math.floor(seed / 1000);
export const valid = k => k.startsWith('e.') ? !!ESS_BY_ID[k.slice(2)] : !!GEN[k];
export const validItem = ({ k, seed }) => valid(k) && (k.startsWith('e.') || itemOf(seed) < GEN[k].g.count);
export function problem({ k, seed }) {
  if (k.startsWith('e.')) { const e = ESS_BY_ID[k.slice(2)]; return { kind: 'ess', ess: e, q: e.q, name: '英作文', u: UNIT[e.unit], lv: e.lvl, fields: [], hint: `使える表現: ${e.words.join(' / ')}`, sol: [e.model] }; }
  const { u, g } = GEN[k], i = itemOf(seed); if (!(i < g.count)) throw new Error(`${k} に項目${i}はない`);
  return { ...g.make(u, i, rng(seed)), kind: 'gen', name: g.ex ? '例題' + EXNO[k] : g.name, u, lv: g.lv };
}

// ---- 採点 ----
export const norm = s => String(s).normalize('NFKC').replace(/[\s・「」『』“”"‘’'()（）.,、。?!-]/g, '').toLowerCase();
/** 並べかえの答え「2,0,1」を英文に直す */
export const orderText = (v, f) => v ? String(v).split(',').map(i => f.parts[+i]).join(' ') : '';
/** 答えの判定 'ok' | 'ng' | 'err'(空欄、並べかけ) */
export function grade(v, f) {
  if (v === '' || v == null) return 'err'; if (f.type === 'choice') return String(v) === f.ans ? 'ok' : 'ng';
  return String(v).split(',').length < f.parts.length ? 'err' : orderText(v, f) === f.ans ? 'ok' : 'ng';
}
/** 英作文で、観点ごとに必要な言葉が入っているかを見る */
const flat = t => String(t).toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
export const essCheck = (e, text) => { const t = flat(text); return e.pts.map(([, ws]) => ws.some(w => t.includes(w.toLowerCase()))); };
export const usesWord = (text, w) => flat(text).includes(w.toLowerCase());

/** 苦手・復習時期・レベルを考えて次の問題を選ぶ */
export function choose(keys, lvs, prev) {
  const sk = state().skills, now = Date.now(); let ks = keys.filter(k => GEN[k] && (!lvs || lvs.includes(GEN[k].g.lv))); if (!ks.length) ks = keys.filter(k => GEN[k]); if (ks.length > 1) ks = ks.filter(k => k !== prev);
  const w = ks.map(k => { const s = sk[k], b = GEN[k].g.count > 1 ? 2.2 : 1; return b * (!s ? 1.2 : 0.35 + (1 - s.s) * 1.4 + (s.due <= now ? 0.6 : 0)); }); let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ks.length; i++) if ((x -= w[i]) <= 0) return ks[i]; return ks[ks.length - 1];
}
export const unitKeys = u => u.gens.map(g => u.id + '.' + g.id);
/** 長文1題分の設問 */
export const passItems = (u, n = 99, r = null) => u.qs.slice(0, n).map((_, i) => ({ k: u.id + '.q', seed: i * 1000 + 1 + (r ? r.int(998) : 499) }));
/** n問の組。同じ項目が2回出ないようにする */
export function makeSet(keys, n, lvs) {
  const out = [], seen = new Set(); let prev = null;
  for (let i = 0; i < n; i++) { let it = null; for (let t = 0; t < 40; t++) { const k = choose(keys, lvs, prev), seed = newSeed(k), id = k + '#' + itemOf(seed); if (!seen.has(id)) { seen.add(id); it = { k, seed }; break; } } if (!it) break; out.push(it); prev = it.k; }
  return out;
}

// ---- 模試のかたち ----
const reads = (...e) => byLine.r.filter(u => e.includes(u.era)), grams = (...e) => byLine.g.filter(u => e.includes(u.era));
const passes = (r, us, n) => r.shuffle(us).slice(0, n).sort((a, b) => UNITS.indexOf(a) - UNITS.indexOf(b)).flatMap(u => passItems(u, 5, r));
const gr = (r, us, n) => r.shuffle(us.flatMap(u => [...u.xs.map((_, i) => ({ k: `${u.id}.x${i + 1}`, seed: 1 + r.int(998) })), ...u.os.map((_, i) => ({ k: u.id + '.o', seed: i * 1000 + 1 + r.int(998) }))])).slice(0, n);
export const MOCKS = [
  { id: 'j', name: '高校入試レベル', note: '中3の長文3題と、文法・並べかえ', n: 20, min: 25, make: r => [...gr(r, grams('中3'), 8), ...passes(r, reads('中3'), 3)] },
  { id: 'h', name: '高1・高2の実力', note: '高校基礎の長文3題と、文法・並べかえ', n: 25, min: 40, make: r => [...gr(r, grams('高1', '高2'), 10), ...passes(r, reads('高1', '高2'), 3)] },
  { id: 'k', name: '共通テスト型 読解', note: '資料・物語・意見文など、長文4題', n: 20, min: 40, make: r => passes(r, reads('共通テスト'), 4) },
  { id: 's', name: '私大・国公立 標準', note: '論説など長文2題と、文法・語法', n: 20, min: 40, make: r => [...gr(r, grams('共通テスト', '標準'), 10), ...passes(r, reads('標準'), 2)] },
  { id: 'd', name: '難関 読解', note: '難関レベルの長文2題。内容説明と空所が中心', n: 10, min: 35, make: r => passes(r, reads('難関'), 2) },
  { id: 'g', name: '文法 総合', note: '4択と並べかえを、全範囲から', n: 20, min: 15, make: r => gr(r, byLine.g, 20) },
  { id: 'e', name: '英作文', note: '2題。自動の判定と自己採点', n: 2, min: 35, make: r => r.shuffle(ESS.filter(e => e.lvl >= 2)).slice(0, 2).map(e => ({ k: 'e.' + e.id, seed: 0 })) },
  { id: 'dx', name: '実力診断', note: '中3から標準まで、少しずつ。始めるレベルを決める', n: 20, min: 30, make: r => [...gr(r, byLine.g, 8), ...['中3', '高1', '高2', '共通テスト'].flatMap(e => { const L = reads(e); return passItems(L[r.int(L.length)], 3, r); })] },
];
export const makeMock = (m, seed) => m.make(rng(seed));
/** 60秒ダッシュ。すぐ答えられる文法の四択だけを使う */
export const SPRINT = { a: ['中3・高1の文法', EX.filter(e => ['中3', '高1'].includes(e.u.era)).map(e => e.k)], b: ['高2からの文法', EX.filter(e => !['中3', '高1'].includes(e.u.era)).map(e => e.k)] };

// ---- 問題集(番号つき) ----
export const BOOKS = [
  { id: 1, name: '文法', mark: '白', note: '4択。指針と注意つき。読むための文法から', line: 'g', kinds: ['x'] },
  { id: 2, name: '並べかえ', mark: '黄', note: '語順の感覚をつける。英作文の土台にもなる', line: 'g', kinds: ['o'] },
  { id: 3, name: '長文', mark: '青', note: '設問を1問ずつ。本文を見ながら解ける', line: 'r', kinds: ['q'] },
];
/** 1冊の1単元分 [{k, i}]。i は項目番号なので、教材を足しても記録はずれない */
export const pages = (b, uid) => UNIT[uid].line !== b.line ? [] : UNIT[uid].gens.filter(g => b.kinds.includes(g.ex ? 'x' : g.id)).flatMap(g => Array.from({ length: g.count }, (_, i) => ({ k: uid + '.' + g.id, i })));
export const bookItem = p => ({ k: p.k, seed: p.i * 1000 + 500 });
export const TOTAL = BOOKS.reduce((a, b) => a + UNITS.reduce((c, u) => c + pages(b, u.id).length, 0), 0) + ESS.length;

// ---- 用例をさがす ----
/** 長文の中から、言葉をふくむ文をさがす。活用した形も、語の先頭が同じなら見つける */
export function examplesOf(word, max = 12) {
  const w = word.trim().toLowerCase(); if (!/^[a-z][a-z' -]+$/.test(w)) return [];
  const stem = w.length > 4 && !w.includes(' ') ? w.replace(/(e|y)$/, '') : w, re = new RegExp(`(^|[^A-Za-z])(${stem.replace(/[-']/g, '\\$&')}[a-z]*)`, 'i'), out = [];
  for (const u of byLine.r) for (const b of u.body) { if (b.t !== 'p' || out.length >= max) continue; for (const s of sentences(b.en)) if (re.test(s) && out.length < max) out.push({ u, s, hit: s.match(re)[2] }); }
  return out;
}
/** 段落を文に分ける(音声と検索に使う) */
export const sentences = en => plain(en).match(/(?:Mrs?\.|Ms\.|Dr\.|[ap]\.m\.|\d\.\d|[^.!?])+(?:[.!?]+["')\]”’]*|$)\s*/g)?.map(s => s.trim()).filter(Boolean) || [plain(en)];
