// ささやきの中身 版1（12-24 けんじ「一度断念したんだけど、ささやき声って作れる？」）
// ・ふつうに読んだ声の音（AudioBuffer）を、この端末の中だけで ささやき・小声・ふぅー・寝息 に作りかえる。音も字も外へ出さない。新しい道具も要らない。
// ・前にだめだったわけ（秋の試し6回の音を波の絵で見くらべた）: 「ささやき」と言いながら、のどの声（横じまの高さ）が残ったままで、息を上から少し足しただけだった
//   ・声の形を写す時に 声の高さのギザギザまで写していた（二重・ゴワゴワ）　・子音まで息で作り直して、言葉がにじんでいた
// ・ここの作り: ①子音（さ・た・か の空気の音）は元のまま残す ②母音だけ、のどの声を消して「声の通り道の形」に息を通す ③本当のささやきと同じに、
//   低い所を薄く・口の形の山を少し上へ・母音を小さく（子音と同じくらいに）④耳もと（片方の耳）に置く
// ・声: 0 = 息だけ、.35 = 声を少し、.55 = 小声
// ・画面とは別の仕事場（Worker）で動くので、作りかえている間も画面は止まらない。使うのは 秘密の部屋 だけで、ベッドで使う時に初めて読む（起動では読まない）
//   頼み {番, 形: '言葉'|'吐く'|'吸う', 列: [Float32Array], sr, o} → {番, 近, 遠}（近 = 耳もとの音、遠 = 反対の耳にうすく届く分）
(function () {
  'use strict';
  // ---------- 数の道具（高速フーリエ。長さは2のべき）
  var 表 = {};
  function 波へ(re, im, 逆) {
    var n = re.length, t = 表[n], i, j, k, s; if (!t) { t = 表[n] = { c: new Float64Array(n / 2), s: new Float64Array(n / 2), r: new Uint32Array(n) }; for (i = 0; i < n / 2; i++) { t.c[i] = Math.cos(2 * Math.PI * i / n); t.s[i] = Math.sin(2 * Math.PI * i / n); } for (i = 0, k = Math.log2(n); i < n; i++) { for (j = 0, s = 0; j < k; j++) if (i >> j & 1) s |= 1 << (k - 1 - j); t.r[i] = s; } }
    for (i = 0; i < n; i++) { j = t.r[i]; if (j > i) { s = re[i]; re[i] = re[j]; re[j] = s; s = im[i]; im[i] = im[j]; im[j] = s; } }
    for (var L = 2; L <= n; L *= 2) { var h = L / 2, d = n / L; for (i = 0; i < n; i += L) for (k = 0; k < h; k++) { var c = t.c[k * d], q = 逆 ? t.s[k * d] : -t.s[k * d], a = i + k, b = a + h, x = re[b] * c - im[b] * q, y = re[b] * q + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y; } }
    if (逆) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  var 種 = 7; function 乱() { 種 = (Math.imul(種, 1664525) + 1013904223) >>> 0; return 種 / 4294967296; }
  function 息の素(n) { var a = new Float32Array(n); for (var i = 0; i < n; i += 2) { var r = Math.sqrt(-2 * Math.log(乱() + 1e-12)), t = 2 * Math.PI * 乱(); a[i] = r * Math.cos(t); if (i + 1 < n) a[i + 1] = r * Math.sin(t); } return a; }
  function 一次(x, f, sr, 高) { var a = Math.exp(-2 * Math.PI * f / sr), y = 0, o = new Float32Array(x.length); for (var i = 0; i < x.length; i++) { y = (1 - a) * x[i] + a * y; o[i] = 高 ? x[i] - y : y; } return o; }
  function 強さ(x, a, b) { var s = 0, n = 0; for (var i = Math.max(0, a | 0); i < Math.min(x.length, b); i++) { s += x[i] * x[i]; n++; } return n ? Math.sqrt(s / n) : 0; }

  // ---------- 声の高さと、のどがふるえているか（0〜1）。3こまに1回（約9ミリ秒おき）測って、間はならす
  function 高さ(x, sr, 歩, 数) {
    var 間 = Math.max(1, Math.round(sr / 11025)), y = 一次(一次(x, 1800, sr), 1800, sr), m = Math.floor(x.length / 間), z = new Float32Array(m), i, k, r = sr / 間; for (i = 0; i < m; i++) z[i] = y[i * 間];
    var 小 = Math.floor(r / 700), 大 = Math.ceil(r / 140), 窓 = Math.round(r * .022), f = new Float32Array(数), v = new Float32Array(数), 最 = 強さ(z, 0, m) + 1e-9;
    for (var t = 0; t < 数; t += 3) {
      var c = Math.round(t * 歩 / 間) - (窓 >> 1), 良 = 0, 遅 = 小, e0 = 0, 列 = []; for (i = 0; i < 窓; i++) { var p = z[c + i] || 0; e0 += p * p; }
      for (k = 小; k <= 大; k++) { var s = 0, e = 0; for (i = 0; i < 窓; i++) { var a = z[c + i] || 0, b = z[c + i + k] || 0; s += a * b; e += b * b; } s /= Math.sqrt(e0 * e) + 1e-9; 列.push(s); if (s > 良) { 良 = s; 遅 = k; } }
      for (k = 0; k < 列.length; k++) if (列[k] > 良 * .92 && (k === 0 || 列[k] >= 列[k - 1]) && (k === 列.length - 1 || 列[k] >= 列[k + 1])) { 遅 = 小 + k; break; } // 倍の長さと取りちがえない
      var 音 = Math.sqrt(e0 / 窓) / 最, w = Math.max(0, Math.min(1, (良 - .45) / .3)) * Math.max(0, Math.min(1, (音 - .04) / .06));
      for (i = t; i < Math.min(数, t + 3); i++) { f[i] = r / 遅; v[i] = w; }
    }
    return { f: f, v: ならす(v, 4) };
  }
  function ならす(a, 半) { var n = a.length, o = new Float32Array(n); for (var i = 0; i < n; i++) { var s = 0, c = 0; for (var k = Math.max(0, i - 半); k <= Math.min(n - 1, i + 半); k++) { s += a[k]; c++; } o[i] = s / c; } return o; }

  // ---------- 声の通り道の形（対数の強さ）。声の高さに合わせて幅を取り、横じまを残さない
  var N = 1024, 半 = N / 2 + 1;
  function 形を写す(x, sr, 歩, 数, f) {
    var 形 = [], re = new Float64Array(N), im = new Float64Array(N), i, k;
    for (var t = 0; t < 数; t++) {
      var f0 = Math.max(160, Math.min(600, f[t])), L = Math.min(N, Math.round(3 * sr / f0)), c = t * 歩 - (L >> 1), 和 = 0; re.fill(0); im.fill(0);
      for (i = 0; i < L; i++) { var w = .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / L); 和 += w * w; re[i] = (x[c + i] || 0) * w; }
      波へ(re, im); var p = new Float64Array(N), 積 = new Float64Array(N + 1); for (i = 0; i < N; i++) p[i] = (re[i] * re[i] + im[i] * im[i]) / 和 + 1e-12;
      var 幅 = Math.max(1, Math.round(f0 / (sr / N) / 1.5)); // 高さの 2/3 の幅でならす
      for (i = 0; i < 半; i++) { var s = 0, n = 0; for (k = -(幅 >> 1); k <= (幅 >> 1); k++) { s += p[(i + k + N) % N]; n++; } re[i] = Math.log(s / n); im[i] = 0; } for (i = 半; i < N; i++) { re[i] = re[N - i]; im[i] = 0; }
      波へ(re, im, true); for (i = 0; i < N; i++) { var q = (i <= N / 2 ? i : N - i) / sr, u = Math.PI * f0 * q; re[i] *= (u ? Math.sin(u) / u : 1) * (1.3 - .3 * Math.cos(2 * Math.PI * q * f0)) * (q > .0032 ? 0 : 1); im[i] = 0; }
      波へ(re, im); 形.push(Float32Array.from(re.subarray(0, 半)));
    }
    return 形;
  }
  // 時間の向きに少しならし、ささやきの響きに直す（山を上へ・低い所を薄く・高い所は少しだけ明るく）
  function 響きを直す(形, sr, o) {
    var n = 形.length, 出 = [], Hz = sr / N, i;
    for (var t = 0; t < n; t++) {
      var r = new Float32Array(半); for (i = 0; i < 半; i++) { var h = i * Hz, 元 = h - (o.上へ == null ? 130 : o.上へ) * Math.exp(-h / 1800) * Math.min(1, h / 250), j = Math.max(0, 元 / Hz), a = Math.floor(j), w = j - a, s = 0, c = 0; for (var k = Math.max(0, t - 2); k <= Math.min(n - 1, t + 2); k++) { s += 形[k][a] * (1 - w) + 形[k][Math.min(半 - 1, a + 1)] * w; c++; }
        var 薄 = -Math.log(1 + Math.pow((o.薄く || 900) / Math.max(40, h), 2)) - 2 * Math.max(0, (260 - h) / 90) - Math.max(0, (h - 9000) / 3500); r[i] = s / c + 薄 + Math.min(1, h / 4000) * .5; }
      出.push(r);
    }
    return 出;
  }
  // 息を、時間で変わる形に通す（同じ息をくり返さないので、ブーンと鳴らない）
  function 息を通す(形, 歩, 長, 大) {
    var M = 512, 素 = 息の素(長 + N), y = new Float32Array(長 + N), re = new Float64Array(N), im = new Float64Array(N), 割 = 2 * 歩 / M, i;
    for (var t = 0; t < 形.length; t++) {
      var g = 大 ? 大[t] : 1; if (g < 1e-5) continue; var c = t * 歩; re.fill(0); im.fill(0);
      for (i = 0; i < M; i++) re[i + (N - M) / 2] = (素[c + i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * (i + .5) / M));
      波へ(re, im); for (i = 0; i < N; i++) { var e = Math.exp(形[t][i < 半 ? i : N - i] / 2) * g; re[i] *= e; im[i] *= e; } 波へ(re, im, true);
      for (i = 0; i < N; i++) { var q = c - M / 2 - (N - M) / 2 + i; if (q >= 0 && q < y.length) y[q] += re[i] * 割; }
    }
    return y.subarray(0, 長);
  }
  function 正す(y, 大) { var m = 0, i; for (i = 0; i < y.length; i++) m = Math.max(m, Math.abs(y[i])); m = (大 || .7) / (m || 1); for (i = 0; i < y.length; i++) y[i] *= m; return y; }
  function 端を切る(x, sr) { var 最 = 0, 歩 = Math.round(sr * .01), i, a = 0, b = x.length; for (i = 0; i < x.length; i++) 最 = Math.max(最, Math.abs(x[i])); while (a < b - 歩 && 強さ(x, a, a + 歩) < 最 * .012) a += 歩; while (b > a + 歩 && 強さ(x, b - 歩, b) < 最 * .012) b -= 歩; return x.subarray(Math.max(0, a - 2 * 歩), Math.min(x.length, b + 2 * 歩)); }

  // ゆっくりに: 母音だけをのばす（子音の長さはそのまま）。波の形が合う所でつなぐ
  function のばす(x, sr, 倍) {
    if (!(倍 > 1.01)) return x; var 歩 = 128, 数 = Math.ceil(x.length / 歩), v = 高さ(x, sr, 歩, 数).v, 粒 = Math.round(sr * .03) & ~1, 重 = 粒 / 2, 出 = new Float32Array(Math.ceil(x.length * 倍) + 粒 * 2), 源 = 0, q = 0, i;
    while (源 < x.length) { var w = v[Math.min(数 - 1, 源 / 歩 | 0)], 進 = 重 / (1 + (倍 - 1) * (w > .6 ? 1 : 0)), 所 = 進 < 重 ? つなぎ目(x, Math.floor(源), 出, q, 重, sr) : Math.floor(源); for (i = 0; i < 粒; i++) 出[q + i] += (x[所 + i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * (i + .5) / 粒)); q += 重; 源 = Math.max(源 + 進, 進 < 重 ? 源 + 進 : 所 + 重); }
    return 出.subarray(0, q);
  }

  // ---------- 言葉をささやきに。x = 1本の音（Float32Array）。o.声 0〜1、o.吸う = はじめに小さく息を吸う
  function 言葉を(x, sr, o) {
    o = o || {}; 種 = 7 + x.length; x = のばす(端を切る(x, sr), sr, o.ゆっくり || 1.2);
    var 尾 = Math.round(sr * .22), 頭 = o.吸う === false ? 0 : Math.round(sr * .34), z = new Float32Array(頭 + x.length + 尾), i, t; z.set(x, 頭);
    var 歩 = 128, 数 = Math.ceil(z.length / 歩), h = 高さ(z, sr, 歩, 数), 形 = 響きを直す(形を写す(z, sr, 歩, 数, h.f), sr, o), 大 = new Float32Array(数), 全 = 強さ(x, 0, x.length) + 1e-9, 最後 = -1;
    for (t = 0; t < 数; t++) { var e = 強さ(z, t * 歩 - 256, t * 歩 + 256) / 全; if (h.v[t] > .5) 最後 = t; 大[t] = Math.sqrt(h.v[t]) * Math.pow(Math.max(e, .02), -.35); } // 大きい母音ほど おさえる（息は叫べない）
    // 終わりの母音は、すっと消えずに 息が少し残る
    if (最後 > 0) for (t = 最後; t < Math.min(数, 最後 + Math.round(.2 * sr / 歩)); t++) { var d = (t - 最後) / (.2 * sr / 歩); 形[t] = 形[最後]; 大[t] = Math.max(大[t], 大[Math.max(0, 最後 - 6)] * Math.pow(1 - d, 1.6) * .8); }
    var 息 = 息を通す(形, 歩, z.length, 大), 子 = 一次(一次(z, 350, sr, true), 350, sr, true), 母 = 0, 母数 = 0, 摩 = 0, 摩数 = 0;
    for (i = 頭; i < z.length; i++) { var v = h.v[Math.min(数 - 1, i / 歩 | 0)]; if (v > .7) { 母 += 息[i] * 息[i]; 母数++; } else if (v < .2 && Math.abs(z[i]) > 全 * .03) { 摩 += 子[i] * 子[i]; 摩数++; } }
    母 = Math.sqrt(母 / (母数 || 1)) || 1e-6; 摩 = Math.sqrt(摩 / (摩数 || 1)); var 目 = Math.max(全 * .3, Math.min(摩 * 1.5, 全 * .6)) / 母, y = new Float32Array(z.length); // 母音は 子音の1.5倍まで
    var 声 = o.声 || 0, 柔 = 声 ? 一次(一次(z, 700, sr), 2200, sr) : null, 柔強 = 声 ? 強さ(柔, 頭, z.length) + 1e-9 : 1, 声の大 = 声 ? 声 / (1 - Math.min(.9, 声)) * 全 * .45 / 柔強 : 0;
    for (i = 0; i < z.length; i++) { var j = i / 歩, a = Math.min(数 - 1, j | 0), b = Math.min(数 - 1, a + 1), w = h.v[a] + (h.v[b] - h.v[a]) * (j - a); y[i] = 息[i] * 目 + 子[i] * Math.sqrt(1 - w * w) * .85 + (声 ? 柔[i] * 声の大 * w : 0); }
    if (頭) { var 吸 = 吸う息(頭, sr), 吸大 = 全 * .09; for (i = 0; i < 頭; i++) y[i] += 吸[i] * 吸大; }
    y = 一次(y, 90, sr, true); var ふ = Math.round(sr * .012); for (i = 0; i < ふ; i++) { y[i] *= i / ふ; y[y.length - 1 - i] *= i / ふ; }
    return 正す(y, .6);
  }
  function 吸う息(n, sr) { var a = 一次(一次(一次(息の素(n), 5200, sr), 5200, sr), 1300, sr, true), s = 強さ(a, 0, n) + 1e-9, m = Math.round(n * .8); for (var i = 0; i < n; i++) { var t = i / m; a[i] = t < 1 ? a[i] / s * Math.pow(Math.sin(Math.PI * Math.min(1, t)), 1.4) * (.5 + .5 * t) : 0; } return a; }

  // ---------- 息（ふぅー・すぅー）。「ふぅーー」と読んだ声の通り道だけを借り、のどの声は 声 の分だけ残す
  //   秋に けんじが言ったこと: 吸う音はすごくいい・吐く時の声はもう少し少なく・でも声が全く無いと風の音っぽい → はじめは .18
  function 息に(x, sr, o) {
    o = o || {}; 種 = 11 + x.length; x = 端を切る(x, sr); var 歩 = 128, 数 = Math.ceil(x.length / 歩), h = 高さ(x, sr, 歩, 数), 形 = 形を写す(x, sr, 歩, 数, h.f), i, t;
    形 = 響きを直す(形, sr, { 上へ: 30, 薄く: 吐くか(o) ? 90 : 170 });
    var 秒 = o.秒 || (吐くか(o) ? 1.9 : 1.45), 長 = Math.round(秒 * sr), 数2 = Math.ceil(長 / 歩), 形2 = [], 大 = new Float32Array(数2), ゆれ = ならす(息の素(数2), 24), 平均 = new Float32Array(半), 内 = 0;
    var 母 = []; for (t = 0; t < 数; t++) if (h.v[t] >= .3) 母.push(t); if (母.length < 8) { 母 = []; for (t = Math.floor(数 * .3); t < 数 * .8; t++) 母.push(t); }
    for (var m = 0; m < 母.length; m++) { t = 母[m]; 内++; for (i = 0; i < 半; i++) 平均[i] += 形[t][i]; } for (i = 0; i < 半; i++) 平均[i] /= 内 || 1;
    for (t = 0; t < 数2; t++) { // 同じ音色で止めない（止まると ジェット機の音になる）: 読んだ声の動き半分＋平均半分＋ゆっくりしたゆれ
      var p = t / 数2, a = 形[母[Math.floor((.12 + p * .76) * 母.length)]], r = new Float32Array(半); for (i = 0; i < 半; i++) r[i] = (a[i] - (強み(a) - 強み(平均))) * .35 + 平均[i] * .65 + ゆれ[t] * 2.2 * (i / 半) - (吐くか(o) ? p * 1.6 * Math.max(0, i / 半 - .06) * 6 : (1 - p) * i / 半 * 2);
      形2.push(r); 大[t] = 吐くか(o) ? Math.pow(Math.min(1, p / .14), 1.3) * Math.pow(1 - p, 1.25) : Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(p, 1.35))), 1.1);
    }
    var y = 正す(息を通す(形2, 歩, 長, 大), 1), 声 = o.声 == null ? .18 : o.声;
    if (声 && 吐くか(o)) { var 柔 = 一次(一次(x, 420, sr), 900, sr), 強 = 強さ(y, 0, 長 * .5) / (強さ(柔, 0, 柔.length) + 1e-9) * 声 * 1.4, 比 = Math.max(1, 長 / 柔.length); // のびる分は、声のまん中を 8こまずつ つなぎ直してのばす
      var 粒 = Math.round(sr * .04), 出 = new Float32Array(長 + 粒), 重 = 粒 >> 1; for (var q = 0; q < 長; q += 重) { var 源 = つなぎ目(柔, Math.floor(q / 比), 出, q, 重, sr); for (i = 0; i < 粒; i++) 出[q + i] += (柔[源 + i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * (i + .5) / 粒)); }
      for (i = 0; i < 長; i++) y[i] += 出[i] * 強 * 大[Math.min(数2 - 1, i / 歩 | 0)]; }
    var ふ = Math.round(sr * .02); for (i = 0; i < ふ; i++) { y[i] *= i / ふ; y[長 - 1 - i] *= i / ふ; }
    return 正す(一次(y, 120, sr, true), o.大 || .6);
  }
  function 吐くか(o) { return o.形 !== '吸う'; }
  function 強み(r) { var s = 0; for (var i = 12; i < 200; i++) s += r[i]; return s / 188; }
  function つなぎ目(柔, 源, 出, q, 重, sr) { var 良 = -1e9, 所 = 源, 幅 = Math.round(sr / 180); if (!q) return 源; for (var d = 0; d < 幅; d += 3) { var s = 0; for (var i = 0; i < 重; i += 6) s += (柔[源 + d + i] || 0) * 出[q + i]; if (s > 良) { 良 = s; 所 = 源 + d; } } return 所; }

  function つなぐ(列, sr) { var 間 = Math.round(sr * .18), n = 列.reduce(function (s, a) { return s + a.length + 間; }, -間), o = new Float32Array(n), p = 0; 列.forEach(function (a) { o.set(a, p); p += a.length + 間; }); return o; }
  function 作る(d) { var x = つなぐ(d.列, d.sr), y = d.形 === '言葉' ? 言葉を(x, d.sr, d.o) : 息に(x, d.sr, Object.assign({ 形: d.形 }, d.o)), 遠 = 一次(y, 1800, d.sr); for (var i = 0; i < 遠.length; i++) 遠[i] *= .07; return { 番: d.番, 近: y, 遠: 遠 }; }
  if (typeof module === 'object' && module) { module.exports = { 作る: 作る, 言葉を: 言葉を, 息に: 息に }; return; } // 試し（node）
  self.onmessage = function (e) { var r; try { r = 作る(e.data); } catch (x) { self.postMessage({ 番: e.data.番 }); return; } self.postMessage(r, [r.近.buffer, r.遠.buffer]); };
})();
