// 基礎講座(問題を解く前に、読んで習う課)。本文は les1〜3.js。1行に1項目、「 | 」で区切る
//   @ id | 章の番号 | 課の名前 | つながる文法・英作文の単元(,区切り)
//   L この課で、できるようになること      H 見出し      T 説明(**太字**)      N まちがえやすい所
//   E 記号:英語 / 記号:英語 | 訳 | ひとこと(省略可)     (英文の図。記号は S V O C M や「説明」など。なくてもよい)
//   G 題 | 列;列 | 値;値 | …   (表)      W 誤った英文 | 正しい英文 | 理由
//   Q 問い | 正解 | 誤答 // 誤答 | 解説   (その場で答える確認。( ) は空所)      Z まとめ
// 答えた記録は「課の id」と Q の順番で残るので、Q を足すときは課の最後に足すこと
import A from './les1.js'; import B from './les2.js'; import C from './les3.js';
/** 章。[名前, 説明, 確認問題があるか] */
export const CHAPS = [
  ['中1・2のおさらい', '読むだけの説明です。わかっていれば、とばしてかまいません', false],
  ['中3の文法', '高校の文法の土台。確認しながら、ていねいに進みます', true],
  ['文の骨組み', 'S・V・O・C と、かたまりの見方。高校の英語はここから', true],
  ['動詞の形', '時制、完了形、助動詞、受動態', true],
  ['動詞の使い回し', '不定詞、動名詞、分詞、分詞構文', true],
  ['節をつなぐ', '関係詞と接続詞', true],
  ['比較・仮定法・特別な形', '比較、仮定法、否定、倒置、名詞構文など', true],
  ['英文の読み方', '長文を読むための、手順と見分け方', true],
  ['書く・聞く', '英作文とリスニングの、最初の一歩', true],
];
function parse(...texts) {
  const out = []; let u = null;
  texts.forEach((text, n) => text.split('\n').forEach((raw, i) => {
    const l = raw.trim(); if (!l) return; const t = l[0], f = l.slice(2).split(' | ').map(s => s.trim()), bad = m => { throw new Error(`基礎講座${n + 1}の${i + 1}行目: ${m}: ${l.slice(0, 70)}`); };
    const need = (...c) => { if (!c.includes(f.length)) bad(`${t}は${c.join('か')}項目(いまは${f.length})`); }; if (l[1] !== ' ') bad('行の種類');
    if (t === '@') { if (f.length === 3) f.push(''); need(4); u = { id: f[0], ch: +f[1], name: f[2].replace(/ \|$/, ''), units: f[3] ? f[3].split(',') : [], goal: '', b: [], qs: [], exs: [], sum: [] }; out.push(u); return; }
    if (!u) bad('課の前に項目がある');
    if (t === 'L') u.goal = l.slice(2);
    else if ('HTN'.includes(t)) u.b.push({ t, s: l.slice(2) });
    else if (t === 'E') { need(2, 3); const ps = f[0].split(' / ').map(x => x.match(/^(?:([SVOCM][12]?'?|[^\x00-\x7f]{1,6}):)?(.+)$/).slice(1)), en = ps.map(p => p[1]).join(' '); u.b.push({ t, ps, en, ja: f[1], note: f[2] || '', i: u.exs.length }); u.exs.push(en); }
    else if (t === 'G') { const rows = f.slice(1).map(r => r.split(';')); if (rows.length < 2 || rows.some(r => r.length !== rows[0].length)) bad('表の列の数'); u.b.push({ t, s: f[0], rows }); }
    else if (t === 'W') { need(3); u.b.push({ t, f }); }
    else if (t === 'Q') { need(4); u.b.push({ t, i: u.qs.length }); u.qs.push({ q: f[0], a: f[1], w: f[2].split(' // '), s: f[3] }); }
    else if (t === 'Z') u.sum.push(l.slice(2));
    else bad('行の種類');
  }));
  out.forEach((x, i) => { x.no = i + 1; }); return out;
}
export const LES = parse(A, B, C);
export const LESSON = Object.fromEntries(LES.map(x => [x.id, x]));
/** 音声ファイルの名前 */
export const voiceKey = id => 'les-' + id;
/** 文法・英作文の単元から、その内容を習う課をさがす */
export const lessonsOf = uid => LES.filter(x => x.units.includes(uid));
/** 選択肢の並び。正解の位置がかたよらず、いつも同じになるようにする */
export const optionsOf = (x, i) => { const q = x.qs[i], L = [...q.w]; L.splice((x.no * 2 + i * (x.no % 2 ? 1 : 2)) % (L.length + 1), 0, q.a); return L; };
