// 音声合成が読みちがえる所を、読ませたい音のつづりに直す(画面の英文は変えない)
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const year = (a, b) => b === '00' ? `${+a} hundred` : a === '20' && b < '10' ? `2 thousand ${+b}` : `${+a} ${b < '10' ? 'oh ' : ''}${+b}`;
const RULES = [
  // 年・時刻・お金
  [/\b(1\d|20)(\d)0s\b/g, (_, a, d) => d === '0' ? `${+a} hundreds` : `${+a} ${TENS[d].replace('y', 'ies')}`],
  [/(?<![$\d,.])\b(1[0-9]|20)(\d\d)\b(?![,:]?\d)/g, (m, a, b) => m === '2000' ? '2 thousand' : year(a, b)],
  [/\b(\d{1,2}):(\d\d)\b/g, (_, h, m) => m === '00' ? h : `${h} ${m < '10' ? 'oh ' : ''}${+m}`],
  [/\$(\d+)\.(\d\d)/g, (_, d, c) => `${d} dollars ${+c}`], [/\$(\d+)/g, (_, d) => `${d} dollar${d === '1' ? '' : 's'}`],
  [/^(\d)\. (?=[A-Z])/g, 'Number $1. '], [/\b([Ee])ighty-eight\b/g, '$1ighty eight'], // 小見出しの番号と、つながって聞こえる数
  // 略語と記号
  [/\bMs\./g, 'Miz'], [/\bMr\./g, 'Mister'], [/\bMrs\./g, 'Missiz'], [/\bDr\./g, 'Doctor'], [/\bHm\./g, 'Hmm.'], [/\[([^\]]+?)([?!])?\]/g, (_, t, e) => t + (e || '.')],
  // つづりが同じで、読み方がちがう語
  [/(?<!been )\bused to\b/g, 'yoost to'], [/(?<!\b(?:in|no|new|its|this) )\buse(s?)\b/g, (_, s) => s ? 'yoozes' : 'yooz'],
  [/\bI read (?=yours|until|at sixteen|the cards|the books|parts)|(?<=clerk )read |(?<=will have )read /g, m => m.replace('read', 'red')],
  [/\bclose (?=the door|a door)/g, 'cloze '], [/\boctopuses live\b/g, 'octopuses liv'], [/\bpaper tears\b/g, 'paper tares'], [/\bthe bow becomes\b/g, 'the bough becomes'], [/\brecord (?=experiments)/g, 're-cord '],
  // 人名・地名
  [/\bnatsukashii\b/g, 'nahtsoo-kahshee'], [/\bEri\b/g, 'Airy'], [/\bKyoto\b/g, 'Kioto'], [/\bDaisuke\b/g, 'Dice-kay'], [/\bIse\b/g, 'Eesay'], [/\bAbe\b/g, 'Ahbay'], [/\bHokkaido\b/g, 'Hock-eyedo'], [/\bEzo\b/g, 'Ezzo'], [/\bEdo\b/g, 'Eddo'], [/\bMiura\b/g, 'Mee-oora'], [/\bTadataka\b/g, 'Tahda-tahka'], [/\bPlato\b/g, 'Playto'], [/\bRio Grande\b/g, 'Rio Grahnday'], [/\bParmentier\b/g, 'Parmentyay'], [/\bIyengar\b/g, 'Eye-yengar'], [/\bMcLean\b/g, 'McLane'], [/\bMcClenachan\b/g, 'McClennahan'],
];
export const say = text => RULES.reduce((s, [a, b]) => s.replace(a, b), text);
