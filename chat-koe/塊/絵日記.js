// 絵日記（版1）: 今の宿の 絵日記 を、新しい宿の窓で「読む」塊。書く・写真を足すは、宿の書く道を通したあとで足す（まだ読むだけ）。
// 写真は 絵の倉（道具.絵）に頼む: 1回目は宿から切れ切れに読み、2回目からは端末の中からすぐ出す。
// 絵日記は人に見せないもの。中身は鍵つきの宿の口からだけ読む（GitHub の中には何も置かない）。
土台.塊を登録({ 名前: '絵日記', 版: 'v1', 道具: ['席', '画面', '口', '部品', '知らせ', '絵'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要;
  var 曜 = ['日', '月', '火', '水', '木', '金', '土'], 一枚の上 = 24 * 1048576;
  var 目録 = null, 月 = '', 読んだ時 = 0, 今の日 = '';
  var 箱 = 道具.席.ページ({ 名前: '絵日記', 絵: '📔', 見えた: function () { if (!目録 || Date.now() - 読んだ時 > 300000) 家を読む(); } });
  箱.classList.add('yb', 'nk');
  var 家 = 要('div', 'nk-家', 箱), 日の紙 = 要('div', 'nk-日', 箱); 日の紙.hidden = true;
  var 帯 = 部.帯(家);
  部.ボタン(帯, { 絵: '◀', 形: '丸', 題: '前の月', 押す: function () { 月を動かす(-1); } });
  var 月の字 = 要('span', 'nk-月', 帯, '');
  部.ボタン(帯, { 絵: '▶', 形: '丸', 題: '次の月', 押す: function () { 月を動かす(1); } });
  var 中 = 部.中(家);
  var 読み = 部.読みこみ(中, function () { return 道具.口.呼ぶ(道.絵日記の目録, {}); }, function (親, r) {
    if (!r || !r.目録 || typeof r.目録.日 !== 'object') throw { わけ: '目録が空' };
    目録 = r.目録; 読んだ時 = Date.now();
    var 日々 = Object.keys(目録.日).sort();
    if (!月) 月 = (日々[日々.length - 1] || 今日()).slice(0, 7);
    並べる(親);
  });
  function 今日() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function 日の題(日) { var d = new Date(+日.slice(0, 4), +日.slice(5, 7) - 1, +日.slice(8, 10)); return 日.slice(5).replace('-', '/') + '（' + 曜[d.getDay()] + '）'; }
  function 家を読む() { 読み.読む(); }
  function 月を動かす(n) {
    if (!目録) return;
    var y = +月.slice(0, 4), m = +月.slice(5, 7) - 1 + n; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    月 = y + '-' + ('0' + (m + 1)).slice(-2); 並べる(読み.中身);
  }
  function 並べる(親) {
    親.innerHTML = ''; 月の字.textContent = 月.replace('-', '年') + '月';
    var 日々 = Object.keys(目録.日).filter(function (d) { return d.slice(0, 7) === 月; }).sort().reverse();
    if (!日々.length) return 部.空(親, 'この月の日記はまだないよ');
    var l = 部.一覧(親);
    日々.forEach(function (d) {
      var 行 = 目録.日[d] || {}, 題 = String(行.題 || '').trim(), n = (行.写真 || []).length;
      部.行(l, { 絵: n ? '🖼' : '📝', 題: 日の題(d) + (題 && 題 !== d && 題 !== '（題なし）' ? '  ' + 題 : ''), 横: n ? n + '枚' : '', 押す: function () { 日を開く(d); } });
    });
  }
  // 1日: 文の中の ![[写真の名]] を、その場所に絵として出す
  function 日を開く(日) {
    今の日 = 日; 家.hidden = true; 日の紙.hidden = false; 日の紙.innerHTML = '';
    var 上 = 部.帯(日の紙);
    部.ボタン(上, { 字: '戻る', 絵: '←', 形: '戻る', 押す: function () { 日の紙.hidden = true; 家.hidden = false; 今の日 = ''; } });
    要('span', 'nk-月', 上, 日の題(日));
    var 本 = 部.中(日の紙);
    var r読 = 部.読みこみ(本, function () { return 道具.口.呼ぶ(道.絵日記の1日, { 日: 日 }); }, function (親, r) {
      if (今の日 !== 日) return;
      var 文 = String(r && r.文 || '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n?/, '');
      if (!文.trim()) return 部.空(親, 'この日は字がないよ');
      var 段 = null;
      文.split('\n').forEach(function (行) {
        var m = /^!\[\[([^\]|#\n]+)(?:[|#][^\]]*)?\]\]\s*$/.exec(行.trim());
        if (m) { 段 = null; return 絵を置く(親, m[1].trim(), 日); }
        if (!行.trim()) { 段 = null; return; }
        var h = /^#{1,6}\s+(.*)$/.exec(行);
        if (h) { 段 = null; return 要('h4', 'nk-見出し', 親, h[1]); }
        if (!段) 段 = 要('p', 'nk-文', 親, '');
        段.textContent += (段.textContent ? '\n' : '') + 行;
      });
    });
    r読.読む();
  }
  function 動画か(名) { return /\.(mp4|mov|webm|m4v|3gp|mkv)$/i.test(名); }
  function 絵を置く(親, 名, 日) {
    var 枠 = 要('figure', 'nk-絵', 親);
    if (動画か(名)) { 要('figcaption', '', 枠, '🎬 動画（' + 名 + '）は、今は宿の絵日記で見てね'); return; }
    var i = 要('img', '', 枠); i.alt = ''; i.decoding = 'async'; i.loading = 'lazy';
    var 字 = 要('figcaption', '', 枠, '読んでいるよ…');
    var 月 = /^\d{4}-\d\d/.test(名) ? 名.slice(0, 7) : 日.slice(0, 7);
    道具.絵.取る('絵日記/' + 月 + '/' + 名, function () { return 写真を読む(月, 名); }).then(function (u) {
      if (!u) { 字.textContent = '読めなかったよ'; return; }
      i.src = u; 字.remove();
    }, function () { 字.textContent = '読めなかったよ'; });
  }
  // 写真は宿から切れ切れに来る（{b64, mime, 次}）。つないで Blob にする
  function 写真を読む(月, 名) {
    var かけら = [], 型 = '', 来た = 0;
    function 次(始め) {
      return 道具.口.呼ぶ(道.絵日記の写真, { 月: 月, 名: 名, 始め: 始め }).then(function (r) {
        if (!r || r.無 || typeof r.b64 !== 'string') return null;
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        かけら.push(u); 型 = r.mime || 型; 来た += u.length;
        if (来た > 一枚の上) return null;
        if (r.次 != null && +r.次 > 始め) return 次(+r.次);
        return new Blob(かけら, { type: 型 || 'image/jpeg' });
      });
    }
    return 次(0);
  }
});
