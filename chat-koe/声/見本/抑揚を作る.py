# 抑揚を作る（版2 12-28 セツナ）: 別の声で作る.js の --紙 から呼ばれる。Irodori の infer.py を そのまま使い、モデルの読みこみだけ1回にして、案ごと・セリフごとに 何回か作り、節回しの似ない組を選ぶ
#   使い方（Irodori のフォルダで）: python <これ> <仕事.json>   仕事 = {紙, 声の所, 仮, ffmpeg, 案:[..], だけ, 何回}
#   版2: 1つのセリフを「句ごと」に分けて別々に演じさせ、間（溜め）でつなぐ形もできる。どの形でも、溜めを 紙の秒に そろえ、音色を 愛莉のふだんの声の明るさへ寄せてから、測って選ぶ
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
手本 = {}; 癖 = {}; 元の声 = [K.読む(f, ff) for f in 仕['物差し']]; 物 = K.物差し(元の声); 仕上げる = bool(紙.get('仕上げ'))
for 組, fs in 紙['手本'].items():
    手本[組] = [os.path.join(仮, 'ref_' + x.replace('../', '').replace('/', '_').rsplit('.', 1)[0] + '.wav') for x in fs]
    ys = [K.形(K.読む(w, ff))['形'] for w in 手本[組]]; ys = [y for y in ys if y is not None]; 癖[組] = np.mean(ys, 0) if ys else np.zeros(40)
囁き = [K.読む(w, ff) for w in 手本.get('ささやきの物さし', [])]; 囁き物 = K.物差し(囁き) if 囁き else 物
出 = {'モデルは1回だけ読む': 一度, '案': {}}; 数 = 落 = 0
def 作る(w, 文, 話し方, 組, 種, 頼み):  # infer.py を1回。できたら かかった秒、だめなら None
    global 数, 落
    if os.path.exists(w):
        if 仕.get('続き'): return 0
        os.remove(w)
    sys.argv = ['infer.py', *旗('hf-checkpoint', 紙['型']), *(旗('model-precision', 'bf16') if 'Quantized' in 紙['型'] else []), *旗('text', 文), *旗('style-caption', 話し方), *旗('ref-wavs', 手本[組]), *旗('seed', 種), *[y for k, v in 頼み.items() for y in 旗(k, v)], *旗('output-wav', w)]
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
        落 += 1; print(f'❌ {os.path.basename(w)} ' + ' / '.join(字.getvalue().strip().split('\n')[-4:])[:600], flush=True)
        if 落 >= 3 or 数 == 0: print('続けて作れないので止めた'); sys.exit(4)
        return None
    数 += 1; return time.time() - t
