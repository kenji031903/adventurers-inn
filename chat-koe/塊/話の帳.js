// 話の帳（版5: 12-19 行に 宛先（みんなの部屋で誰あてか）。チャットの個別の窓はこれで見分ける）
// 話の帳（版4: 差し込む。宿の写し（パソコンの愛莉の会話・スマホのクロードで打った分も）を時の順に入れる。行の上限は500）
// 話の帳（版3: 行に 荷（付けた写真・ファイルの 名前と型 だけ。中身はしまわない）。前の話には 📎 名前 だけ渡すので、AI の文脈を汚さない）
// 話の帳（版2: 行に 部屋（開発・株・副業・日常・API）をしまう。前の話は同じ部屋だけ。部屋のない古い行は 開発）
// 話の帳（版1）: チャットも声で話すも、話はここ1か所にしまう（横）。ほかの塊は 道具.話 から借りる
// 話の帳（版6: 12-21 差し込む行にも 宛先・鈴（セツナの帳の手紙 id）を持たせる。どの入口でも同じセツナの話を出すため）
土台.塊を登録({ 名前: '話の帳', 版: 'v6', 道具: ['話', 'しまう', '掲示板'], 席: 'なし', 聞く: [], 出す: ['話が増えた'] }, function (道具) {
  var 上限 = 500;
  var 行々 = 道具.しまう.読む('行々', []);
  if (!Array.isArray(行々)) 行々 = [];
  var 書く時計 = null;
  function 書く() { clearTimeout(書く時計); 書く時計 = setTimeout(function () { 道具.しまう.書く('行々', 行々.slice(-上限)); }, 200); }
  道具.話.預ける(Object.freeze({
    足す: function (だれ, 文, o, 出し手) {
      o = o || {};
      var 行 = { id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), だれ: String(だれ), 文: String(文 || ''), 時: Date.now(), 道: o.道 || '', 状態: o.状態 || '', 手紙: o.手紙 || '', 裏: !!o.裏, 部屋: o.部屋 ? String(o.部屋) : '' };
      if (Array.isArray(o.宛先) && o.宛先.length) 行.宛先 = o.宛先.slice(0, 6).map(String); // 版: みんなの部屋で誰あての行か（個別の窓はこれで見分ける）
      if (Array.isArray(o.荷) && o.荷.length) 行.荷 = o.荷.slice(0, 6).map(function (x) { return { 名前: String(x && x.名前 || '').slice(0, 60), 型: String(x && x.型 || '').slice(0, 60) }; });
      行々.push(行); if (行々.length > 上限) 行々 = 行々.slice(-上限); 書く();
      道具.掲示板.出す(道具.合図.話が増えた, { 行: 行, 出し手: 出し手 || '' });
      return 行.id;
    },
    直す: function (id, 変え) {
      for (var i = 行々.length - 1; i >= 0; i--) if (行々[i].id === id) { Object.keys(変え || {}).forEach(function (k) { 行々[i][k] = 変え[k]; }); 書く(); 道具.掲示板.出す(道具.合図.話が増えた, { 行: 行々[i], 直した: true }); return true; }
      return false;
    },
    // AI に渡す前の話（宿の ch前の話 と同じ形: {だれ, 文}）。知らせの行は入れない
    前: function (件, 部屋) { return 行々.filter(function (x) { return x.だれ !== '知らせ' && (x.文 || x.荷) && x.状態 !== '待ち' && (!部屋 || (x.部屋 || '開発') === 部屋); }).slice(-(件 || 12)).map(function (x) { return { だれ: x.だれ, 文: x.文 + (x.荷 && x.荷.length ? '\n📎 ' + x.荷.map(function (y) { return y.名前; }).join('・') : '') }; }); },
    // 写しの行をまとめて入れる: [{だれ, 文, 時, 部屋, 写し}] → 時の順に並べ直し、合図は1回だけ
    差し込む: function (新) {
      新 = (Array.isArray(新) ? 新 : []).filter(function (x) { return x && x.文; });
      if (!新.length) return 0;
      新.forEach(function (x) { 行々.push({ id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), だれ: String(x.だれ), 文: String(x.文), 時: +x.時 || Date.now(), 道: '写し', 状態: '', 手紙: '', 裏: false, 部屋: String(x.部屋 || ''), 写し: String(x.写し || '') }); if (Array.isArray(x.宛先) && x.宛先.length) 行々[行々.length - 1].宛先 = x.宛先.slice(0, 6).map(String); if (x.鈴) 行々[行々.length - 1].鈴 = String(x.鈴); });
      行々 = 行々.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return ((a[0].時 || 0) - (b[0].時 || 0)) || (a[1] - b[1]); }).map(function (a) { return a[0]; });
      if (行々.length > 上限) 行々 = 行々.slice(-上限); 書く();
      道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: 新.map(function (x) { return String(x.部屋 || '開発'); }) });
      return 新.length;
    },
    全部: function () { return 行々.slice(); }
  }));
});
