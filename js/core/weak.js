// 弱点分析。まちがえ方の記録と定着度から、次に解くべき問題を選ぶ(画面には依存しない)
import { GEN, byLine } from './bank.js';
import { state } from './store.js';
const DAY = 864e5;
export const CAUSE = {
  word: ['単語を知らなかった', '知らなかった語を鉄壁でさがし、本文の1文といっしょに読み返しましょう。文の中で出会った語は忘れにくくなります。'],
  form: ['文の形がとれなかった', '「精読」の構文を読み、同じ文を、主語と動詞に印をつけながら訳してみましょう。文法の「長い文の骨組みを見つける」も近道です。'],
  find: ['根拠の場所がわからなかった', '1段落ごとに10字のメモを書きながら読みましょう。解説の「根拠」を本文で確かめ、設問のどの言葉が手がかりだったかを見ます。'],
  para: ['選択肢の言いかえに迷った', '正解と根拠の文を並べて、どの言葉がどう言いかえられたかを線で結びましょう。誤答は「どこが本文とちがうか」を一言で言います。'],
  time: ['時間が足りなかった', '一度わかった文章を、音声に合わせてくり返し読みましょう。知らない文章を増やすより、読む速さが上がります。'],
};
/** 答え方から、つまずきの種類を推しはかる。本人が選び直せる */
export const guess = (k, r) => { const t = k.split('.')[1]; return t === 'i' || t === 't' ? 'find' : t !== 'q' ? 'form' : (r.inputs || []).some(v => v !== '' && v != null) ? 'para' : 'find'; };
const w = (t, now) => Math.pow(.5, (now - t) / (21 * DAY)); // 3週間で重みが半分
/** 種類ごとの弱さ 0〜。解いたことのないものは対象にしない */
export function ranking(now = Date.now()) {
  const S = state(), m = {}; for (const x of S.miss || []) if (GEN[x.k]) m[x.k] = (m[x.k] || 0) + w(x.t, now);
  return Object.entries(S.skills).filter(([k, v]) => GEN[k] && v.n && m[k]).map(([k, v]) => ({ k, u: GEN[k].u, g: GEN[k].g, s: v.s, n: v.n, v: (1 - v.s) + Math.min(1, m[k] * .3) })).filter(x => x.v >= .5).sort((a, b) => b.v - a.v);
}
/** つまずきの種類ごとの割合 [{c, p}] */
export function causes(now = Date.now()) { const c = {}; let t = 0; for (const x of state().miss || []) { const v = w(x.t, now); if (!CAUSE[x.c]) continue; c[x.c] = (c[x.c] || 0) + v; t += v; } return Object.entries(c).map(([k, v]) => ({ c: k, p: v / t })).sort((a, b) => b.p - a.p); }
/** 弱い単元と、その1つ前の単元(流れの出発点) */
export function units(now = Date.now()) {
  const by = {}; for (const x of ranking(now)) { const b = by[x.u.id] ||= { u: x.u, v: 0, L: [] }; b.L.push(x); b.v += x.v; }
  return Object.values(by).sort((a, b) => b.v - a.v).map(x => { const L = byLine[x.u.line], p = L[L.indexOf(x.u) - 1]; return { ...x, before: p && p.era === x.u.era ? p : null }; });
}
/** 弱点つぶしの問題。まちがえた項目をそのまま、足りなければ弱い種類から */
export function drill(n = 10, now = Date.now()) { const out = []; for (let r = 0; r < 4 && out.length < n; r++) for (const x of ranking(now)) { if (out.length >= n) break; if (x.g.count > r) out.push(x.k); } return out; }
export const ready = () => (state().miss || []).length >= 3 && ranking().length > 0;
