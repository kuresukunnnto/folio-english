// 教材をまとめて読みこむ
import { parse, plain } from './parse.js';
import r1 from './read1.js'; import r2 from './read2.js'; import r3 from './read3.js'; import r4 from './read4.js'; import r5 from './read5.js';
import gram from './gram.js';
import { TEXT, ESSAYS } from './write.js';
export { plain };
export const ERAS = ['中3', '高1', '高2', '共通テスト', '標準', '難関'];
export const UNITS = parse(r1, r2, r3, r4, r5, gram, TEXT);
export const ESS = ESSAYS;
UNITS.forEach(u => {
  u.ess = ESS.filter(e => e.unit === u.id).map(e => e.id);
  u.words = u.body.filter(b => b.t === 'p').reduce((a, b) => a + plain(b.en).split(/\s+/).length, 0);
});
