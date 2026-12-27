"""教材の英文から音声ファイルを作る。

使うもの: pip install kokoro-onnx soundfile、ffmpeg、
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 の kokoro-v1.0.onnx と voices-v1.0.bin
(Kokoro-82M、Apache License 2.0)
使い方: node tools/clips.mjs > /tmp/clips.json && python tools/audio.py /tmp/clips.json モデルのフォルダ
audio/ に mp3、js/data/audio.js に段落の始まる秒数を書く。英文か読み方(tools/say.mjs)が変わった音声だけを作り直す。
"""
import hashlib, json, re, subprocess, sys
from multiprocessing import Pool
from pathlib import Path
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
WPM = {'中1・2': 100, '中3': 105, '高1': 125, '高2': 125, '共通テスト': 126, '標準': 130, '難関': 134, '二次': 134}  # 声ごとの基準の速さから決めるので、できあがりは1割ほど速くなる
FEMALE = {'Emi', 'Aya', 'Woman', 'Lisa', 'Librarian', 'Teacher', 'Ann', 'Cathy', 'Rina', 'Maya', 'Nina', 'Sara', 'Girl', 'Officer', 'Sister', 'Wife', 'Eri', 'Gina', 'Kana', 'Hina', 'Mei', 'Tara', 'Marsh', 'Nora', 'Priya', 'Mika', 'Nao', 'Emma', 'Aoi', 'Lucia', 'Hana', 'Grace', 'Interviewer'}
VOICES = {'f': ['af_heart', 'bf_emma', 'af_bella', 'af_sarah'], 'm': ['am_michael', 'bm_george', 'am_fenrir', 'am_puck']}
SAMPLE = 'The museum opens at ten, but the station is always crowded on Sundays, so we decided to meet at the bookstore instead. Everybody was there on time, and we walked along the river together.'


def cast(clip):
    """話す人ごとに声を決める。同じ音声の中で、声が重ならないようにする"""
    start = int(hashlib.md5(clip['key'].encode()).hexdigest(), 16)
    used, out = {'f': start % 3, 'm': start // 7 % 3}, {}
    names = list(dict.fromkeys(l['who'] for l in clip['lines']))
    for n in names:
        if n == 'Question':
            continue
        if clip['era'] in SLOW and not n:
            out[n] = 'af_heart' if clip['key'] == 'r-j-room' else ['af_heart', 'am_michael', 'bm_george'][start % 3]  # ゆっくり読んでも自然な声
            continue
        s = 'm' if n == 'Clerk' and 'Woman' in names else 'f' if n == 'Clerk' else ('fm'[start % 2] if not n else 'f' if n in FEMALE else 'm')
        out[n] = VOICES[s][used[s] % len(VOICES[s])]
        used[s] += 1
    if 'Question' in names:
        out['Question'] = next(v for v in VOICES['f'] if v not in out.values())
    return out


def trim(a):
    on = np.flatnonzero(np.abs(a) > 0.008)
    return a[max(0, on[0] - 700):on[-1] + 1800] if len(on) else a


def level(a):
    a = a * (0.1 / max(1e-4, np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2))))
    return np.tanh(a / 0.9) * 0.9


SLOW = {'中1・2': 0.6, '中3': 0.45}  # 中学生向けは、文と文の間を長めにあける(秒)


def start(folder):
    """仕事をする1つ1つに、音声合成を1つずつ用意する(1つを速く動かすより、4つを並べるほうが速い)"""
    global tts, pace
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = 1
    tts, pace = Kokoro.from_session(ort.InferenceSession(f'{folder}/kokoro-v1.0.onnx', opt), f'{folder}/voices-v1.0.bin'), {}


def talk(text, v, speed):
    return trim(tts.create(text, voice=v, speed=speed, lang='en-gb' if v[0] == 'b' else 'en-us')[0])


def read(line, v, era, slow=1.0):
    if v not in pace:
        pace[v] = len(SAMPLE.split()) / (len(talk(SAMPLE, v, 1.0)) / SR) * 60
    text, out = line.get('say', line['text']), []
    for s in re.split(r'(?<=[.!?]) |(?<=[.!?]["”]) ', text) if era in SLOW and not line['who'] else [text]:
        out += [np.zeros(int(SLOW.get(era, 0) * SR), np.float32)] * bool(out) + [talk(s, v, max(0.65, min(1.05, max(0.72, WPM[era] / pace[v])) * slow))]
    return level(np.concatenate(out))


def make(c, slow=1.0):
    voices, parts, cues, t = cast(c), [], [], 0.0
    for i, l in enumerate(c['lines']):
        a = read(l, voices[l['who']], c['era'], slow)
        gap = 0.25 if i == 0 else 1.1 if l['who'] == 'Question' else 0.45 if l['who'] else 0.85
        parts += [np.zeros(int(gap * SR), np.float32), a]
        cues.append(round(t + gap, 2))
        t += gap + len(a) / SR
    wpm = sum(len(l['text'].split()) for l in c['lines']) / t * 60
    if slow == 1 and wpm > 1.18 * WPM[c['era']]:  # 短い語の多い文章は速く聞こえるので、もう一度ゆっくり作る
        return make(c, max(0.75, 1.1 * WPM[c['era']] / wpm))
    pcm = (np.concatenate(parts + [np.zeros(SR // 4, np.float32)]) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', str(file(c['key']))], input=pcm, check=True)
    print(c['key'], f'{t:.1f}s', round(wpm), 'wpm', voices, flush=True)
    return c['key'], [c['tag'], *cues]


def file(key):
    return ROOT / 'audio' / (key.replace('#', '.') + '.mp3')


def main():
    clips, index = json.loads(Path(sys.argv[1]).read_text()), ROOT / 'js/data/audio.js'
    (ROOT / 'audio').mkdir(exist_ok=True)
    data = json.loads(re.search(r'= (\{.*\});', index.read_text(), re.S)[1]) if index.exists() else {}
    todo = [c for c in clips if data.get(c['key'], [''])[0] != c['tag'] or not file(c['key']).exists()]
    with Pool(4, start, [sys.argv[2]]) as pool:
        for key, row in pool.imap_unordered(make, todo):
            data[key] = row
            body = ',\n'.join(f'{json.dumps(k)}:{json.dumps(data[k], separators=(",", ":"))}' for k in sorted(data))
            index.write_text('// 音声ファイルの一覧。tools/audio.py が書く。"単元#番号": [英文と読み方の版, 段落の始まる秒数…]\nexport const AUDIO = {\n' + body + '\n};\n')


if __name__ == '__main__':
    main()
