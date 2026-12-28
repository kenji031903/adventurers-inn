// 共有（どの画面も 右上の同じ所に「共有」。12-29 けんじの手紙 C）
//  ・画面は「渡す物」を言うだけ: 道具.画面.渡す物({ 今() → {題, 文, 絵:[Blob か 住所], 印} か null（Promise 可）, 無い: '…' })。無しを渡すと 右上の印が消える
//  ・ここは入口だけ（起動を重くしない）。板と 送る先は 塊/共有_中.js を、初めて押した時に読む。板の見た目は 骨組みの棚の部品 共有の板
//  ・合図 共有を開く { 先?: ['X'|'IG'|'note'], 文?, 物? } で、どこからでも同じ板が開く。ためるのは下書きまで。出すのは いつも けんじの1押し
(function () {
  // X の字の重さ（全角2・半角1・リンク23。上限280）。発信の画面と 共有の板 が同じ物を使う
  window.Xの重さ = function (文) { var n = 0; Array.from(String(文 || '').replace(/https?:\/\/\S+/g, function () { n += 23; return ''; })).forEach(function (c) { var p = c.codePointAt(0); if (p === 0x200D || p === 0xFE0F) return; n += p <= 0x10FF || (p >= 0x2000 && p <= 0x200D) || (p >= 0x2010 && p <= 0x201F) || (p >= 0x2032 && p <= 0x2037) ? 1 : 2; }); return n; };
  // data: の住所 → Blob（宿の守りで data: を fetch できない所があるので、字から作る）。data: でなければ null
  window.字の絵を物に = function (x) { var m = /^data:([^;,]+);base64,(.*)$/.exec(String(x || '')); if (!m) return null; var b = atob(m[2]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Blob([a], { type: m[1] }); };
  // 入力欄の言葉 →「これXにためて」なら { 先: ['X'] }、「共有して」なら { 先: [] }、ちがえば null。短く言い切った時だけ（長い頼みは いつもの相手へ）
  var 名々 = [['X', /X|Ｘ|エックス|ツイッター|twitter/i], ['IG', /インスタ(グラム)?|instagram/i], ['note', /note|ノート/i]], 先字 = '(?:X|Ｘ|エックス|ツイッター|twitter|インスタ(?:グラム)?|instagram|note|ノート)';
  var 形 = new RegExp('^(?:これ|この(?:絵|文|紙|画像|漫画))?(?:を|も|、)?\\s*(' + 先字 + '(?:(?:と|、|・|や)' + 先字 + ')*)\\s*(?:の下書き)?(?:に|へ)\\s*(?:ためて|ためといて|貯めて|溜めて|共有(?:して)?|発信(?:して)?)(?:おいて|ね|よ|くれる|ください)?[。！!？?]*$', 'i');
  window.共有の言葉 = function (文) {
    文 = String(文 || '').trim(); if (文.length > 60) return null; if (/^(?:これ|この(?:絵|文|紙|画像|漫画))?(?:を|も)?\s*共有(?:して|したい|する)?(?:ね|よ)?[。！!]*$/.test(文)) return { 先: [] };
    var m = 形.exec(文); return m ? { 先: 名々.filter(function (x) { return x[1].test(m[1]); }).map(function (x) { return x[0]; }) } : null;
  };
})();
土台.塊を登録({ 名前: '共有', 版: 'v1', 道具: ['画面', '口', '小窓', '知らせ', '掲示板'], 席: 'なし', 聞く: ['共有を開く'], 出す: ['作業場を開く'] }, function (道具) {
  var 中 = null, 読み中 = false;
  道具.掲示板.聞く(道具.合図.共有を開く, function (d) {
    d = d || {}; if (中) return 中.開く(d); if (読み中) return; 読み中 = true;
    後読み係.みな(['塊/共有の板.js', '塊/作業場の絵.js', ['塊/共有_中.js', '共有の中']]).then(function (l) { 読み中 = false; 中 = 中 || l[2](道具); 中.開く(d); }, function () { 読み中 = false; 道具.知らせ.出す('共有の板が読めなかったよ。電波を見て、もう一度押してね'); });
  });
});
