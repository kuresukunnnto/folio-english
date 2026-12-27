// 長文の画面: 本文(語注・段落ごとの訳・音声・読む速さ)、設問、精読、訳と要約
import { $, $$, esc, rich, ansHTML, icon, tabs, tabOf, setTab, toast, fmtTime, rubHTML } from './dom.js';
import { UNIT, pickText, toggle, problem, grade, unitItems, plain, evPara, essCheck, essScore, essLen, charCount } from '../core/bank.js';
import * as store from '../core/store.js';
import { CAUSE, guess } from '../core/weak.js';
import * as sp from './speak.js';
import { PICS } from '../data/pics.js';
import { isPic } from '../data/draw.js';
const st = store.state, reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------- 本文 ---------- */
/** 段落の英文をHTMLにする。空所・下線・語注・根拠の印をつける */
function enHTML(en, gloss, evs = []) {
  // 印は元の文の位置で持ち、重なったら先のものを優先する
  let src = '', under = []; en.split(/(_.+?_)/).forEach(p => { if (/^_.+_$/.test(p)) { const m = p.match(/^_(?:\(([\da-e])\) )?(.+)_$/); under.push([src.length, src.length + m[2].length, m[1]]); src += m[2]; } else src += p; });
  const open = {}, close = {}, put = (a, b, o, c) => { (open[a] ||= []).push([b - a, o]); (close[b] ||= []).push([b - a, c]); };
  under.forEach(([a, b, l]) => put(a, b, l ? `<u data-l="(${l})">` : '<u>', '</u>'));
  evs.forEach(([n, ev]) => { const a = src.indexOf(ev); if (a >= 0) put(a, a + ev.length, `<mark data-n="${n}">`, '</mark>'); });
  for (const m of src.matchAll(/\[(\d)\]/g)) put(m.index, m.index + 3, '<span class="blank">', '</span>');
  gloss.forEach((g, i) => { const m = src.match(new RegExp(`(?<![A-Za-z])${reEsc(g.w)}(?![A-Za-z])`, 'i')); if (m && !g.used) { g.used = 1; put(m.index, m.index + m[0].length, `<button class="gl" data-gl="${i}">`, '</button>'); } });
  let out = '', stack = []; // 重なった印は、いったん閉じて開き直す
  for (let i = 0; i <= src.length; i++) {
    const c = close[i]?.length || 0; if (c) { const ends = stack.filter(x => x.end === i); while (ends.some(x => stack.includes(x))) { const keep = []; let x; while ((x = stack.pop()) && !ends.includes(x)) { out += x.c; keep.push(x); } out += x.c; keep.reverse().forEach(y => { out += y.o; stack.push(y); }); } }
    (open[i] || []).sort((a, b) => b[0] - a[0]).forEach(([len, o]) => { const cl = o.startsWith('<u') ? '</u>' : o.startsWith('<m') ? '</mark>' : o.startsWith('<s') ? '</span>' : '</button>'; out += o; stack.push({ end: i + len, o, c: cl }); });
    if (i < src.length) out += esc(src[i]);
  }
  return out.replace(/^([A-Z][A-Za-z]*(?: \(\d+\))?): /, '<b class="who">$1:</b> ');
}
const tableHTML = b => `<div class="tbw"><table class="dt"><caption>${esc(b.title)}</caption><thead><tr>${b.rows[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const barHTML = b => { const mx = Math.max(...b.data.map(d => d[1])); return `<figure class="hb"><figcaption>${esc(b.title)}<small>(${{ 人: 'students' }[b.unit] || esc(b.unit)})</small></figcaption>${b.data.map(([n, v]) => `<div title="${esc(n)}: ${v}"><span>${esc(n)}</span><i><b style="width:${v / mx * 100}%"></b></i><em>${v}</em></div>`).join('')}</figure>`; };
/** 英作文の課題につく絵・表・グラフ */
export const figHTML = e => e.pic ? PICS[e.pic] : e.fig ? `<div class="efig">${e.fig.t === 'table' ? tableHTML(e.fig) : barHTML(e.fig)}</div>` : '';
/** 本文。ja=訳のボタンをつける、evs=[[設問番号, 根拠の文]] */
export function bodyHTML(u, { ja = false, evs = [], gloss = true, only } = {}) {
  const G = gloss ? u.gloss.map(g => ({ ...g })) : []; let n = 0, last = -1;
  // 音声が何本もある単元では、1本ごとに見出しをつける。only はその中の1本だけを出すとき
  const cap = b => { if (b.g === undefined || b.g === last) return ''; last = b.g; return `<h3 class="gh">${esc(u.groups[b.g].name)}</h3>`; };
  return `${u.head.length ? `<div class="mh2">${u.head.map(h => { const i = h.indexOf(': '); return `<p><b>${esc(h.slice(0, i))}</b>${esc(h.slice(i + 2))}</p>`; }).join('')}</div>` : ''}${u.body.map((b, i) => { const no = b.t === 'p' ? ++n : 0; return only !== undefined && b.g !== only ? '' : `${cap(b)}<div class="para${b.t === 'p' ? '' : ' fig'}" data-p="${i}">${b.t === 'p' ? `<p lang="en"><small class="pn2">${no}</small>${enHTML(b.en, G, evs)}</p>` : b.t === 'table' ? tableHTML(b) : barHTML(b)}${ja ? `<button class="jb" data-ja="${i}" aria-expanded="false">訳</button><p class="ja" hidden>${esc(b.ja)}</p>` : ''}</div>`; }).join('')}`;
}
/** 1本の音声についている表とグラフ。聞く前から見せる */
export const boardHTML = (u, g) => u.body.filter(b => b.g === g && b.t !== 'p').map(b => `<div class="para fig">${b.t === 'table' ? tableHTML(b) : barHTML(b)}</div>`).join('');
/** いくつか選ぶ問題。attr(j) は、ボタンにつける印 */
export const pickHTML = (f, v, attr, done) => { const on = v ? v.split(',') : [], ok = f.ans.split(','); return `<p class="pkn">${f.any ? `${f.n}つ選ぶ(順番は問わない)` : `${f.n}つを、順番どおりに押す`}</p><div class="${chCls(f.choices)}">${f.choices.map((c, j) => { const k = on.indexOf(String(j)), a = ok.indexOf(String(j)); return `<button type="button" class="choice pk${done ? a >= 0 ? ' good' : k >= 0 ? ' bad' : '' : ''}" lang="en" ${attr(j)} aria-pressed="${k >= 0}" ${done ? 'disabled' : ''}><i class="pkb">${done ? a >= 0 ? f.any ? '○' : a + 1 : '' : k >= 0 ? f.any ? '✓' : k + 1 : ''}</i><span>${rich(c)}</span></button>`; }).join('')}</div>`; };
/** 選択肢の並べ方。イラストは2列にする */
export const chCls = c => `choices${isPic(c[0]) ? /^\{\{chart/.test(c[0]) ? ' charts' : ' pics' : ''}`;

/* ---------- 音声 ---------- */
const RATES = [.7, .85, 1, 1.15, 1.3], rateSel = () => `<select data-rate aria-label="音声の速さ">${RATES.map(x => `<option value="${x}" ${x === (st().settings.rate || 1) ? 'selected' : ''}>${x}倍</option>`).join('')}</select>`;
const sayIn = (id, label) => { const on = sp.speaking() === id; return `${icon(on ? 'stop' : 'play')}<span>${on ? '止める' : label}</span>`; };
const sayBtn = (id, label, cls = '') => `<button class="btn ${cls}" data-say="${id}" data-label="${label}">${sayIn(id, label)}</button>`;
/** 音声のボタンと、読んでいる段落の印を、いまの状態に合わせる */
const paint = i => { $$('[data-say]').forEach(b => { b.innerHTML = sayIn(b.dataset.say, b.dataset.label); }); $$('.para.now').forEach(x => x.classList.remove('now')); const x = i === undefined ? null : $(`#psg [data-p="${i}"]`); x?.classList.add('now'); return x; };
/** 単元(「単元#番号」なら、その中の1本)の英文を読み上げる。読み上げ中なら止める */
export function toggleSay(key, { times = 1, onDone = () => {} } = {}) {
  if (sp.speaking() === key) { sp.stop(); paint(); return; }
  const [id, g] = key.split('#'), u = UNIT[id];
  sp.speak(key, u.body.map((x, i) => ({ ...x, i })).filter(x => x.t === 'p' && (g === undefined || x.g === +g)).map(x => ({ i: x.i, en: x.en })), i => { const x = paint(i); if (!quiet) x?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, err => { paint(); if (err) toast('音声を流せませんでした。電波のよい所で、もう一度試してください'); onDone(err); }, times);
  paint();
}
export const canHear = sp.canSpeak;
export const hush = () => { sp.stop(); paint(); };
/** リスニングの音声の操作。note には、聞ける回数などを入れる */
export const audioBar = (u, note = '', g) => `<div class="aud">${sayBtn(g === undefined ? u.id : `${u.id}#${g}`, '音声を流す', 'pri')}${rateSel()}<p>${note || `約${Math.max(1, Math.round(u.words / 150))}分。先に設問へ目を通してから流しましょう。`}</p></div>`;

/* ---------- 画面 ---------- */
let U = null, tm = null, quiet = false, showTxt = false, peek = false, T0 = 0, pos = { t: 0, q: 0 };
const T = u => [...(u.listen ? [] : [['text', '本文']]), ['qs', `設問<small>${u.seq.length}</small>`], ...(u.listen ? [['text', '台本']] : []), ['deep', '精読'], ['all', '訳・要約']];
export function leave() { sp.stop(); if (tm) { clearInterval(tm.id); tm = null; } }
/** hero は、単元の見出しを返す関数(app.js) */
export function render(main, u, hero) {
  if (U !== u) { quiet = false; showTxt = false; peek = false; pos = { t: 0, q: 0 }; if (U || u.listen) setTab('r', u.listen ? 'qs' : 'text'); } U = u; leave(); T0 = Date.now(); const tb = T(u).some(t => t[0] === tabOf('r', 'text')) ? tabOf('r', 'text') : 'text', shut = !peek && !D(u).done && (u.listen ? tb !== 'qs' : u.line === 's' && ['deep', 'all'].includes(tb));
  main.innerHTML = `${hero()}${tabs('r', T(u), tb)}<div class="wrap rd l-${u.line}">${shut ? gate(u) : { text, qs, deep, all }[tb](u)}</div>`; bind(main, u, hero);
}
/** 採点する前に、答えの見える画面を開いたとき */
const gate = u => `<div class="gate"><p>設問を解いて採点すると、${u.listen ? '台本と訳' : '訳と解説'}が見られます。</p><div class="row"><button class="btn pri" data-r="toq">設問へ</button><button class="btn" data-r="peek">先に見る</button></div></div>`;
const title = u => `<header class="rt1"><h2 lang="en">${esc(u.title)}</h2><p>${u.set ? esc(u.set) : ''}</p></header>`;
function text(u) {
  const r = st().read[u.id], ja = u.line === 'r' || peek || !!D(u).done;
  return `<div class="rtool">${sp.canSpeak() ? `${sayBtn(u.id, '音声')}${rateSel()}<button class="chip" data-r="quiet" aria-pressed="${quiet}">耳だけ</button>` : ''}${ja ? '<button class="chip" data-r="allja" aria-pressed="false">全部の訳</button>' : ''}</div>
  ${title(u)}<article class="passage${quiet ? ' quiet' : ''}" id="psg">${bodyHTML(u, { ja })}</article>
  <p class="lead">点線の語を押すと、意味が出ます。</p>
  <div class="rfoot"><p id="rst"><b>${u.words}語</b>${r ? `　${r.n}回読んだ${r.wpm ? `　前回 1分${r.wpm}語` : ''}` : ''}</p><button class="btn" data-r="time">時間を計って読む</button><button class="btn pri" data-r="toq">設問へ</button></div>`;
}
/** 設問の採点状態 {a:{番号:答え}, seed, done, mid:{番号:[理由,記録id]}, rub:{番号:観点ごとのチェック}} */
const D = u => store.draft(u.id) || { a: {}, seed: 499, done: 0 };
const probs = (u, d) => unitItems(u, d.seed).map(x => ({ ...problem(x), k: x.k, seed: x.seed }));
const orderHTML = (f, v, i, off) => { const on = v ? v.split(',') : []; return `<div class="field od" data-oi="${i}"><div class="odl" aria-label="並べた語句" lang="en">${on.map(x => `<button type="button" class="wd" data-qo="${x}" ${off ? 'disabled' : ''}>${esc(f.parts[+x])}</button>`).join('') || '<span>下の語句を、順番に押します</span>'}</div>${off ? '' : `<div class="odb" lang="en">${f.parts.map((p, j) => `<button type="button" class="wd" data-qo="${j}" ${on.includes(String(j)) ? 'disabled' : ''}>${esc(p)}</button>`).join('')}</div>`}</div>`; };
const lenHTML = (e, v) => `${essLen(e, v || '')}${e.lim ? ` / ${e.lim}` : ''}字`;
/** 記述問題1問分。採点のあとは、模範解答と観点ごとのチェックを出す */
function writeHTML(e, i, d) {
  const v = d.a[i] || '', rub = d.rub?.[i] || [];
  return `<li class="qi"><p class="qk">${esc(e.kind)}${d.done ? `<b class="pt2">${Math.round(essScore(e, rub) * 100)}<small>点</small></b>` : ''}</p><div class="q">${rich(e.q)}</div><textarea class="esa ja" data-qe="${i}" aria-label="${esc(e.kind)}の答案" placeholder="ここに書くか、紙に書いて見比べます" ${d.done ? 'readonly' : ''}>${esc(v)}</textarea><p class="cnt${e.lim && essLen(e, v) > e.lim ? ' ov' : ''}">${lenHTML(e, v)}</p>${d.done ? `<div class="exp"><h3>模範解答</h3><p class="model">${esc(e.model)}${e.lim ? `<small>(${charCount(e.model)}字)</small>` : ''}</p><p>${rich(e.ja)}</p>${rubHTML(e, rub, i)}</div>` : ''}</li>`;
}
/** 選ぶ問題・並べかえ1問分 */
function itemHTML(u, p, i, d) {
  if (p.ess) return writeHTML(p.ess, i, d);
  const v = d.a[i], done = d.done, m = d.mid?.[i], f = p.fields[0], good = grade(v, f) === 'ok', isQ = /\.[qt]$/.test(p.k), pa = p.ev && p.ev !== '*' ? evPara(u, p) : 0;
  return `<li class="qi${done ? good ? ' ok' : ' ng' : ''}"><p class="qk">${esc(p.tag)}${done ? `<b>${good ? '○' : v ? '✓' : '空欄'}</b>` : ''}</p><div class="q" ${isQ ? 'lang="en"' : ''}>${rich(p.q)}</div>${f.type === 'order' ? orderHTML(f, v, i, done) : f.type === 'pick' ? `<div data-pi="${i}">${pickHTML(f, v, j => `data-qp="${j}"`, done)}</div>` : `<div class="${chCls(f.choices)}">${f.choices.map((c, j) => `<button class="choice${done ? String(j) === f.ans ? ' good' : String(j) === v ? ' bad' : '' : ''}" lang="en" data-qc="${i}|${j}" aria-pressed="${v === String(j)}" ${done ? 'disabled' : ''}>${rich(c)}</button>`).join('')}</div>`}${done ? `<div class="exp">${f.type === 'choice' ? '' : `${f.type === 'pick' && !f.any && v && !good ? `<p class="cite">自分の答え</p><p class="model" lang="en">${rich(pickText(v, f))}</p><p class="cite">正しい順</p>` : ''}<p class="model" lang="en">${ansHTML(f)}</p>`}${(isQ ? p.sol.slice(0, 1) : p.sol).map(x => `<p>${rich(x)}</p>`).join('')}${pa ? `<button class="evb" data-r="ev" data-n="${i + 1}">根拠　第${pa}段落を見る</button>` : ''}${m ? `<div class="why"><p>つまずいたのは?</p><div class="chips">${Object.entries(CAUSE).map(([c, [n]]) => `<button class="chip" data-qw="${i}|${c}" aria-pressed="${m[0] === c}">${n}</button>`).join('')}</div></div>` : ''}</div>` : ''}</li>`;
}
/** 採点の結果。選ぶ問題は正解数、記述は平均点 */
function scoreHTML(P, d) {
  let n = 0, ok = 0, w = 0, sum = 0; P.forEach((p, i) => { if (p.ess) { w++; sum += essScore(p.ess, d.rub?.[i] || []); } else { n++; if (grade(d.a[i], p.fields[0]) === 'ok') ok++; } });
  return `<p class="big">${n ? `${ok}<small>/ ${n}問</small>` : ''}${w ? `<small>${n ? '　' : ''}記述</small>${Math.round(sum / w * 100)}<small>点</small>` : ''}</p><p>${w ? '記述は、使われている言葉から先にチェックをつけました。意味が合っているかまでは判定できないので、模範解答と見比べて直してください。' : ok === n ? '全問正解です。「精読」で構文も確かめましょう。' : '根拠の文に、本文で印をつけました。どこを読めばよかったかを確かめましょう。'}</p>`;
}
function qs(u) {
  const d = D(u), P = probs(u, d), evs = d.done ? P.map((p, i) => [i + 1, plain(p.ev || '*')]).filter(e => e[1] !== '*') : [], hide = u.listen && !d.done && !peek && sp.canSpeak();
  return `<div class="split${showTxt ? ' txt' : ''}${u.listen ? ' lis' : ''}">${hide ? '' : `<div class="sp-t">${title(u)}<article class="passage" id="psg">${bodyHTML(u, { evs })}</article></div>`}<div class="sp-q">
    ${u.listen ? `${hide ? title(u) : ''}${sp.canSpeak() ? u.groups ? '' : audioBar(u) : '<p class="lead">この端末では音声を使えないので、台本を読んで解いてください。</p>'}` : ''}${d.done ? `<div class="scr" id="scr">${scoreHTML(P, d)}<button class="btn" data-r="again">もう一度解く</button></div>` : ''}
    <ol class="qlist">${P.map((p, i) => `${p.grp !== undefined && p.grp !== P[i - 1]?.grp ? `<li class="qg"><h3 class="gh">${esc(u.groups[p.grp].name)}</h3>${sp.canSpeak() ? audioBar(u, `本番では${u.groups[p.grp].times}回流れます。`, p.grp) : ''}${boardHTML(u, p.grp)}</li>` : ''}${itemHTML(u, p, i, d)}`).join('')}</ol>
    ${d.done ? '<div class="row"><button class="btn pri" data-tb="r|deep">精読へ</button><button class="btn" data-go="t">ほかの長文</button></div>' : `<div class="row"><button class="btn pri" data-r="mark">答え合わせ</button></div>`}</div></div>
    ${hide ? '' : `<button class="swp" data-r="swap">${showTxt ? '設問を見る' : '本文を見る'}</button>`}`;
}
const POS = { n: '名', v: '動', a: '形', d: '副', i: '熟', c: '接', p: '前' };
function deep(u) {
  return `<section><h2>構文</h2>${u.syn.map(([e, s]) => `<div class="syn"><p lang="en">${esc(e)}</p><p>${rich(s)}</p></div>`).join('')}</section>
  ${u.trans.length ? `<section><h2>下線部和訳の練習</h2>${u.trans.map((t, i) => `<div class="syn"><p lang="en">${esc(t.en)}</p><textarea class="tra" rows="3" data-tr="${i}" aria-label="自分の訳" placeholder="先に自分で訳してみましょう"></textarea><details><summary>訳例とポイント</summary><p class="model">${esc(t.ja)}</p><p class="gd"><b>採点のポイント</b>${rich(t.pt)}</p></details></div>`).join('')}</section>` : ''}
  <section><h2>この文章の語句<small>${u.gloss.length}</small></h2><dl class="wl2">${u.gloss.map(g => `<div><dt lang="en">${esc(g.d)}<small>${POS[g.c]}</small></dt><dd>${esc(g.m)}</dd></div>`).join('')}</dl><p class="lead">覚えたい語は、鉄壁の見出しにも印をつけておくと、つながって残ります。</p></section>`;
}
function all(u) {
  const lim = Math.ceil(u.sum.length / 10) * 10;
  return `<section><h2>要約</h2><p>この文章を、日本語${lim}字以内でまとめてみましょう。</p><textarea id="sumt" rows="4" aria-label="自分の要約"></textarea><p class="cnt" id="sumc">0 / ${lim}字</p><details><summary>要約の例</summary><p class="model">${esc(u.sum)}</p></details></section>
  <section><h2>全訳</h2><div class="pair">${u.body.map(b => `<div>${b.t === 'p' ? `<p lang="en">${enHTML(b.en, [])}</p>` : b.t === 'table' ? tableHTML(b) : barHTML(b)}<p>${esc(b.ja)}</p></div>`).join('')}</div></section><div class="row"><button class="btn" data-act="psheet" data-u="${u.id}">${u.listen ? '設問と台本' : '本文と設問'}をプリントにする</button></div>`;
}

/* ---------- 操作 ---------- */
let bub = null;
function bubble(btn, g) { bub?.remove(); bub = document.createElement('div'); bub.className = 'bub'; bub.setAttribute('role', 'status'); bub.innerHTML = `<b lang="en">${esc(g.d)}</b><small>${POS[g.c]}</small>${esc(g.m)}`; document.body.append(bub); const r = btn.getBoundingClientRect(), w = bub.offsetWidth, h = bub.offsetHeight; bub.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; bub.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + scrollY + 'px'; }
const unbub = () => { bub?.remove(); bub = null; };
function bind(main, u, hero) {
  const again = () => { const y = scrollY; render(main, u, hero); scrollTo(0, y); };
  unbub();
  main.onclick = e => {
    const gl = e.target.closest('[data-gl]'); if (gl) { bubble(gl, u.gloss[+gl.dataset.gl]); return; } unbub();
    const ja = e.target.closest('[data-ja]'); if (ja) { const p = ja.nextElementSibling; p.hidden = !p.hidden; ja.setAttribute('aria-expanded', !p.hidden); return; }
    const c = e.target.closest('[data-qc]'); if (c) { const [i, j] = c.dataset.qc.split('|'), d = D(u); d.a[i] = j; store.draft(u.id, d); $$('.choice', c.parentElement).forEach(b => b.setAttribute('aria-pressed', b === c)); return; }
    const o = e.target.closest('[data-qo]'); if (o) { const F = o.closest('[data-oi]'), i = +F.dataset.oi, d = D(u); if (d.done) return; const L = d.a[i] ? d.a[i].split(',') : [], x = o.dataset.qo; d.a[i] = (L.includes(x) ? L.filter(v => v !== x) : [...L, x]).join(','); store.draft(u.id, d); F.outerHTML = orderHTML(probs(u, d)[i].fields[0], d.a[i], i, 0); return; }
    const k = e.target.closest('[data-qp]'); if (k) { const F = k.closest('[data-pi]'), i = +F.dataset.pi, d = D(u), f = probs(u, d)[i].fields[0], v = toggle(d.a[i], k.dataset.qp, f.n); if (v === d.a[i]) return toast(`選べるのは${f.n}つです。押すと外せます`); d.a[i] = v; store.draft(u.id, d); F.innerHTML = pickHTML(f, v, j => `data-qp="${j}"`, 0); return; }
    const w = e.target.closest('[data-qw]'); if (w) { const [i, cs] = w.dataset.qw.split('|'), d = D(u); d.mid[i][0] = cs; store.draft(u.id, d); store.miss(probs(u, d)[+i].k, cs, d.mid[i][1]); $$('[data-qw]', w.parentElement).forEach(b => b.setAttribute('aria-pressed', b === w)); return; }
    const b = e.target.closest('button[data-r]'); if (!b) return; const a = b.dataset.r;
    if (a === 'peek') { peek = true; again(); }
    else if (a === 'quiet') { quiet = !quiet; b.setAttribute('aria-pressed', quiet); $('#psg').classList.toggle('quiet', quiet); toast(quiet ? '本文をかくしました。音声だけで聞き取りましょう' : '本文を表示しました'); }
    else if (a === 'allja') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $$('.para .ja', main).forEach(p => { p.hidden = !on; p.previousElementSibling.setAttribute('aria-expanded', on); }); }
    else if (a === 'time') { if (tm) { const sec = Math.round((Date.now() - tm.t) / 1000), wpm = u.words / sec * 60; clearInterval(tm.id); tm = null; if (wpm > 450) { toast('速すぎるので、記録しませんでした'); again(); return; } const v = store.readLog(u.id, u.words, sec); again(); toast(`1分${v}語(${fmtTime(sec)})。記録しました`); } else { const o = $('#rst'); tm = { t: Date.now() }; const f = () => { o.innerHTML = `<b>${fmtTime((Date.now() - tm.t) / 1000)}</b>　読み終わったら押す`; }; f(); tm.id = setInterval(f, 1000); b.textContent = '読み終えた'; b.classList.add('pri'); $('#psg').scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
    else if (a === 'toq') { setTab('r', 'qs'); again(); scrollTo(0, 0); }
    else if (a === 'swap') { pos[showTxt ? 't' : 'q'] = scrollY; showTxt = !showTxt; $('.split').classList.toggle('txt', showTxt); b.textContent = showTxt ? '設問を見る' : '本文を見る'; scrollTo(0, pos[showTxt ? 't' : 'q'] || $('.split').offsetTop - 60); }
    else if (a === 'ev') { const wide = matchMedia('(min-width:960px)').matches; if (!wide && !showTxt) $('[data-r=swap]').click(); const m = $(`mark[data-n="${b.dataset.n}"]`); $$('mark.hit').forEach(x => x.classList.remove('hit')); $$(`mark[data-n="${b.dataset.n}"]`).forEach(x => x.classList.add('hit')); m?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (a === 'mark') {
      const d = D(u), P = probs(u, d), left = P.filter((_, i) => !d.a[i]).length; if (left && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = `空欄が${left}問。このまま採点する`; return; }
      const sec = Math.min(1800, Math.round((Date.now() - T0) / 1000 / P.length)); d.mid = {}; d.rub = {};
      P.forEach((p, i) => {
        if (p.ess) { d.rub[i] = essCheck(p.ess, d.a[i] || ''); store.record(p.ess.id, +essScore(p.ess, d.rub[i]).toFixed(3), { sec, kind: 'ess' }); return; }
        const ok = grade(d.a[i], p.fields[0]) === 'ok'; store.record(p.k, ok ? 1 : 0, { seed: p.seed, sec }); if (ok) return;
        const id = Date.now() + '-' + i, cs = guess(p.k, { inputs: [d.a[i]] }); d.mid[i] = [cs, id]; store.miss(p.k, cs, id);
      });
      if (!st().read[u.id]) store.readLog(u.id, u.words, 0); if (st().plan) store.planDone('u:' + u.id); d.done = 1; store.draft(u.id, d); showTxt = false; again(); scrollTo(0, 0);
    }
    else if (a === 'again') { store.draft(u.id, { a: {}, seed: 1 + Math.floor(Math.random() * 998), done: 0 }); T0 = Date.now(); again(); scrollTo(0, 0); }
  };
  const s = $('#sumt'); if (s) s.oninput = () => { const lim = Math.ceil(u.sum.length / 10) * 10, n = s.value.replace(/\s/g, '').length, c = $('#sumc'); c.textContent = `${n} / ${lim}字`; c.classList.toggle('ov', n > lim); };
  main.oninput = e => { const i = e.target.dataset.qe; if (i === undefined) return; const d = D(u), p = probs(u, d)[+i].ess, c = e.target.nextElementSibling; d.a[i] = e.target.value; store.draft(u.id, d); c.textContent = lenHTML(p, d.a[i]); c.classList.toggle('ov', !!p.lim && essLen(p, d.a[i]) > p.lim); };
  main.onchange = e => {
    const f = e.target.closest('.rub'); if (!f) return; const d = D(u), i = +f.dataset.i, P = probs(u, d), p = P[i].ess, s = +essScore(p, d.rub[i] = $$('[data-r]', f).map(x => x.checked)).toFixed(3); store.draft(u.id, d); store.regrade(p.id, s);
    $('.pt2', f.closest('.qi')).innerHTML = `${Math.round(s * 100)}<small>点</small>`; const n = document.createElement('div'); n.innerHTML = scoreHTML(P, d); $('#scr .big').replaceWith(n.firstElementChild);
  };
}
addEventListener('scroll', () => { if (bub) unbub(); }, { passive: true });
