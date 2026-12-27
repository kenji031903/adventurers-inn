# 抑揚を作る（版1 12-27 セツナ）: 別の声で作る.js の --紙 から呼ばれる。Irodori の infer.py を そのまま使い、モデルの読みこみだけ1回にして、案ごと・セリフごとに 何回か作り、節回しの似ない組を選ぶ
#   使い方（Irodori のフォルダで）: python <これ> <仕事.json>   仕事 = {紙, 声の所, 仮, ffmpeg, 案:[..], だけ, 何回}
#   できる物: 仮/<案>/<番号>_<回>.wav（全部）と 仮/選び.json（選んだ番号・数・時間）。mp3 にして置くのは js
import sys, os, json, time, io, contextlib, importlib.util, traceback, numpy as np
sys.dont_write_bytecode = True; sys.stdout.reconfigure(encoding='utf-8', errors='replace'); sys.stderr.reconfigure(encoding='utf-8', errors='replace')
仕 = json.load(open(sys.argv[1], encoding='utf-8')); 紙 = 仕['紙']; ff = 仕['ffmpeg']; 仮 = 仕['仮']; 始 = time.time()
sp = importlib.util.spec_from_file_location('hakari', os.path.join(os.path.dirname(os.path.abspath(__file__)), '抑揚の計り.py')); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K)
sys.path.insert(0, os.getcwd()); import infer  # Irodori の置き場の infer.py
動かす = getattr(infer, 'main', None)
if 動かす is None:
    import runpy; 動かす = lambda: runpy.run_path(os.path.join(os.getcwd(), 'infer.py'), run_name='__main__')
# モデルは1回だけ読む: infer.py が呼ぶ from_key を、同じ鍵なら前の物を返す形に包む（包めない版なら 毎回読むだけで、できる物は同じ）
try:
    R = infer.InferenceRuntime; 元 = R.from_key; 蔵 = {}
    def 包(鍵, *a, **k):
        n = repr(鍵)
        if n not in 蔵: 蔵[n] = 元(鍵, *a, **k)
        return 蔵[n]
    R.from_key = staticmethod(包); 一度 = True
except Exception as e: 一度 = False; print('（モデルを毎回読む形で進める: ' + str(e)[:120] + '）')
助 = io.StringIO()
with contextlib.redirect_stdout(助):
    try: sys.argv = ['infer.py', '--help']; 動かす()
    except SystemExit: pass
使える = 助.getvalue(); 無い旗 = set()
def 旗(名, 値):
    if '--' + 名 in 使える: return ['--' + 名, *[str(v) for v in (値 if isinstance(値, list) else [値])]]
    無い旗.add(名); return []
for 要 in ('text', 'ref-wavs', 'seed', 'output-wav', 'style-caption', 'hf-checkpoint'):
    if '--' + 要 not in 使える: print('❌ この版の infer.py に --' + 要 + ' が無い'); sys.exit(3)
手本 = {}; 物 = K.物差し([K.読む(f, ff) for f in 仕['物差し']]); 癖 = {}
for 組, fs in 紙['手本'].items():
    手本[組] = [os.path.join(仮, 'ref_' + x.replace('/', '_').rsplit('.', 1)[0] + '.wav') for x in fs]
    ys = [K.形(K.読む(w, ff))['形'] for w in 手本[組]]; 癖[組] = np.mean([y for y in ys if y is not None], 0)
出 = {'モデルは1回だけ読む': 一度, '案': {}}; 数 = 落 = 0
for 案 in 仕['案']:
    設 = 紙['案'][案]; 候, 番 = [], []; os.makedirs(os.path.join(仮, 案), exist_ok=True)
    for i, s in 設['セリフ'].items():
        if 仕.get('だけ') and i != 仕['だけ']: continue
        列 = []
        for 回 in range(1, 仕['何回'] + 1):
            w = os.path.join(仮, 案, f'{i}_{回}.wav'); 種 = 1000 * int(i) + 37 * 回 + 100 * (ord(案) - 64)
            if not (os.path.exists(w) and 仕.get('続き')):
                if os.path.exists(w): os.remove(w)
                sys.argv = ['infer.py', *旗('hf-checkpoint', 紙['型']), *(旗('model-precision', 'bf16') if 'Quantized' in 紙['型'] else []), *旗('text', s['文']), *旗('style-caption', s['話し方']), *旗('ref-wavs', 手本[s['手本']]), *旗('seed', 種), *[y for k, v in 設['頼み'].items() for y in 旗(k, v)], *旗('output-wav', w)]
                t = time.time(); 字 = io.StringIO()
                for やり直し in (0, 1):
                    try:
                        with contextlib.redirect_stdout(字): 動かす()
                    except SystemExit as e:
                        if e.code not in (0, None): 字.write('SystemExit ' + str(e.code))
                    except Exception: 字.write(traceback.format_exc())
                    if os.path.exists(w) or 'out of memory' not in 字.getvalue(): break
                    try: import torch, gc; gc.collect(); torch.cuda.empty_cache()  # GPU の記憶が足りない時は、空けて1回だけ
                    except Exception: break
                if not os.path.exists(w):
                    落 += 1; print(f'❌ {案}{i}_{回} ' + ' / '.join(字.getvalue().strip().split('\n')[-4:])[:600], flush=True)
                    if 落 >= 3 or 数 == 0: print('続けて作れないので止めた'); sys.exit(4)
                    continue
                数 += 1; 秒 = time.time() - t
            else: 秒 = 0
            x = K.読む(w, ff); g = K.形(x); g['遠さ'] = round(K.遠さ(x, 物), 2); g['回'] = 回; g['種'] = 種; g['作る秒'] = round(秒, 1); 列.append(g); print(f"✅ {案}{i}_{回} 音{g['秒']}秒・作る{g['作る秒']}秒・幅{g.get('幅')}・尻{g.get('尻')}・色{g['遠さ']}", flush=True)
        if not 列: print('❌ ' + 案 + i + ' が1つもできなかった'); sys.exit(5)
        中 = np.median([g['秒'] for g in 列]); 限 = 紙['色の限り']
        良 = [g for g in 列 if g['遠さ'] <= 限 and .6 * 中 <= g['秒'] <= 1.5 * 中] or sorted(列, key=lambda g: g['遠さ'])[:2]
        候.append(良); 番.append(i)
    選 = K.選ぶ(候, 癖=np.mean([癖[設['セリフ'][i]['手本']] for i in 番], 0)); 組 = [候[a][b] for a, b in enumerate(選)]
    捨 = lambda g: {k: v for k, v in g.items() if k != '形'}
    出['案'][案] = {'字': 設['字'], '選んだ物': {i: 捨(g) for i, g in zip(番, 組)}, '似かた': round(K.組の似かた([g['形'] for g in 組]), 2), '選ぶ前の似かた': round(K.組の似かた([c[0]['形'] for c in 候]), 2), '色の限りを通った数': [len(c) for c in 候]}
    print(f"━ {設['字']}: 続けて聞いた時の似かた {出['案'][案]['似かた']}（選ぶ前 {出['案'][案]['選ぶ前の似かた']}。前の D は 0.40、今の声は 0.17）", flush=True)
出['無かった旗'] = sorted(無い旗); 出['作った数'] = 数; 出['落ちた数'] = 落; 出['全部の秒'] = round(time.time() - 始)
json.dump(出, open(os.path.join(仮, '選び.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float); print('作った ' + str(数) + '個・落ちた ' + str(落) + '個・全部で ' + str(出['全部の秒']) + '秒' + ('・この版に無くて付けなかった旗: ' + '、'.join(出['無かった旗']) if 無い旗 else ''))
