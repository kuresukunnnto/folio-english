// 音声にする英文の一覧を書き出す: node tools/clips.mjs > clips.json
import { createHash } from 'node:crypto';
import { READS } from '../js/core/bank.js';
import { plain, speaker } from '../js/data/parse.js';
import { say } from './say.mjs';
const out = [];
for (const u of READS) for (const g of u.groups ? u.groups.keys() : [undefined]) {
  const lines = u.body.filter(b => b.t === 'p' && (g === undefined || b.g === g)).map(b => {
    const [who, en] = speaker(b.en), text = plain(en).replace(/\[\d\]/g, '…'), s = say(text);
    return { who, text, ...(s !== text && { say: s }) };
  });
  const tag = createHash('md5').update(JSON.stringify([u.era, lines])).digest('hex').slice(0, 8); // 英文と読み方の版
  out.push({ key: g === undefined ? u.id : `${u.id}#${g}`, era: u.era, tag, lines });
}
console.log(JSON.stringify(out));
