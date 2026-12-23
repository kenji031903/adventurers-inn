# -*- coding: utf-8 -*-
"""動画を服にする 版2（12-23 セツナ作。けんじ「動画を切り抜いて、宿の服にするまでのやつをマスコットメニューに」）
背景のある動画を、宿の動く服（背景が透明な WebM 中と大・1こま目・見くらべ用の小さい前の動画・確かめの絵）にする。

  python -X utf8 動画を服にする.py 点検                      … 要るものがそろっているかを見るだけ（何も入れない・変えない）
  python -X utf8 動画を服にする.py AIを入れる               … 切り抜きのAI（224MB）を1回だけ取ってくる。けんじ のOKのあと
  python -X utf8 動画を服にする.py 切る 元.mp4 --名 ミスト_騎士の服_立つ --出 できた服
        [--地 自動|色|ます目|べた|網だけ] [--下の掃除 0.52] [--うすい布]
  python -X utf8 動画を服にする.py つなぐ 入れもの 出.mp4     … 受け渡し箱に分けて置かれた「…mp4.1of3」たちを1本に戻す
  python -X utf8 動画を服にする.py 並べる できた服 --リポ 宿のリポ --番号 k3f9 --子 ミスト --服 騎士の服 [--ひとこと …]
        … 宿の 絵/動く服/ に写して 服の帳.json に「見てね」で1行足す（git には触らない）

やり方: 人の形は切り抜きのAI（BiRefNet lite。パソコンの中だけで動く。外には何も送らない）が1こまおきに見て、間のこまは動きをたどって補う。
  そのあと地に合わせて仕上げる。色の地（緑・青・紫）＝色の差で髪の先まで ／ ます目の地＝元のます目を作り直して、すきまに見えている所だけ抜く ／ べた（黒・白）＝網の形のまま
決まり: 元の動画は変えない。服・動き・色は変えない。長さも切らない（始めと終わりの、地の色がちがう一瞬だけ外す）。普段の服だけ。
"""
import argparse, glob, json, os, re, shutil, subprocess, sys, tempfile, time
import numpy as np

モデル名 = 'BiRefNet-general-bb_swin_v1_tiny-epoch_232.onnx'
モデル元 = 'https://github.com/danielgatis/rembg/releases/download/v0.0.0/' + モデル名
モデルの大きさ = 224005088
モデルの印 = '5600024376f572a557870a5eb0afb1e5961636bef4e1e22132025467d0f03333'
モデル所 = [os.environ.get('FUKU_MODEL', ''), os.path.join(os.path.expanduser('~'), '.rembg', 'models', 'birefnet-general-lite', モデル名), os.path.join(os.path.expanduser('~'), '.rembg', 'models', 'birefnet-general-lite', 'birefnet-general-lite.onnx'),
          os.path.join(os.path.expanduser('~'), '.u2net', 'birefnet-general-lite.onnx')]
ポーズたち = ['立つ', '座る', '歩く', '話す', '寝る']
st8 = np.ones((3, 3), bool); 手の広さ = 2200
cv2 = nd = None


def 部品():
    global cv2, nd
    import cv2 as c; from scipy import ndimage as n
    cv2, nd = c, n; cv2.setNumThreads(1)


def モデル(): return next((p for p in モデル所 if p and os.path.exists(p)), '')


def 道具(名):
    p = shutil.which(名)
    if p: return p
    if 名 == 'ffmpeg':
        try:
            import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
        except Exception: pass
    return ''


def 点検():
    ok = True
    for m, わけ in (('numpy', ''), ('cv2', 'opencv-python-headless'), ('scipy', 'scipy'), ('onnxruntime', 'onnxruntime'), ('PIL', 'pillow')):
        try: x = __import__(m); print('○', m, getattr(x, '__version__', ''))
        except Exception as e: ok = False; print('× 無い:', m, '（', わけ or m, '）', e)
    try:
        import onnxruntime as o; print('  計算する所:', ', '.join(o.get_available_providers()))
    except Exception: pass
    for t in ('ffmpeg', 'ffprobe'):
        p = 道具(t); print('○' if p else '× 無い:', t, p); ok &= bool(p) or t == 'ffprobe'
    if 道具('ffmpeg'):
        r = subprocess.run([道具('ffmpeg'), '-hide_banner', '-encoders'], capture_output=True, text=True, encoding='utf-8', errors='replace').stdout
        for e in ('libvpx-vp9', 'libx264'): print('○' if e in r else '× 無い:', 'ffmpeg の', e); ok &= e in r
    p = モデル(); n = os.path.getsize(p) if p else 0
    print('○ 切り抜きのAI' if p and n == モデルの大きさ else '× 切り抜きのAIが' + ('途中で切れている' if p else '無い'), p, n)
    if not p: print('  置き場所:', モデル所[1], '\n  もと:', モデル元, '（224MB・1回だけ。AIを入れる で入る）')
    ok &= n == モデルの大きさ
    print('そろっている' if ok else '足りないものがある（上の ×）。入れる前に けんじ に聞く'); return 0 if ok else 2


def AIを入れる():
    import hashlib, urllib.request
    if モデル() and os.path.getsize(モデル()) == モデルの大きさ: print('もう入っている', モデル()); return 0
    先 = モデル所[1]; os.makedirs(os.path.dirname(先), exist_ok=True); 仮 = 先 + '.途中'; h = hashlib.sha256(); n = 0
    with urllib.request.urlopen(urllib.request.Request(モデル元, headers={'User-Agent': 'python'}), timeout=60) as r, open(仮, 'wb') as w:
        while True:
            b = r.read(1 << 20)
            if not b: break
            w.write(b); h.update(b); n += len(b)
    if n != モデルの大きさ or h.hexdigest() != モデルの印: os.remove(仮); raise SystemExit(f'中身がちがうので捨てた（{n}）')
    os.replace(仮, 先); print('入れた', 先); return 0


# ---------------- 読む・書く（日本語の道でも読めるように、ファイルは自分で開いて渡す）
def 読む絵(p, f=-1): return cv2.imdecode(np.fromfile(p, np.uint8), f)
def 書く絵(p, a, *o): ok, b = cv2.imencode(os.path.splitext(p)[1], a, *o); b.tofile(p)


