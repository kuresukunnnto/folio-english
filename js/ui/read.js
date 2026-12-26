// 長文の画面: 本文(語注・段落ごとの訳・音声・読む速さ)、設問、精読、訳と要約
import { $, $$, esc, rich, icon, tabs, tabOf, setTab, toast, fmtTime } from './dom.js';
import { problem, grade, passItems, plain, evPara, LINES } from '../core/bank.js';
import * as store from '../core/store.js';
import { CAUSE, guess } from '../core/weak.js';
import * as sp from './speak.js';
const st = store.state, reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------- 本文 ---------- */
/** 段落の英文をHTMLにする。空所・下線・語注・根拠の印をつける */
function enHTML(en, gloss, evs = []) {
  // 印は元の文の位置で持ち、重なったら先のものを優先する
  let src = '', under = []; en.split(/(_.+?_)/).forEach(p => { if (/^_.+_$/.test(p)) { under.push([src.length, src.length + p.length - 2]); src += p.slice(1, -1); } else src += p; });
  const open = {}, close = {}, put = (a, b, o, c) => { (open[a] ||= []).push([b - a, o]); (close[b] ||= []).push([b - a, c]); };
  under.forEach(([a, b]) => put(a, b, '<u>', '</u>'));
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
/** 本文。ja=訳のボタンをつける、evs=[[設問番号, 根拠の文]] */
export function bodyHTML(u, { ja = false, evs = [], gloss = true } = {}) {
  const G = gloss ? u.gloss.map(g => ({ ...g })) : []; let n = 0;
  return `${u.head.length ? `<div class="mh2">${u.head.map(h => { const i = h.indexOf(': '); return `<p><b>${esc(h.slice(0, i))}</b>${esc(h.slice(i + 2))}</p>`; }).join('')}</div>` : ''}${u.body.map((b, i) => `<div class="para${b.t === 'p' ? '' : ' fig'}" data-p="${i}">${b.t === 'p' ? `<p lang="en"><small class="pn2">${++n}</small>${enHTML(b.en, G, evs)}</p>` : b.t === 'table' ? tableHTML(b) : barHTML(b)}${ja ? `<button class="jb" data-ja="${i}" aria-expanded="false">訳</button><p class="ja" hidden>${esc(b.ja)}</p>` : ''}</div>`).join('')}`;
}

/* ---------- 画面 ---------- */
let U = null, tm = null, quiet = false, showTxt = false, T0 = 0, pos = { t: 0, q: 0 };
const T = u => [['text', '本文'], ['qs', `設問<small>${u.qs.length}</small>`], ['deep', '精読'], ['all', '訳・要約']];
export function leave() { sp.stop(); if (tm) { clearInterval(tm.id); tm = null; } }
/** hero は、単元の見出しを返す関数(app.js) */
export function render(main, u, hero) {
  if (U !== u) { quiet = false; showTxt = false; pos = { t: 0, q: 0 }; } U = u; leave(); T0 = Date.now(); const tb = T(u).some(t => t[0] === tabOf('r', 'text')) ? tabOf('r', 'text') : 'text';
  main.innerHTML = `${hero()}${tabs('r', T(u), tb)}<div class="wrap rd l-r">${{ text, qs, deep, all }[tb](u)}</div>`; bind(main, u, hero);
}
const title = u => `<header class="rt1"><h2 lang="en">${esc(u.title)}</h2><p>${u.set ? esc(u.set) : ''}</p></header>`;
function text(u) {
  const r = st().read[u.id], rate = st().settings.rate || 1;
  return `<div class="rtool">${sp.canSpeak() ? `<button class="btn" data-r="say">${icon('play')}<span>音声</span></button><select data-r-rate aria-label="音声の速さ">${[.7, .85, 1, 1.15, 1.3].map(x => `<option value="${x}" ${x === rate ? 'selected' : ''}>${x}倍</option>`).join('')}</select><button class="chip" data-r="quiet" aria-pressed="${quiet}">耳だけ</button>` : ''}<button class="chip" data-r="allja" aria-pressed="false">全部の訳</button></div>
  ${title(u)}<article class="passage${quiet ? ' quiet' : ''}" id="psg">${bodyHTML(u, { ja: true })}</article>
  <p class="lead">点線の語を押すと、意味が出ます。</p>
  <div class="rfoot"><p id="rst"><b>${u.words}語</b>${r ? `　${r.n}回読んだ${r.wpm ? `　前回 1分${r.wpm}語` : ''}` : ''}</p><button class="btn" data-r="time">時間を計って読む</button><button class="btn pri" data-r="toq">設問へ</button></div>`;
}
/** 設問の採点状態 {a:{番号:選んだ番号}, seed, done, mid:{番号:[理由,記録id]}} */
const D = u => store.draft(u.id) || { a: {}, seed: 499, done: 0 };
const prob = (u, d, i) => problem({ k: u.id + '.q', seed: i * 1000 + d.seed });
function qs(u) {
  const d = D(u), P = u.qs.map((_, i) => prob(u, d, i)), ok = P.filter((p, i) => grade(d.a[i], p.fields[0]) === 'ok').length, evs = d.done ? u.qs.map((q, i) => [i + 1, plain(q.ev)]).filter(e => e[1] !== '*') : [];
  return `<div class="split${showTxt ? ' txt' : ''}"><div class="sp-t">${title(u)}<article class="passage" id="psg">${bodyHTML(u, { evs })}</article></div><div class="sp-q">
    ${d.done ? `<div class="scr"><p class="big">${ok}<small>/ ${P.length}問</small></p><p>${ok === P.length ? '全問正解です。「精読」で構文も確かめましょう。' : '根拠の文に、本文で印をつけました。どこを読めばよかったかを確かめましょう。'}</p><button class="btn" data-r="again">もう一度解く</button></div>` : ''}
    <ol class="qlist">${P.map((p, i) => { const f = p.fields[0], v = d.a[i], good = v === f.ans, m = d.mid?.[i], pa = evPara(u, u.qs[i]); return `<li class="qi${d.done ? good ? ' ok' : ' ng' : ''}"><p class="qk">${esc(u.qs[i].kind)}${d.done ? `<b>${good ? '○' : v === undefined ? '空欄' : '✓'}</b>` : ''}</p><div class="q" lang="en">${rich(p.q)}</div><div class="choices">${f.choices.map((c, j) => `<button class="choice${d.done ? String(j) === f.ans ? ' good' : String(j) === v ? ' bad' : '' : ''}" lang="en" data-qc="${i}|${j}" aria-pressed="${v === String(j)}" ${d.done ? 'disabled' : ''}>${rich(c)}</button>`).join('')}</div>${d.done ? `<div class="exp"><p>${rich(u.qs[i].s)}</p>${pa ? `<button class="evb" data-r="ev" data-n="${i + 1}">根拠　第${pa}段落を見る</button>` : ''}${m ? `<div class="why"><p>つまずいたのは?</p><div class="chips">${Object.entries(CAUSE).map(([c, [n]]) => `<button class="chip" data-qw="${i}|${c}" aria-pressed="${m[0] === c}">${n}</button>`).join('')}</div></div>` : ''}</div>` : ''}</li>`; }).join('')}</ol>
    ${d.done ? '<div class="row"><button class="btn pri" data-tb="r|deep">精読へ</button><button class="btn" data-go="t">ほかの長文</button></div>' : `<div class="row"><button class="btn pri" data-r="mark">答え合わせ</button></div>`}</div></div>
    <button class="swp" data-r="swap">${showTxt ? '設問を見る' : '本文を見る'}</button>`;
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
  <section><h2>全訳</h2><div class="pair">${u.body.map(b => `<div>${b.t === 'p' ? `<p lang="en">${enHTML(b.en, [])}</p>` : b.t === 'table' ? tableHTML(b) : barHTML(b)}<p>${esc(b.ja)}</p></div>`).join('')}</div></section><div class="row"><button class="btn" data-act="psheet" data-u="${u.id}">本文と設問をプリントにする</button></div>`;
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
    const w = e.target.closest('[data-qw]'); if (w) { const [i, cs] = w.dataset.qw.split('|'), d = D(u); d.mid[i][0] = cs; store.draft(u.id, d); store.miss(u.id + '.q', cs, d.mid[i][1]); $$('[data-qw]', w.parentElement).forEach(b => b.setAttribute('aria-pressed', b === w)); return; }
    const b = e.target.closest('[data-r]'); if (!b) return; const a = b.dataset.r;
    if (a === 'say') { if (sp.speaking()) { sp.stop(); say(b, false); } else { say(b, true); sp.speak(u.body.map((x, i) => ({ ...x, i })).filter(x => x.t === 'p').map(x => ({ i: x.i, en: x.en })), i => { $$('.para.now', main).forEach(x => x.classList.remove('now')); const x = $(`[data-p="${i}"]`, main); x?.classList.add('now'); if (!quiet) x?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, err => { say(b, false); $$('.para.now', main).forEach(x => x.classList.remove('now')); if (err) toast('この端末では英語の音声を使えませんでした'); }); } }
    else if (a === 'quiet') { quiet = !quiet; b.setAttribute('aria-pressed', quiet); $('#psg').classList.toggle('quiet', quiet); toast(quiet ? '本文をかくしました。音声だけで聞き取りましょう' : '本文を表示しました'); }
    else if (a === 'allja') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $$('.para .ja', main).forEach(p => { p.hidden = !on; p.previousElementSibling.setAttribute('aria-expanded', on); }); }
    else if (a === 'time') { if (tm) { const sec = Math.round((Date.now() - tm.t) / 1000), wpm = u.words / sec * 60; clearInterval(tm.id); tm = null; if (wpm > 450) { toast('速すぎるので、記録しませんでした'); again(); return; } const v = store.readLog(u.id, u.words, sec); again(); toast(`1分${v}語(${fmtTime(sec)})。記録しました`); } else { const o = $('#rst'); tm = { t: Date.now() }; const f = () => { o.innerHTML = `<b>${fmtTime((Date.now() - tm.t) / 1000)}</b>　読み終わったら押す`; }; f(); tm.id = setInterval(f, 1000); b.textContent = '読み終えた'; b.classList.add('pri'); $('#psg').scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
    else if (a === 'toq') { setTab('r', 'qs'); again(); scrollTo(0, 0); }
    else if (a === 'swap') { pos[showTxt ? 't' : 'q'] = scrollY; showTxt = !showTxt; $('.split').classList.toggle('txt', showTxt); b.textContent = showTxt ? '設問を見る' : '本文を見る'; scrollTo(0, pos[showTxt ? 't' : 'q'] || $('.split').offsetTop - 60); }
    else if (a === 'ev') { const wide = matchMedia('(min-width:960px)').matches; if (!wide && !showTxt) $('[data-r=swap]').click(); const m = $(`mark[data-n="${b.dataset.n}"]`); $$('mark.hit').forEach(x => x.classList.remove('hit')); $$(`mark[data-n="${b.dataset.n}"]`).forEach(x => x.classList.add('hit')); m?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (a === 'mark') { const d = D(u), left = u.qs.filter((_, i) => d.a[i] === undefined).length; if (left && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = `空欄が${left}問。このまま採点する`; return; }
      const sec = Math.min(1800, Math.round((Date.now() - T0) / 1000 / u.qs.length)); d.mid = {};
      u.qs.forEach((_, i) => { const p = prob(u, d, i), ok = grade(d.a[i], p.fields[0]) === 'ok', k = u.id + '.q', seed = i * 1000 + d.seed; store.record(k, ok ? 1 : 0, { seed, sec }); if (!ok) { const id = Date.now() + '-' + i, cs = guess(k, { inputs: [d.a[i]] }); d.mid[i] = [cs, id]; store.miss(k, cs, id); } });
      if (!st().read[u.id]) store.readLog(u.id, u.words, 0); if (st().plan) store.planDone('u:' + u.id); d.done = 1; store.draft(u.id, d); showTxt = false; again(); scrollTo(0, 0); }
    else if (a === 'again') { store.draft(u.id, { a: {}, seed: 1 + Math.floor(Math.random() * 998), done: 0 }); T0 = Date.now(); again(); scrollTo(0, 0); }
  };
  const s = $('#sumt'); if (s) s.oninput = () => { const lim = Math.ceil(u.sum.length / 10) * 10, n = s.value.replace(/\s/g, '').length, c = $('#sumc'); c.textContent = `${n} / ${lim}字`; c.classList.toggle('ov', n > lim); };
  main.onchange = e => { if (e.target.dataset.rRate !== undefined) store.setting('rate', +e.target.value); };
}
const say = (b, on) => { b.innerHTML = `${icon(on ? 'stop' : 'play')}<span>${on ? '止める' : '音声'}</span>`; };
addEventListener('scroll', () => { if (bub) unbub(); }, { passive: true });
