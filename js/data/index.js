// 教材をまとめて読みこむ
import { parse, plain } from './parse.js';
import r1 from './read1.js'; import r2 from './read2.js'; import r3 from './read3.js'; import r4 from './read4.js'; import r5 from './read5.js';
import junior from './junior.js'; import listen from './listen.js';
import n1 from './niji1.js'; import n2 from './niji2.js'; import n3 from './niji3.js';
import k1 from './kyote1.js'; import k2 from './kyote2.js'; import kl from './kyol.js';
import gram from './gram.js';
import { TEXT, ESSAYS } from './write.js';
import { TEXT2, ESSAYS2 } from './write2.js';
export { plain };
export const ERAS = ['中1・2', '中3', '高1', '高2', '共通テスト', '標準', '難関', '二次'];
/** 単元。ファイルの順に読み、レベルの低い方から並べる */
export const UNITS = parse(junior, r1, r2, r3, r4, r5, n1, n2, n3, listen, k1, k2, kl, gram, TEXT, TEXT2).map((u, i) => [u, i]).sort((a, b) => ERAS.indexOf(a[0].era) - ERAS.indexOf(b[0].era) || a[1] - b[1]).map(x => x[0]);
/** 英作文の課題と、二次対策の記述問題(jp)。どちらも観点ごとに採点する */
export const ESS = [...ESSAYS, ...ESSAYS2, ...UNITS.flatMap(u => u.ds.map((d, i) => ({ ...d, id: `${u.id}~${i}`, unit: u.id, jp: true, lvl: 4, words: [] })))];
UNITS.forEach(u => {
  u.ess = ESS.filter(e => e.unit === u.id).map(e => e.id);
  u.words = u.body.filter(b => b.t === 'p').reduce((a, b) => a + plain(b.en).split(/\s+/).length, 0);
});
