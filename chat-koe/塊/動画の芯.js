// 動画の芯（版1）2026-12-28: 動画を この端末の中だけで 切る・つなぐ・字を入れる・音を重ねる・書き出す。画面は無い（画面を作る塊が 後読み係.読む('塊/動画の芯.js', '動画の芯') で借りる）
//   ・編集の中身は「紙」= ただのデータ（JSON にできる）。直す関数は どれも もとの紙を変えず 新しい紙を返す。だから「元に戻す」は 前の紙を取っておくだけ
//     紙 = { 版, 幅, 高, 枚秒, 次, 本:[{id, 素, 始, 終, 速さ, 音, 合わせ:'全部'|'うめる'}], 字:[{id, 文, 始, 終, 本?, 所:'上'|'中'|'下'|{x,y}, 大, 色, 縁, 地}], 音楽:[{id, 素, 始, 終?, 頭, 大, くり返す, 入り, 消え, 本?, ここだけ?, 連?}] }
//     曲（音楽）に 本 が付いた物 = その札から、次に曲が替わる札まで鳴る（''=いちばん初めから）。ここだけ = その札（と切った片割れの 連）だけ鳴り、後ろは前の曲へ戻る。本 の付かない物（前からの紙・声）は 始/終 の秒のまま。何秒から何秒に鳴るかは 曲の時 の1か所
//     本 = 動画の1枚ずつ（並んだ順につながる）。素 = 素材の名。素材 = { 名: File } は 紙の外に持つ（動画そのものは 紙に入れない）
//   ・調べる(File) → { 読める, わけ, 種, 長さ, 幅, 高, 向き, 音, … }（読めなくても投げない）　・小絵(File, 秒, 幅) → Blob　・見る(紙, 素材) → { 描く(canvas, 秒), 閉じる }
//   ・書き出す(紙, 素材, { 知らせる, 合図, 画質 })・切るだけ(File, 始, 終, 同じ) → { 動画: File, 名, 長さ, 大きさ, 型, 片づける }。だめなら { わけ, やめた?, 本?, 音楽? } を投げる
//   ・長い動画でも落ちないように、少しずつ読む → 描く → 端末の中の置き場（OPFS の「動画の芯」）へ流して書く。途中でやめても・こわれても 残り物は消す
//   ・動画は どこへも送らない。道具の本体は 塊/動画の束.js（Mediabunny。書き出し・調べる の時だけ読む。作り方は 道具/動画の束.js）
(function (世) {
  'use strict';
  var 率 = 48000, 置き場 = '動画の芯', 初 = { 本: { 速さ: 1, 音: 1, 合わせ: '全部' }, 字: { 所: '下', 大: 1, 色: '#ffffff', 縁: '#000000', 地: '' }, 音楽: { 始: 0, 頭: 0, 大: 0.3, くり返す: true, 入り: 0, 消え: 1 } };
  var 型の名 = { avc: 'H.264', hevc: 'HEVC（H.265）', vp9: 'VP9', vp8: 'VP8', av1: 'AV1', aac: 'AAC', mp3: 'MP3', opus: 'Opus' };
  function だめ(わけ, 足し) { var e = new Error(わけ); e.わけ = わけ; for (var k in (足し || {})) e[k] = 足し[k]; return e; }
  function 数か(x) { return typeof x === 'number' && isFinite(x); }
  function はさむ(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function 分秒(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  // ================ 紙（ただのデータ。どの関数も 新しい紙を返す） ================
  function 新しい紙(o) { o = o || {}; return { 版: 1, 幅: 偶(o.幅 || 720), 高: 偶(o.高 || 1280), 枚秒: o.枚秒 || 30, 次: 1, 本: [], 字: [], 音楽: [] }; }
  function 偶(n) { return Math.max(2, Math.round(n / 2) * 2); }
  function 写し(紙) { return JSON.parse(JSON.stringify(紙)); }
  function 本の長さ(h) { return Math.max(0, h.終 - h.始) / (h.速さ || 1); }
  function 長さ(紙) { return 紙.本.reduce(function (n, h) { return n + 本の長さ(h); }, 0); }
  function 並び(紙) { var t = 0; return 紙.本.map(function (h, i) { var a = t; t += 本の長さ(h); return { id: h.id, 番: i, 始: a, 終: t, 本: h }; }); } // 出来上がりの何秒から何秒か
  function 字の時(紙, j) { // 本 が付いた字は その動画の頭からの秒。並べかえても 付いていく
    if (!j.本) return { 始: j.始 || 0, 終: j.終 == null ? 長さ(紙) : j.終 };
    var p = 並び(紙).filter(function (x) { return x.id === j.本; })[0]; if (!p) return { 始: 0, 終: 0 };
    return { 始: Math.min(p.終, p.始 + (j.始 || 0)), 終: Math.min(p.終, j.終 == null ? p.終 : p.始 + j.終) };
  }
  function 足す(種, 頭字) { return function (紙, x, 番) { var k = 写し(紙), y = Object.assign({}, 初[種], x, { id: 頭字 + k.次++ }); k[種].splice(数か(番) ? 番 : k[種].length, 0, y); return k; }; }
  var 本を足す = 足す('本', 'h'), 字を足す = 足す('字', 'j'), 音楽を足す = 足す('音楽', 'o');
  function 探す(紙, id) { var 出 = null; ['本', '字', '音楽'].forEach(function (種) { 紙[種].forEach(function (x, i) { if (x.id === id) 出 = { 種: 種, 番: i, 物: x }; }); }); return 出; }
  function 替える(紙, id, 変え) { var k = 写し(紙), p = 探す(k, id); if (p) Object.assign(p.物, 変え, { id: id }); return k; }
  function 消す(紙, id) { var k = 写し(紙), p = 探す(k, id); if (p) { if (p.種 === '本') 曲を外す(k, id, k.本[p.番 + 1]); k[p.種].splice(p.番, 1); if (p.種 === '本') k.字 = k.字.filter(function (j) { return j.本 !== id; }); } return k; }
  function 動かす(紙, id, 番) { var k = 写し(紙), p = 探す(k, id), 席 = p && p.種 === '本' ? 続く曲(k).map(function (o) { return { o: o, 番: 始め番(k, o) }; }) : []; if (p) { k[p.種].splice(p.番, 1); k[p.種].splice(はさむ(番, 0, k[p.種].length), 0, p.物); 席.forEach(function (x) { if (x.番 > 0) x.o.本 = k.本[x.番].id; else if (x.番 === 0) x.o.本 = ''; }); } return k; } // 続く曲は 何番目から鳴るか を守る。ここだけの曲と字は その札に付いていく
  function 切り分ける(紙, 秒) { // 出来上がりの その秒で 1枚を2枚に。端すぎる時は そのまま
    var k = 写し(紙), p = 並び(k).filter(function (x) { return 秒 > x.始 + 0.05 && 秒 < x.終 - 0.05; })[0]; if (!p) return k;
    var 前 = p.本, 後 = Object.assign({}, 前, { id: 'h' + k.次++, 始: 前.始 + (秒 - p.始) * (前.速さ || 1) }), 境 = 秒 - p.始; 前.終 = 後.始; k.本.splice(p.番 + 1, 0, 後);
    k.音楽.forEach(function (o) { if (o.ここだけ && 曲の札(o).indexOf(前.id) >= 0) (o.連 = o.連 || []).push(後.id); });
    k.字.forEach(function (j) { if (j.本 !== 前.id) return; if ((j.始 || 0) >= 境) { j.本 = 後.id; j.始 = (j.始 || 0) - 境; if (j.終 != null) j.終 -= 境; } }); // 後ろの半分に付いていた字は 後ろへ
    return k;
  }

  // 切った所を 元に戻す: 隣どうしで、同じ動画の続きの時だけ（前の終わり = 後ろの始まり・速さも同じ）。つないだら 前の札に まとまる
  function つなげる(紙, 番) { var a = 紙.本[番], b = 紙.本[番 + 1]; return !!(a && b && a.素 === b.素 && Math.abs(b.始 - a.終) < 0.03 && (a.速さ || 1) === (b.速さ || 1)); }
  function つなぐ(紙, 番) {
    var k = 写し(紙); if (!つなげる(k, 番)) return k; var a = k.本[番], b = k.本[番 + 1], 長 = 本の長さ(a); k.字.forEach(function (j) { if (j.本 !== b.id) return; j.本 = a.id; j.始 = (j.始 || 0) + 長; if (j.終 != null) j.終 += 長; });
    曲を外す(k, b.id, k.本[番 + 2]); a.終 = b.終; k.本.splice(番 + 1, 1); return k;
  }

  // ================ 曲（札から札まで） ================
  function 札の曲か(o) { return o.本 != null && !o.声; }
  function 曲の札(o) { return [o.本].concat(o.連 || []); }
  function 続く曲(紙) { return 紙.音楽.filter(function (o) { return 札の曲か(o) && !o.ここだけ; }); }
  function 始め番(紙, o) { return o.本 === '' ? 0 : 紙.本.findIndex(function (h) { return h.id === o.本; }); }
  function 曲を外す(k, id, 次) { // 札が1枚なくなる時（k を じかに直す）。続く曲は 次の札から。次の札に 自分の曲があれば なくなる
    var 頭 = k.本.length && k.本[0].id === id; k.音楽 = k.音楽.filter(function (o) {
      if (!札の曲か(o)) return true; if (o.ここだけ) { var 残 = 曲の札(o).filter(function (x) { return x !== id; }); if (!残.length) return false; o.本 = 残[0]; if (残.length > 1) o.連 = 残.slice(1); else delete o.連; return true; }
      if (o.本 !== id && !(o.本 === '' && 頭)) return true; if (!次) return 頭 ? (o.本 = '', true) : false; if (続く曲(k).some(function (x) { return x !== o && x.本 === 次.id; })) return false; if (o.本 !== '') o.本 = 次.id; return true;
    });
  }
  function 札ごとの曲(紙) { // 札の並びに、その札で鳴る曲（無ければ null）
    var 続 = 続く曲(紙), 今 = null; return 紙.本.map(function (h, i) { 続.forEach(function (o) { if (始め番(紙, o) === i) 今 = o; }); return 紙.音楽.filter(function (o) { return o.ここだけ && 札の曲か(o) && 曲の札(o).indexOf(h.id) >= 0; }).pop() || 今; });
  }
  // 何秒から何秒に 何が鳴るか（見る・帯・書き出す が みな これを使う）。素長(素) = 素材の長さ（分からなければ Infinity）。→ [{ 物, 始, 終, 番, 尻番 }]（番 は 札の曲だけ）
  function 曲の時(紙, 素長) {
    var 全 = 長さ(紙), 列 = 並び(紙), 出 = []; function 終り(o, 始, 終) { return o.くり返す ? 終 : Math.min(終, 始 + Math.max(0, (素長 ? 素長(o.素) : Infinity) - (o.頭 || 0))); }
    札ごとの曲(紙).forEach(function (o, i) { var 前 = 出[出.length - 1]; if (!o) return; if (前 && 前.物 === o && 前.尻番 === i - 1) { 前.尻番 = i; 前.終 = 列[i].終; } else 出.push({ 物: o, 始: 列[i].始, 終: 列[i].終, 番: i, 尻番: i }); });
    出.forEach(function (x) { x.終 = 終り(x.物, x.始, x.終); });
    紙.音楽.forEach(function (o) { if (札の曲か(o)) return; var 始 = o.始 || 0; 出.push({ 物: o, 始: 始, 終: Math.max(始, 終り(o, 始, Math.min(全, o.終 == null ? 全 : o.終))) }); }); return 出;
  }
  // 札に曲を置く。だけ = この札だけ。前からの形の曲（本 の無い物）は、ここで初めて 札の曲に直す・重なる所の手前で止める
  function 曲を置く(紙, 曲, id, だけ) {
    var k = 写し(紙), 番 = k.本.findIndex(function (h) { return h.id === id; }), 列 = 並び(k); if (番 < 0) return k;
    k.音楽.forEach(function (o) { if (o.声 || o.本 != null) return; var 始 = o.始 || 0, p = 列.filter(function (x) { return 始 < x.終 - 0.05; })[0]; if (o.終 == null && p && !続く曲(k).some(function (x) { return 始め番(k, x) === p.番; })) { o.本 = p.番 ? p.id : ''; o.始 = 0; } else if (!だけ && 始 < 列[番].始 - 0.05) o.終 = Math.min(o.終 == null ? Infinity : o.終, 列[番].始); });
    k.音楽 = k.音楽.filter(function (o) { if (!札の曲か(o)) return true; if (o.ここだけ) { var 残 = 曲の札(o).filter(function (x) { return x !== id; }); if (!残.length) return false; o.本 = 残[0]; o.連 = 残.slice(1); if (!o.連.length) delete o.連; return true; } return だけ || 始め番(k, o) !== 番; });
    var 新 = Object.assign({}, 曲, { 始: 0, 本: !だけ && 番 === 0 ? '' : id }); delete 新.終; delete 新.連; delete 新.ここだけ; if (だけ) 新.ここだけ = true; return 音楽を足す(k, 新);
  }

  // ================ 道具を読む・この端末で できるか ================
  function 束() { return 世.動画の束 ? Promise.resolve(世.動画の束) : 世.後読み係.読む('塊/動画の束.js', '動画の束').catch(function () { throw だめ('動画の道具が読めなかった。電波を見て、もう一度ためしてね'); }); }
  async function 選ぶ型(M, 紙, ビット) {
    if (!世.VideoEncoder || !世.VideoDecoder) throw だめ('このブラウザでは動画を作れないの。Chrome を新しくして開いてね');
    var 音 = null, 絵 = null, i, 絵々 = ['avc', 'vp9'];
    for (i = 0; i < 絵々.length && !絵; i++) if (await M.canEncodeVideo(絵々[i], { width: 紙.幅, height: 紙.高, bitrate: ビット })) 絵 = 絵々[i];
    if (!絵) throw だめ('この大きさ（' + 紙.幅 + '×' + 紙.高 + '）の動画は、この端末では作れないの。小さい大きさにしてためしてね');
    if (await M.canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 率, bitrate: 128000 })) 音 = 'aac'; else if (await M.canEncodeAudio('opus', { numberOfChannels: 2, sampleRate: 率, bitrate: 128000 })) 音 = 'opus';
    if (!音) throw だめ('このブラウザでは動画の音を作れないの。Chrome で開いてね');
    return { 絵: 絵, 音: 音 };
  }
  function ビット数(紙, 画質) { return Math.round(はさむ(紙.幅 * 紙.高 * 紙.枚秒 * ({ 軽い: 0.08, きれい: 0.2 }[画質] || 0.14), 6e5, 2.5e7)); }

  // ================ 素材を開く ================
  async function 開く(M, b) {
    if (!(b instanceof Blob) || !b.size) throw だめ('中身が空のファイルだよ');
    var i = new M.Input({ source: new M.BlobSource(b), formats: M.ALL_FORMATS }), v, a;
    try {
      if (!await i.canRead()) throw だめ('動画や音として読めないファイルだよ。別のファイルを選んでね');
      v = await i.getPrimaryVideoTrack(); a = await i.getPrimaryAudioTrack(); if (!v && !a) throw だめ('絵も音も入っていないファイルだよ。別のファイルを選んでね');
      var 絵可 = !!v && await v.canDecode(), 音可 = !!a && await a.canDecode(), 頭 = Math.max(0, await (v || a).getFirstTimestamp()), 尻 = await (v || a).computeDuration();
      return { 入: i, 絵: v, 音: a, 絵可: 絵可, 音可: 音可, 頭: 頭, 長さ: Math.max(0, 尻 - 頭) }; // 紙の秒は どれも「頭」を0とした秒
    } catch (e) { i.dispose(); throw e && e.わけ ? e : だめ('こわれているみたいで、読めなかった。別のファイルを選んでね', { 元: e }); }
  }
  function 絵のわけ(v) {
    var c = v && v.codec; if (c === 'hevc') return 'この動画は HEVC（H.265）という形で、この端末のブラウザでは開けないの。カメラの設定で「HEVC」や「高効率」を切って撮った動画なら使えるよ';
    return 'この動画の形' + (c ? '（' + (型の名[c] || c) + '）' : '') + 'は、この端末のブラウザでは開けないの。別の形（MP4 の H.264）にした動画なら使えるよ';
  }
  async function 調べる(b) {
    var 出 = { 読める: false, わけ: '', 種: '', 名: b && b.name || '', 大きさ: b && b.size || 0, 長さ: 0, 幅: 0, 高: 0, 向き: '', 音: false, 音わけ: '', 枚秒: 0, 型: '', 切るだけ可: false }, s = null, M = await 束();
    try {
      s = await 開く(M, b); 出.種 = s.絵 ? '動画' : '音'; 出.長さ = s.長さ; 出.音 = s.音可; 出.型 = 型の名[(s.絵 || s.音).codec] || (s.絵 || s.音).codec || '';
      if (s.音 && !s.音可) 出.音わけ = 'この動画の音は この端末では読めないの。音なしで使うね';
      if (s.絵) {
        出.幅 = s.絵.displayWidth; 出.高 = s.絵.displayHeight; 出.向き = 出.幅 < 出.高 ? '縦' : 出.幅 > 出.高 ? '横' : '四角'; 出.切るだけ可 = /^(avc|hevc)$/.test(s.絵.codec || '') && (!s.音 || s.音.codec === 'aac');
        try { 出.枚秒 = Math.round((await s.絵.computePacketStats(90)).averagePacketRate * 10) / 10; } catch (e) { }
        if (!s.絵可) { 出.わけ = 絵のわけ(s.絵); return 出; }
        var x = null; try { x = await new M.VideoSampleSink(s.絵).getSample(s.頭); } catch (e) { } if (!x) { 出.わけ = s.絵.codec === 'hevc' ? 絵のわけ(s.絵) : 'こわれているみたいで、絵が読めなかった。別の動画を選んでね'; return 出; } x.close(); // 1枚だけ ほんとうに開いてみる
      } else if (!s.音可) { 出.わけ = 'この音の形は、この端末のブラウザでは読めないの。MP3 か M4A を選んでね'; return 出; }
      if (!(出.長さ > 0)) { 出.わけ = '長さが0秒のファイルだよ'; return 出; }
      出.読める = true;
    } catch (e) { 出.わけ = e && e.わけ || '読めなかった。別のファイルを選んでね'; } finally { if (s) s.入.dispose(); }
    return 出;
  }

  // ================ 絵を描く（書き出しも 画面で見るのも ここ1か所） ================
  function 台紙(w, h) { if (世.OffscreenCanvas) return new OffscreenCanvas(w, h); var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function 動画を描く(x, s, W, H, 合わせ) { // s = VideoSample（向きの印は draw が直す）
    var w = s.displayWidth, h = s.displayHeight, r = 合わせ === 'うめる' ? Math.max(W / w, H / h) : Math.min(W / w, H / h); s.draw(x, (W - w * r) / 2, (H - h * r) / 2, w * r, h * r);
  }
  function 折る(x, 文, 幅) { // 長い字は 幅で折る（絵文字を割らない）
    var 出 = []; String(文 == null ? '' : 文).split('\n').forEach(function (l) { var 今 = ''; Array.from(世.Intl && Intl.Segmenter ? new Intl.Segmenter('ja', { granularity: 'grapheme' }).segment(l) : l, function (c) { return c.segment || c; }).forEach(function (c) { if (今 && x.measureText(今 + c).width > 幅) { 出.push(今); 今 = c; } else 今 += c; }); 出.push(今); }); return 出;
  }
  function 字を描く(x, W, H, j) {
    var 大 = Math.min(W, H) / 13 * (j.大 || 1), 行高 = 大 * 1.3, 所 = j.所 || '下', 点 = typeof 所 === 'object' ? 所 : { x: 0.5, y: { 上: 0.14, 中: 0.5 }[所] || 0.84 };
    x.save(); x.font = 'bold ' + 大 + 'px ' + (j.字体 || '"Noto Sans JP","Noto Sans CJK JP","Hiragino Sans","Yu Gothic UI",sans-serif'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    var 行 = 折る(x, j.文, W * 0.9), 高 = 行.length * 行高, 上 = はさむ(点.y * H - 高 / 2, H * 0.02, Math.max(H * 0.02, H * 0.98 - 高)), 広 = Math.max.apply(null, 行.map(function (l) { return x.measureText(l).width; })), 中 = はさむ(点.x * W, W * 0.03 + 広 / 2, Math.max(W * 0.03 + 広 / 2, W * 0.97 - 広 / 2));
    if (j.地) { x.fillStyle = j.地; x.fillRect(中 - 広 / 2 - 大 * 0.35, 上 - 大 * 0.1, 広 + 大 * 0.7, 高 + 大 * 0.2); }
    行.forEach(function (l, i) { var y = 上 + 行高 * (i + 0.5); if (j.縁) { x.lineWidth = 大 / 5; x.strokeStyle = j.縁; x.strokeText(l, 中, y); } x.fillStyle = j.色 || '#fff'; x.fillText(l, 中, y); }); x.restore();
  }
  function 字の係(紙) { // その秒に出ている字。同じ組の間は 1度描いた物を貼るだけ
    var W = 紙.幅, H = 紙.高, 列 = 紙.字.map(function (j) { var t = 字の時(紙, j); return { j: j, 始: t.始, 終: t.終 }; }).filter(function (q) { return q.終 > q.始 && String(q.j.文 || '').trim(); }), 札 = '', 板 = null;
    return function (x, 秒) { var 今 = 列.filter(function (q) { return 秒 >= q.始 - 1e-6 && 秒 < q.終 - 1e-6; }), k = 今.map(function (q) { return q.j.id; }).join(); if (!k) return; if (k !== 札) { 札 = k; 板 = 板 || 台紙(W, H); var c = 板.getContext('2d'); c.clearRect(0, 0, W, H); 今.forEach(function (q) { 字を描く(c, W, H, q.j); }); } x.drawImage(板, 0, 0); };
  }
  async function 小絵(b, 秒, 幅) {
    var M = await 束(), s = await 開く(M, b); try { if (!s.絵可) throw だめ(絵のわけ(s.絵)); var x = await new M.VideoSampleSink(s.絵).getSample(s.頭 + はさむ(秒 || 0, 0, Math.max(0, s.長さ - 0.05))); if (!x) throw だめ('絵が読めなかった');
      var w = 偶(幅 || 240), h = 偶(w * x.displayHeight / x.displayWidth), c = 台紙(w, h); x.draw(c.getContext('2d'), 0, 0, w, h); x.close(); return c.convertToBlob ? await c.convertToBlob({ type: 'image/jpeg', quality: 0.8 }) : await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.8); }); } finally { s.入.dispose(); }
  }
  function 見る(紙, 素材) { // 画面で1枚ずつ見る（書き出しと同じ絵）。同じ素材は開いたまま使い回す。最後に 閉じる()
    var 開 = {}, 字係 = 字の係(紙), 番 = 0, 閉 = false;
    async function 取る(名) { var M = await 束(), s = await 開く(M, 素材[名]); if (!s.絵可) { s.入.dispose(); throw だめ(絵のわけ(s.絵)); } s.口 = new M.VideoSampleSink(s.絵); return s; }
    return {
      描く: async function (canvas, 秒) { // 速く何度も呼ばれたら いちばん新しい秒だけ描く（描いたら true）
        var 私 = ++番, 列 = 並び(紙), p = 列.filter(function (q) { return 秒 < q.終; })[0] || 列[列.length - 1]; if (!p || 閉) return false;
        var s = await (開[p.本.素] || (開[p.本.素] = 取る(p.本.素).catch(function (e) { delete 開[p.本.素]; throw e; }))); if (私 !== 番 || 閉) return false;
        var f = await s.口.getSample(s.頭 + はさむ(p.本.始 + (秒 - p.始) * (p.本.速さ || 1), 0, Math.max(0, s.長さ - 0.02))); if (私 !== 番 || 閉) { if (f) f.close(); return false; }
        var x = canvas.getContext('2d'); if (canvas.width !== 紙.幅) canvas.width = 紙.幅; if (canvas.height !== 紙.高) canvas.height = 紙.高; x.fillStyle = '#000'; x.fillRect(0, 0, 紙.幅, 紙.高); if (f) { 動画を描く(x, f, 紙.幅, 紙.高, p.本.合わせ); f.close(); } 字係(x, 秒); return true;
      },
      閉じる: function () { 閉 = true; Object.keys(開).forEach(function (n) { 開[n].then(function (s) { s.入.dispose(); }, function () { }); }); 開 = {}; }
    };
  }

  // ================ 音（少しずつ読んで混ぜる。全部を手元に持たない） ================
  // 1本の音の流れ: 素材の「頭」秒から読み、出来上がりの「始〜終」の間だけ 混ぜる先に足す。率のちがい・速さは 間をなめらかに埋めて合わせる
  function 音の流れ(M, track, o) { // o = { 頭(素材の秒), 尻(素材の秒。ここまで), 始, 終, 大, 速さ, くり返す, 入り, 消え }
    var 口 = new M.AudioSampleSink(track), 列 = [], 済 = 0, 基 = 0, 源率 = 0, 手 = null, 終わり = false, 板L = new Float32Array(0), 板R = 板L, 回 = 0;
    async function 読み足す(要) { // 要 = 素材の何こ目まで要るか（くり返しも通しで数える）
      while (!終わり && 済 < 要) {
        if (!手) { 手 = 口.samples(o.頭, o.尻); 回 = 0; }
        var r = await 手.next();
        if (r.done) { 手 = null; if (o.くり返す && 回) { 基 = 済; continue; } 終わり = true; break; }
        var s = r.value; try {
          源率 = 源率 || s.sampleRate; var n = s.numberOfFrames, ch = s.numberOfChannels, L = new Float32Array(n), R = L, 位 = 基 + Math.round((s.timestamp - o.頭) * 源率); if (Math.abs(位 - 済) < 源率 * 0.02 && (回 || 位 >= 済)) 位 = 済; // 時刻の丸めで すき間を作らない
          s.copyTo(L, { planeIndex: 0, format: 'f32-planar' }); if (ch > 1) { R = new Float32Array(n); s.copyTo(R, { planeIndex: 1, format: 'f32-planar' }); }
          if (ch > 2) { var C = new Float32Array(n), q; s.copyTo(C, { planeIndex: 2, format: 'f32-planar' }); for (q = 0; q < n; q++) { L[q] = (L[q] + C[q] * 0.7) * 0.7; R[q] = (R[q] + C[q] * 0.7) * 0.7; } }
          var 余 = Math.max(0, 基 - 位); 回++; if (余 < n) 列.push({ 位: 位 + 余, n: n - 余, L: L.subarray(余), R: R.subarray(余) }); 済 = Math.max(済, 位 + n); // 頭より前の分は捨てる（くり返しの つぎ目で 前の終わりに重ねない）
        } finally { s.close(); }
      }
    }
    return {
      足す: async function (外L, 外R, t0, n) { // 外 = 混ぜる先（t0 こ目から n こ。1秒 = 率 こ）
        var a = Math.max(t0, Math.round(o.始 * 率)), b = Math.min(t0 + n, Math.round(o.終 * 率)); if (b <= a || (終わり && !列.length)) return;
        if (!源率) await 読み足す(1); if (!源率) return;
        var 歩 = o.速さ * 源率 / 率, p0 = (a - Math.round(o.始 * 率)) * 歩, 下 = Math.floor(p0) - 1, 上 = Math.ceil(p0 + (b - a) * 歩) + 3, m = 上 - 下, i, k; await 読み足す(上);
        if (板L.length < m) { 板L = new Float32Array(m); 板R = new Float32Array(m); } else { 板L.fill(0); 板R.fill(0); }
        列.forEach(function (c) { var s = Math.max(c.位, 下), e = Math.min(c.位 + c.n, 上); if (e <= s) return; 板L.set(c.L.subarray(s - c.位, e - c.位), s - 下); 板R.set(c.R.subarray(s - c.位, e - c.位), s - 下); });
        列 = 列.filter(function (c) { return c.位 + c.n > 上 - 4; });
        var 端 = 率 * 0.005, 頭こ = Math.round(o.始 * 率), 尻こ = Math.round(o.終 * 率), 入 = Math.max(端, o.入り * 率), 消 = Math.max(端, o.消え * 率);
        for (i = 0; i < b - a; i++) { // 4点で なめらかに（Hermite）
          var p = p0 + i * 歩 - 下, j = Math.floor(p), f = p - j, g = o.大 * Math.min(1, (a + i - 頭こ) / 入, (尻こ - a - i) / 消);
          k = a + i - t0; 外L[k] += g * 四点(板L, j, f); 外R[k] += g * 四点(板R, j, f);
        }
      },
      閉じる: async function () { 終わり = true; 列 = []; if (手) { try { await 手.return(); } catch (e) { } 手 = null; } }
    };
  }
  function 四点(d, j, f) { var a = d[j - 1] || 0, b = d[j] || 0, c = d[j + 1] || 0, e = d[j + 2] || 0; return ((0.5 * (e - a) + 1.5 * (b - c)) * f + (a - 2.5 * b + 2 * c - 0.5 * e)) * f * f + 0.5 * (c - a) * f + b; }
  function おさえる(d) { for (var i = 0; i < d.length; i++) { var v = d[i], z = v < 0 ? -v : v; if (z > 0.8) d[i] = (v < 0 ? -1 : 1) * (0.8 + 0.2 * Math.tanh((z - 0.8) / 0.2)); } } // 重ねて大きくなりすぎた所だけ 丸める

  // ================ 出す先（端末の中の置き場へ 流して書く） ================
  function 鍵名(n) { return 置き場 + '/' + n; }
  async function 部屋() { return (await navigator.storage.getDirectory()).getDirectoryHandle(置き場, { create: true }); }
  function 持つ(n) { // この頁が使っている間は 印を持つ（頁が閉じれば 自然に外れる）
    if (!navigator.locks) return Promise.resolve(function () { }); return new Promise(function (ok) { navigator.locks.request(鍵名(n), function () { return new Promise(function (放す) { ok(放す); }); }).catch(function () { ok(function () { }); }); });
  }
  async function 掃除() { // だれも使っていない残り物（前に頁が落ちた時の物）を消す。消した数を返す
    var d, 名々 = [], 数 = 0; try { d = await 部屋(); for await (var n of d.keys()) 名々.push(n); } catch (e) { return 0; }
    for (var i = 0; i < 名々.length; i++) { var 消す物 = 名々[i], やる = async function () { try { await d.removeEntry(消す物); 数++; } catch (e) { } }; if (navigator.locks) await navigator.locks.request(鍵名(消す物), { ifAvailable: true }, function (l) { return l ? やる() : null; }); }
    return 数;
  }
  async function 出す先(M, 名, 見積) {
    var 口可 = !!(navigator.storage && navigator.storage.getDirectory && 世.FileSystemFileHandle && FileSystemFileHandle.prototype.createWritable), 札 = Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '.mp4', h, w, 放す, d;
    if (口可) {
      await 掃除(); try { var q = await navigator.storage.estimate(); if (q.quota && q.quota - q.usage < 見積 * 1.1) throw だめ('端末の空きが足りないの（あと ' + Math.round((q.quota - q.usage) / 1e6) + 'MB・要るのは だいたい ' + Math.ceil(見積 / 1e6) + 'MB）。いらない物を消すか、短くしてね'); } catch (e) { if (e.わけ) throw e; }
      放す = await 持つ(札); try { d = await 部屋(); h = await d.getFileHandle(札, { create: true }); w = await h.createWritable(); } catch (e) { 放す(); 口可 = false; }
    }
    if (!口可) { // 置き場が使えないブラウザ: 短い物だけ 手元に持って作る
      if (見積 > 1.2e8) throw だめ('このブラウザでは、長い動画を作れないの。Chrome を新しくするか、短くしてね');
      var 手元 = new M.BufferTarget(); return { 的: 手元, 流す: false, 受ける: async function () { return new File([手元.buffer], 名, { type: 'video/mp4' }); }, 消す: async function () { } };
    }
    var 消えた = false, 消す = async function () { if (消えた) return; 消えた = true; try { await w.abort(); } catch (e) { } try { await d.removeEntry(札); } catch (e) { } 放す(); };
    return { 的: new M.StreamTarget(w, { chunked: true, chunkSize: 4194304 }), 流す: true, 消す: 消す, 受ける: async function () { return new File([await h.getFile()], 名, { type: 'video/mp4' }); } }; // File は 置き場の物を指すだけ（中身を手元に写さない）
  }

  // ================ 書き出しの囲い（やめる・しくじり・進み・画面を消さない は ここ1か所） ================
  var 休み口 = null, 休み待 = []; // 画面に手を返す（時計の針は 裏の頁で1秒に間のびするので使わない）
  function 休む() { if (!休み口) { 休み口 = new MessageChannel(); 休み口.port1.onmessage = function () { var f = 休み待.shift(); if (f) f(); }; } return new Promise(function (ok) { 休み待.push(ok); 休み口.port2.postMessage(0); }); }
  function 日付名() { var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; return '動画_' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + '.mp4'; }
  async function 囲う(o, 見積, 作る) { // 作る(M, 係) … 係 = { 出, 見張る(割合), しまい([片づけ]) }
    o = o || {}; var M = await 束(), 名 = o.名 || 日付名(), 先 = null, 出 = null, 片 = [], 灯 = null, 前 = 0, 休 = performance.now(), 知 = function (r) { try { if (o.知らせる) o.知らせる(r); } catch (e) { } };
    function 止め() { if (o.合図 && o.合図.aborted) throw だめ('やめたよ', { やめた: true }); }
    var 係 = { 片: 片, 止め: 止め, 見張る: async function (r) { 止め(); var 今 = performance.now(); if (今 - 前 > 100) { 前 = 今; 知(はさむ(r, 0, 0.99)); } if (今 - 休 > 24) { await 休む(); 休 = performance.now(); 止め(); } } };
    try {
      止め(); 知(0); try { 灯 = await navigator.wakeLock.request('screen'); } catch (e) { }
      先 = await 出す先(M, 名, 見積); 止め(); 出 = 係.出 = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 先.流す ? false : 'in-memory' }), target: 先.的 });
      var 足し = await 作る(M, 係); 止め(); await 出.finalize(); 止め(); var f = await 先.受ける(); if (!f.size) throw だめ('うまく書けなかった。もう一度ためしてね'); 知(1);
      return Object.assign({ 動画: f, 名: 名, 大きさ: f.size, 片づける: 先.消す }, 足し);
    } catch (e) {
      try { if (出 && 出.state !== 'finalized') await 出.cancel(); } catch (x) { } if (先) await 先.消す();
      if (e && e.わけ) throw e; if (o.合図 && o.合図.aborted) throw だめ('やめたよ', { やめた: true });
      throw だめ(e && e.name === 'QuotaExceededError' ? '端末の空きが足りなくなって止まった。いらない物を消すか、短くしてね' : '動画を作る途中で止まった。画面を消したり ほかのアプリへ移ったりせずに、もう一度ためしてね', { 元: e });
    } finally { for (var i = 0; i < 片.length; i++) { try { await 片[i](); } catch (e) { } } if (灯) { try { await 灯.release(); } catch (e) { } } }
  }

  // ================ 書き出す（切る・つなぐ・字・音を まとめて1本に） ================
  async function 検める(M, 紙, 素材, 片) { // 始める前に 全部開いて、だめな物を 名ざしで言う
    var 開 = {}, i, h, n; if (!紙.本.length || !(長さ(紙) > 0.03)) throw だめ('動画がまだ入っていないよ');
    async function 取る(名, 所) { if (開[名]) return 開[名]; if (!素材 || !素材[名]) throw だめ('元のファイルが見つからないの。もう一度選んでね', 所); try { var s = 開[名] = await 開く(M, 素材[名]); 片.push(function () { s.入.dispose(); }); return s; } catch (e) { throw だめ((所.番 ? 所.番 + '本目: ' : '音楽: ') + e.わけ, 所); } }
    for (i = 0; i < 紙.本.length; i++) { h = 紙.本[i]; n = { 本: h.id, 番: i + 1 }; if (!数か(h.始) || !数か(h.終) || !((h.速さ || 1) > 0)) throw だめ((i + 1) + '本目の切る所がおかしいよ', n); var s = await 取る(h.素, n); if (!s.絵) throw だめ((i + 1) + '本目は 絵が入っていないよ。音楽の方に入れてね', n); if (!s.絵可) throw だめ((i + 1) + '本目: ' + 絵のわけ(s.絵), n); if (h.始 > s.長さ - 0.02) throw だめ((i + 1) + '本目の切る所が、動画の長さ（' + 分秒(s.長さ) + '）より後ろだよ', n); }
    for (i = 0; i < 紙.音楽.length; i++) { n = { 音楽: 紙.音楽[i].id }; var a = await 取る(紙.音楽[i].素, n); if (!a.音可) throw だめ('音楽: この音の形は、この端末のブラウザでは読めないの。MP3 か M4A を選んでね', n); }
    return 開;
  }
  function 書き出す(元紙, 素材, o) {
    var 紙 = 写し(元紙), 全 = 長さ(紙), 枚秒 = 紙.枚秒 = 紙.枚秒 || 30, W = 紙.幅 = 偶(紙.幅), H = 紙.高 = 偶(紙.高), ビット = ビット数(紙, o && o.画質); // 始めた時の紙で作る（途中で画面が紙を変えても 混ざらない）
    return 囲う(o, 全 * (ビット + 128000) / 8 * 1.15 + 1e6, async function (M, 係) {
      var 開 = await 検める(M, 紙, 素材, 係.片), 型 = await 選ぶ型(M, 紙, ビット), 台 = 台紙(W, H), x = 台.getContext('2d', { alpha: false }), 絵口 = new M.CanvasSource(台, { codec: 型.絵, bitrate: ビット, keyFrameInterval: 2 }), 音口 = new M.AudioSampleSource({ codec: 型.音, bitrate: 128000 });
      係.出.addVideoTrack(絵口, { frameRate: 枚秒 }); 係.出.addAudioTrack(音口); await 係.出.start();
      var 列 = 並び(紙), 流れ = [], 字係 = 字の係(紙), 総枚 = Math.max(1, Math.round(全 * 枚秒)), 総こ = Math.round(総枚 / 枚秒 * 率), 音済 = 0, k = 0;
      列.forEach(function (p) { var h = p.本, s = 開[h.素]; if (s.音可 && h.音 > 0) 流れ.push({ 始: p.始, 終: p.終, 係: 音の流れ(M, s.音, { 頭: s.頭 + h.始, 尻: s.頭 + h.終, 始: p.始, 終: p.終, 大: h.音, 速さ: h.速さ || 1, 入り: 0, 消え: 0 }) }); });
      曲の時(紙, function (名) { return 開[名].長さ; }).forEach(function (t) { var m = t.物, s = 開[m.素], 終 = t.終, 曲頭 = s.頭 + (m.頭 || 0), 始 = t.始; if (終 > 始 && m.大 > 0) 流れ.push({ 始: 始, 終: 終, 係: 音の流れ(M, s.音, { 頭: 曲頭, 尻: Infinity, 始: 始, 終: 終, 大: m.大, 速さ: 1, くり返す: m.くり返す, 入り: m.入り || 0, 消え: m.消え || 0 }) }); });
      係.片.push(async function () { for (var i = 0; i < 流れ.length; i++) await 流れ[i].係.閉じる(); });
      async function 音を(まで) { // 絵より少しだけ先に、0.25秒ずつ
        while (音済 < まで) {
          var n = Math.min(率 / 4, 総こ - 音済); if (n <= 0) return; var L = new Float32Array(n), R = new Float32Array(n), i, t = 音済 / 率; 係.止め();
          for (i = 0; i < 流れ.length; i++) if (流れ[i].終 > t && 流れ[i].始 < t + n / 率) await 流れ[i].係.足す(L, R, 音済, n); else if (流れ[i].終 <= t) { await 流れ[i].係.閉じる(); 流れ.splice(i--, 1); }
          おさえる(L); おさえる(R); var d = new Float32Array(n * 2); d.set(L); d.set(R, n); var a = new M.AudioSample({ data: d, format: 'f32-planar', numberOfChannels: 2, sampleRate: 率, timestamp: t }); try { await 音口.add(a); } finally { a.close(); } 音済 += n;
        }
      }
      for (var i = 0; i < 列.length; i++) {
        var p = 列[i], h = p.本, s = 開[h.素], 末 = i === 列.length - 1 ? 総枚 : Math.min(総枚, Math.ceil(p.終 * 枚秒 - 1e-6)), 頭枚 = k, 時々 = [], 手 = null, 前絵 = null, 数え = 0;
        for (var q = k; q < 末; q++) 時々.push(s.頭 + はさむ(h.始 + (q / 枚秒 - p.始) * (h.速さ || 1), 0, Math.max(0, s.長さ - 1e-4)));
        try {
          手 = new M.VideoSampleSink(s.絵).samplesAtTimestamps(時々)[Symbol.asyncIterator]();
          for (; k < 末; k++) {
            var r; try { r = await 手.next(); } catch (e) { 係.止め(); throw だめ((i + 1) + '本目の ' + 分秒(h.始 + (k - 頭枚) / 枚秒) + ' あたりがこわれていて読めなかった。そこを切ってためしてね', { 本: h.id, 番: i + 1, 元: e }); }
            if (r.value) { if (前絵) 前絵.close(); 前絵 = r.value; 数え++; }
            x.fillStyle = '#000'; x.fillRect(0, 0, W, H); if (前絵) 動画を描く(x, 前絵, W, H, h.合わせ); 字係(x, k / 枚秒);
            await 音を(Math.min(総こ, Math.round((k + 1) / 枚秒 * 率))); await 絵口.add(k / 枚秒, 1 / 枚秒); await 係.見張る((k + 1) / 総枚);
          }
          if (末 > 頭枚 && !数え) throw だめ((i + 1) + '本目の絵が読めなかった。別の動画でためしてね', { 本: h.id, 番: i + 1 });
        } finally { if (前絵) 前絵.close(); if (手 && 手.return) { try { await 手.return(); } catch (e) { } } }
      }
      await 音を(総こ); return { 長さ: 総枚 / 枚秒, 型: 型の名[型.絵] + '・' + 型の名[型.音], 枚: 総枚 };
    });
  }

  // ================ 切るだけ（作り直さない。一瞬で終わる・絵は元のまま） ================
  // 頭は キーの絵（動画の中に とびとびにある 開始できる1枚）にそろうので、言った所より少し前から始まる。返る 頭 = ほんとうに始まった秒
  function 切るだけ(b, 始, 終, o) {
    return 囲う(o, b && b.size || 0, async function (M, 係) {
      var s = await 開く(M, b), v = s.絵, a = s.音; 係.片.push(function () { s.入.dispose(); }); if (!v || !/^(avc|hevc)$/.test(v.codec || '')) throw だめ('この動画は 作り直さずに切れない形なの。ふつうの書き出しを使ってね');
      if (a && a.codec !== 'aac') a = null; 終 = Math.min(終, s.長さ); if (!(終 > 始)) throw だめ('切る所がおかしいよ');
      var vk = new M.EncodedPacketSink(v), k = await vk.getKeyPacket(s.頭 + 始) || await vk.getFirstPacket(), z = k.timestamp, 尻 = s.頭 + 終, vs = new M.EncodedVideoPacketSource(v.codec), as = a && new M.EncodedAudioPacketSource(a.codec), 覚 = { decoderConfig: await v.getDecoderConfig() }, 音覚 = a && { decoderConfig: await a.getDecoderConfig() };
      係.出.addVideoTrack(vs, { rotation: v.rotation }); if (a) 係.出.addAudioTrack(as); await 係.出.start();
      var ak = a && new M.EncodedPacketSink(a), 音手 = a && ak.packets(await ak.getPacket(z) || await ak.getFirstPacket() || undefined), 音次 = a && (await 音手.next()).value, 最後 = 0; if (音手) 係.片.push(function () { return 音手.return(); });
      async function 音まで(t) { while (音次 && 音次.timestamp < Math.min(t, 尻)) { if (音次.timestamp >= z - 1e-3) { await as.add(音次.clone({ timestamp: Math.max(0, 音次.timestamp - z) }), 音覚); 音覚 = undefined; } 音次 = (await 音手.next()).value; } }
      for await (var p of vk.packets(k)) { if (p.timestamp >= 尻) break; await 音まで(p.timestamp); await vs.add(p.clone({ timestamp: p.timestamp - z }), 覚); 覚 = undefined; 最後 = Math.max(最後, p.timestamp + p.duration - z); await 係.見張る((p.timestamp - z) / (尻 - z)); }
      if (a) await 音まで(尻); return { 長さ: 最後, 頭: Math.max(0, z - s.頭), 型: (型の名[v.codec] || v.codec) + '（元のまま）' };
    });
  }

  世.動画の芯 = Object.freeze({
    新しい紙: 新しい紙, 本を足す: 本を足す, 字を足す: 字を足す, 音楽を足す: 音楽を足す, 替える: 替える, 消す: 消す, 動かす: 動かす, 切り分ける: 切り分ける, つなげる: つなげる, つなぐ: つなぐ, 曲の時: 曲の時, 札ごとの曲: 札ごとの曲, 曲を置く: 曲を置く, 探す: 探す, 長さ: 長さ, 並び: 並び, 字の時: 字の時,
    調べる: 調べる, 小絵: 小絵, 見る: 見る, 字を描く: 字を描く, 書き出す: 書き出す, 切るだけ: 切るだけ, 掃除: 掃除
  });
  if (typeof module === 'object' && module.exports) module.exports = 世.動画の芯;
})(typeof window === 'object' ? window : globalThis);
