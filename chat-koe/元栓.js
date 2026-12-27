// 音の元栓（版1 12-27 けんじ「声で再生って、家から出たらオフになるとか、スケジュールでオフにするとか。安全策だね。今日は再生する みたいなこともできるといいね」）
//  宿の声と音を「いま鳴らしてよいか」決める、ただ1つの所。どこから鳴らす物も、最後は必ずここを通る。いちばん先に読む（土台より前。音の出口を作られる前に、元栓を付けるため）
//  版2（12-27 夜 けんじ「カレンダーの予定が終わったら 声を出すみたいなこと、できる？ 朝の1枚にも 何時に始まって何時に終わりって出してもらってるから」）: 予定に合わせる（初めは切）
//    もらうのは 朝の一枚 が読んだ予定の「始めと終わりの分」だけ。題・場所は ここへ来ない。最初の予定の少し前から 最後の予定の少し後まで黙る。読めない時・古すぎる時は 黙る
//  ・強い順: すぐ黙らせる ＞ 今日は鳴らす（この端末だけ・日本の夜中に自分で切れる）＞ 時間割 ＞ 予定 ＞ 家の外
//  ・分からない時・確かめ中・電波が無い時は 黙る。「家」を1つも覚えていない間は、場所の決まりは働かない（前のまま鳴る）
//  ・家かどうかは 門が線（/_sen）をつないだ時に見る（yado-ie.js）。線は つながっている網が替わると切れるので、切れたら「分からない」＝黙る。小窓アプリの入れ直しも 位置の許可も要らない
//  元栓を通る物: ①音の場（AudioContext）の出口 … connect を包んで、1つの場に1つの栓（GainNode）を必ずはさむ ②audio / video … play と 音量の変化を見て、だめな時は 消音にする
//    ③端末の声（speechSynthesis）④小窓アプリの声・返事の声の列 … 土台の 声の口 が よし() を聞く ⑤曲 … 受け口の BGMの口 が聞く。⑥幕のテレビ・YouTube は 宿の広間 が聞く
//  けんじが自分で押して聞く物（▶・🔊）は 聞いてから(する): 黙っている間は1回だけ確かめ、「鳴らす」ならその1つだけ鳴らす
window.元栓 = (function () {
  'use strict';
  var 頭 = 'チャットと声/元栓/', 聞き手 = [], 鳴り手 = [], 確かめ手 = null, 予定の手 = null, 黙り聞き = [];
  function 読む(k, d) { try { var s = localStorage.getItem(頭 + k); return s == null ? d : JSON.parse(s); } catch (e) { return d; } }
  function 書く(k, v) { try { localStorage.setItem(頭 + k, JSON.stringify(v)); } catch (e) { } }
  // ---- 決め（止・表・場所）。端末どうしでそろえるのは 塊/音の元栓.js。ここは この端末の写しを読むだけ
  function 分に(s) { var m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '')); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : -1; }
  function 字に(n) { return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function 予定の決め(y) { y = y && typeof y === 'object' ? y : {}; function 間(v) { v = v == null ? 30 : Math.round(+v); return v >= 0 && v <= 240 ? v : 30; } return { 入: y.入 === true, 前: 間(y.前), 後: 間(y.後), 仕事だけ: y.仕事だけ === true }; }
  function 整える(d) {
    d = d && typeof d === 'object' ? d : {};
    return { 止: d.止 === true, 場所: d.場所 !== false, 表: (Array.isArray(d.表) ? d.表 : []).map(function (x) {
      if (!x || 分に(x.始) < 0 || 分に(x.終) < 0) return null;
      var 曜 = (Array.isArray(x.曜) ? x.曜 : []).map(Number).filter(function (n, i, a) { return n >= 0 && n <= 6 && n % 1 === 0 && a.indexOf(n) === i; }).sort();
      return { id: String(x.id || '').slice(0, 20), 曜: 曜, 始: x.始, 終: x.終, 入: x.入 !== false };
    }).filter(Boolean).slice(0, 12), 予定: 予定の決め(d.予定) };
  }
  var 決め = 整える(読む('決め', null)), 今日 = String(読む('今日', '') || '');
  // 家: 数 = 覚えている家の道の数（null = まだ一度も聞けていない）。状 = 家・外・不明。種 = いまの道（v6 / v4）。携 = スマホの回線らしい
  var 家 = { 状: '不明', 数: 読む('家の数', null), 種: '', 携: false }, 待て = 0, 待て針 = 0, 始めた時 = Date.now();
  // ---- 日本の時計（端末の時計の国が ちがっていても 日本時間で見る）
  function 日本(t) { var d = new Date((t || Date.now()) + 9 * 3600e3); return { 日: d.toISOString().slice(0, 10), 曜: d.getUTCDay(), 分: d.getUTCHours() * 60 + d.getUTCMinutes() }; }
  // いま当たっている 鳴らさない時間 の、いちばん遅い終わり（分。1440 をこえたら あしたの朝）。当たっていなければ -1
  function 時間割(n) {
    var 終わり = -1;
    決め.表.forEach(function (x) {
      if (!x.入) return; var s = 分に(x.始), e = 分に(x.終), 今日の = x.曜.indexOf(n.曜) >= 0, きのうの = x.曜.indexOf((n.曜 + 6) % 7) >= 0, 当 = -1;
      if (s < e) { if (今日の && n.分 >= s && n.分 < e) 当 = e; }
      else { if (今日の && n.分 >= s) 当 = e + 1440; if (きのうの && n.分 < e) 当 = Math.max(当, e); } // 夜をまたぐ。始めと終わりが同じなら 丸1日
      終わり = Math.max(終わり, 当);
    });
    return 終わり;
  }
  // ---- 予定（日は 朝6時に変わる。0〜5時は 24〜29時と数える。朝の一枚と同じ）。予定 = { 日, 時: 宿が読んだ時, 列: [[始, 終, 仕事か, 早朝の分か]] }。長い予定も その日の朝6時まで
  var 予定 = 予定を整える(読む('予定', null)), 古い = 3 * 3600e3, 見直し = 20 * 60e3;
  function 宿の日(t) { t = t || Date.now(); return { 日: new Date(t + 3 * 3600e3).toISOString().slice(0, 10), 分: Math.floor((t + 3 * 3600e3) % 864e5 / 6e4) + 360 }; }
  function 予定を整える(x) {
    if (!x || !/^\d{4}-\d\d-\d\d$/.test(x.日) || !Array.isArray(x.列)) return null;
    return { 日: x.日, 時: Math.min(+x.時 || 0, Date.now()), 列: x.列.filter(function (a) { return Array.isArray(a) && a[0] >= 0 && a[1] >= a[0]; }).map(function (a) { return [+a[0], Math.min(+a[1], 1800), a[2] ? 1 : 0, a[3] ? 1 : 0]; }).slice(0, 60) };
  }
  // その日の 黙る間: 今日の予定（最初の始まり − 前 〜 最後の終わり ＋ 後）と、次の朝の 朝6時より前に黙り始める分
  function 予定の間() {
    var y = 決め.予定, 出 = [], 今日の = null; if (!予定) return 出;
    予定.列.forEach(function (a) { if (y.仕事だけ && !a[2]) return; var s = a[0] - y.前, e = Math.min(a[1] + y.後, 1800); if (a[3]) { if (s < 1800) 出.push([s, 1800]); return; } if (!今日の) 今日の = [s, e]; else { 今日の[0] = Math.min(今日の[0], s); 今日の[1] = Math.max(今日の[1], e); } });
    if (今日の) 出.unshift(今日の); return 出;
  }
  function 時刻に(n) { n = Math.max(0, n); return (n >= 1440 && 宿の日().分 < 1440 ? 'あした ' : '') + 字に(n % 1440); }
  // null = 予定では止めない
  function 予定の判断() {
    if (!決め.予定.入) return null; var n = 宿の日();
    if (!予定 || 予定.日 !== n.日) return { 鳴る: false, 種: '予定不明', わけ: '今日の予定を まだ読めていない' };
    var 当 = 予定の間().filter(function (a) { return n.分 >= a[0] && n.分 < a[1]; })[0]; if (当) return { 鳴る: false, 種: '予定', わけ: '今日の予定が終わるまで・' + 時刻に(当[1]) + 'まで' };
    return Date.now() - 予定.時 > 古い ? { 鳴る: false, 種: '予定不明', わけ: '予定が変わっていないか 確かめられない' } : null;
  }
  // ---- 判断（ここだけ）
  function 判断() {
    var n = 日本(), e;
    if (決め.止) return { 鳴る: false, 種: '止', わけ: 'すぐ黙らせる を入れている' };
    if (今日 === n.日) return { 鳴る: true, 種: '今日', わけ: '今日は鳴らす（夜中の0時まで）' };
    e = 時間割(n); if (e >= 0) return { 鳴る: false, 種: '時間割', わけ: '鳴らさない時間（' + (e > 1440 ? 'あした ' + 字に(e - 1440) : e === 1440 ? '夜中の0時' : 字に(e)) + 'まで）' };
    e = 予定の判断(); if (e) return e;
    if (!決め.場所) return { 鳴る: true, 種: '場所なし', わけ: '場所の決まりは切ってある' };
    if (家.状 === '家') return { 鳴る: true, 種: '家', わけ: '家にいる' };
    if (家.数 === 0) return { 鳴る: true, 種: '未登録', わけ: '家をまだ覚えていない' };
    if (家.数 == null && !(確かめ手 && 確かめ手.ある())) return { 鳴る: true, 種: '門なし', わけ: '門のない所（見本）' };
    if (家.状 === '外') return { 鳴る: false, 種: '外', わけ: '家の外' };
    return { 鳴る: false, 種: '不明', わけ: 待て || Date.now() - 始めた時 < 8000 ? '家にいるか確かめ中' : '家にいるか分からない（つながりが切れている）' };
  }
  var 今 = 判断();
  // ---- ① 音の場の栓
  var 栓々 = [], 栓の表 = typeof WeakMap === 'function' ? new WeakMap() : null, AN = window.AudioNode && AudioNode.prototype, 元つなぐ = AN && AN.connect, 元はずす = AN && AN.disconnect;
  function 栓(c) { var g = 栓の表.get(c); if (!g) { g = c.createGain(); g.gain.value = 今.鳴る ? 1 : 0; 元つなぐ.call(g, c.destination); 栓の表.set(c, g); 栓々 = 栓々.filter(function (x) { return x.context.state !== 'closed'; }); 栓々.push(g); } return g; }
  function 出口か(ノ, 先) { return typeof AudioDestinationNode === 'function' && 先 instanceof AudioDestinationNode && !(window.OfflineAudioContext && ノ.context instanceof OfflineAudioContext); }
  if (元つなぐ && 栓の表) {
    AN.connect = function (先) { if (!出口か(this, 先)) return 元つなぐ.apply(this, arguments); var a = [].slice.call(arguments); a[0] = 栓(this.context); 元つなぐ.apply(this, a); return 先; };
    AN.disconnect = function (先) { if (!arguments.length || !出口か(this, 先)) return 元はずす.apply(this, arguments); var a = [].slice.call(arguments); a[0] = 栓(this.context); return 元はずす.apply(this, a); };
  }
  function 栓を回す(g) { var 開 = 今.鳴る || g.__許; try { g.gain.cancelScheduledValues(0); } catch (e) { } g.gain.value = 開 ? 1 : 0; }
  // ---- ② audio と video。消音の物（動く絵など）には さわらない
  var 物々 = [], MP = window.HTMLMediaElement && HTMLMediaElement.prototype, 元流す = MP && MP.play;
  function 見張る(v) {
    if (v.__元栓) return; v.__元栓 = true; 物々 = 物々.filter(function (x) { return x.isConnected || !x.paused; }); 物々.push(v);
    v.addEventListener('volumechange', function () {
      if (v.muted || 今.鳴る || v.__許) return; v.__押さえ = true; v.muted = true; // 黙っている間に 音を出そうとした（画面の 🔊 など）→ 消音に戻して、1回だけ確かめる
      if (v.controls && !v.__聞き中) { v.__聞き中 = true; 聞いてから(function (許) { v.__聞き中 = false; if (許) v.__許 = true; v.__押さえ = false; v.muted = false; }, function () { v.__聞き中 = false; }); }
    });
  }
  function 押さえる(v) { 見張る(v); if (!今.鳴る && !v.__許 && !v.muted) { v.__押さえ = true; v.muted = true; } }
  if (元流す) MP.play = function () { if (!this.muted || this.controls) 押さえる(this); return 元流す.apply(this, arguments); };
  document.addEventListener('play', function (e) { var v = e.target; if (v && v.muted !== undefined && (!v.muted || v.controls)) 押さえる(v); }, true); // 画面の ▶ を押した時・autoplay は play() を通らない
  function 物を回す() { 物々.forEach(function (v) { if (今.鳴る) { if (v.__押さえ) { v.__押さえ = false; v.muted = false; } } else if (!v.__許 && !v.muted) { v.__押さえ = true; v.muted = true; } }); }
  // ---- ③ 端末の声（speechSynthesis）。だめな時は 読まずに「終わった」と返す（待っている側が止まらないように）
  try {
    var SS = window.SpeechSynthesis && SpeechSynthesis.prototype, 元読む = SS && SS.speak;
    if (元読む) SS.speak = function (u) { if (今.鳴る || 端末の許し || !String(u && u.text || '').trim()) return 元読む.call(this, u); setTimeout(function () { try { u.dispatchEvent(new Event('end')); } catch (e) { } }, 0); };
  } catch (e) { }
  var 端末の許し = false;
  // ---- 変わったら みんなへ
  function 塗る() {
    var 前 = 今; 今 = 判断(); if (前.鳴る === 今.鳴る && 前.種 === 今.種 && 前.わけ === 今.わけ) return;
    if (今.種 === '止') { 許し時 = 0; 物々.forEach(function (v) { v.__許 = false; }); 栓々.forEach(function (g) { g.__許 = false; }); } // すぐ黙らせる は、1回だけの許しも取り消す
    if (前.鳴る !== 今.鳴る || 今.種 === '止') { 栓々.forEach(栓を回す); 物を回す(); if (!今.鳴る && !端末の許し) try { speechSynthesis.cancel(); } catch (e) { } }
    聞き手.forEach(function (f) { try { f(今, 前); } catch (e) { try { console.warn('[元栓]', e); } catch (x) { } } });
  }
  function 鳴っているか(曲は別) { return 鳴り手.some(function (x) { if (曲は別 && x.曲) return false; try { return !!x.f(); } catch (e) { return false; } }) || 物々.some(function (v) { return !v.paused && !v.muted && !(曲は別 && !v.controls); }); }
  // ---- 家（線から）。値 = { 家, 数, 種, 携 } / { 不明 } / null（線が切れた）
  function 家を知る(v) {
    if (v && !v.不明 && typeof v.数 === 'number') { if (家.数 !== v.数) 書く('家の数', v.数); 家 = { 状: v.家 ? '家' : '外', 数: v.数, 種: String(v.種 || ''), 携: !!v.携 }; 待てをやめる(); }
    else {
      var 前 = 家.状; 家 = { 状: '不明', 数: 家.数, 種: '', 携: false };
      if (前 === '家' && 家.数 > 0 && !待て && (!document.hidden || 鳴っているか())) { // 隠れて休む時（5分たって線を切る）は つなぎ直さない。次に鳴らす時に確かめる // 家で 線だけ切れたのかもしれない: すぐ黙って つなぎ直し、8秒までに家と分かれば 続きから
        待て = Date.now(); 待て針 = setTimeout(待てをやめる, 8000); if (確かめ手) 確かめ手.確かめる(true);
      }
    }
    塗る();
  }
  function 待てをやめる() { if (!待て) return; 待て = 0; clearTimeout(待て針); 塗る(); }
  // 確かめて(fn): いま鳴らしてよいかを、新しい目で見てから fn(よい)。家と分かっていても、線が生きているかを確かめてから（すぐ済む時は その場で呼ぶ）
  // 予定に合わせる を入れている時は、先に 予定が古くないかを見る（20分より古ければ 読み直してから。6秒まで待つ）
  function 確かめて(fn) {
    塗る(); if (!決め.予定.入 || !予定の手 || 今.種 === '止' || 今.種 === '今日' || 今.種 === '時間割' || (予定 && 予定.日 === 宿の日().日 && Date.now() - 予定.時 < 見直し)) return 場所を確かめて(fn);
    var 済 = false, 針 = setTimeout(次, 6000); function 次() { if (済) return; 済 = true; clearTimeout(針); 場所を確かめて(fn); } 予定の手().then(次, 次);
  }
  function 場所を確かめて(fn) {
    塗る(); var 場所しだい = 今.種 === '家' || 今.種 === '不明';
    if (!場所しだい || !確かめ手) return fn(今.鳴る); if (今.種 === '家' && 確かめ手.新しいか()) return fn(true);
    var 済 = false, 針 = setTimeout(終, 6000); function 終() { if (済) return; 済 = true; clearTimeout(針); 塗る(); fn(今.鳴る); } 確かめ手.確かめる(true).then(終, 終);
  }
  // ---- けんじが自分で押して聞く物: 黙っている間は1回だけ確かめる。fn(許) … 許 = 決まりの外で「鳴らす」と答えた
  var 許し時 = 0, 聞く板 = null;
  function 聞いてから(fn, やめた) {
    確かめて(function (よい) {
      if (よい) return fn(false); if (!聞く板) { 黙った('押した'); if (やめた) やめた(); return; }
      聞く板(今, function (はい) { if (!はい) { if (やめた) やめた(); return; } 許し時 = Date.now() + 15000; fn(true); });
    });
  }
  function 許し中() { return Date.now() < 許し時; }
  function 黙った(何) { 黙り聞き.forEach(function (f) { try { f(今, 何); } catch (e) { } }); }
  // ---- 時計: 5秒ごとに見直す（時間割の変わり目・夜中・眠っていたパソコンが起きた時）。鳴っている間は 線が生きているかも見る
  var 前の時 = Date.now(), 回 = 0;
  setInterval(function () { var t = Date.now(), あき = t - 前の時; 前の時 = t; 塗る(); if (今.種 !== '家' || !確かめ手) return; var 鳴 = 鳴っているか();
    if (あき > 20000) { 確かめ手.疑う(); if (鳴 || !document.hidden) 家を知る(null); } else if (鳴 && (++回 % 3 === 0 || 鳴っているか(true))) 確かめ手.確かめる(true); // 曲だけの時は15秒ごと（電池のため）
  }, 5000);
  window.addEventListener('offline', function () { if (確かめ手) 確かめ手.切る(); 家を知る(null); });
  try { var 網 = navigator.connection, 網の種 = 網 && 網.type; if (網 && 網.addEventListener) 網.addEventListener('change', function () { if (網.type === 網の種) return; 網の種 = 網.type; if (確かめ手) 確かめ手.切る(); 家を知る(null); }); } catch (e) { } // 電波の強さが変わっただけの知らせは見ない
  document.addEventListener('visibilitychange', function () { if (!document.hidden) 塗る(); });
  window.addEventListener('storage', function (e) { if (!e.key || e.key.indexOf(頭) !== 0) return; 決め = 整える(読む('決め', null)); 今日 = String(読む('今日', '') || ''); 予定 = 予定を整える(読む('予定', null)); 塗る(); }); // 同じ端末の もう片方の窓
  return Object.freeze({
    版: 'v2', 今: function () { 塗る(); return 今; }, よし: function () { 塗る(); return 今.鳴る; }, 待て中: function () { return !!待て; }, 確かめて: 確かめて, 聞いてから: 聞いてから, 許し中: 許し中, 黙った: 黙った,
    // 許しの1つだけ通す: 音の場の栓・端末の声・audio/video
    通す: function (c, b) { if (!c || !栓の表) return; var g = 栓(c); g.__許 = !!b; 栓を回す(g); }, 端末を通す: function (b) { 端末の許し = !!b; }, 物を通す: function (v) { v.__許 = true; },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }, 黙ったら: function (f) { if (typeof f === 'function') 黙り聞き.push(f); }, 鳴っている間は: function (f, 曲) { if (typeof f === 'function') 鳴り手.push({ f: f, 曲: !!曲 }); },
    聞く板を預ける: function (f) { 聞く板 = f; }, 確かめ手を預ける: function (o) { 確かめ手 = o; 塗る(); }, 家を知る: 家を知る, 家: function () { return { 状: 家.状, 数: 家.数, 種: 家.種, 携: 家.携 }; },
    // 予定: 時刻だけ。知る（読めたら渡す）・手を預ける（読み直す人）・いまの様子（⚙ に見せる: 間 = その日に黙る間、数 = 数えた予定の数）
    鳴っているか: function () { return 鳴っているか(); }, 予定を知る: function (x) { x = 予定を整える(x); if (!x) return false; 予定 = x; 書く('予定', x); 塗る(); return true; }, 予定の手を預ける: function (f) { 予定の手 = f; },
    予定: function () { var 新 = !!予定 && 予定.日 === 宿の日().日; return { 読めた: 新, 時: 新 ? 予定.時 : 0, 間: 新 ? 予定の間().map(function (a) { return { 始: a[0], 終: a[1], 始字: 時刻に(a[0]), 終字: 時刻に(a[1]) }; }) : [], 数: 新 ? 予定.列.filter(function (a) { return !a[3] && (!決め.予定.仕事だけ || a[2]); }).length : 0 }; }, 宿の日: 宿の日,
    決め: function () { return 整える(決め); }, 決める: function (d) { 決め = 整える(d); 書く('決め', 決め); 塗る(); return 整える(決め); },
    今日は: function (b) { if (b !== undefined) { 今日 = b ? 日本().日 : ''; 書く('今日', 今日); 塗る(); } return 今日 === 日本().日; }, 日本: 日本, 整える: 整える
  });
})();