def 測る(x16, 囁): g = K.形(x16); g['遠さ'] = round(K.遠さ(x16, 囁き物 if 囁 else 物), 2); return g
for 案 in 仕['案']:
    設 = 紙['案'][案]; 頼み = 設['頼み']; 仕上げる = bool(設.get('仕上げ', 紙.get('仕上げ'))); os.makedirs(os.path.join(仮, 案), exist_ok=True); 生 = {}
    for i, s in 設['セリフ'].items():
        if 仕.get('だけ') and i != 仕['だけ']: continue
        if s.get('そのまま'):  # 前にできた声を、作り直さず 組の1つとして使う（12-29）
            生[i] = [[{'回': 'そのまま', '種': 0, '作る秒': 0, 'x': None, '十六': K.読む(os.path.join(仕['声の所'], s['そのまま']), ff)}]]; continue
        句 = s.get('句ごと') or [s]; 生[i] = []
        for j, p in enumerate(句):
            列 = []
            for 回 in range(1, (仕['何回'] if 仕.get('だけ') else 設.get('何回', 仕['何回'])) + 1):
                w = os.path.join(仮, 案, f'{i}_{回}.wav' if len(句) == 1 else f'{i}_{"abc"[j]}{回}.wav'); 種 = 1000 * int(i) + 37 * 回 + 100 * (ord(案[0]) - 64) + 5003 * j
                秒 = 作る(w, p['別の文'] if p.get('別の文') and 回 % 2 == 0 else p['文'], p['話し方'], p['手本'], 種, {**頼み, **p.get('頼み', {})})
                if 秒 is None: continue
                x = K.読む48(w, ff) if 仕上げる else None; 十六 = K.下げる(x) if 仕上げる else K.読む(w, ff)
                if len(十六) < 3200 or np.abs(十六).max() < .01: print(f'（{案}{i}_{回} は 音が無いので外す）'); continue
                列.append({'回': 回, '種': 種, '作る秒': round(秒, 1), 'x': x, '十六': 十六}); print(f"✅ {案}{i}{'abc'[j] if len(句) > 1 else ''}_{回} 音{round(len(十六) / K.SR, 2)}秒・作る{round(秒, 1)}秒", flush=True)
            if not 列: print('❌ ' + 案 + i + ' が1つもできなかった'); sys.exit(5)
            生[i].append(列)
    囁か = {i: 設['セリフ'][i].get('ささやき', False) for i in 生}; 曲 = {}
    if 仕上げる:  # 音色を寄せる曲線は 案ごとに1本（ささやきは別）
        for 囁 in (False, True):
            xs = [g['十六'] for i in 生 if 囁か[i] == 囁 for 列 in 生[i] for g in 列]
            if xs: 曲[囁] = K.寄せ方(xs, 囁き if 囁 and 囁き else 元の声, .4 if 囁 else .75, 4 if 囁 else 6)
    候, 番, 語尾の表 = [], [], {}
    for i in 生:
        s = 設['セリフ'][i]; 囁 = 囁か[i]; 列 = []; 予定 = s.get('間', [])
        if len(生[i]) == 1:
            for g in 生[i][0]:
                h = {k: g[k] for k in ('回', '種', '作る秒')}; 十六 = g['十六']
                if 仕上げる: y, h['溜めが無い'], h['溜め'] = K.間を(g['x'], 予定); y = K.そろえる(K.寄せる(K.端(y), 曲[囁])); h['音'] = y; 十六 = K.下げる(y)
                h.update(測る(十六, 囁)); h['十六の'] = 十六; h.update({'ふだんの遠さ': round(K.遠さ(十六, 物), 2)} if 囁 else {}); 列.append(h)
        else:  # 句ごとに演じた物: 句ごとに 色の近い順の4つを 全部の組み合わせで つなぐ
            近 = []
            for a, L in enumerate(生[i]):
                for g in L: g['y'] = K.そろえる(K.寄せる(K.端(g['x']), 曲[囁]), -17.0 + s['句ごと'][a].get('強さ', 0)); g['遠'] = K.遠さ(K.下げる(g['y']), 囁き物 if 囁 else 物)
                中 = np.median([len(g['y']) for g in L]); 近.append(sorted([g for g in L if .65 * 中 <= len(g['y']) <= 1.45 * 中] or L, key=lambda g: g['遠'])[:4])
            import itertools
            for 組 in itertools.product(*近):
                y = 組[0]['y']
                for g, (_, 秒) in zip(組[1:], 予定): y = np.concatenate([y, K.静けさ(max(0, int((秒 - .15) * K.HI)), y), g['y']])
                h = {'回': '・'.join(str(g['回']) for g in 組), '種': 組[0]['種'], '作る秒': round(sum(g['作る秒'] for g in 組), 1), '溜めが無い': 0, '溜め': 予定, '音': y}; h.update(測る(K.下げる(y), 囁)); 列.append(h)
        中 = np.median([g['秒'] for g in 列]); 限 = s.get('色の限り', 紙['色の限り']) if not 囁 else 99
        良 = [g for g in 列 if g['遠さ'] <= 限 and .6 * 中 <= g['秒'] <= 1.5 * 中] or sorted(列, key=lambda g: g['遠さ'])[:2]
        if s.get('そのまま'): 良 = 列
        elif s.get('語尾'):  # 声の色が足りる物 → 語尾の向きが合う物 の順に残す（12-29）
            for g in 列: g['語尾'] = K.語尾(g['十六の']); g['文'] = s['別の文'] if s.get('別の文') and g['回'] % 2 == 0 else s['文']
            合 = [g for g in 良 if g['語尾'] is not None and (g['語尾'] < 0) == (s['語尾'] == '下')]; 語尾の表[i] = {'色が足りた数': len(良), '向きが合った数': len(合), '全部の向き': [[g['回'], g['語尾'], g['遠さ']] for g in 列]}
            良 = 合 or [min((g for g in 良 if g['語尾'] is not None), key=lambda g: g['語尾'] * (1 if s['語尾'] == '下' else -1), default=良[0])]  # 向きが合う物が無い時は、いちばん近い1つ
        elif s.get('息の限り'):  # ささやき: 息のままの物（声の割合が限りより下）のうち、ふだんの声に いちばん近い1つ（12-29）
            限息 = max(s['息の限り'], min(g['声の割合'] for g in 列) + .03); 息 = [g for g in 列 if g['声の割合'] <= 限息 and g['遠さ'] <= s['色の限り'] and .75 * 中 <= g['秒'] <= 1.3 * 中]; 語尾の表[i] = {'息のままの数': len(息), '全部': [[g['回'], g['声の割合'], g['遠さ'], g['ふだんの遠さ'], g['秒']] for g in 列]}
            良 = [min(息 or 列, key=lambda g: g['ふだんの遠さ'])]
        for g in 良: g['罰'] = .25 * g.get('溜めが無い', 0) - (.02 * min(g.get('幅') or 7, 11) if 仕上げる else 0)
        候.append(良); 番.append(i)
    癖の = [癖[(設['セリフ'][i].get('句ごと') or [設['セリフ'][i]])[0]['手本']] for i in 番]
    選 = K.選ぶ(候, 紙.get('似かたの目当て', .2), np.mean(癖の, 0), 紙.get('色の重さ', .5)); 組 = [候[a][b] for a, b in enumerate(選)]
    for i, g in zip(番, 組):
        if 仕上げる: g['道'] = os.path.join(仮, 案, f'{i}_仕上げ.wav'); K.書く48(g['道'], g['音'])
    捨 = lambda g: {k: v for k, v in g.items() if k not in ('形', '音', '罰', '十六の')}; 普 = [g['遠さ'] for i, g in zip(番, 組) if not 囁か[i]]; 囁色 = [g['遠さ'] for i, g in zip(番, 組) if 囁か[i]]
    出['案'][案] = {'字': 設['字'], '選んだ物': {i: 捨(g) for i, g in zip(番, 組)}, '似かた': round(K.組の似かた([g['形'] for g in 組]), 2), '選ぶ前の似かた': round(K.組の似かた([c[0]['形'] for c in 候]), 2), '色の限りを通った数': [len(c) for c in 候], '色': round(float(np.mean(普)), 2) if 普 else None, 'ささやきの色': 囁色[0] if 囁色 else None, '溜めが無い': int(sum(g.get('溜めが無い', 0) for g in 組))}
    if 語尾の表: 出['案'][案]['選び方の数'] = 語尾の表
    a = 出['案'][案]; print(f"━ {設['字']}: 似かた {a['似かた']}・声の遠さ {a['色']}・ささやきの遠さ {a['ささやきの色']}・溜めが作れなかった所 {a['溜めが無い']}", flush=True)
出['無かった旗'] = sorted(無い旗); 出['作った数'] = 数; 出['落ちた数'] = 落; 出['全部の秒'] = round(time.time() - 始)
json.dump(出, open(os.path.join(仮, '選び.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float); print('作った ' + str(数) + '個・落ちた ' + str(落) + '個・全部で ' + str(出['全部の秒']) + '秒' + ('・この版に無くて付けなかった旗: ' + '、'.join(出['無かった旗']) if 無い旗 else ''))
