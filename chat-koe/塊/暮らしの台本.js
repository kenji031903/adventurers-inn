// 暮らしの台本（版1 2026-12-18）: 宿の広間の4人の「みんなの会話」と動きを、宿の暮らしの台本から流す。
//  ・台本を作るのはパソコンの見張り（暮らしの台本の見張り）。宿が開いていて、10分以内に触っていると、30分に1回 Haiku が
//    「これからの暮らしの台本」（4人の手順と、時刻つきの会話）を作って宿の箱に置く。話題は 司令塔の今（クロードコードでやっていること）・
//    日記の見出し・季節など。この塊は AI を呼ばない・鍵を持たない。
//  ・2分おきに「開いている印」（最後に触った時刻）を宿へ置く（これがないと見張りは台本を作らない）。3分おきに台本をもらう。
//  ・新しい台本が来たら、検めてから流す: 手順は合図「台本で暮らす」{だれ, 手順}、会話は時刻になったら「台本で言う」{だれ, 相手, 文, 間}。
//    動き・吹き出しを描くのは 宿の広間（ここは決めるだけ）。台本が無い・古い・止め のときは何もしない＝広間のいつもの動きのまま。
//  ・検め（v243 の塊と同じ）: 形と版・長さ・鍵や URL の混ざり・年の話・呼び方（ヒナタは「さん」づけ など）。
土台.塊を登録({ 名前: '暮らしの台本', 版: 'v2', 道具: ['口', '掲示板', '鍵'], 席: 'なし', 聞く: [], 出す: ['台本で暮らす', '台本で言う'] }, function (道具) {
  'use strict';
  if (道具.画面 && 道具.画面.一つ窓か && 道具.画面.一つ窓か()) return;
  var 顔 = ['愛莉', 'ミスト', '奈央', 'ヒナタ'];
  var 場所 = ['キッチン', '本棚', 'ソファ', '窓', 'テーブル', 'ラグ'];
  var 呼び = { 愛莉: { ヒナタ: ['ヒナタくん', 'ヒナタ'] }, ヒナタ: { 愛莉: ['愛莉さん'], ミスト: ['ミストさん'], 奈央: ['奈央さん'] } };
  var 秘密 = /sk-ant|api[_-]?key|x-api-key|https?:\/\/|パスワード/i, 年 = /\d+\s*歳|年取/;
  var 最後の操作 = Date.now(), 最後の台本 = 0, 持ち = [];

  function 字(t, n) { return String(t == null ? '' : t).replace(/[\r\n]/g, ' ').trim().slice(0, n); }
  function 呼びが合う(だれ, 文) {
    return 顔.every(function (名) {
      if (名 === だれ || 文.indexOf(名) < 0) return true;
      var 付き = 文.match(new RegExp(名 + '(さん|ちゃん|くん|君|様)', 'g')) || [], 許す = (呼び[だれ] || {})[名] || [];
      return 付き.every(function (f) { return 許す.indexOf(f) >= 0; });
    });
  }
  function 手順(列) {
    var 出 = [];
    (Array.isArray(列) ? 列 : []).slice(0, 12).forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      if (s.行 != null) {
        if (typeof s.行 === 'string' && 場所.indexOf(s.行) >= 0) 出.push({ 行: s.行 });
        else if (Array.isArray(s.行) && s.行.length === 2 && isFinite(+s.行[0]) && isFinite(+s.行[1])) 出.push({ 行: [Math.round(+s.行[0]), Math.round(+s.行[1])] });
      } else if (s.座る) 出.push({ 座る: true, しぐさ: 字(s.しぐさ, 2), 秒: Math.min(60, Math.max(1, +s.秒 || 5)) });
      else if (s.しぐさ) 出.push({ しぐさ: 字(s.しぐさ, 2), 秒: Math.min(60, Math.max(1, +s.秒 || 3)) });
      else if (s.言 != null) { var t = 字(s.言, 60); if (t && !秘密.test(t) && !年.test(t)) 出.push({ 言: t, 間: Math.min(9e3, Math.max(1200, +s.間 || 3e3)) }); }
      else if (s.待 != null) 出.push({ 待: Math.min(120, Math.max(1, +s.待 || 3)) });
    });
    return 出;
  }
  function 検める(o, 今) {
    if (!o || o.型 !== '暮らしの台本' || +o.版 !== 1 || !isFinite(+o.作った)) return null;
    if (o.止め) return { 止め: true, 作った: +o.作った };
    var 作 = +o.作った, 期限 = Math.min(+o.期限 || 作 + 27e5, 作 + 72e5);
    if (今 > 期限) return null;
    var r = { 止め: false, 作った: 作, 期限: 期限, 暮らし: {}, 会話: [] };
    顔.forEach(function (n) { r.暮らし[n] = 手順(o.暮らし && o.暮らし[n]); });
    (Array.isArray(o.会話) ? o.会話 : []).slice(0, 12).forEach(function (c) {
      if (!c || 顔.indexOf(c.だれ) < 0 || 顔.indexOf(c.相手) < 0 || c.だれ === c.相手) return;
      var 文 = 字(c.文, 60);
      if (!文 || 秘密.test(文) || 年.test(文) || !呼びが合う(c.だれ, 文)) return;
      r.会話.push({ 秒: Math.min(1800, Math.max(0, Math.round(+c.秒 || 0))), だれ: c.だれ, 相手: c.相手, 文: 文 });
    });
    return r;
  }
  function 止める() { 持ち.forEach(function (t) { clearTimeout(t); }); 持ち = []; }
  function 流す(t) {
    止める();
    顔.forEach(function (だれ) { if (t.暮らし[だれ].length) 道具.掲示板.出す(道具.合図.台本で暮らす, { だれ: だれ, 手順: t.暮らし[だれ] }); });
    // 会話の時刻は「台本を作った時」から数える。もう過ぎた行は飛ばす（開き直しで同じ会話をくり返さない）
    var 過ぎ = Math.max(0, (Date.now() - t.作った) / 1000);
    t.会話.forEach(function (c) {
      var 待ち = c.秒 - 過ぎ;
      if (待ち < -5) return;
      持ち.push(setTimeout(function () {
        if (Date.now() > t.期限) return;
        道具.掲示板.出す(道具.合図.台本で言う, { だれ: c.だれ, 相手: c.相手, 文: c.文, 間: Math.min(9e3, Math.max(2500, c.文.length * 160)) });
      }, Math.max(0, 待ち) * 1000 + 1500));
    });
  }
  function 呼べるか() { try { return !!道具.鍵.見本か() || !!道具.鍵.ある(); } catch (e) { return false; } }
  function もらう() {
    if (document.hidden || !呼べるか() || 置きっぱなし() || Date.now() - もらった時 < 170e3) return; もらった時 = Date.now();
    道具.口.呼ぶ(道具.道.暮らしの台本, {}, { ms: 30000 }).then(function (r) {
      if (!r || !r.有) return;
      var t = 検める(r.台本, Date.now());
      if (!t || t.止め || t.作った <= 最後の台本) return;
      最後の台本 = t.作った; 流す(t);
    }).catch(function () { });
  }
  var 印の時 = 0, もらった時 = 0;
  function 置きっぱなし() { return 道具.口.閉じ中か() || Date.now() - 最後の操作 > 10 * 60e3; } // 12-24: さわっていない・小窓を閉じている間は 台本を取りに行かない（印は20分に1回）
  function 印() {
    if (document.hidden || !呼べるか() || Date.now() - 印の時 < (置きっぱなし() ? 20 * 60e3 : 110e3)) return; 印の時 = Date.now();
    道具.口.呼ぶ(道具.道.暮らしの印, { 操作: 最後の操作 }, { ms: 30000 }).catch(function () { });
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (e) { window.addEventListener(e, function () { 最後の操作 = Date.now(); }, { capture: true, passive: true }); });
  var 分 = 0;
  setInterval(function () { 分++; if (分 % 2 === 1) 印(); if (分 % 3 === 1) もらう(); }, 60000);
  setTimeout(function () { 印(); もらう(); }, 4000);
  // 画面にもどった時は、すぐ印を置いて新しい台本を見る（3分待たない）
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { 印(); もらう(); } });
});
