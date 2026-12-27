# 抑揚の計り（版1 12-27 セツナ）: 声のファイルから「高さの動きの形」と「声の色」を数にし、続けて聞いて同じ節に聞こえない組を選ぶ。numpy と ffmpeg だけ
#   形 = 声の出ている初めから終わりまでを40に分けた 高さの線（半音。その音の真ん中が0）。似かた = 形どうしの相関（1 で同じ節回し）
#   色 = 声の音色の平均。遠さ = 手本の子の声たちの平均から どれだけ離れたか
import subprocess, itertools, numpy as np
SR = 16000
def 読む(f, ff='ffmpeg'):
    b = subprocess.run([ff, '-loglevel', 'error', '-i', str(f), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.float32).astype(np.float64)
def 枠(x, 長, 歩): n = max(0, 1 + (len(x) - 長) // 歩); return x[np.arange(長)[None] + 歩 * np.arange(n)[:, None]] if n else np.zeros((0, 長))
def 高さ(x):  # 10ミリ秒ごとの高さ（Hz、声でない所は nan）。自己相関。飛びは前後の道すじで直す
    長, 歩 = 640, 160; F = 枠(x, 長, 歩); w = np.hanning(長); 大 = np.sqrt((F ** 2).mean(1)) if len(F) else np.zeros(0)
    S = np.fft.rfft((F - F.mean(1, keepdims=True)) * w, 2048); r = np.fft.irfft(np.abs(S) ** 2)[:, :200]; rw = np.fft.irfft(np.abs(np.fft.rfft(w, 2048)) ** 2)[:200]
    r = r / (r[:, :1] + 1e-12) / (rw / rw[0]); 下, 上 = SR // 750, SR // 130; 候 = []
    for k in range(len(F)):
        c = []
        if 大[k] > max(大.max() * .03, 1e-4):
            for l in range(下 + 1, 上):
                if r[k, l] > .45 and r[k, l] >= r[k, l - 1] and r[k, l] > r[k, l + 1]:
                    a, b, d = r[k, l - 1], r[k, l], r[k, l + 1]; c.append((SR / (l + .5 * (a - d) / (a - 2 * b + d + 1e-12)), b - .02 * np.log2(l / 下)))
        候.append(sorted(c, key=lambda z: -z[1])[:5])
    f = np.full(len(F), np.nan); k = 0
    while k < len(候):  # 声の続く区間ごとに いちばん なめらかで 強い道
        if not 候[k]: k += 1; continue
        e = k
        while e < len(候) and 候[e]: e += 1
        点 = [np.array([z[1] for z in 候[k]])]; 道 = []
        for i in range(k + 1, e):
            跳 = np.abs(np.log2(np.array([z[0] for z in 候[i]]))[:, None] - np.log2(np.array([z[0] for z in 候[i - 1]]))[None]) * 1.2; t = 点[-1][None] - 跳; 道.append(t.argmax(1)); 点.append(t.max(1) + np.array([z[1] for z in 候[i]]))
        j = int(点[-1].argmax())
        for i in range(e - 1, k - 1, -1):
            if e - k >= 4: f[i] = 候[i][j][0]
            if i > k: j = 道[i - k - 1][j]
        k = e
    return f
def 形(x, n=40):
    f = 高さ(x); ok = ~np.isnan(f); 割 = float(ok.mean()) if len(f) else 0.0
    if ok.sum() < 30: return dict(形=None, 声の割合=round(割, 2), 秒=round(len(x) / SR, 2))
    m = np.median(f[ok]); s = 12 * np.log2(f / m); s[np.abs(s) > 14] = np.nan; ok = ~np.isnan(s); t = np.arange(len(s)) * .01; tt, v = t[ok], s[ok]
    a, b = v[tt > tt[-1] - .12], v[(tt > tt[-1] - .35) & (tt < tt[-1] - .2)]
    return dict(形=np.interp(np.linspace(tt[0], tt[-1], n), tt, v), 高さ=round(float(m)), 幅=round(float(np.percentile(v, 95) - np.percentile(v, 5)), 1), 尻=round(float(a.mean() - b.mean()), 1) if len(b) else None, 声の割合=round(割, 2), 秒=round(len(x) / SR, 2))
_m = None
def 色(x):  # 24本のメル → 対数 → 13個のケプストラム（大きさは外す）。声の強い枠だけ
    global _m
    if _m is None:
        h = lambda f: 2595 * np.log10(1 + f / 700); q = 700 * (10 ** (np.linspace(h(80), h(7600), 26) / 2595) - 1); fr = np.fft.rfftfreq(512, 1 / SR); _m = np.array([np.clip(np.minimum((fr - q[i]) / (q[i + 1] - q[i]), (q[i + 2] - fr) / (q[i + 2] - q[i + 1])), 0, None) for i in range(24)])
    F = 枠(x, 400, 160); e = (F ** 2).mean(1); F = F[e > e.max() * 1e-3]; P = np.abs(np.fft.rfft(F * np.hamming(400), 512)) ** 2; L = np.log(P @ _m.T + 1e-10); D = np.cos(np.pi / 24 * (np.arange(24) + .5)[None] * np.arange(1, 14)[:, None]); return L @ D.T
def 物差し(xs): C = [色(x) for x in xs]; M = np.concatenate(C); return M.mean(0), M.std(0)
def 遠さ(x, 物): return float(np.sqrt((((色(x).mean(0) - 物[0]) / 物[1]) ** 2).mean()))
def 似(a, b): return float(np.corrcoef(a, b)[0, 1])
def 組の似かた(ys): ys = [y for y in ys if y is not None]; return float(np.mean([似(a, b) for a, b in itertools.combinations(ys, 2)])) if len(ys) > 1 else 0.0
def 選ぶ(候, 目当て=.2, 癖=None):  # 候 = [セリフごとの [{形,遠さ,…}]] → 選んだ番号。似かたが 目当て まで下がれば十分（下げすぎると 変ななまりを選ぶ）、同じなら 声の色が近い方
    def 点(い):
        ys = [候[i][k]['形'] for i, k in enumerate(い)]; s = 組の似かた(ys); h = np.mean([似(y, 癖) for y in ys if y is not None]) if 癖 is not None else 0
        return max(0, s - 目当て) * 3 + max(0, h - .35) + .5 * np.mean([候[i][k]['遠さ'] for i, k in enumerate(い)])
    良 = None; rng = np.random.default_rng(1)
    for 回 in range(24):
        い = [int(rng.integers(len(c))) for c in 候]; p = 点(い)
        while True:
            動 = False
            for i in range(len(候)):
                for k in range(len(候[i])):
                    ろ = い[:i] + [k] + い[i + 1:]; q = 点(ろ)
                    if q < p - 1e-9: い, p, 動 = ろ, q, True
            if not 動: break
        if 良 is None or p < 良[0]: 良 = (p, い)
    return 良[1]
