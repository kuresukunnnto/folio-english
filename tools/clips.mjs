// 音声にする英文の一覧を書き出す: node tools/clips.mjs [listen|read] > clips.json
import { createHash } from 'node:crypto';
import { READS } from '../js/core/bank.js';
import { plain } from '../js/data/parse.js';
const kind = process.argv[2] || 'listen', out = [];
for (const u of READS.filter(u => !!u.listen === (kind === 'listen'))) for (const g of u.groups ? u.groups.keys() : [undefined]) {
  const lines = u.body.filter(b => b.t === 'p' && (g === undefined || b.g === g)).map(b => { const m = b.en.match(/^([A-Z][a-z]+): (.+)/); return { who: m?.[1] || '', text: plain(m ? m[2] : b.en).replace(/\[\d\]/g, '…') }; });
  const tag = createHash('md5').update(JSON.stringify([u.era, lines])).digest('hex').slice(0, 8); // 英文の版
  out.push({ key: g === undefined ? u.id : `${u.id}#${g}`, era: u.era, tag, lines });
}
console.log(JSON.stringify(out));
