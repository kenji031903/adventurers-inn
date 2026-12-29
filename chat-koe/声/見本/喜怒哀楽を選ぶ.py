# 喜怒哀楽の録りを選ぶ: 全部の録りを 字に起こして せりふの欠けを見て、残った物のうち 声の色が F に いちばん近い1つを選ぶ
#   使い方: python 喜怒哀楽を選ぶ.py <録りのフォルダ（Fh・Ft がある所）> <ffmpeg> <聞き取りモデルのフォルダ（手元の faster-whisper）> [選んだ物の一覧.json]
import sys, os, re, json, glob, difflib, importlib.util, unicodedata
sys.stdout.reconfigure(encoding='utf-8'); 所 = os.path.dirname(os.path.abspath(__file__)); 録, ff, 耳所 = sys.argv[1:4]
sp = importlib.util.spec_from_file_location('hakari', os.path.join(所, '抑揚の計り.py')); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K)
from faster_whisper import WhisperModel
紙 = json.load(open(os.path.join(所, '喜怒哀楽の紙.json'), encoding='utf-8')); 耳 = WhisperModel(耳所, device='cpu', compute_type='int8', local_files_only=True)
物 = K.物差し([K.読む(os.path.join(所, '気持ち', f'{i}_F.mp3'), ff) for i in (1, 2, 3, 4, 5, 7)])
F = {i: K.遠さ(K.読む(os.path.join(所, '気持ち', f'{i}_F.mp3'), ff), 物) for i in (1, 2, 3, 4, 5, 7)}; print('F どうしの遠さ', {i: round(float(v), 2) for i, v in F.items()})
かな = {'寂し': 'さみし', '淋し': 'さみし', '面白': 'おもしろ', '出来': 'でき', '知ら': 'しら', 'ちょっと': 'ちょっと'}
def 均(t):
    t = re.sub(r'\[[^\]]*\]|<[^>]*>', '', unicodedata.normalize('NFKC', t))
    for a, b in かな.items(): t = t.replace(a, b)
    return re.sub(r'[^ぁ-んァ-ヶ一-龠a-zA-Z0-9]', '', t).replace('ぁ', '')
出 = {}
for 案, 設 in 紙['案'].items():
    if os.environ.get('ANN') and 案 not in os.environ['ANN'].split(','): continue
    for i, s in 設['セリフ'].items():
        列 = []
        for w in sorted(glob.glob(os.path.join(録, 案, f'{i}_[0-9]*.wav'))):
            字 = ''.join(x.text for x in 耳.transcribe(w, language='ja', beam_size=5, condition_on_previous_text=False)[0]); 合 = difflib.SequenceMatcher(None, 均(s['文']), 均(字)).ratio()
            x = K.読む(w, ff); 列.append({'道': w, '字': 字, '合': round(合, 2), '遠さ': round(float(K.遠さ(x, 物)), 2), '秒': round(len(x) / K.SR, 2)}); print(案, os.path.basename(w), 列[-1]['合'], 列[-1]['遠さ'], 列[-1]['秒'], 字, flush=True)
        良 = [g for g in 列 if g['合'] >= .95 and g['遠さ'] <= 紙['色の限り']]; 選 = min(良, key=lambda g: g['遠さ']) if 良 else None; 出[f'{i}_{案}'] = {'選んだ物': 選, '欠けなし': len(良), '全部': len(列)}; print('→', f'{i}_{案}', 選 and (os.path.basename(選['道']), 選['合'], 選['遠さ']), f'欠けなし {len(良)}/{len(列)}', flush=True)
if len(sys.argv) > 4: json.dump(出, open(sys.argv[4], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
