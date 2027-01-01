// 英文の音声を流す。audio/ の音声ファイルを使い、ファイルを使えないときだけ端末の読み上げにする
import { sentences } from '../core/bank.js';
import { state } from '../core/store.js';
import { AUDIO } from '../data/audio.js';
import { speaker } from '../data/parse.js';
const canTalk = () => 'speechSynthesis' in globalThis && 'SpeechSynthesisUtterance' in globalThis;
export const canSpeak = () => canTalk() || 'Audio' in globalThis;
let run = 0, on = '', player = null;
const rate = () => state().settings.rate || 1;
/** いま読み上げている単元の id。止まっているときは空 */
export const speaking = () => on;
export function stop() { run++; on = ''; player?.pause(); if (canTalk()) speechSynthesis.cancel(); }
/** 単元(「単元#番号」なら、その中の1本)の音声ファイル。音声が何本もある単元を通して聞くときは、順番に並べる */
const files = id => AUDIO[id] ? [id] : Object.keys(AUDIO).filter(k => k.startsWith(id + '#')).sort((a, b) => a.split('#')[1] - b.split('#')[1]);
/** 自然な声の音声ファイルがあるかどうか */
export const recorded = id => files(id).length > 0;
/** id は読み上げる単元、paras は [{i, en}]。段落が変わるたびに onPara(i)、終わったら onEnd()。times 回くり返す */
export function speak(id, paras, onPara, onEnd, times = 1) {
  stop(); const me = ++run, F = files(id); on = id; const live = () => me === run, end = e => { if (live()) { on = ''; onEnd(e); } };
  if (F.length && 'Audio' in globalThis) playFiles(F, paras, live, onPara, end, times, () => talk(paras, live, onPara, end, times)); else talk(paras, live, onPara, end, times);
}
/** 音声ファイルを順に流す。最初の1本を読みこめなければ fail() */
function playFiles(F, paras, live, onPara, end, times, fail) {
  const a = player ||= new Audio(), first = []; let n = 0; F.forEach(k => { first.push(n); n += AUDIO[k].length - 1; });
  let f = 0, left = times, last = -1, heard = false, bad = false; a.preservesPitch = true;
  const load = () => { const [ver] = AUDIO[F[f]]; a.src = `audio/${F[f].replace('#', '.')}.mp3?v=${ver}`; go(); };
  const go = () => { a.playbackRate = a.defaultPlaybackRate = rate(); a.play().catch(e => { if (e.name !== 'AbortError') err(); }); };
  const err = () => { if (!live() || bad) return; bad = true; if (heard) end('audio'); else fail(); };
  a.onerror = err;
  a.ontimeupdate = () => {
    if (!live() || a.paused) return; if (a.currentTime > 0) heard = true; if (a.playbackRate !== rate()) a.playbackRate = rate();
    const c = AUDIO[F[f]].slice(1), k = first[f] + Math.max(0, c.findLastIndex(t => t <= a.currentTime + .1)); if (k !== last && paras[k]) { last = k; onPara(paras[k].i); }
  };
  a.onended = () => {
    if (!live()) return; const again = f === F.length - 1; if (again && --left <= 0) { end(); return; }
    f = again ? 0 : f + 1; setTimeout(() => { if (live()) { if (F.length > 1) load(); else { a.currentTime = 0; go(); } } }, again ? 2500 : 900);
  };
  load();
}
/** まとめて1本にした音声のうち、i 番目の文だけを流す。終わったら onEnd() */
export function speakLine(id, i, en, onEnd) {
  stop(); const me = ++run, R = AUDIO[id]; on = id; const live = () => me === run, end = e => { if (live()) { stop(); onEnd(e); } }, other = () => { if (live()) talk([{ i, en }], live, () => {}, end, 1); };
  if (!R || !('Audio' in globalThis)) { other(); return; }
  const a = player ||= new Audio(), from = R[i + 1], to = R[i + 2] ? R[i + 2] - .3 : Infinity, seek = () => { if (live()) a.currentTime = Math.max(0, from - .1); }; let bad = false;
  const err = () => { if (!bad && live()) { bad = true; other(); } };
  a.preservesPitch = true; a.onerror = err; a.onended = () => end(); a.ontimeupdate = () => { if (live() && a.currentTime >= to) end(); };
  a.src = `audio/${id}.mp3?v=${R[0]}`; a.addEventListener('loadedmetadata', seek, { once: true }); a.playbackRate = a.defaultPlaybackRate = rate();
  a.play().catch(e => { if (e.name !== 'AbortError') err(); });
}
/** 端末の声。人の声に近いものがあれば、それを選ぶ */
const voice = () => { const V = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)), good = v => /natural|neural|premium|enhanced|google|online/i.test(v.name); return V.find(v => /en[-_]US/i.test(v.lang) && good(v)) || V.find(good) || V.find(v => /en[-_]US/i.test(v.lang)) || V[0]; };
/** 端末の読み上げ。1文ごとに読み、会話文は話す人ごとに声の高さを変える */
function talk(paras, live, onPara, end, times) {
  if (!canTalk()) { end('none'); return; } const who = [];
  const q = paras.flatMap(p => { const [w, en] = speaker(p.en), one = w && w !== 'Question', n = one ? (who.includes(w) ? who.indexOf(w) : who.push(w) - 1) : 0; return sentences(en).map(s => ({ i: p.i, s, pitch: one ? [1.1, .75, 1.4, .95][n % 4] : 1 })); });
  let k = 0, last = -1, left = times; const v = voice();
  const next = () => { if (!live()) return; if (k === q.length && --left > 0) { k = 0; last = -1; setTimeout(next, 2500); return; } const x = q[k++]; if (!x) { end(); return; } if (x.i !== last) { last = x.i; onPara(x.i); } const u = new SpeechSynthesisUtterance(x.s.replace(/\[\d\]/g, '…')); u.lang = v?.lang || 'en-US'; if (v) u.voice = v; u.rate = rate(); u.pitch = x.pitch; u.onend = next; u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') end(e.error); }; speechSynthesis.speak(u); };
  next();
}
