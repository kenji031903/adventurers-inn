// 返事の絵 版1（12-26 けんじ「宿のチャットに画像出てないなぁ。前は出してくれてたから、出ない理由から探って直して欲しい」）:
//   パソコンの話す係が 返事に付けて見せた絵を、宿のチャットの その返事の上に並べるための 読む所（横: 返事の絵を読むのは ここ1か所）。
//   ・わけ: 絵は、パソコンのフック「宿の帳面へ」が 本館の箱の 写し/添付/ に写していて（名前は 中身の印 = 鍵）、会話の写しの行にも 画:[{鍵, 名}] で届いていた。新しい宿が それを読んでいなかった
//   ・読むのは 宿の道 返事の絵（日々の口 hibi-10 から。鍵の形に合う絵だけ・3MBまで・読むだけ）。1回読んだ絵は 絵の倉（この端末）に置き、2回目からは宿を呼ばない
//   ・口がまだ古い・つながらない・絵が無い時は ''（空）を返す。泡は 名前の札にして、押すと書庫が名前で探す。口が古い時は 10分 聞き直さない（開き直せば また聞く）
//   並べるのは 泡（o.画）、行に 画 を付けるのは チャット（写しの行々）。ここは 読んで渡すだけ
土台.塊を登録({ 名前: '返事の絵', 版: 'v1', 道具: ['口', '絵', '掲示板'], 席: 'なし', 聞く: ['返事の絵を'], 出す: [] }, function (道具) {
  var 形 = /^[0-9a-f]{12}\.(png|jpe?g|gif|webp)$/, 休み = 0, 無い = {}; // 無い: 宿が「その絵は無い」と答えた鍵（開いている間は聞き直さない）
  function 塊に(b64, 型) { var s = atob(b64), n = s.length, a = new Uint8Array(n); for (var i = 0; i < n; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: /^image\//.test(型 || '') ? 型 : 'image/webp' }); }
  function 読む(鍵) {
    if (!形.test(鍵) || 無い[鍵]) return Promise.resolve('');
    return Promise.resolve().then(function () {
      return 道具.絵.取る('返事の絵/' + 鍵, function () {
        if (Date.now() < 休み) return null;
        return 道具.口.呼ぶ(道具.道.返事の絵, { 鍵: 鍵 }, { ms: 60000 }).then(function (r) {
          if (r && r.b64 && !r.無) return 塊に(r.b64, r.型);
          if (!r || r.道がない || r.まちがい) 休み = Date.now() + 600e3; // 口が古い・止まっている
          else if (r.無) 無い[鍵] = 1;
          return null;
        }, function () { 休み = Date.now() + 60e3; return null; });
      });
    }).then(function (u) { return u || ''; }, function () { return ''; });
  }
  // {並: [{鍵, 名}], 来た(番, URL か '')}。絵でない物（pdf など）と 読めなかった絵は ''
  道具.掲示板.聞く(道具.合図.返事の絵を, function (d) {
    var 並 = d && Array.isArray(d.並) ? d.並 : [], 来た = d && typeof d.来た === 'function' ? d.来た : null; if (!来た) return;
    並.slice(0, 6).forEach(function (x, i) { 読む(String((x && x.鍵) || '')).then(function (u) { try { 来た(i, u); } catch (e) { } }); });
  });
});
