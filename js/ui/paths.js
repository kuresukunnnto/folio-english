// 目的別の入り口: 二次対策(#n)と、中学英語の復習(#j)。共通の部品は app.js から受けとる
import { esc } from './dom.js';
import { byLine, UNIT, ESSC, MOCKS, READS, EX } from '../core/bank.js';
import * as store from '../core/store.js';
const mock = id => MOCKS.find(m => m.id === id);
const link = u => `<a class="l-${u.line}" href="#u-${u.id}"><i class="st s${store.level(u)}"></i>${esc(u.name)}</a>`;
/** 大学ごとの形式。予備校などが公表している分析(下の SRC)をもとにした、2025〜2026年度ごろの傾向 */
const UNIV = [
  ['東大', '120分', '要約70〜80字、文補充と並べかえ、英作文60〜80語、和文英訳、リスニング(約30分)、誤り探し、和訳、小説・随筆', 't'],
  ['京大', '120分', '長文2題の和訳・内容説明、長い和文英訳、自由英作文80〜100語', 'ky'],
  ['一橋', '120分', '長文2題の和訳・内容説明・空所、絵や写真を70〜100語で描写。リスニングは2025年度から廃止', 'hi'],
  ['名大・阪大・九大・広島大など', '大学による', 'グラフや表の説明、会話の続き、本文について40〜50語で意見、英語や日本語での要約', ''],
];
const SRC = [['東大(原田英語)', 'https://www.haradaeigo.com/2026-todai-eigo/'], ['一橋(Z会)', 'https://www.zkai.co.jp/exam-navi/high/high-kihon/b-hitotsubashi/'], ['京大(Z会)', 'https://www.zkai.co.jp/kyodai-exam/bunseki/eigo/'], ['各大学(啓林館)', 'https://www.shinko-keirin.co.jp/keirinkan/kou/kou_wp/wp-content/uploads/2026/04/2026大学入試分析_英語.pdf']];
const FORM = [['要約', ['要約'], '70〜80字。対立する考えと結論だけを残す'], ['文補充・並べかえ', ['文補充'], '8つの文から選び、5か所に入れる'], ['誤り探し', ['誤り探し'], '段落ごとに1つ。文法と文脈の両方から'], ['和訳', ['和訳'], '指示語と構文を見ぬき、日本語として通す'], ['小説・随筆', ['小説', '随筆'], '和訳、内容説明、心情の総合問題'], ['内容説明', ['内容説明'], '論説の長文を、40〜100字の日本語で説明する'], ['リスニング', ['リスニング'], '講義とインタビュー。前後2本がつながった組もある']];
export function examPage({ head, rdCard, essRows, mockTile }) {
  const E = ESSC.filter(e => e.unit.startsWith('s-')), kinds = [...new Set(E.map(e => e.type))];
  return head('二次対策', '国公立の記述、リスニング、英作文を、形式ごとに') + `<div class="wrap">
    <section><h2>大学ごとの形式</h2><dl class="ut">${UNIV.map(([n, t, f, m]) => `<div><dt>${n}<small>${t}</small></dt><dd>${f}${m ? `<button class="chip" data-mock="${m}">${esc(mock(m).name)}を受ける</button>` : ''}</dd></div>`).join('')}</dl>
    <p class="lead">予備校などの分析をもとにした、最近の傾向です。形式は年によって変わるので、受ける年の過去問で必ず確かめてください。このアプリの問題はすべて書き下ろしで、過去問ではありません。</p><p class="cite">参考: ${SRC.map(([n, u]) => `<a href="${encodeURI(u)}" target="_blank" rel="noopener">${n}</a>`).join('　')}</p></section>
    <section><h2>二次の模試</h2><div class="shelf">${MOCKS.filter(m => m.niji).map(mockTile).join('')}</div></section>
    ${FORM.map(([n, f, d]) => { const L = byLine.s.filter(u => f.includes(u.form)); return `<section><h2>${n}<small>${L.length}本</small></h2><p class="lead">${d}</p><div class="rdl">${L.map(rdCard).join('')}</div></section>`; }).join('')}
    <section><h2>英作文<small>${E.length}題</small></h2><p class="pre">${byLine.c.filter(u => u.era === '二次').map(link).join('')}</p>${kinds.map(k => `<h3>${k}</h3>${essRows(E.filter(e => e.type === k))}`).join('')}</section></div>`;
}
export function juniorPage({ head, rdCard, mockTile }) {
  const J = ['中1・2', '中3'], g = e => byLine.g.filter(u => u.era === e), all = J.flatMap(g), fin = all.filter(u => store.level(u) === 3).length, next = all.find(u => store.level(u) < 3), n = EX.filter(x => J.includes(x.u.era)).length;
  return head('中学英語の復習', `中1から中3の文法を${all.length}単元、${n}の例題で。高校の英文は、この土台の組み合わせです`) + `<div class="wrap">
    <section><h2>まず、どこが抜けているかを見つける</h2><div class="shelf">${mockTile(mock('jh'))}</div><p class="lead">25題を解くと、弱い単元が結果に出ます。その単元だけを復習するのが近道です。</p></section>
    <section><h2>文法<small>定着 ${fin} / ${all.length}</small></h2>${J.map(e => `<h3>${e === '中3' ? '中3' : '中1・中2と、中3の一部'}</h3><p class="pre">${g(e).map(link).join('')}</p>`).join('')}${next ? `<div class="row"><a class="btn pri" href="#u-${next.id}">${esc(next.name)}から始める</a></div>` : ''}</section>
    <section><h2>やさしい長文とリスニング</h2><div class="rdl">${READS.filter(u => J.includes(u.era)).map(rdCard).join('')}</div></section></div>`;
}