def 調べる(p):
    r = subprocess.run([道具('ffmpeg'), '-hide_banner', '-i', p], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    m = re.search(r'Video:.*?(\d{2,5})x(\d{2,5})', r); f = re.search(r'([\d.]+) fps', r); ro = re.search(r'rotation of (-?\d+)', r)
    if not m: raise SystemExit('動画として読めない: ' + p)
    w, h = int(m[1]), int(m[2])
    if ro and abs(int(ro[1])) % 180 == 90: w, h = h, w
    return w, h, float(f[1]) if f else 24.0


def 読みこむ(p, 仮):
    w, h, fps = 調べる(p); k = min(1, 1920 / max(w, h)); W, H = round(w * k / 2) * 2, round(h * k / 2) * 2; fps = min(fps, 30)
    d = subprocess.Popen([道具('ffmpeg'), '-v', 'error', '-i', p, '-an', '-vf', f'fps={fps},scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    q = os.path.join(仮, 'f.raw'); n = 0
    with open(q, 'wb') as o:
        while True:
            b = d.stdout.read(W * H * 3)
            if len(b) < W * H * 3: break
            o.write(b); n += 1
    d.wait()
    if n < 4: raise SystemExit('こまが読めない: ' + p)
    return np.memmap(q, np.uint8, 'r', shape=(n, H, W, 3)), fps


def すみ(f):
    h, w = f.shape[:2]; s = max(8, min(h, w) // 40)
    return np.stack([f[:s, :s], f[:s, -s:], f[s:2 * s, :s], f[s:2 * s, -s:]]).reshape(4, -1, 3).astype(np.float32)


def 地を見る(F):
    ix = np.linspace(len(F) * .1, len(F) * .9, 9).astype(int); c = np.stack([すみ(F[i]) for i in ix]); med = np.median(c.reshape(-1, 3), 0); 彩 = med.max() - med.min(); 散 = np.abs(c - med).max(-1)
    if 彩 >= 45: return '色', med
    if med.min() > 200 and np.percentile(散, 80) > 6: return 'ます目', med
    if np.percentile(散, 90) < 16: return 'べた', med
    return '網だけ', med


def 端を外す(F, 地, med):  # 始めと終わりの、地の色がちがう一瞬（黒・光る・ほかの絵）。合わせて1秒まで
    if 地 == '網だけ': return 0, len(F)
    だめ = lambda i: np.abs(np.median(すみ(F[i]).reshape(-1, 3), 0) - med).max() > 34
    a, b = 0, len(F)
    while a < 15 and だめ(a): a += 1
    while len(F) - b < 15 and だめ(b - 1): b -= 1
    return a, b


# ---------------- 人の形（切り抜きのAI）
def 網を作る(F, 仮, 種=''):
    import onnxruntime as ort
    n, H, W = F.shape[:3]; M = np.memmap(os.path.join(仮, 'm.raw'), np.uint8, 'w+', shape=(n, H, W)); 見る = sorted(set(range(0, n, 2)) | {n - 1}); S = None; t = time.time()
    for c, i in enumerate(見る):
        q = os.path.join(種, f'{i:03d}.png') if 種 else ''
        if q and os.path.exists(q): M[i] = 読む絵(q, 0); continue
        if S is None:
            o = ort.SessionOptions(); o.enable_cpu_mem_arena = False; ある = ort.get_available_providers(); S = None
            for p in [x for x in ('CUDAExecutionProvider', 'DmlExecutionProvider') if x in ある] + ['CPUExecutionProvider']:
                try:
                    if p.startswith('Dml'): o.enable_mem_pattern = False; o.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
                    S = ort.InferenceSession(モデル(), o, providers=[p]); S.run(None, {S.get_inputs()[0].name: np.zeros((1, 3, 1024, 1024), np.float32)}); print('  計算する所:', p, flush=True); break
                except Exception as e: S = None; print('  ', p, 'は使えない:', str(e)[:120], flush=True)
            if S is None: raise SystemExit('切り抜きのAIが動かない')
            t = time.time(); c0 = c
        x = cv2.resize(F[i][..., ::-1], (1024, 1024), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; x = (x - [.485, .456, .406]) / [.229, .224, .225]
        o = S.run(None, {S.get_inputs()[0].name: x.transpose(2, 0, 1)[None].astype(np.float32)})[-1][0, 0]
        if o.min() < -.01 or o.max() > 1.01: o = 1 / (1 + np.exp(-o))
        M[i] = (cv2.resize(o.astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC).clip(0, 1) * 255).round()
        if (c - c0) % 8 == 7: s = (time.time() - t) / (c - c0 + 1); print(f'  人の形 {c + 1}/{len(見る)}（1こま{s:.1f}秒・のこり{(len(見る) - c - 1) * s / 60:.0f}分）', flush=True)
    M.flush(); return M, 見る


def 流す(m, g0, g1):
    f = cv2.DISOpticalFlow_create(1).calc(g1, g0, None); h, w = g0.shape; y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    return cv2.remap(m, x + f[..., 0], y + f[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def 補う(a):
    部品(); 仮, n, H, W, i = a; F = np.memmap(os.path.join(仮, 'f.raw'), np.uint8, 'r', shape=(-1 if n is None else n, H, W, 3)); M = np.memmap(os.path.join(仮, 'm.raw'), np.uint8, 'r+', shape=(n, H, W))
    g = lambda j: cv2.cvtColor(F[j], cv2.COLOR_BGR2GRAY); G = g(i); M[i] = np.mean([流す(np.array(M[j]), g(j), G).astype(np.float32) for j in (i - 1, i + 1)], 0).round()


# ---------------- ます目の地を作り直す
def ます目の地(F, M):
    S = 0; C = 0; ids = range(0, len(F), max(2, len(F) // 48 * 2))
    for i in ids:
        i -= i % 2; I = F[i].astype(np.float32); m = cv2.dilate(M[i], np.ones((41, 41))) < 8; sat = cv2.dilate(((I.max(-1) - I.min(-1) > 16) | (I.min(-1) < 205)).astype('uint8'), np.ones((9, 9))) > 0
        w = (m & ~sat).astype(np.float32); S = S + I * w[..., None]; C = C + w
    P = S / np.maximum(C, 1)[..., None]; K = C >= max(1, len(ids) * .08); G = P.mean(-1); best = (1e9, 0)
    for d in range(8, 260):
        a, b = K[:, d:] & K[:, :-d], K[d:] & K[:-d]
        if a.sum() < 999 or b.sum() < 999: continue
        s = np.abs(G[:, d:] - G[:, :-d])[a].mean() + np.abs(G[d:] - G[:-d])[b].mean() + d * .004
        if s < best[0]: best = (s, d)
    d = best[1] or 64; k = K.copy(); P[~K] = 0
    for r in range(60):
        if k.all(): break
        s = np.zeros_like(P); c = np.zeros(k.shape, np.float32)
        for dy, dx in ((0, d), (0, -d), (d, 0), (-d, 0)):
            m = np.float32([[1, 0, dx], [0, 1, dy]]); kk = cv2.warpAffine(k.astype('uint8'), m, k.shape[::-1]); s += cv2.warpAffine(P, m, k.shape[::-1]) * kk[..., None]; c += kk
        n = (~k) & (c > 0); P[n] = (s / np.maximum(c, 1)[..., None])[n]; k |= n
    print(f'  ます目の幅 {d}・見えている地 {K.mean():.0%}', flush=True); return P.astype(np.float32)


# ---------------- 1こまを仕上げる
def ss(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def 合わせる(I, p, r, eps):
    b = lambda x: cv2.boxFilter(x, -1, (2 * r + 1, 2 * r + 1)); g = (I / 255) @ np.float32([.3, .4, .3]); mi, mp = b(g), b(p); A = (b(g * p) - mi * mp) / (b(g * g) - mi * mi + eps); return b(A) * g + b(mp - A * mi)


def 大きい物だけ(m, small, hole):
    l, n = nd.label(m, structure=st8)
    if n: z = nd.sum(m, l, range(n + 1)); z[0] = 0; m = (z >= small)[l]
    h = ~m; l, n = nd.label(h)
    if n: z = nd.sum(h, l, range(n + 1)); z[0] = 1e9; m = m | ((z < hole)[l] & h)
    return m


def 色の地(I, m, med):  # 緑・青・紫など。色の差で抜き、網で ごみを落として体の中を守る
    J = I.astype(np.float32); hi = med > (med.max() + med.min()) / 2; ex = lambda X: X[..., hi].min(-1) - X[..., ~hi].max(-1); B = cv2.GaussianBlur(J, (0, 0), .7); e = ex(B); eb0 = float(ex(med[None])[0]); bg = e > eb0 * .72
    w = cv2.erode(bg.astype('uint8'), np.ones((5, 5), 'uint8')).astype(np.float32); q = lambda x: cv2.GaussianBlur(cv2.resize(x, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), (0, 0), 6)
    L = (q(J * w[..., None]) + med * .01) / (q(w)[..., None] + .01); L = cv2.resize(L, (I.shape[1], I.shape[0]), interpolation=cv2.INTER_LINEAR); eb = ex(L)
    a = 1 - np.maximum(e, 0) / np.maximum(eb, eb0 * .5); a = np.clip((cv2.GaussianBlur(a, (0, 0), .6) - .26) / .62, 0, 1)
    近 = cv2.dilate(m, np.ones((25, 25))) > .06; a = np.where(近, a, 0); 中 = cv2.erode(m, np.ones((13, 13))) > .97; a = np.where(中 & (e < eb * .5), np.maximum(a, 1), a)
    b = 大きい物だけ(a > .35, 400, 0); a = np.where(nd.binary_dilation(b, structure=st8, iterations=3), a, 0)
    h = (a < .97) & nd.binary_erosion(nd.binary_closing(b, structure=st8, iterations=2), structure=st8, iterations=3); l, n = nd.label(h)
    if n: mi = nd.minimum(a, l, range(n + 1)); z = nd.sum(h, l, range(n + 1)); f = (mi > .45) | ((z < 30) & (mi > .2)); f[0] = False; a = np.where(f[l], 1, a)
    C = (J - (1 - a[..., None]) * L) / np.maximum(a, .12)[..., None]; d = nd.distance_transform_edt(a > .98); s = np.clip(ex(C), 0, None) * (d < 9)
    for i in range(3):
        if hi[i]: C[..., i] -= s
    t = a > .5; ix = nd.distance_transform_edt(~t, return_distances=False, return_indices=True); N = C[ix[0], ix[1]]; q = np.clip((.6 - a) / .35, 0, 1)[..., None]
    return np.clip(C * (1 - q) + N * q, 0, 255), a


def 足りない所(J, m, P, 前, 布も=False, 手も=True):  # 網が落とした 白い手ぶくろ・うすい布を足す
    y, g, b = J.mean(-1), P.mean(-1), m > .5
    暗い布 = cv2.GaussianBlur(y, (0, 0), 2) < np.percentile(g, 5) - 5; 見えない = nd.binary_closing(nd.binary_opening(暗い布, structure=st8, iterations=2), structure=st8, iterations=6)
    G = cv2.GaussianBlur(J - P, (0, 0), 2.5); 肌 = nd.binary_opening((G[..., 2] - G[..., 0] > 6) & (G[..., 0] < -3), structure=st8, iterations=2) & (cv2.dilate(前, np.ones((31, 31))) > .06)  # 白い手ぶくろと うすい色の指。肌の色みが少しでもあれば人。指と腕のあいだの白い所は閉じてうめる
    手 = nd.binary_closing(np.pad(肌 | (b & nd.binary_dilation(肌, structure=st8, iterations=40)), 40), structure=st8, iterations=14)[40:-40, 40:-40]
    地と同じ = nd.binary_opening(cv2.GaussianBlur(np.abs(J - P).mean(-1), (0, 0), 2.5) < 4.2, structure=st8, iterations=3); 欠 = 大きい物だけ(nd.binary_opening(肌 & (m < .8), structure=st8, iterations=3), 250, 0); 手 &= cv2.dilate(欠.astype('uint8'), np.ones((91, 91), 'uint8')) > 0  # 網が落とした手のまわりだけ（両足のすきまなどは うめない）
    手 = nd.binary_opening(手 & (肌 | ~nd.binary_dilation(地と同じ, structure=st8, iterations=5)), structure=st8, iterations=5)
    足す = nd.binary_opening(((布も & (前 > .2) & 見えない) | (手も & 手)) & (m < .9), structure=st8, iterations=2); l, n = nd.label(足す, structure=st8)
    if n:
        z = nd.sum(足す, l, range(n + 1)); t = nd.sum(足す & (cv2.dilate(b.astype('uint8'), np.ones((57, 57), 'uint8')) > 0), l, range(n + 1)); z[0] = 0; 足す = ((z >= 600) & (t >= 12))[l]
        m = np.maximum(m, cv2.GaussianBlur(nd.binary_dilation(足す, structure=st8, iterations=2).astype(np.float32), (0, 0), .8))
    return m


def 手を足す(J, m, P, 前):  # 白い地に とけて まるごと消えた手だけを戻す（小さい足し・肌の色みの無い足しは しない）
    m2 = 足りない所(J, m, P, 前); add = nd.binary_opening((m2 > .5) & (m < .5), structure=st8, iterations=3); l, n = nd.label(add, structure=st8)
    if not n: return m
    G = cv2.GaussianBlur(J - P, (0, 0), 2.5); 肌 = (G[..., 2] - G[..., 0] > 5) & (G[..., 0] < -3); ix = range(n + 1); z = nd.sum(add, l, ix); k = nd.sum(肌, l, ix) / np.maximum(z, 1); z[0] = 0
    add = nd.binary_dilation(((z >= 手の広さ) & (k > .3))[l], structure=st8, iterations=4) & (m2 > .5); return np.maximum(m, cv2.GaussianBlur(add.astype(np.float32), (0, 0), 1.2))


def 白い地(I, m, P, 前=None, 布も=False):  # ます目・べた（白・黒）
    J = I.astype(np.float32); mx, mn = J.max(-1), J.min(-1); D = np.abs(cv2.GaussianBlur(J, (0, 0), .8) - cv2.GaussianBlur(P, (0, 0), .8)).max(-1); 明 = float(P.mean()) > 200
    # 1) 色のはっきりした物（椅子・刀・ひも）は、網が落としても 体につながっていれば足す
    col = nd.binary_opening(((mx - mn > 34) | ((mn < 165) if 明 else (mx > 90))) & (D > 30), structure=st8); l, n = nd.label(col, structure=st8); b = m > .5
    if n:
        z = nd.sum(col, l, range(n + 1)); t = nd.sum(col & nd.binary_dilation(b, structure=st8, iterations=6), l, range(n + 1)); z[0] = 0; add = nd.binary_opening(((z >= 400) & (t >= 12))[l] & ~b, structure=st8)
        m = np.maximum(m, cv2.GaussianBlur(nd.binary_dilation(add, structure=st8).astype(np.float32), (0, 0), .8))
    # 2) すきまに見えている ます目を抜く: 元の地と同じ濃さの段が はっきり見える所だけ（白い布は段が無いので残る）
    g = P.mean(-1); y = J.mean(-1); bx = lambda x: cv2.boxFilter(x.astype(np.float32), -1, (41, 41)); mg, my = bx(g), bx(y); vg = bx(g * g) - mg * mg; vy = bx(y * y) - my * my; cv = bx(g * y) - mg * my; k = cv / np.maximum(vg, 1)
    if 前 is not None:  # うすい布は 網が こまごとに拾ったり落としたりする。動画のどこかで何度も人と見た所で、いま ます目が見えていなければ、いつも人にする（布がちかちかしない。--うすい布 の時だけ）
        m = 手を足す(J, 足りない所(J, m, P, 前, True, False) if 布も else m, P, 前)   # 髪と肩のあいだの白い地などを 手とまちがえて うめないよう、肌の色みのある大きい足しだけ
    core = (vg > 22) & (k > .72) & (k < 1.35) & (cv / np.sqrt(np.maximum(vg * vy, 1)) > .86); same = nd.binary_opening((cv2.GaussianBlur(D, (0, 0), 1.2) < 6.5) & (mx - mn < 9), iterations=2, structure=st8); l, n = nd.label(same)
    if n:
        z = nd.sum(same, l, range(n + 1)); e = nd.sum(same & core, l, range(n + 1)); z[0] = 0; gap = ((z >= 250) & (e >= 80) & (e / np.maximum(z, 1) > .2))[l]
        ix = np.arange(n + 1); 平 = lambda v: nd.sum(v, l, ix) / np.maximum(z, 1); a1, a2 = 平(g), 平(y); s1, s2, s3 = 平(g * g) - a1 * a1, 平(y * y) - a2 * a2, 平(g * y) - a1 * a2  # せまいすきま（足と足の間など）: かたまりの中だけで、元の地と同じ段があるか
        gap |= ((z >= 160) & (s1 > 14) & (s3 / np.maximum(s1, 1) > .7) & (s3 / np.sqrt(np.maximum(s1 * s2, 1)) > .85))[l]
        if gap.any(): gap = nd.binary_dilation(gap, structure=st8, iterations=3) & (D < 16); m = np.minimum(m, 1 - cv2.GaussianBlur(gap.astype(np.float32), (0, 0), .7))
    # 3) 半端なもやを締めて、絵のふちに合わせる
    q = np.clip(合わせる(J, m, 3, 2e-4), 0, 1); a = ss(np.where((m > .02) & (m < .98), q, m), .30, .74); b = 大きい物だけ(a > .5, 900, 60)
    a = np.where(nd.binary_dilation(b, structure=st8, iterations=2), a, 0); a = np.where(nd.binary_erosion(b, structure=st8, iterations=4), 1, a)
    # 4) 黒いりんかくの外に残った 地の色の細い線と、髪の輪の中の地を落とす（明るい地の時だけ）
    b = a > .5
    if 明:
        sat = mx - mn; dk = ((sat > 40) | (mn < 150)) & b; out = ~b; bgl = (D < 22) & (sat < 16) & (mn > 216); near = nd.distance_transform_edt(~dk) <= 4.5; do = nd.distance_transform_edt(~out); 種 = nd.binary_dilation(out, structure=st8)
        fr = nd.binary_propagation(種, structure=st8, mask=(bgl & near & (do <= 6)) | out) & b; dens = cv2.boxFilter((dk & (sat < 40)).astype(np.float32), -1, (31, 31))
        cut = fr | nd.binary_propagation(種, structure=st8, mask=((D < 13) & (sat < 12) & (mn > 214) & (dens > .3) & (do <= 26)) | out) & b
        if cut.any(): a = np.minimum(a, 1 - np.clip(cv2.GaussianBlur(cut.astype(np.float32), (0, 0), .8) * 1.25, 0, 1))
        b = 大きい物だけ(a > .5, 900, 40); a = np.where(nd.binary_dilation(b, structure=st8, iterations=2), a, 0)
    sm = cv2.GaussianBlur(a.astype(np.float32), (0, 0), .9)
    return np.where(nd.binary_dilation(b, structure=st8, iterations=2) & ~nd.binary_erosion(b, structure=st8, iterations=2), ss(sm, .12, .88), a).astype(np.float32)


def ぎざぎざ直し(I, a, y0):  # 白い布の切れ目に描かれた 黒いぎざぎざ線と、線のあいだの白い切れはしを、まわりの布の色に。色のある布・まっすぐな輪かくは さわらない。y0 より下だけ
    J = I.astype(np.float32); Y = J @ np.float32([.114, .587, .299]); 差 = J.max(-1) - J.min(-1); k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)); C = np.dstack([cv2.morphologyEx(J[..., i], cv2.MORPH_CLOSE, k) for i in range(3)])
    線 = (C @ np.float32([.114, .587, .299]) - Y > 30) & (C.max(-1) - C.min(-1) < 30) & (差 < 44) & (a > .02); 線[:y0] = False
    色 = cv2.blur(((差 > 27) & (Y > 60) & (a > .5)).astype(np.float32), (13, 13)); 線 &= 色 < .10
    B = cv2.GaussianBlur(Y, (0, 0), 1); gx, gy = cv2.Sobel(B, cv2.CV_32F, 1, 0), cv2.Sobel(B, cv2.CV_32F, 0, 1); g = lambda x: cv2.GaussianBlur(x, (0, 0), 9); xx, yy, xy = g(gx * gx), g(gy * gy), g(gx * gy); まっすぐ = np.sqrt((xx - yy) ** 2 + 4 * xy * xy) / np.maximum(xx + yy, 1)
    線 &= まっすぐ < .9; 濃 = 線 & (cv2.GaussianBlur(Y, (0, 0), .6) < 105); 線 = nd.binary_propagation(濃, structure=st8, mask=線) if 濃.any() else 濃; 線 = 大きい物だけ(線, 12, 0)
    if not 線.any(): return I, a
    近 = nd.distance_transform_edt(~線); 白 = (J.min(-1) > 226) & (差 < 14) & (近 < 9); t = (nd.binary_dilation(線, structure=st8, iterations=2) | 白) & (色 < .12)
    ok = (a > .95) & ~nd.binary_dilation(t, structure=st8, iterations=2) & (J.min(-1) > 150) & (J.min(-1) < 232) & (差 < 34); ok = nd.binary_erosion(ok, structure=st8)
    if not ok.any(): return I, a
    ix = nd.distance_transform_edt(~ok, return_distances=False, return_indices=True); N = cv2.GaussianBlur(cv2.medianBlur(I, 7)[ix[0], ix[1]], (0, 0), 2).astype(np.float32); w = np.clip(cv2.GaussianBlur(t.astype(np.float32), (0, 0), .9) * 1.2, 0, 1)[..., None]; J = J * (1 - w) + N * w
    z = cv2.GaussianBlur(((近 < 6) & (色 < .04)).astype(np.float32), (0, 0), 1.5); s = ss(cv2.GaussianBlur((a > .5).astype(np.float32), (0, 0), 3), .36, .64); return J.clip(0, 255).astype('uint8'), a * (1 - z) + s * z


def ふちの色(I, a):  # 体の内がわの色を外へのばす（地の色を残さない）
    J = I.astype(np.float32); b = a > .9; d = nd.distance_transform_edt(b); core = nd.binary_erosion(b, structure=st8, iterations=2) | (b & (d >= nd.maximum_filter(d, 5) - .01))
    if not core.any(): return J
    ix = nd.distance_transform_edt(~core, return_distances=False, return_indices=True); N = cv2.GaussianBlur(J, (0, 0), .6)[ix[0], ix[1]]; w = np.where(a > .98, 0, np.clip((1 - a) * 1.6 + .25, 0, 1)); w = np.where(a <= 0, 1, w)[..., None]; return J * (1 - w) + N * w


def 縁の線(C, a):  # 元の動画の「くっきり」の跡: 黒い輪かくの すぐ外を囲む 白い線。透けぐあいは変えず、色だけを すぐ内がわの輪かくの色に
    t = a > .5
    if not t.any(): return C
    d = (nd.distance_transform_edt(t) - nd.distance_transform_edt(~t)).astype(np.float32); B = cv2.GaussianBlur(C.astype(np.float32), (0, 0), .5); Y = B @ np.float32([.114, .587, .299]); 帯 = (d > -4) & (d < 4.5) & (a > 0)
    低 = Y.copy(); 色 = B.copy()
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            if not 0 < dx * dx + dy * dy <= 10: continue
            s = lambda x: np.roll(x, (dy, dx), (0, 1)); y = s(Y); q = (s(d) > d + .6) & (s(d) > .9) & (y < 低); 低 = np.where(q, y, 低); 色[q] = s(B)[q]   # 自分より内がわの、いちばん暗い色
    w = cv2.GaussianBlur((ss(Y - 低, 8, 26) * 帯).astype(np.float32), (0, 0), .5); w = np.where(帯, np.clip(w * 1.3, 0, 1), 0)[..., None]; C = C * (1 - w) + 色 * w
    外 = a <= .004; ix = nd.distance_transform_edt(外, return_distances=False, return_indices=True); return np.where(外[..., None], C[ix[0], ix[1]], C)   # 透けた所の色も そろえる（縮めた時に にじまない）


def 手の段(x):  # 網だけ＋ます目の地: 1こまずつ 消えた手を足して h.raw に。足した所の わくを返す
    部品(); 仮, n, H, W, i = x; I = np.array(np.memmap(os.path.join(仮, 'f.raw'), np.uint8, 'r', shape=(n, H, W, 3))[i]).astype(np.float32); m0 = np.array(np.memmap(os.path.join(仮, 'm.raw'), np.uint8, 'r', shape=(n, H, W))[i]).astype(np.float32) / 255
    m = 手を足す(I, m0, np.load(os.path.join(仮, 'p.npy')), np.load(os.path.join(仮, 'q.npy'))); np.memmap(os.path.join(仮, 'h.raw'), np.uint8, 'r+', shape=(n, H, W))[i] = (m * 255).round(); d = (m - m0) > .4; l, k = nd.label(nd.binary_dilation(d, iterations=10)); return i, [(max(0, a.start - 60), min(H, a.stop + 60), max(0, b.start - 60), min(W, b.stop + 60)) for a, b in nd.find_objects(l)] if d.any() else []


def 手をならす(x):  # 足した手のまわりだけ、前後4こまの形を 動きに合わせて重ね、まん中の値をとる（指が欠けたり とげが出たりする こまを、となりのこまで直す）
    部品(); 仮, n, H, W, i, わく = x; F = np.memmap(os.path.join(仮, 'f.raw'), np.uint8, 'r', shape=(n, H, W, 3)); h = np.memmap(os.path.join(仮, 'h.raw'), np.uint8, 'r', shape=(n, H, W)); M = np.memmap(os.path.join(仮, 'm.raw'), np.uint8, 'r+', shape=(n, H, W)); M0 = np.memmap(os.path.join(仮, 'n.raw'), np.uint8, 'r', shape=(n, H, W)); o = np.array(h[i])
    for a, b, c, d in わく:
        g = lambda j: cv2.createCLAHE(4, (4, 4)).apply(cv2.cvtColor(np.array(F[j, a:b, c:d]), cv2.COLOR_BGR2GRAY)); G = g(i); 列 = [np.array(h[i, a:b, c:d]).astype(np.float32)]; 元 = np.array(M0[i, a:b, c:d]).astype(np.float32)
        for j in range(max(0, i - 4), min(n, i + 5)):
            if j == i: continue
            q = g(j); u = 流す(np.array(h[j, a:b, c:d]), q, G).astype(np.float32); 差 = cv2.GaussianBlur(cv2.absdiff(流す(q, q, G), G).astype(np.float32), (0, 0), 4); u[差 > 30] = np.nan; 列.append(u)   # 速く動いて合わない所は使わない
        列 = np.stack(列); 中 = np.where(np.isfinite(列).sum(0) >= 5, np.nanmedian(列, 0), 列[0]); v = 255 * ss(cv2.GaussianBlur(中.astype(np.float32), (0, 0), 1.2) / 255, .3, .7); v = np.where(元 > 215, np.maximum(v, 元), v)   # 初めから取れていた所は けずらない
        y, z = np.mgrid[0:b - a, 0:d - c]; w = np.clip(np.minimum(np.minimum(y if a else 99, b - a - 1 - y if b < H else 99), np.minimum(z if c else 99, d - c - 1 - z if d < W else 99)) / 25., 0, 1); o[a:b, c:d] = (o[a:b, c:d] * (1 - w) + v * w).round()
    M[i] = o


def 仕上げる(x):
    部品(); 仮, n, H, W, i, 地, med, y0, 布も = x; I = np.array(np.memmap(os.path.join(仮, 'f.raw'), np.uint8, 'r', shape=(n, H, W, 3))[i]); m = np.memmap(os.path.join(仮, 'm.raw'), np.uint8, 'r', shape=(n, H, W))[i].astype(np.float32) / 255
    O = np.memmap(os.path.join(仮, 'o.raw'), np.uint8, 'r+', shape=(n, H, W, 4))
    if 地 == '色': C, a = 色の地(I, m, np.float32(med))
    else:
        if 地 == '網だけ':
            a = 合わせる(I.astype(np.float32), m, 3, 2e-4).clip(0, 1); a = ss(a, .25, .8); b = 大きい物だけ(a > .5, 900, 60); a = np.where(nd.binary_dilation(b, structure=st8, iterations=2), a, 0).astype(np.float32)
        else: a = 白い地(I, m, np.load(os.path.join(仮, 'p.npy')), np.load(os.path.join(仮, 'q.npy')) if 地 == 'ます目' else None, 布も)
        if y0: I, a = ぎざぎざ直し(I, a, y0)
        C = ふちの色(I, a)
    C = 縁の線(C, a)
    O[i, ..., :3] = np.clip(C, 0, 255).round(); O[i, ..., 3] = (a * 255).round()


def ちらつき止め(O, F):  # 動いていない所で 1〜2こまだけ付いたり消えたりするのを止める
    T = len(O); 数 = 0; g = lambda i: cv2.GaussianBlur(F[i], (0, 0), 1); 前 = [np.array(O[t, ..., 3]) for t in (0, 1)] if T > 2 else []
    動 = lambda a, b: cv2.dilate(cv2.absdiff(a, b).max(-1), np.ones((5, 5), 'uint8')) < 22
    for t in range(1, T - 1):
        A, c, B = 前[0].astype(np.int16), np.array(O[t, ..., 3]).astype(np.int16), np.array(O[t + 1, ..., 3]).astype(np.int16); fx = (np.abs(A - B) < 70) & (np.abs(c - (A + B) // 2) > 90)
        if fx.any():
            G = g(t); fx &= 動(G, g(t - 1)) & 動(G, g(t + 1))
            if fx.any(): x = np.array(O[t]); 戻 = fx & (c < (A + B) // 2); x[戻, :3] = F[t][戻]; x[fx, 3] = ((A + B) // 2)[fx]; O[t] = x; c = x[..., 3].astype(np.int16); 数 += int(fx.sum())
        前 = [c.astype('uint8')]
    return 数


# ---------------- 書き出す
def 動画に(F, fps, crf, 先):
    h, w = F.shape[1:3]; p = subprocess.Popen([道具('ffmpeg'), '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{w}x{h}', '-r', str(fps), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                                               '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', str(crf), '-g', '240', '-row-mt', '1', '-tile-columns', '1', '-threads', '4', '-deadline', 'good', '-cpu-used', '2', '-auto-alt-ref', '0', 先], stdin=subprocess.PIPE)
    for f in F: p.stdin.write(f.tobytes())
    p.stdin.close()
    if p.wait(): raise SystemExit('書き出せなかった: ' + 先)


def 縮める(F, k): h, w = F.shape[1:3]; s = (round(w * k / 2) * 2, round(h * k / 2) * 2); return np.stack([cv2.resize(f, s, interpolation=cv2.INTER_AREA) for f in F])


def 切る(o):
    部品(); from multiprocessing import Pool
    if not re.fullmatch(r'[^_\\/:?#%"<>|*]+_([^_\\/:?#%"<>|*]+_)?(立つ|座る|歩く|話す|寝る)', o.名): raise SystemExit('名は 子_服_動き の形（動きは ' + '・'.join(ポーズたち) + '）: ' + o.名)
    if not モデル() and not o.網: raise SystemExit('切り抜きのAIが無い。先に 点検')
    os.makedirs(os.path.join(o.出, '大'), exist_ok=True); 仮 = tempfile.mkdtemp(prefix='fuku-'); t = time.time()
    try:
        F, fps = 読みこむ(o.元, 仮); 地, med = 地を見る(F); ます = 地 == 'ます目' and o.地 in ('自動', 'ます目', '網だけ'); 地 = 地 if o.地 == '自動' else o.地; a0, b0 = 端を外す(F, 地, med); n, H, W = F.shape[:3]; print(f'{o.名}: {W}x{H}・{fps:g}こま・{n}枚・地は {地} {med[::-1].astype(int).tolist()}・外した始め{a0} 終わり{n - b0}', flush=True)
        M, 見た = 網を作る(F, 仮, o.網); 数 = max(1, min(o.並べて or 4, (os.cpu_count() or 2)))
        with Pool(数) as P:
            P.map(補う, [(仮, n, H, W, i) for i in range(n) if i not in set(見た)], chunksize=4)
            if ます or 地 in ('ます目', 'べた'): np.save(os.path.join(仮, 'p.npy'), ます目の地(F, M) if ます or 地 == 'ます目' else np.tile(med.astype(np.float32), (H, W, 1)))
            if ます or 地 == 'ます目':
                q = np.zeros((H, W), np.float32)
                for i in range(a0, b0): q += M[i] > 128
                np.save(os.path.join(仮, 'q.npy'), q / (b0 - a0))
            if ます and 地 == '網だけ':
                np.memmap(os.path.join(仮, 'h.raw'), np.uint8, 'w+', shape=(n, H, W)).flush(); M.flush(); shutil.copyfile(os.path.join(仮, 'm.raw'), os.path.join(仮, 'n.raw')); わ = dict(P.map(手の段, [(仮, n, H, W, i) for i in range(n)], chunksize=2))
                def 合わせ(l):  # 重なる わくを1つに
                    o = []
                    for b in l:
                        b = list(b); k = True
                        while k:
                            k = False
                            for c in o:
                                if b[0] < c[1] and c[0] < b[1] and b[2] < c[3] and c[2] < b[3]: o.remove(c); b = [min(b[0], c[0]), max(b[1], c[1]), min(b[2], c[2]), max(b[3], c[3])]; k = True; break
                        o.append(b)
                    return o
                P.map(手をならす, [(仮, n, H, W, i, 合わせ(sum((わ[j] for j in range(max(0, i - 4), min(n, i + 5))), []))) for i in range(n)], chunksize=2); print('  手を戻したこま', sum(1 for v in わ.values() if v), flush=True)
            O = np.memmap(os.path.join(仮, 'o.raw'), np.uint8, 'w+', shape=(n, H, W, 4)); y0 = round(H * o.下の掃除) if o.下の掃除 else 0
            for c, _ in enumerate(P.imap_unordered(仕上げる, [(仮, n, H, W, i, 地, med.tolist(), y0, o.うすい布) for i in range(a0, b0)], chunksize=2)):
                if c % 48 == 47: print(f'  仕上げ {c + 1}/{b0 - a0}', flush=True)
        O = np.memmap(os.path.join(仮, 'o.raw'), np.uint8, 'r+', shape=(n, H, W, 4))[a0:b0]; F = F[a0:b0]; ち = ちらつき止め(O, F)
        面 = np.zeros((H, W), bool)
        for f in O: 面 |= f[..., 3] > 24
        ys, xs = np.where(面)
        if not len(ys): raise SystemExit('人が見つからない')
        x0, y0, x1, y1 = max(0, xs.min() - 2), max(0, ys.min() - 2), min(W, xs.max() + 3), min(H, ys.max() + 3); x1 -= (x1 - x0) % 2; y1 -= (y1 - y0) % 2
        k大 = 960 / H if H >= W else min(1, 1540 / W); G = 縮める(O[:, y0:y1, x0:x1], min(1, k大)); 大 = os.path.join(o.出, '大', o.名 + '.webm'); 中 = os.path.join(o.出, o.名 + '.webm'); fr = f'{fps:g}'
        動画に(G, fr, 34, 大); K = 縮める(G, 640 / 960 if H >= W else .65); 動画に(K, fr, 33, 中)
        一 = K[0].copy(); 一[一[..., 3] == 0] = 0; from PIL import Image; Image.fromarray(一[..., [2, 1, 0, 3]]).save(os.path.join(o.出, '一_' + o.名 + '.webp'), quality=88, method=6)
        subprocess.run([道具('ffmpeg'), '-v', 'error', '-y', '-i', o.元, '-an', '-vf', 'scale=-2:480' if H >= W else 'scale=640:-2', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', os.path.join(o.出, '前_' + o.名 + '.mp4')], check=True)
        # 確かめの絵: 元・暗い地・明るい地 を 5こまぶん
        列 = []
        for i in np.linspace(0, len(G) - 1, 5).astype(int):
            f = G[i].astype(np.float32); al = f[..., 3:] / 255; s = cv2.resize(F[i][y0:y1, x0:x1], (f.shape[1], f.shape[0]), interpolation=cv2.INTER_AREA); 列.append(np.vstack([s] + [(f[..., :3] * al + np.float32(b) * (1 - al)).astype('uint8') for b in ((56, 32, 42), (143, 208, 127))]))
        書く絵(os.path.join(o.出, '確かめ_' + o.名 + '.jpg'), np.hstack(列), [cv2.IMWRITE_JPEG_QUALITY, 85])
        端 = [名 for 名, v in (('上', O[:, 0, :, 3]), ('下', O[:, -1, :, 3]), ('左', O[:, :, 0, 3]), ('右', O[:, :, -1, 3])) if (np.asarray(v) > 128).any(0).sum() > 6]; 量 = np.array([(f[..., 3] > 128).sum() for f in O], float); 跳 = float(np.abs(np.diff(量)).max() / max(1, np.median(量)))
        札 = dict(名=o.名, 地=地, 大きさ=[int(K.shape[2]), int(K.shape[1])], 大=[int(G.shape[2]), int(G.shape[1])], こま=len(G), fps=fps, 重さKB=[os.path.getsize(中) >> 10, os.path.getsize(大) >> 10], 画面の端で切れている=端, 形の跳び=round(跳, 3), ちらつき止め=ち, 秒=round(time.time() - t))
        json.dump(札, open(os.path.join(o.出, '札_' + o.名 + '.json'), 'w', encoding='utf-8'), ensure_ascii=False); print(json.dumps(札, ensure_ascii=False)); print('できた。確かめ_' + o.名 + '.jpg を目で見て（もろもろ・穴・欠け・地の残り）' + ('。元の動画が ' + '・'.join(端) + ' の端で切れている' if 端 else ''), flush=True)
    finally:
        F = M = O = None; import gc; gc.collect(); shutil.rmtree(仮, ignore_errors=True)


def つなぐ(o):
    片 = {}
    for p in glob.glob(os.path.join(glob.escape(os.path.dirname(o.入れもの) or '.'), '*')):
        b = os.path.basename(p); m = re.match(re.escape(os.path.basename(o.入れもの)) + r'\.(\d+)of(\d+)(?:\.\w+)?$', b)
        if m: 片[int(m[1])] = p; 全 = int(m[2])
    if not 片 or sorted(片) != list(range(1, 全 + 1)): raise SystemExit(f'そろっていない: {sorted(片)}')
    with open(o.出, 'wb') as w:
        for i in range(1, 全 + 1): w.write(open(片[i], 'rb').read())
    調べる(o.出); print('つないだ', o.出, os.path.getsize(o.出))


def 並べる(o):
    先 = os.path.join(o.リポ, 'chat-koe', '絵', '動く服'); 帳p = os.path.join(先, '服の帳.json')
    if not os.path.exists(帳p): raise SystemExit('宿のリポではない: ' + 帳p)
    帳 = json.load(open(帳p, encoding='utf-8')); 頭0 = f'{o.子}_{o.服}_'; 出来 = [p for p in ポーズたち if os.path.exists(os.path.join(o.できた, 頭0 + p + '.webm'))]
    if not 出来: raise SystemExit('できた服に ' + 頭0 + '… が無い')
    if any(x['id'] == o.番号 for x in 帳['服']): raise SystemExit('同じ番号がもうある: ' + o.番号)
    使 = {f for f in os.listdir(先)}; 頭 = 頭0; n = 1
    while any(頭 + p + '.webm' in 使 for p in ポーズたち): n += 1; 頭 = f'{o.子}_{o.服}-{n}_'   # 今ある服は上書きしない
    if re.search(r'[_\\/:?#%"<>|*]', o.服 + o.子): raise SystemExit('子と服の名に使えない字がある')
    os.makedirs(os.path.join(先, '見くらべ'), exist_ok=True)
    for p in 出来:
        shutil.copyfile(os.path.join(o.できた, 頭0 + p + '.webm'), os.path.join(先, 頭 + p + '.webm')); shutil.copyfile(os.path.join(o.できた, '大', 頭0 + p + '.webm'), os.path.join(先, '大', 頭 + p + '.webm'))
        shutil.copyfile(os.path.join(o.できた, '一_' + 頭0 + p + '.webp'), os.path.join(o.リポ, 'chat-koe', '絵', '動き5_' + 頭 + p + '.webp')); q = os.path.join(o.できた, '前_' + 頭0 + p + '.mp4')
        if os.path.exists(q): shutil.copyfile(q, os.path.join(先, '見くらべ', 頭 + p + '.mp4'))
    行 = dict(id=o.番号, 子=o.子, 服=o.服, 頭=頭, 印=time.strftime('%m%d%H%M'), ポーズ=出来, 作=o.作, 時=time.strftime('%Y-%m-%d %H:%M'))
    if o.ひとこと: 行['ひとこと'] = o.ひとこと[:200]
    if o.もう: 行['もう'] = '着る'
    帳['服'].append(行); s = '{"版":1,"服":[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in 帳['服']) + '\n]}\n'; open(帳p, 'w', encoding='utf-8', newline='\n').write(s); print('並べた', json.dumps(行, ensure_ascii=False))


def 主():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = a.add_subparsers(dest='する', required=True); s.add_parser('点検'); s.add_parser('AIを入れる')
    c = s.add_parser('切る'); c.add_argument('元'); c.add_argument('--名', required=True); c.add_argument('--出', required=True); c.add_argument('--地', default='自動', choices=['自動', '色', 'ます目', 'べた', '網だけ']); c.add_argument('--下の掃除', type=float, default=0); c.add_argument('--うすい布', action='store_true'); c.add_argument('--並べて', type=int, default=0); c.add_argument('--網', default='')
    c = s.add_parser('つなぐ'); c.add_argument('入れもの'); c.add_argument('出')
    c = s.add_parser('並べる'); c.add_argument('できた'); [c.add_argument('--' + k, required=True) for k in ('リポ', '番号', '子', '服')]; c.add_argument('--ひとこと', default=''); c.add_argument('--作', default='愛莉'); c.add_argument('--もう', action='store_true')
    o = a.parse_args(); sys.exit({'点検': 点検, 'AIを入れる': AIを入れる, '切る': lambda: 切る(o), 'つなぐ': lambda: つなぐ(o), '並べる': lambda: 並べる(o)}[o.する]() or 0)


if __name__ == '__main__': 主()
