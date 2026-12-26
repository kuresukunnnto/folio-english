// 教材の検査: 本文と設問の食いちがい、選択肢の重複、模試の題数、オフライン用の一覧
import fs from 'node:fs'; import { ROOT, ok, done } from './load.mjs';
const B = await import('../js/core/bank.js'), { plain } = B, { PICS } = await import('../js/data/pics.js');
ok(new Set(B.UNITS.map(u => u.id)).size === B.UNITS.length, '単元の名前の重複');
for (const u of B.READS) {
  const paras = u.body.filter(b => b.t === 'p').map(b => plain(b.en)), all = paras.join('\n'), raw = u.body.map(b => b.en || '').join('\n');
  ok(B.formOf(u), `${u.id} 形式の分類 ${u.form}`); ok(u.body.every(b => b.ja), `${u.id} 訳の抜け`); ok(u.sum && u.syn.length && u.seq.length >= (u.form === '要約' ? 1 : u.era === '中1・2' ? 3 : 4 - (u.form === '和訳')), `${u.id} 要約・構文・設問`);
  u.gloss.forEach(g => ok(all.toLowerCase().includes(g.w.toLowerCase()), `${u.id} 語注が本文にない: ${g.w}`));
  u.trans.forEach(t => ok(all.includes(plain(t.en)), `${u.id} 和訳の文が本文にない`));
  u.qs.forEach((q, i) => { ok(q.ev === '*' || paras.some(p => p.includes(plain(q.ev))), `${u.id} 設問${i + 1}の根拠が本文にない`); ok(q.w.length >= 3 && new Set([q.a, ...q.w]).size === q.w.length + 1, `${u.id} 設問${i + 1}の選択肢`); ok(q.s, `${u.id} 設問${i + 1}の解説`); });
  for (const m of raw.matchAll(/\[(\d)\]/g)) ok(m[1] <= u.ins?.ans.length || [...u.qs, ...u.ds].some(q => q.q.includes(`[${m[1]}]`)) || u.os.some(o => o.ja.includes(`[${m[1]}]`)), `${u.id} 空所${m[1]}の設問`);
  // 二次の形式: 下線・空所・誤り探しが、本文とそろっているか
  const under = [...raw.matchAll(/_\(([\da-e])\) /g)].map(m => m[1]), asked = [...u.qs, ...u.ds].map(q => q.q).join('\n');
  if (u.errs.length) { ok(u.errs.length === paras.length && u.errs.every((e, i) => e.p === i + 1), `${u.id} 段落ごとに誤り1つ`); paras.forEach((_, i) => ok(B.marksOf(u, i + 1).map(m => m[1]).join('') === 'abcde', `${u.id} 第${i + 1}段落の下線`)); u.errs.forEach(e => ok(B.marksOf(u, e.p).some(m => m[1] === e.l && m[2] !== e.fix), `${u.id} 第${e.p}段落の正解`)); }
  else under.forEach(n => ok(asked.includes(`下線部(${n})`) || asked.includes(`(${n})`), `${u.id} 下線部(${n})の設問`));
  if (u.ins) { ok(new Set(u.ins.ans).size === u.ins.ans.length && u.ins.ans.every(a => u.ins.choices[a]) && new Set(u.ins.choices).size === u.ins.choices.length, `${u.id} 文補充の正解`); u.ins.ans.forEach((_, i) => ok(raw.includes(`[${i + 1}]`), `${u.id} 空所${i + 1}が本文にない`)); }
  if (u.listen) ok(u.words >= (u.line === 's' ? 300 : 100) && u.head.length === 0, `${u.id} 台本の長さ ${u.words}`);
  if (u.line === 's' || u.era === '中1・2') u.syn.forEach(([e]) => { const t = e.replace(/\s*(\.\.\.|…).*/, '').replace(/[.]$/, ''); ok(all.includes(plain(t)), `${u.id} 構文の英文が本文にない: ${e.slice(0, 60)}`); });
}
for (const [k, { u, g }] of Object.entries(B.GEN)) for (let i = 0; i < g.count; i++) for (const r of [1, 500, 998]) {
  const p = B.problem({ k, seed: i * 1000 + r }), f = p.fields[0]; ok(p.q && p.hint && p.sol[0], `${k} ${i} 問題文・ヒント・解説`);
  if (f.type === 'choice') ok(new Set(f.choices).size === f.choices.length && (u.line === 's' ? f.choices.length >= 4 : f.choices.length === 4) && B.grade(f.ans, f) === 'ok', `${k} ${i} 選択肢`);
  else { const left = f.parts.map((x, j) => j), out = []; let s = f.ans; const go = () => { if (!s) return true; for (const j of [...left]) if (s === f.parts[j] || s.startsWith(f.parts[j] + ' ')) { const o = s; s = s.slice(f.parts[j].length + 1); left.splice(left.indexOf(j), 1); out.push(j); if (go()) return true; s = o; left.push(j); out.pop(); } return false; }; ok(go() && B.grade(out.join(','), f) === 'ok' && f.parts.join(' ') !== f.ans, `${k} ${i} 並べかえ`); }
}
for (const m of B.MOCKS) for (let s = 1; s < 40; s++) { const L = B.makeMock(m, s); ok(L.length === m.n && L.every(B.validItem) && new Set(L.map(x => x.k + '#' + B.itemOf(x.seed))).size === m.n, `模試 ${m.id} ${s} ${L.length}題`); if (m.id === 't') ok(L.reduce((a, x) => a + x.w, 0) === 120, `東大型の配点 ${L.reduce((a, x) => a + x.w, 0)}`); }
B.ESS.forEach(e => { ok(e.pts.reduce((a, p) => a + p[2], 0) === 100, `${e.id} 配点`); ok(B.essCheck(e, e.model).every(Boolean), `${e.id} 模範解答が観点を満たす`); const n = B.essLen(e, e.model), lo = e.lo ?? +(e.q.match(/(\d+)〜\d+字/)?.[1] || 0); ok((!e.lim || n <= e.lim) && n >= lo, `${e.id} 模範解答の長さ ${n} (${lo}〜${e.lim})`); ok(e.pts.every(p => p[1].every(w => w.trim())), `${e.id} 観点の語`); if (e.jp && e.lim) ok(e.q.includes(e.lim + '字'), `${e.id} 字数の指定`); if (e.pic) ok(PICS[e.pic], `${e.id} 絵`); });
B.WAZA.forEach(w => ok(B.UNIT[w.unit] && B.GEN[w.drill], `奥の手 ${w.id}`)); ok(B.examplesOf('provide').length > 0, '用例の検索');
const walk = d => fs.readdirSync(ROOT + d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.js') ? [`${d}/${e.name}`] : []), sw = fs.readFileSync(ROOT + 'sw.js', 'utf8'), list = JSON.parse(sw.match(/const APP=(\[[^\]]*\])/)[1]);
walk('js').forEach(f => ok(list.includes(f), `sw.js の一覧にない: ${f}`)); list.filter(f => f !== './').forEach(f => ok(fs.existsSync(ROOT + f), `ファイルがない: ${f}`));
// 同じ住所(github.io)のほかのアプリと混ざらないようにする
ok(JSON.parse(fs.readFileSync(ROOT + 'manifest.webmanifest', 'utf8')).id === '/folio-english/', 'manifest の id'); ok(sw.includes('k.startsWith("folio-")&&k!==CACHE'), '消すキャッシュは自分の古い版だけ');
done('教材');
