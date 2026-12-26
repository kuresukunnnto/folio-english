// 端末の音声で英文を読み上げる。会話文は、話す人ごとに声の高さを変える
import { sentences } from '../core/bank.js';
import { state } from '../core/store.js';
export const canSpeak = () => 'speechSynthesis' in globalThis && 'SpeechSynthesisUtterance' in globalThis;
let run = 0, on = '';
/** いま読み上げている単元の id。止まっているときは空 */
export const speaking = () => on;
export function stop() { run++; on = ''; if (canSpeak()) speechSynthesis.cancel(); }
const voice = () => { const V = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); return V.find(v => /en[-_]US/i.test(v.lang) && v.localService) || V.find(v => /en[-_](US|GB)/i.test(v.lang)) || V[0]; };
/** id は読み上げる単元、paras は [{i, en}]。1文ごとに読み、段落が変わるたびに onPara(i)、終わったら onEnd()。times 回くり返す */
export function speak(id, paras, onPara, onEnd, times = 1) {
  stop(); const me = ++run, who = []; on = id;
  const q = paras.flatMap(p => { const m = p.en.match(/^([A-Z][a-z]+): (.+)/), n = m && m[1] !== 'Question' ? (who.includes(m[1]) ? who.indexOf(m[1]) : who.push(m[1]) - 1) : 0; return sentences(m ? m[2] : p.en).map(s => ({ i: p.i, s, pitch: m && m[1] !== 'Question' ? [1.1, .75, 1.4, .95][n % 4] : 1 })); });
  let k = 0, last = -1, left = times; const v = voice();
  const next = () => { if (me !== run) return; if (k === q.length && --left > 0) { k = 0; last = -1; setTimeout(next, 2500); return; } const x = q[k++]; if (!x) { on = ''; onEnd(); return; } if (x.i !== last) { last = x.i; onPara(x.i); } const u = new SpeechSynthesisUtterance(x.s.replace(/\[\d\]/g, '…')); u.lang = v?.lang || 'en-US'; if (v) u.voice = v; u.rate = state().settings.rate || 1; u.pitch = x.pitch; u.onend = next; u.onerror = e => { if (me === run && e.error !== 'interrupted' && e.error !== 'canceled') { on = ''; onEnd(e.error); } }; speechSynthesis.speak(u); };
  next();
}
