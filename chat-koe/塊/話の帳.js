// 話の帳（版1）: チャットも声で話すも、話はここ1か所にしまう（横）。ほかの塊は 道具.話 から借りる
土台.塊を登録({ 名前: '話の帳', 版: 'v1', 道具: ['話', 'しまう', '掲示板'], 席: 'なし', 聞く: [], 出す: ['話が増えた'] }, function (道具) {
  var 上限 = 300;
  var 行々 = 道具.しまう.読む('行々', []);
  if (!Array.isArray(行々)) 行々 = [];
  var 書く時計 = null;
  function 書く() { clearTimeout(書く時計); 書く時計 = setTimeout(function () { 道具.しまう.書く('行々', 行々.slice(-上限)); }, 200); }
  道具.話.預ける(Object.freeze({
    足す: function (だれ, 文, o, 出し手) {
      o = o || {};
      var 行 = { id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), だれ: String(だれ), 文: String(文 || ''), 時: Date.now(), 道: o.道 || '', 状態: o.状態 || '', 手紙: o.手紙 || '', 裏: !!o.裏 };
      行々.push(行); if (行々.length > 上限) 行々 = 行々.slice(-上限); 書く();
      道具.掲示板.出す(道具.合図.話が増えた, { 行: 行, 出し手: 出し手 || '' });
      return 行.id;
    },
    直す: function (id, 変え) {
      for (var i = 行々.length - 1; i >= 0; i--) if (行々[i].id === id) { Object.keys(変え || {}).forEach(function (k) { 行々[i][k] = 変え[k]; }); 書く(); 道具.掲示板.出す(道具.合図.話が増えた, { 行: 行々[i], 直した: true }); return true; }
      return false;
    },
    // AI に渡す前の話（宿の ch前の話 と同じ形: {だれ, 文}）。知らせの行は入れない
    前: function (件) { return 行々.filter(function (x) { return x.だれ !== '知らせ' && x.文 && x.状態 !== '待ち'; }).slice(-(件 || 12)).map(function (x) { return { だれ: x.だれ, 文: x.文 }; }); },
    全部: function () { return 行々.slice(); }
  }));
});
