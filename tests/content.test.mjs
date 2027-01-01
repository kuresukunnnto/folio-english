// 教材の検査: 本文と設問の食いちがい、選択肢の重複、模試の題数、オフライン用の一覧
import fs from 'node:fs'; import { ROOT, ok, done } from './load.mjs';
const B = await import('../js/core/bank.js'), { plain } = B, { PICS } = await import('../js/data/pics.js'), { canDraw } = await import('../js/data/draw.js');
ok(new Set(B.UNITS.map(u => u.id)).size === B.UNITS.length, '単元の名前の重複');
for (const u of B.READS) {
  const paras = u.body.filter(b => b.t === 'p').map(b => plain(b.en)), all = paras.join('\n'), raw = u.body.map(b => b.en || '').join('\n');
  ok(B.formOf(u), `${u.id} 形式の分類 ${u.form}`); ok(u.body.every(b => b.ja), `${u.id} 訳の抜け`); ok(u.sum && u.syn.length && u.seq.length >= (u.form === '要約' ? 1 : u.era === '中1・2' || u.dai ? 3 : 4 - (u.form === '和訳')), `${u.id} 要約・構文・設問`);
  u.gloss.forEach(g => ok(all.toLowerCase().includes(g.w.toLowerCase()), `${u.id} 語注が本文にない: ${g.w}`));
  u.trans.forEach(t => ok(all.includes(plain(t.en)), `${u.id} 和訳の文が本文にない`));
  u.qs.forEach((q, i) => { ok(q.ev === '*' || paras.some(p => p.includes(plain(q.ev))), `${u.id} 設問${i + 1}の根拠が本文にない`); ok(q.w.length >= 3 && new Set([q.a, ...q.w]).size === q.w.length + 1, `${u.id} 設問${i + 1}の選択肢`); ok(q.s, `${u.id} 設問${i + 1}の解説`); });
  // 共通テスト型: 配点、いくつか選ぶ問題、イラスト、1本ごとの音声
  if (u.dai) {
    ok(u.pt?.length === u.seq.length, `${u.id} 配点の数`); u.syn.forEach(([e]) => ok(all.includes(plain(e)) || raw.includes(e), `${u.id} 構文の英文が本文にない: ${e.slice(0, 60)}`));
    u.ts.forEach((q, i) => ok(new Set([...q.a, ...q.w]).size === 5 && q.a.length === (q.any ? 2 : 4) && q.s && q.q, `${u.id} 選んで組み合わせる${i + 1}`));
    [...u.qs.flatMap(q => [q.a, ...q.w]), ...u.ts.flatMap(q => [...q.a, ...q.w])].filter(c => c.includes('{{')).forEach(c => ok(canDraw(c), `${u.id} イラスト ${c}`));
    u.qs.forEach((q, i) => ok(/^\{\{/.test(q.a) === q.w.every(w => /^\{\{/.test(w)), `${u.id} 設問${i + 1} イラストと文が混ざる`));
    if (u.listen) { ok(u.groups.every((g, n) => g.times === (u.dai < 3 ? 2 : 1) && u.body.some(b => b.g === n && b.t === 'p') && [...u.qs, ...u.ts].some(q => q.g === n)), `${u.id} 音声と設問の対応`); u.qs.forEach((q, i) => ok(q.ev === '*' || u.body.some(b => b.g === q.g && b.en && plain(b.en).includes(plain(q.ev))), `${u.id} 設問${i + 1}の根拠が、別の音声にある`)); }
  }
  for (const m of raw.matchAll(/\[(\d)\]/g)) ok(m[1] <= u.ins?.ans.length || [...u.qs, ...u.ds].some(q => q.q.includes(`[${m[1]}]`)) || u.os.some(o => o.ja.includes(`[${m[1]}]`)), `${u.id} 空所${m[1]}の設問`);
  // 二次の形式: 下線・空所・誤り探しが、本文とそろっているか
  const under = [...raw.matchAll(/_\(([\da-e])\) /g)].map(m => m[1]), asked = [...u.qs, ...u.ds].map(q => q.q).join('\n');
  if (u.errs.length) { ok(u.errs.length === paras.length && u.errs.every((e, i) => e.p === i + 1), `${u.id} 段落ごとに誤り1つ`); paras.forEach((_, i) => ok(B.marksOf(u, i + 1).map(m => m[1]).join('') === 'abcde', `${u.id} 第${i + 1}段落の下線`)); u.errs.forEach(e => ok(B.marksOf(u, e.p).some(m => m[1] === e.l && m[2] !== e.fix), `${u.id} 第${e.p}段落の正解`)); }
  else under.forEach(n => ok(asked.includes(`下線部(${n})`) || asked.includes(`(${n})`), `${u.id} 下線部(${n})の設問`));
  if (u.ins) { ok(new Set(u.ins.ans).size === u.ins.ans.length && u.ins.ans.every(a => u.ins.choices[a]) && new Set(u.ins.choices).size === u.ins.choices.length, `${u.id} 文補充の正解`); u.ins.ans.forEach((_, i) => ok(raw.includes(`[${i + 1}]`), `${u.id} 空所${i + 1}が本文にない`)); }
  if (u.listen) ok(u.words >= (u.line === 's' ? 300 : u.dai ? 90 : 100) && u.head.length === 0, `${u.id} 台本の長さ ${u.words}`);
  if (u.line === 's' || u.era === '中1・2') u.syn.forEach(([e]) => { const t = e.replace(/\s*(\.\.\.|…).*/, '').replace(/[.]$/, ''); ok(all.includes(plain(t)), `${u.id} 構文の英文が本文にない: ${e.slice(0, 60)}`); });
}
for (const [k, { u, g }] of Object.entries(B.GEN)) for (let i = 0; i < g.count; i++) for (const r of [1, 500, 998]) {
  const p = B.problem({ k, seed: i * 1000 + r }), f = p.fields[0]; ok(p.q && p.hint && p.sol[0], `${k} ${i} 問題文・ヒント・解説`);
  if (f.type === 'choice') ok(new Set(f.choices).size === f.choices.length && (u.line === 's' ? f.choices.length >= 4 : f.choices.length === (p.tag === '表うめ' ? 6 : 4)) && B.grade(f.ans, f) === 'ok', `${k} ${i} 選択肢`);
  else if (f.type === 'pick') { const w = f.ans.split(','); ok(w.length === f.n && B.grade(f.ans, f) === 'ok' && B.grade([...w].reverse().join(','), f) === (f.any ? 'ok' : 'ng') && B.grade(w.slice(1).join(','), f) === 'err' && !B.pickText(f.ans, f).includes('undefined'), `${k} ${i} いくつか選ぶ`); }
  else { const left = f.parts.map((x, j) => j), out = []; let s = f.ans; const go = () => { if (!s) return true; for (const j of [...left]) if (s === f.parts[j] || s.startsWith(f.parts[j] + ' ')) { const o = s; s = s.slice(f.parts[j].length + 1); left.splice(left.indexOf(j), 1); out.push(j); if (go()) return true; s = o; left.push(j); out.pop(); } return false; }; ok(go() && B.grade(out.join(','), f) === 'ok' && f.parts.join(' ') !== f.ans, `${k} ${i} 並べかえ`); }
}
for (const m of B.MOCKS) for (let s = 1; s < 40; s++) { const L = B.makeMock(m, s); ok(L.length === m.n && L.every(B.validItem) && new Set(L.map(x => x.k + '#' + B.itemOf(x.seed))).size === m.n, `模試 ${m.id} ${s} ${L.length}題`); if (/^k[rl]/.test(m.id)) { const by = {}; L.forEach(x => { const u = B.GEN[x.k].u; by[u.dai] = (by[u.dai] || 0) + x.w; }); ok(Object.values(by).join() === (m.id[1] === 'r' ? '6,12,9,12,16,12,16,17' : '28,12,18,12,16,14'), `${m.id} 大問の配点 ${Object.values(by)}`); } if (m.id === 't') ok(L.reduce((a, x) => a + x.w, 0) === 120, `東大型の配点 ${L.reduce((a, x) => a + x.w, 0)}`); }
B.ESS.forEach(e => { ok(e.pts.reduce((a, p) => a + p[2], 0) === 100, `${e.id} 配点`); ok(B.essCheck(e, e.model).every(Boolean), `${e.id} 模範解答が観点を満たす`); const n = B.essLen(e, e.model), lo = e.lo ?? +(e.q.match(/(\d+)〜\d+字/)?.[1] || 0); ok((!e.lim || n <= e.lim) && n >= lo, `${e.id} 模範解答の長さ ${n} (${lo}〜${e.lim})`); ok(e.pts.every(p => p[1].every(w => w.trim())), `${e.id} 観点の語`); if (e.jp && e.lim) ok(e.q.includes(e.lim + '字'), `${e.id} 字数の指定`); if (e.pic) ok(PICS[e.pic], `${e.id} 絵`); });
B.WAZA.forEach(w => ok(B.UNIT[w.unit] && B.GEN[w.drill], `奥の手 ${w.id}`)); ok(B.examplesOf('provide').length > 0, '用例の検索');
const walk = d => fs.readdirSync(ROOT + d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.js') ? [`${d}/${e.name}`] : []), sw = fs.readFileSync(ROOT + 'sw.js', 'utf8'), list = JSON.parse(sw.match(/const APP=(\[[^\]]*\])/)[1]);
walk('js').forEach(f => ok(list.includes(f), `sw.js の一覧にない: ${f}`)); list.filter(f => f !== './').forEach(f => ok(fs.existsSync(ROOT + f), `ファイルがない: ${f}`));
// 同じ住所(github.io)のほかのアプリと混ざらないようにする
ok(JSON.parse(fs.readFileSync(ROOT + 'manifest.webmanifest', 'utf8')).id === '/folio-english/', 'manifest の id'); ok(sw.includes('k.startsWith("folio-")&&k!==CACHE&&k!==AUDIO'), '消すキャッシュは自分の古い版だけ');
// 基礎講座: 章ごとの確認問題、選択肢、つながる単元、英文の文字
{ const { LES, CHAPS, optionsOf } = await import('../js/data/lesson.js'); ok(new Set(LES.map(x => x.id)).size === LES.length && LES.every((x, i) => !i || x.ch >= LES[i - 1].ch), '課の名前と順番');
  CHAPS.forEach(([n, , q], c) => ok(LES.some(x => x.ch === c) && LES.filter(x => x.ch === c).every(x => q ? x.qs.length >= 3 : !x.qs.length), `${n} の確認問題`));
  LES.forEach(x => { ok(x.goal && x.sum.length >= 2 && x.exs.length, `${x.id} ねらい・まとめ・例文`); ok(x.units.every(u => B.UNIT[u]), `${x.id} つながる単元`); x.exs.forEach(e => ok(/^[\x20-\x7e]+$/.test(e), `${x.id} 例文の文字 ${e}`)); x.qs.forEach((q, i) => ok(q.s && new Set([q.a, ...q.w]).size === 3 && optionsOf(x, i).includes(q.a), `${x.id} 確認${i + 1}`)); ok(!/\*\*[^*]*$/.test(JSON.stringify(x.b).replace(/\*\*[^*]+\*\*/g, '')), `${x.id} 太字の閉じ忘れ`); });
}
// 音声ファイル: すべての文章にあり、今の英文から作られていること(tools/audio.py で作り直す)
{ const { AUDIO } = await import('../js/data/audio.js'), { execFileSync } = await import('node:child_process'), clips = JSON.parse(execFileSync('node', [ROOT + 'tools/clips.mjs']));
  clips.forEach(c => { const a = AUDIO[c.key]; ok(a?.length === c.lines.length + 1 && a.slice(1).every((t, i) => !i || t > a[i]), `音声の段落 ${c.key}`); ok(fs.existsSync(`${ROOT}audio/${c.key.replace('#', '.')}.mp3`), `音声ファイル ${c.key}`); ok(a?.[0] === c.tag, `英文か読み方が変わったのに、音声が古い ${c.key}`); });
  ok(Object.keys(AUDIO).every(k => clips.some(c => c.key === k)) && fs.readdirSync(ROOT + 'audio').length === clips.length, '使わない音声'); }
done('教材');
