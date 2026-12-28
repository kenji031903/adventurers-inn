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
def 語尾(x):  # 語尾の向き（12-29）: 最後の声が出ている所の、終わり0.06秒 と その0.1〜0.2秒前 の高さの差（半音）。0より下なら下げて終わる。声が短すぎて測れない時は None
    f = 高さ(x); on = np.where(~np.isnan(f))[0]; 塊 = np.split(on, np.where(np.diff(on) > 3)[0] + 1) if len(on) else []; 塊 = [k for k in 塊 if k[-1] - k[0] >= 12]
    if not 塊: return None
    k = 塊[-1]; 終 = k[-1]; h = 12 * np.log2(f[k]); a, b = h[k > 終 - 6], h[(k >= 終 - 20) & (k <= 終 - 10)]
    return round(float(np.median(a) - np.median(b)), 1) if len(a) >= 3 and len(b) >= 3 else None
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
def 選ぶ(候, 目当て=.2, 癖=None, 色の重さ=.5):  # 候 = [セリフごとの [{形,遠さ,…}]] → 選んだ番号。似かたが 目当て まで下がれば十分（下げすぎると 変ななまりを選ぶ）、同じなら 声の色が近い方
    def 点(い):
        ys = [候[i][k]['形'] for i, k in enumerate(い)]; s = 組の似かた(ys); h = np.mean([似(y, 癖) for y in ys if y is not None]) if 癖 is not None else 0
        return max(0, s - 目当て) * 3 + max(0, h - .35) + 色の重さ * np.mean([候[i][k]['遠さ'] for i, k in enumerate(い)]) + np.mean([候[i][k].get('罰', 0) for i, k in enumerate(い)])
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
# ---- 版2（12-28）: 仕上げ。音は 48000 で受けとり、間（溜め）を そろえ、音色を 愛莉のふだんの声の明るさへ寄せる。声そのもの（高さ・節）は変えない
HI = 48000
def 読む48(f, ff='ffmpeg'): return np.frombuffer(subprocess.run([ff, '-loglevel', 'error', '-i', str(f), '-ac', '1', '-ar', str(HI), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
def 書く48(f, x):
    import wave
    w = wave.open(str(f), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(HI); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
def 下げる(x): X = np.fft.rfft(x); n = len(x) // 3; return np.fft.irfft(X[:n // 2 + 1], n) / 3  # 48000 → 16000
def 音量(x, 歩=480): n = len(x) // 歩; r = np.sqrt((x[:n * 歩].reshape(n, 歩) ** 2).mean(1)); return 20 * np.log10(r / (r.max() + 1e-12) + 1e-6)
def 端(x, 前=.03, 後=.12):  # 前後の無音を切る（息と余韻は少し残す）
    on = np.where(音量(x) > -36)[0]; a, b = max(0, int(on[0] * 480 - 前 * HI)), min(len(x), int((on[-1] + 1) * 480 + 後 * HI)); y = x[a:b].copy(); n = int(.01 * HI); m = int(後 * HI * .8); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m) ** .7; return y
def 途切れ(x):  # 中の静かな所 [(始まり, 終わり) 枠]、それぞれの前までに話した割合
    d = 音量(x); on = np.where(d > -30)[0]; g, s = [], None
    for k in range(on[0], on[-1] + 1):
        if d[k] <= -30: s = k if s is None else s
        elif s is not None:
            if k - s >= 6: g.append((s, k))
            s = None
    長 = [b - a for a, b in g if b - a >= 15]; 話 = on[-1] - on[0] - sum(長); return g, [(a - on[0] - sum(q - p for p, q in g if q - p >= 15 and q <= a)) / max(1, 話) for a, b in g]
def 静けさ(n, x): return np.random.default_rng(3).normal(0, max(1e-5, min(4e-4, float(np.sqrt(np.sort(x[:len(x) // 480 * 480].reshape(-1, 480).std(1))[:5].mean() ** 2)))), n)
def 間を(x, 予定):  # 予定 = [[話のどこか 0〜1, 秒]…] 近い静かな所を その秒に のばす・縮める → (音, 見つからなかった数, できた間)
    g, p = 途切れ(x); 組 = []; 前 = -1; 無 = 0
    for 所, 秒 in 予定:
        c = [(abs(p[k] - 所) - .4 * min(.5, (g[k][1] - g[k][0]) * .01), k) for k in range(len(g)) if k > 前 and abs(p[k] - 所) <= .17 and (g[k][1] - g[k][0] >= 15 or 秒 <= .15)]  # 短い静けさは「っ」や「き」の つまりで、言葉の中。のばさない
        if not c:
            無 += 秒 > .15; continue
        k = min(c)[1]; 前 = k; 組.append((g[k], 秒))
    y = x; d = 音量(x); f = int(.008 * HI)
    for (a, b), 秒 in reversed(組):
        差 = int(秒 * HI) - (b - a) * 480
        if 差 > 0:
            m = (a + int(np.argmin(d[a:b]))) * 480 + 240; l, r = y[:m].copy(), y[m:].copy(); l[-f:] *= np.linspace(1, 0, f); r[:f] *= np.linspace(0, 1, f); y = np.concatenate([l, 静けさ(差, x), r])
        elif 差 < -480:
            m = (a + b) * 240; h = -差 // 2; l, r = y[:m - h].copy(), y[m + h:].copy(); q = min(f, len(l), len(r)); l[-q:] = l[-q:] * np.linspace(1, 0, q) + r[:q] * np.linspace(0, 1, q); y = np.concatenate([l, r[q:]])
    return y, 無, [秒 for _, 秒 in 組]
def 明るさ(xs):  # 話している所の平均の音色（dB、16000 の512点）
    P, n = 0, 0
    for x in xs:
        F = 枠(x, 512, 160); e = (F ** 2).mean(1); ok = e > e.max() * 1e-2; F = F[ok]; P = P + (np.abs(np.fft.rfft(F * np.hanning(512), 512)) ** 2).sum(0) / e[ok].mean(); n += len(F)
    return 10 * np.log10(P / n + 1e-9)
def 寄せ方(もと, 目当て, 強=.75, 限=6):  # 音色の差を なだらかにして、限りの中で足す曲線
    w = np.hanning(41); w /= w.sum(); g = np.clip(np.convolve(np.pad(明るさ(目当て) - 明るさ(もと), 20, 'edge'), w, 'valid') * 強, -限, 限); fr = np.fft.rfftfreq(512, 1 / SR); g[fr < 150] = g[fr >= 150][0]; return np.append(fr, [12000, 24000]), np.append(g, [0, 0])
def 寄せる(x, 曲): n = len(x) + 4096; X = np.fft.rfft(x, n); return np.fft.irfft(X * 10 ** (np.interp(np.fft.rfftfreq(n, 1 / HI), *曲) / 20), n)[:len(x)]
def そろえる(x, dB=-17.0): on = 音量(x) > -30; r = np.sqrt((x[:len(on) * 480].reshape(-1, 480)[on] ** 2).mean()); y = x * 10 ** ((dB + 3 - 20 * np.log10(r)) / 20); m = np.abs(y).max(); return y * (.95 / m) if m > .95 else y
