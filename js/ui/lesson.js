// 基礎講座の画面: 課の一覧(#l)と、1課ずつ読むページ(#l-課の名前)
import { $, $$, esc, rich, icon, toast } from './dom.js';
import { UNIT } from '../core/bank.js';
import * as store from '../core/store.js';
import * as sp from './speak.js';
import { LES, LESSON, CHAPS, voiceKey, optionsOf, lessonsOf } from '../data/lesson.js';
const no = x => `第${x.no}課`, mark = x => store.lesson(x.id)?.done ? 3 : store.lesson(x.id) ? 1 : 0;
/** つぎに読む課。中1・2のおさらいは必修にせず、中3から数える。読みかけがあれば、それを先に出す */
export const nextLesson = () => { const on = LESSON[store.state().settings.les]; return on && mark(on) === 1 ? on : LES.find(x => x.ch && x.no > (on?.no || 0) && mark(x) < 3) || LES.find(x => x.ch && mark(x) < 3); };
const row = x => `<li><a href="#l-${x.id}"><i class="st s${mark(x)}" role="img" aria-label="${['まだ', '読みかけ', '', '読んだ'][mark(x)]}"></i><div><b>${esc(x.name)}</b><span>${no(x)}${x.qs.length ? `　確認${x.qs.length}問` : '　読むだけ'}</span></div></a></li>`;
export const lessonList = L => `<ul class="lsl">${L.map(row).join('')}</ul>`;
/** ホームの入り口 */
export function lessonCard() {
  const x = nextLesson(), n = LES.filter(y => mark(y) === 3).length;
  return `<section class="full lsc l-g"><h2>基礎から学ぶ<small>${n} / ${LES.length}課</small></h2><a class="plno" href="#${x ? 'l-' + x.id : 'l'}"><b>${x ? esc(x.name) : '基礎講座をふり返る'}</b><span>${x ? `${no(x)}　${n ? 'つづきから読む' : '問題を解く前に、読んで習う講座です'}` : '全部の課を読み終えました'}</span>${icon('right')}</a><p class="lsa"><a href="#l">課の一覧を見る</a></p></section>`;
}
/** 単元のページに出す、その内容を習う課 */
export const lessonBlock = uid => { const L = lessonsOf(uid); return L.length ? `<section><h2>はじめて習うなら<small>基礎講座</small></h2>${lessonList(L)}</section>` : ''; };
export function listPage(el, { head }) {
  const x = nextLesson();
  el.innerHTML = head('基礎講座', '問題を解く前に、読んで習う。例文の図と音声、その場の確認つき') + `<div class="wrap l-g">${x ? `<div class="row"><a class="btn pri" href="#l-${x.id}">${no(x)}「${esc(x.name)}」を読む</a></div>` : ''}${CHAPS.map(([n, d], i) => { const L = LES.filter(y => y.ch === i); return `<section><h2>${n}<small>${L.filter(y => mark(y) === 3).length} / ${L.length}課</small></h2><p class="lead">${d}</p>${lessonList(L)}</section>`; }).join('')}</div>`;
}
/** 英文の図。語句の下に、文の中での役目を書く */
const KIND = { S: 's', V: 'v', O: 'o', C: 'c', 助: 'v' }, tone = l => l ? KIND[l[0]] || (/^(本当の主語|強)$/.test(l) ? 's' : l === '本当の目的語' ? 'o' : 'm') : '';
const fig = b => `<div class="fig" data-e="${b.i}"><p class="sv" lang="en">${b.ps.map(([l, w]) => `<span class="${tone(l)}">${esc(w)}${l ? `<small lang="ja">${esc(l)}</small>` : ''}</span>`).join(' ')}</p><p class="fj">${esc(b.ja)}${b.note ? `<em>${rich(b.note)}</em>` : ''}</p><button class="ib" data-ls="e" data-i="${b.i}" aria-label="この例文を聞く">${icon('play')}</button></div>`;
const table = b => `<div class="tbw"><table class="lt"><caption>${esc(b.s)}</caption><thead><tr>${b.rows[0].map(c => `<th scope="col">${rich(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${rich(c)}</td>` : `<th scope="row">${rich(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const quiz = (x, i) => `<div class="ck2" data-q="${i}"><p class="q"><small>確認</small>${rich(x.qs[i].q)}</p><div class="choices">${optionsOf(x, i).map((c, j) => `<button class="choice" data-ls="q" data-i="${i}" data-j="${j}">${rich(c)}</button>`).join('')}</div><div class="cka" role="status"></div></div>`;
const KEY = `<details class="skey"><summary>図の記号の見方</summary><dl>${[['S', '主語。〜は、〜が'], ['V', '動詞。〜する、〜である'], ['O', '目的語。〜を、〜に'], ['C', '補語。主語や目的語とイコールになる言葉'], ['M', '時、場所、様子などの説明。なくても文は成り立つ'], ["S' V'", '「もし〜」「〜のとき」など、文の中に入った小さな文の主語と動詞']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></details>`;
const block = (x, b) => b.t === 'H' ? `<h2>${rich(b.s)}</h2>` : b.t === 'T' ? `<p>${rich(b.s)}</p>` : b.t === 'N' ? `<div class="gd warn"><p><b>まちがえやすい所</b>${rich(b.s)}</p></div>` : b.t === 'E' ? fig(b) : b.t === 'G' ? table(b) : b.t === 'W' ? `<div class="wr2"><p class="x" lang="en"><i aria-label="誤り">×</i>${esc(b.f[0])}</p><p class="o" lang="en"><i aria-label="正しい">○</i>${esc(b.f[1])}</p><p>${rich(b.f[2])}</p></div>` : quiz(x, b.i);
export function page(el, id, { topbar }) {
  const x = LESSON[id], a = LES[x.no - 2], b = LES[x.no], key = voiceKey(id), us = x.units.filter(u => UNIT[u]);
  store.openLesson(id);
  el.innerHTML = `<div class="hero slim"><div class="wrap">${topbar()}<p class="exh"><span>${no(x)}　${CHAPS[x.ch][0]}</span>${esc(x.name)}</p></div></div><article class="wrap les l-g">
    <div class="claim lgoal">${rich(x.goal)}</div><div class="rtool"><button class="btn" data-ls="all"></button></div>${KEY}
    ${x.b.map(y => block(x, y)).join('')}
    <section class="lsum"><h2>まとめ</h2><ul class="ngl ok">${x.sum.map(s => `<li>${rich(s)}</li>`).join('')}</ul></section>
    <div class="row"><button class="btn pri" data-ls="done">${b ? '読み終えた。つぎの課へ' : '読み終えた'}</button></div>
    ${us.length ? `<section><h2>問題で確かめる</h2><p class="pre">${us.map(u => `<a class="l-${UNIT[u].line}" href="#u-${u}"><i class="st s${store.level(UNIT[u])}"></i>${esc(UNIT[u].name)}</a>`).join('')}</p></section>` : ''}
    <nav class="pn">${a ? `<a href="#l-${a.id}">${icon('left')}<span>${esc(a.name)}</span></a>` : '<span></span>'}${b ? `<a href="#l-${b.id}"><span>${esc(b.name)}</span>${icon('right')}</a>` : ''}</nav></article>`;
  let one = -1; // いま流している例文。まとめて流しているときは -1
  const paint = (i = -1) => { const on = sp.speaking() === key, all = $('[data-ls=all]', el); if (!all) return; all.innerHTML = `${icon(on && one < 0 ? 'stop' : 'play')}<span>${on && one < 0 ? '止める' : '例文をまとめて聞く'}</span>`; $$('.fig', el).forEach(f => { const me = on && +f.dataset.e === i; f.classList.toggle('now', me); $('.ib', f).innerHTML = icon(me && one >= 0 ? 'stop' : 'play'); }); };
  const end = err => { one = -1; paint(); if (err) toast('音声を流せませんでした。電波のよい所で、もう一度試してください'); };
  paint();
  el.onclick = e => {
    const t = e.target.closest('[data-ls]'); if (!t) return; const d = t.dataset, i = +d.i, on = sp.speaking() === key;
    if (d.ls === 'all') { const was = on && one < 0; sp.stop(); one = -1; if (was) { paint(); return; } sp.speak(key, x.exs.map((en, j) => ({ i: j, en })), j => { paint(j); $(`.fig[data-e="${j}"]`, el)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, end); paint(); }
    else if (d.ls === 'e') { const was = on && one === i; sp.stop(); one = -1; if (was) { paint(); return; } one = i; sp.speakLine(key, i, x.exs[i], end); paint(i); }
    else if (d.ls === 'q') {
      const box = t.closest('.ck2'), q = x.qs[i], opts = optionsOf(x, i), ok = opts[+d.j] === q.a; if (box.classList.contains('dn')) return; box.classList.add('dn');
      $$('.choice', box).forEach((c, j) => { c.disabled = true; if (opts[j] === q.a) c.classList.add('good'); else if (c === t) c.classList.add('bad'); });
      $('.cka', box).innerHTML = `<p><b class="${ok ? 'ok' : 'ng'}">${ok ? '正解' : '正解は「' + rich(q.a) + '」'}</b>${rich(q.s)}</p>`; store.answerLesson(id, i, ok);
    }
    else if (d.ls === 'done') { sp.stop(); store.finishLesson(id); location.hash = b ? '#l-' + b.id : '#l'; }
  };
}
export const leave = () => { if (sp.speaking().startsWith('les-')) sp.stop(); };
