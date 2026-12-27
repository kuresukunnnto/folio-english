// 教材の本文(read*.js、gram.js、write.js)を読みこむ。1行に1項目、「 | 」で区切る
// 長文の単元
//   # id | レベル | 日本語の題 | 形式 | 分野 | 英語の題
//   S 場面の説明            H 見出しの行 // 見出しの行(メールなど)
//   B 英文の段落            J 直前の段落・表・グラフの訳。[1] は空所、_語句_ は下線部
//   G 題 | 列;列;列 | 値;値;値 | …   (表)      C bar | 題 | 単位 | 項目:値;項目:値   (棒グラフ)
//   W 品詞 本文での形=辞書の形 | 意味   (n名詞 v動詞 a形容詞 d副詞 i熟語 c接続詞 p前置詞)
//   Q 種類 | 問い | 正解 | 誤答 // 誤答 // 誤答 | 根拠になる本文(表やグラフなら *) | 解説
//   (Q の誤答は3つ。二次の単元では4つでもよい)
//   K 構文の英文 | 解説      V 和訳する英文 | 訳例 | 採点のポイント      M 要約
// 二次対策の単元。長文の単元と同じ行に加えて、次の行が使える。本文の下線は _(1) text_ や _(a) text_ と書く
//   $ id | レベル | 日本語の題 | 形式 | 分野 | 英語の題
//   D 種類 | 問い | 上限の字数(0=なし) | 模範解答 | 観点=配点=語,語 // 観点=配点=語,語 | 解説   (記述。配点の合計は100。語はどれか1つあればよい)
//   I 選択肢 // 選択肢 // … | [1]から順に正解の番号 | 解説 // 解説 …   (文補充)
//   F 段落番号 | 記号 | 正しい形 | 解説   (誤り探し。段落の中の _(a) text_ から _(e) text_ のうち1つ)
// 共通テスト型の単元(id が k-r回-大問 か k-l回-大問)。次の行も使える。選択肢の {{名前:条件}} は draw.js のイラストになる
//   A 見出し | 読み上げの回数      ここから次の A までの B・G・C・Q・T が、1本の音声とその設問になる(G と C は、聞く前から見える)
//   T 種類 | 問い | 正解 // 正解 … | 使わない選択肢 // … | 順 か 組 | 根拠 | 解説   (順=正解を並べた順に選ぶ、組=順番は問わない。どちらも全部合って正解)
//   Z 設問ごとの配点(Q と T を、書いた順に)
// 形式が「リスニング」の単元は、本文が台本になる。会話は「名前: 」で始めると、声の高さが変わる
// 文法・英作文の単元
//   @ id | 路線(g文法 c英作文) | レベル | 単元名
//   P 見出し | 本文(**太字**は赤シートで隠れる)     N まちがえやすい所
//   X レベル | 問題 | 正解 | 誤答 // 誤答 // 誤答 | 指針 | 解説 | 注意
//   O 日本語 | 語句 / 語句 / 語句(正しい順。文末の記号は最後の語句につける) | 解説
//   E 日本語 | 英語                             (英作文で使う表現)
// 学習記録は「単元.種類.番号」で残るので、Q・D・I・F・X・O を足すときは単元の最後に足すこと
/** id から、共通テスト型の回と大問の番号を読む */
const kyo = id => { const m = id.match(/^k-[rl](\d)-(\d)$/); return m ? { set: '', no: +m[1], dai: +m[2] } : {}; };
export function parse(...texts) {
  const out = []; let u = null;
  texts.forEach((text, n) => text.split('\n').forEach((raw, i) => {
    const l = raw.trim(); if (!l) return;
    const t = l[0], f = l.slice(2).split(' | ').map(s => s.trim()), bad = m => { throw new Error(`教材${n + 1}の${i + 1}行目: ${m}: ${l.slice(0, 70)}`); };
    const need = (...c) => { if (!c.includes(f.length)) bad(`${t}は${c.join('か')}項目(いまは${f.length})`); };
    if (l[1] !== ' ') bad('行の種類');
    if (t === '#' || t === '$') { need(6); u = { id: f[0], line: t === '#' ? 'r' : 's', listen: f[3] === 'リスニング', era: f[1], name: f[2], form: f[3], topic: f[4], title: f[5], set: '', head: [], body: [], gloss: [], qs: [], syn: [], trans: [], sum: '', pts: [], ng: [], xs: [], os: [], exs: [], ds: [], ins: null, errs: [], ts: [], seq: [], ...kyo(f[0]) }; out.push(u); return; }
    if (t === '@') { need(4); u = { id: f[0], line: f[1], era: f[2], name: f[3], pts: [], ng: [], xs: [], os: [], exs: [], qs: [], body: [], gloss: [], ds: [], ins: null, errs: [], ts: [], seq: [] }; out.push(u); return; }
    if (!u) bad('単元の前に項目がある');
    const last = u.body.at(-1), three = s => { const w = s.split(' // '); if (w.length !== 3 && !(u.line === 's' && w.length === 4) && !(u.dai && w.length === 5)) bad('誤答は3つ(二次は4つ、共通テストの表うめは5つでもよい)'); return w; };
    const gi = u.groups ? { g: u.groups.length - 1 } : {};
    if (t === 'S') u.set = l.slice(2);
    else if (t === 'A') { need(2); (u.groups ||= []).push({ name: f[0], times: +f[1] }); }
    else if (t === 'T') { need(7); const a = f[2].split(' // '), w = f[3].split(' // '); if (!'組順'.includes(f[4])) bad('Tは組か順'); u.seq.push(['t', u.ts.length]); u.ts.push({ kind: f[0], q: f[1], a, w, any: f[4] === '組', ev: f[5], s: f[6], ...gi }); }
    else if (t === 'Z') u.pt = l.slice(2).split(',').map(Number);
    else if (t === 'H') u.head = l.slice(2).split(' // ');
    else if (t === 'B') u.body.push({ t: 'p', en: l.slice(2), ja: '', ...gi });
    else if (t === 'J') { if (!last || last.ja) bad('訳の相手がない'); last.ja = l.slice(2); }
    else if (t === 'G') { if (f.length < 3) bad('表の行がない'); const rows = f.slice(1).map(r => r.split(';')); if (rows.some(r => r.length !== rows[0].length)) bad('表の列の数'); u.body.push({ t: 'table', title: f[0], rows, ja: '', ...gi }); }
    else if (t === 'C') { need(4); u.body.push({ t: 'bar', title: f[1], unit: f[2], data: f[3].split(';').map(x => x.split(':')).map(([n, v]) => [n, +v]), ja: '', ...gi }); }
    else if (t === 'W') { need(2); const [w, d] = f[0].slice(2).split('='); if (!'nvadicp'.includes(f[0][0]) || f[0][1] !== ' ' || !d) bad('Wの書き方'); u.gloss.push({ c: f[0][0], w, d, m: f[1] }); }
    else if (t === 'Q') { need(6); u.seq.push(['q', u.qs.length]); u.qs.push({ kind: f[0], q: f[1].replace(/\\n/g, '\n'), a: f[2], w: three(f[3]), ev: f[4], s: f[5], ...gi }); }
    else if (t === 'K') { need(2); u.syn.push(f); }
    else if (t === 'V') { need(3); u.trans.push({ en: f[0], ja: f[1], pt: f[2] }); }
    else if (t === 'M') u.sum = l.slice(2);
    else if (t === 'P') { need(2); u.pts.push(f); }
    else if (t === 'N') u.ng.push(l.slice(2));
    else if (t === 'X') { need(7); u.xs.push({ lv: +f[0], q: f[1], a: f[2], w: three(f[3]), g: f[4], s: f[5], n: f[6] }); }
    else if (t === 'O') { need(3); u.seq.push(['o', u.os.length]); u.os.push({ ja: f[0], parts: f[1].split(' / '), s: f[2] }); }
    else if (t === 'D') { need(6); u.seq.push(['d', u.ds.length]); u.ds.push({ kind: f[0], q: f[1], lim: +f[2], model: f[3], ja: f[5], pts: f[4].split(' // ').map(p => { const m = p.match(/^(.+)=(\d+)=([^=]+)$/); if (!m) bad(`観点の書き方「${p}」`); return [m[1], m[3].split(',').map(w => w.trim()), +m[2]]; }) }); }
    else if (t === 'I') { need(3); const s = f[2].split(' // '), a = f[1].split(',').map(n => n - 1); if (a.length !== s.length) bad('正解と解説の数'); u.ins = { choices: f[0].split(' // '), ans: a, sols: s }; a.forEach((_, i) => u.seq.push(['i', i])); }
    else if (t === 'F') { need(4); u.seq.push(['f', u.errs.length]); u.errs.push({ p: +f[0], l: f[1], fix: f[2], s: f[3] }); }
    else if (t === 'E') { need(2); u.exs.push(f); }
    else bad('行の種類');
  }));
  return out;
}
/** 空所の番号や下線の印を外した、読むための英文 */
/** 会話文の段落を [話す人, 言葉] に分ける。「From:」のような見出しは、話す人ではない */
export const speaker = en => { const m = en.match(/^(?!(?:Food|From|Message|Lighthouse):)([A-Z][a-z]+): (.+)/); return m ? [m[1], m[2]] : ['', en]; };
export const plain = s => s.replace(/_(?:\([\da-e]\) )?(.+?)_/g, '$1');
