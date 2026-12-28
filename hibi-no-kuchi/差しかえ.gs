/** 隠し棚: 本館は棚の id を自分のプロパティに覚えているが、この口のプロパティは空から始まる。id が無い時は 決まった名前（.cache/tmp_○○）で探してから使う（作らない時は作らない） */
function honkanHiddenDir_(名前, 作る) {
  名前 = honkanText_(名前, 20); if (!名前 || /[\\/:*?"<>|.]/.test(名前)) throw new Error('塊の名前がちがう');
  var props = PropertiesService.getScriptProperties(), 鍵 = 'HONKAN_隠し棚_' + 名前, id = props.getProperty(鍵);
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, 'honkan-hidden:' + 名前, Utilities.Charset.UTF_8).slice(0, 4).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
  var 根 = DriveApp.getRootFolder(), c = honkanFind_(根, '.cache'), d = c && honkanFind_(c, 'tmp_' + h);
  if (!d && !作る) return null;
  if (!d) d = honkanSub_(honkanSub_(根, '.cache'), 'tmp_' + h);
  props.setProperty(鍵, d.getId()); return d;
}
/** いっしょに書く → Google ドキュメント（2026-12-23 セツナ・けんじ「Google ドキュメントにエクスポートできるように」。本館には無い、この口だけの働き）
 *   { 題, 段:[…] } → { id, url, 名前 }。段の形は 宿の chat-koe/塊/書き出し.js の 段々に と同じ（h 見出し・p・li 箇条と番号・q 引用・pre・hr・表）
 *   置き場はマイドライブの「いっしょに書く」。新しく1枚作るだけで、今ある物は開かない・直さない・消さない。共有は付けない（自分だけ）。許可は増えない（ドライブとドキュメントは はじめの許可に入っている） */
function hibiDocument_(d) {
  d = d || {}; var 題 = honkanText_(d.題, 100).replace(/\n/g, ' ') || '紙', 段々 = Array.isArray(d.段) ? d.段 : [];
  if (!段々.length || 段々.length > 3000 || JSON.stringify(段々).length > 600000) return { 無: true, わけ: '中身がないか、長すぎる' };
  var doc = DocumentApp.create(題), 体 = doc.getBody(), H = DocumentApp.ParagraphHeading, G = DocumentApp.GlyphType, 番の並 = null, 点の並 = null;
  function 字(字々) { return (Array.isArray(字々) ? 字々 : []).map(function (x) { return String(x && x[0] || ''); }).join(''); }
  function 飾る(e, 字々, 全太) { var t = e.editAsText(), 長 = t.getText().length, 位 = 0; if (!長) return; t.setBold(!!全太);
    (字々 || []).forEach(function (x) { var n = String(x[0] || '').length; if (n) { if (x[1]) t.setBold(位, 位 + n - 1, true); if (/^https:\/\/[^\s]+$/.test(String(x[2] || ''))) t.setLinkUrl(位, 位 + n - 1, String(x[2])); } 位 += n; }); }
  try {
    段々.forEach(function (b) {
      if (!b) return; var p;
      if (b.k === 'li') {
        p = 体.appendListItem(字(b.字)); p.setHeading(H.NORMAL); var 並 = b.番 ? (b.始 ? null : 番の並) : 点の並; if (並) p.setListId(並); else if (b.番) 番の並 = p; else 点の並 = p;
        p.setNestingLevel(Math.max(0, Math.min(4, +b.深 || 0))); p.setGlyphType(b.番 ? G.NUMBER : G.BULLET); 飾る(p, b.字); return;
      }
      if (b.k !== 'pre' && !(b.k === 'h')) 点の並 = null;
      if (b.k === 'hr') { 体.appendHorizontalRule(); return; }
      if (b.k === '表') { var 行 = (b.行 || []).map(function (r) { return r.map(字); }); if (!行.length) return; var 表 = 体.appendTable(行); for (var i = 0; i < 行.length; i++) for (var j = 0; j < 行[i].length; j++) if (行[i][j]) 飾る(表.getCell(i, j), b.行[i][j], i === 0); return; }
      p = 体.appendParagraph(字(b.字)); p.setHeading(b.k === 'h' ? [H.HEADING1, H.HEADING2, H.HEADING3, H.HEADING4][Math.max(1, Math.min(4, +b.深 || 1)) - 1] : H.NORMAL); 飾る(p, b.字, b.k === 'h');
      if (b.k === 'q') { p.setIndentFirstLine(18); p.setIndentStart(18); }
    });
    var 頭 = 体.getChild(0); if (体.getNumChildren() > 1 && 頭.getType() === DocumentApp.ElementType.PARAGRAPH && !頭.asParagraph().getText()) 頭.removeFromParent(); // 新しいドキュメントに はじめからある空の行
    doc.saveAndClose();
    var f = DriveApp.getFileById(doc.getId()); f.moveTo(honkanSub_(DriveApp.getRootFolder(), 'いっしょに書く'));
    return { id: doc.getId(), url: 'https://docs.google.com/document/d/' + doc.getId() + '/edit', 名前: 題 };
  } catch (e) { try { DriveApp.getFileById(doc.getId()).setTrashed(true); } catch (x) { } return { 無: true, わけ: '途中で止まった: ' + String(e && e.message || e).slice(0, 80) }; } // 自分が今作った 書きかけの1枚だけを片づける
}
/** いっしょに書く → Google スプレッドシート・スライド（2026-12-23 セツナ・けんじ「グーグル系のやつなら一緒に作れる？」。本館には無い、この口だけの働き）
 *   { 題, 種: '表' | 'スライド', b64 } → { id, url, 名前 }。b64 は画面（chat-koe/塊/書き出し.js）が組んだ .xlsx・.pptx。ドライブに「Google の形に変えて」置いてもらう（株の見張りの 計算の表 と同じ道・同じ許可）
 *   いつも新しい1つを作るだけ。置き場はマイドライブの「いっしょに書く」。今ある物は開かない・直さない・消さない。共有は付けない */
function hibiHyouSlide_(d) {
  d = d || {}; var 形 = { '表': ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.google-apps.spreadsheet', 'spreadsheets'], 'スライド': ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.google-apps.presentation', 'presentation'] }[String(d.種)];
  var 題 = honkanText_(d.題, 100).replace(/\n/g, ' ') || '紙', b64 = String(d.b64 || ''); if (!形) return { 無: true, わけ: '表かスライドだけ' };
  if (!/^UEsDB[A-Za-z0-9+\/=]+$/.test(b64) || b64.length > 6000000) return { 無: true, わけ: '中身がないか、大きすぎる' };
  var 境 = 'hibi' + Utilities.getUuid().replace(/-/g, ''), 棚 = honkanSub_(DriveApp.getRootFolder(), 'いっしょに書く');
  var 頭 = '--' + 境 + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify({ name: 題, parents: [棚.getId()], mimeType: 形[1] }) + '\r\n--' + 境 + '\r\nContent-Type: ' + 形[0] + '\r\n\r\n';
  var 荷 = Utilities.newBlob(頭).getBytes().concat(Utilities.base64Decode(b64)).concat(Utilities.newBlob('\r\n--' + 境 + '--').getBytes());
  var r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,mimeType', { method: 'post', contentType: 'multipart/related; boundary=' + 境, payload: 荷, muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } });
  var j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { j = {}; }
  if (r.getResponseCode() >= 300 || !/^[\w-]{10,}$/.test(String(j.id || '')) || j.mimeType !== 形[1]) return { 無: true, わけ: 'Google の形にできなかった（' + r.getResponseCode() + '）' };
  return { id: j.id, url: 'https://docs.google.com/' + 形[2] + '/d/' + j.id + '/edit', 名前: 題 };
}
/** 外の株の値（2026-12-23 セツナ・けんじ「AI 関連の企業も」。本館には無い、この口だけの働き）
 *   {} → { 日々: { アメリカの日付: { コード: { 値, 率, 始, 時 } } }, 今, 取った, わけ }。始 はその日の始まりの値段（取れた時だけ。練習の売り買いが使う）。時 は取引の途中の値だけに付く（取った日本の時刻。値は20分ほど遅れることがある）
 *   ・値は Google の表の関数 GOOGLEFINANCE（株の見張りが前から使っている 計算の表）。新しい許可・鍵・契約は要らない
 *   ・読みに行くのは 画面で AI のまとまりを開いた時だけ・20分に1回まで。取引が終わった後の値を1回取ったら、次に始まるまで読みに行かない
 *   ・書くのは 株の見張りの引き出しの「外の値の帳.json」だけ。練習の帳・値の帳は 開きも書きもしない */
var HIBI_外の株 = ['ANT', 'NVDA', 'GOOGL', 'MSFT', 'PLTR', 'AMD', 'CRWV']; // どれもナスダック。画面の AIの会社（chat-koe/塊/株の見張り.js）と同じ並び
var HIBI_米の休み = ['2026-12-25', '2027-01-01', '2027-01-18', '2027-02-15', '2027-03-26', '2027-05-31', '2027-06-18', '2027-07-05', '2027-09-06', '2027-11-25', '2027-12-24'], HIBI_米の早じまい = ['2026-12-24', '2027-11-26']; // 画面と同じ
/** その日（ニューヨークの日付）の取引の始めと終わり（ms）。休みは null。夏時間は 3月の第2日曜〜11月の第1日曜 */
function hibiBeiJikan_(日) {
  var 零 = Date.parse(日 + 'T00:00:00Z'), 曜 = new Date(零).getUTCDay(), 年 = 日.slice(0, 4);
  if (曜 === 0 || 曜 === 6 || HIBI_米の休み.indexOf(日) >= 0) return null;
  function 日曜(月, n) { var w = new Date(年 + '-' + 月 + '-01T00:00:00Z').getUTCDay(); return 年 + '-' + 月 + '-' + ('0' + ((7 - w) % 7 + 1 + 7 * (n - 1))).slice(-2); }
  var 差 = (日 >= 日曜('03', 2) && 日 < 日曜('11', 1) ? 4 : 5) * 3600000;
  return { 始: 零 + 差 + 9.5 * 3600000, 終: 零 + 差 + (HIBI_米の早じまい.indexOf(日) >= 0 ? 13 : 16) * 3600000 };
}
/** けんじが画面から足した会社（門が 足し で渡す。アメリカの株のティッカーだけ・英大文字1〜5字・15社まで。もとの一覧にある物は数えない） */
function hibiSotoTashi_(d) {
  var 列 = d && Object.prototype.toString.call(d.足し) === '[object Array]' ? d.足し : [], 出 = [];
  for (var i = 0; i < 列.length && 出.length < 15; i++) { var c = String(列[i] == null ? '' : 列[i]); if (/^[A-Z]{1,5}$/.test(c) && HIBI_外の株.indexOf(c) < 0 && 出.indexOf(c) < 0) 出.push(c); }
  return 出;
}
function hibiSotoNoKabu_(d) {
  var 今 = Date.now(), 遅れ = 20 * 60000, 帳 = 塊_株の見張り_読む('外の値の帳.json', null) || {}, 日 = '', 前日 = '', 間 = null, わけ = '';
  var 足し = hibiSotoTashi_(d), 並 = HIBI_外の株.concat(足し); // 足した会社は 取引所の名を付けずに聞く（Google が自分で探す）
  帳.日々 = 帳.日々 || {}; 帳.済 = 帳.済 || '';
  for (var i = 0; i < 14 && !前日; i++) { var d2 = new Date(今 - i * 86400000).toISOString().slice(0, 10), t = hibiBeiJikan_(d2); if (!t || 今 < t.始 + 遅れ) continue; if (日) 前日 = d2; else { 日 = d2; 間 = t; } }
  function 返す() { return { 日々: 帳.日々, 今: 今, 取った: 帳.取った || 0, わけ: わけ }; }
  var 初めて = 足し.filter(function (c) { for (var k in 帳.日々) if (帳.日々[k][c]) return false; return true; }), 急ぐ = 初めて.length > 0 && 今 - (帳.足し試し || 0) >= 60000; // まだ1度も値の無い会社が来た時だけ、20分を待たずに1回取る（1分に1回まで）
  var 済んだ = 帳.済 === 日 && 足し.every(function (c) { return !!(帳.日々[日] || {})[c]; });
  if (!日 || (!急ぐ && (済んだ || 今 - (帳.試した || 0) < 遅れ))) return 返す();
  if (急ぐ) 帳.足し試し = 今;
  var 終わった = 今 >= 間.終 + 遅れ, 数 = 0, 待ち = 0;
  try {
    var 表 = honkanCalcSheet_('株の見張り', 並.map(function (c) { var 印 = HIBI_外の株.indexOf(c) < 0 ? c : 'NASDAQ:' + c; return [c].concat(['price', 'closeyest', 'changepct', 'priceopen'].map(function (k) { return '=IFERROR(GOOGLEFINANCE("' + 印 + '","' + k + '"),"")'; })); }));
    待ち = 表.待ち || 0;
    (表.行 || []).forEach(function (r) {
      var c = String(r[0] || ''), 値 = 塊_株の見張り_数(r[1]), 前 = 塊_株の見張り_数(r[2]), 率 = 塊_株の見張り_数(r[3]), 始 = 塊_株の見張り_数(r[4]); if (並.indexOf(c) < 0 || !(値 > 0)) return;
      var 品 = { 値: 値, 率: 率 }; if (始 > 0) 品.始 = 始; if (!終わった) 品.時 = Utilities.formatDate(new Date(今), 'Asia/Tokyo', 'HH:mm');
      (帳.日々[日] = 帳.日々[日] || {})[c] = 品; 数++;
      if (前 > 0 && 前日) { var p = 帳.日々[前日] = 帳.日々[前日] || {}; var 古 = p[c]; p[c] = { 値: 前, 率: 古 && !古.時 ? 古.率 : null }; if (古 && 古.始 > 0) p[c].始 = 古.始; } // 見ていなかった日も、前の日の終わりの値で埋まる
    });
  } catch (e) { わけ = String(e && e.message || e).slice(0, 80); }
  帳.試した = 数 && !待ち ? 今 : 今 - 17 * 60000; // 取れなかった時・読みこみ中の時は 3分あとにまた取る
  if (数) { 帳.取った = 今; if (終わった && 数 === 並.length) 帳.済 = 日; } else わけ = わけ || (待ち ? '表が読みこみ中' : '値が空');
  Object.keys(帳.日々).sort().slice(0, -120).forEach(function (k) { delete 帳.日々[k]; });
  塊_株の見張り_書く('外の値の帳.json', 帳);
  return 返す();
}
/** 発信の箱（12-27 けんじ「発信を受け渡し箱じゃなくて、二人も共通して入れる発信専用の箱を作って」）: 保管庫の一番上の 発信の箱 の中の 発信の束_….json だけを見る。ほかの棚・ほかの名前の物には触らない
 *  一覧 {} → { 品: [{ id, 名前, 大きさ, 更新 }] }（古い順・50まで。箱が無ければ空。同じ名の箱が2つできていても両方見る）
 *  取り出す { id, 名前, から } → { 束, 全部, 次 }（次 = -1 で終わり）。漫画の束は絵が入って8MBをこえるので、下書きを HIBI_HASSHIN_切 字くらいずつに切って渡す（1本が重い時は1本だけ）
 *    渡す順は 差しかえ → 後ろへ足す下書き → 前へ足す下書き（入れる順。順のまま の印を付ける）。狙い・題材・下げる などは最初の切れに、先へ は最後の切れに付ける
 *  片づけ { id, 名前 } → { ok }（ゴミ箱の今日の日付フォルダへ移すだけ。7日で消える） */
var HIBI_HASSHIN_名 = '発信の箱', HIBI_HASSHIN_形 = /^発信の束_[^\/]*\.json$/, HIBI_HASSHIN_切 = 2400000, HIBI_HASSHIN_上限 = 40 * 1024 * 1024;
function hibiHasshin_(すること) { return { '一覧': hibiHasshinItiran_, '取り出す': hibiHasshinToru_, '片づけ': hibiHasshinKatazuke_ }[すること]; }
function hibiHasshinMiru_(f) { // 箱の中の束を1つずつ f へ。f が true を返したら終わり
  var v = honkanVault_(); if (!v) return false;
  for (var 棚々 = v.getFoldersByName(HIBI_HASSHIN_名); 棚々.hasNext();) { var 棚 = 棚々.next(); if (棚.isTrashed()) continue; for (var 紙々 = 棚.getFiles(); 紙々.hasNext();) { var x = 紙々.next(); if (!x.isTrashed() && HIBI_HASSHIN_形.test(x.getName()) && f(x)) return true; } }
  return true;
}
function hibiHasshinItiran_() {
  var 品 = []; if (!hibiHasshinMiru_(function (x) { 品.push({ id: x.getId(), 名前: x.getName(), 大きさ: x.getSize(), 更新: x.getLastUpdated().getTime() }); return false; })) return { 無: true, わけ: '保管庫が見つからない' };
  品.sort(function (a, b) { return a.更新 - b.更新; }); return { 品: 品.slice(0, 50), 全部: 品.length };
}
function hibiHasshinSagasu_(d) { var id = String(d && d.id || ''), 出 = null; if (id) hibiHasshinMiru_(function (x) { if (x.getId() !== id) return false; 出 = x; return true; }); return 出; }
function hibiHasshinToru_(d) {
  var x = hibiHasshinSagasu_(d); if (!x) return { 無: true, わけ: '束が見つからない（片づけたかも）' };
  if (x.getSize() > HIBI_HASSHIN_上限) return { 無: true, わけ: '束が大きすぎる（40MB まで）' };
  var b = null; try { b = JSON.parse(hibiShokoYomu_(x).replace(/^\uFEFF/, '')); } catch (e) { b = null; }
  if (!b || typeof b !== 'object' || b.形 !== '発信の束') return { 無: true, わけ: '束の形がちがう: ' + x.getName() };
  var 並 = function (k) { return Array.isArray(b[k]) ? b[k] : []; }, 本 = 並('下書き'), 列 = 並('差しかえ').map(function (y) { return ['差しかえ', y]; });
  本.forEach(function (y) { if (y && y.後ろ) 列.push(['下書き', y]); }); 本.slice().reverse().forEach(function (y) { if (y && !y.後ろ) 列.push(['下書き', y]); });
  var から = Math.max(0, Math.floor(Number(d.から) || 0)), 出 = { 形: '発信の束', 順のまま: true, 差しかえ: [], 下書き: [] }, i = から, 字 = 0;
  if (!から) Object.keys(b).forEach(function (k) { if (k !== '下書き' && k !== '差しかえ' && k !== '先へ') 出[k] = b[k]; });
  for (; i < 列.length; i++) { var 長 = JSON.stringify(列[i][1]).length; if (i > から && 字 + 長 > HIBI_HASSHIN_切) break; 字 += 長; 出[列[i][0]].push(列[i][1]); }
  var 終 = i >= 列.length; if (終 && b.先へ) 出.先へ = b.先へ;
  return { 束: 出, 全部: 列.length, 次: 終 ? -1 : i };
}
function hibiHasshinKatazuke_(d) {
  var x = hibiHasshinSagasu_(d); if (!x) return { 無: true, わけ: '見つからない' };
  var v = honkanVault_(), 根 = v, 親 = v.getParents(); if (親.hasNext()) 根 = 親.next(); // ゴミ箱は保管庫の外（受け渡し箱の片づけと同じ所）
  var 箱 = honkanFind_(根, 'ゴミ箱') || honkanSub_(根, 'ゴミ箱'); x.moveTo(honkanSub_(honkanSub_(箱, Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd')), '宿の発信の箱の片づけ')); return { ok: true };
}

/** 書庫に書く（2026-12-23 セツナ・けんじ「保管庫、読めるだけじゃなく編集できるように」「写しはゴミ箱でお願いね」。本館には無い、この口だけの働き）
 *   直す   { 根, 道:[棚…, 名.md], 版, 直し:[{ 元, 新 }], 続き? } → { 版, 控え, 結果 , 文?（読んだあとに よそで変わっていた時だけ） }。1つでも合わなければ何も書かず { 書かない:true, 文, 版, 結果:[{ok, わけ}] }
 *   作る   { 題, 文, 根?, 段?, 印 } → { 根, 段, 名, 版, 更新 }。いつも新しい1枚（同じ名前があれば（2）…）。棚を言わなければ 本館の ✍ 書く と同じ棚
 *   前の形 { 根, 道 } → { 並:[{ 控え, 時, 字数 }] }（ゴミ箱に残っている分。新しい順）
 *   戻す   { 根, 道, 控え, それでも? } → { 文, 版, 控え }。書いたあとに よそでも直されていたら、書かずに { 書かない:true, 変わった:true }
 * 決まり: ・書けるのは 資料室と作品箱の .md だけ。指示書・決まり・約束・道具など、愛莉たちが動くのに使う本は 読むだけ（HIBI_読むだけの棚・本）
 *         ・書く前に 今の形を必ず控える。置き場は 保管庫の隣の ゴミ箱/日付/版/〈道を __ でつないだ名〉/日時.md（パソコンの 土台.js の 版を取る と同じ付け方。7日で消すのも パソコンの片づけ）
 *         ・控えを読み返して同じと分かってから書き、書いたあとも読み返す。ちがえば前の形に戻す。消す・名前を変える・丸ごと上書きする道は無い
 *         ・画面へ渡す文は メールアドレスを伏せてあるので、伏せ字のある段は受けない（本物を伏せ字でつぶさない） */
var HIBI_伏せ字 = '（メールアドレス）', HIBI_読むだけの棚 = /(指示書|決まり|心得|約束|スキル|フック|スクリプト|道具|土台)|^旧/, HIBI_読むだけの本 = /^(CLAUDE|SKILL|AGENTS|GEMINI|MEMORY)\.md$|指示書|決まり|心得|約束|仕組み帳/i; // 画面の 塊/文書の直し.js の 読むだけ と同じ
function hibiShoko_(すること) { return { '直す': hibiShokoNaosu_, '作る': hibiShokoTsukuru_, '前の形': hibiShokoMae_, '戻す': hibiShokoModosu_ }[すること]; }
function hibiShokoMiseru_(t) { return t.replace(/\r\n/g, '\n').slice(0, HONKAN_TREE_TEXT_MAX).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, HIBI_伏せ字).slice(0, 塊_知識の書庫_上限); }
function hibiShokoHan_(f) { var x = DriveApp.getFileById(f.getId()); return x.getLastUpdated().getTime() + ':' + x.getSize(); }
function hibiShokoYomu_(f) { return DriveApp.getFileById(f.getId()).getBlob().getDataAsString('UTF-8'); }
function hibiShokoShirushi_(t) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, t, Utilities.Charset.UTF_8)); }
/** 書いていい棚か → わけ（書けるなら ''） */
function hibiShokoTana_(根, 段) {
  if (根 !== 'v:資料室' && 根 !== 'w:now') return 'この棚は ここからは書けない';
  if (段.length > 11 || 段.some(function (s) { return !honkanTreeSegOk_(s); })) return '棚の名がちがう';
  if (honkanTreeHidden_(根, 段, true)) return '宿には出さない棚';
  if (段.some(function (s) { return HIBI_読むだけの棚.test(s); })) return '読むだけの棚（愛莉たちが動くのに使う本）';
  return '';
}
/** 書いていい本を1つ見つける → { f } か { わけ } */
function hibiShokoHon_(根, 道) {
  var 名 = 道[道.length - 1] || '', 段 = 道.slice(0, -1);
  if (!honkanTreeSegOk_(名) || !/\.md$/i.test(名)) return { わけ: '.md だけ書ける' };
  var わけ = hibiShokoTana_(根, 段); if (わけ) return { わけ: わけ };
  if (honkanTreeHidden_(根, 道, false)) return { わけ: '宿には出さない本' };
  if (HIBI_読むだけの本.test(名) || (根 === 'v:資料室' && HONKAN_LIBRARY_MIRROR[道.join('/')])) return { わけ: '読むだけの本（愛莉たちが動くのに使う本）' };
  var dir = honkanTreeDir_(根, 段); if (!dir) return { わけ: '棚が見つからない' };
  var it = dir.getFilesByName(名), 本々 = []; while (it.hasNext() && 本々.length < 3) { var f = it.next(); if (!f.isTrashed()) 本々.push(f); }
  if (!本々.length) return { わけ: '本が見つからない' };
  if (本々.length > 1) return { わけ: '同じ名前の本が2つある。どちらか分からないので書かない' };
  return { f: 本々[0] };
}
/** 今の字 → { 生, 文（改行は \n にそろえる）, 巻（\r\n の本か） } か { わけ } */
function hibiShokoJi_(f) {
  if (f.getSize() > HONKAN_TREE_TEXT_MAX * 4) return { わけ: '大きすぎる' };
  var 生 = hibiShokoYomu_(f); if (生.length > HONKAN_TREE_TEXT_MAX) return { わけ: '大きすぎる' };
  if (生.indexOf('\uFFFD') >= 0) return { わけ: '字の形（UTF-8）がちがうので書かない' };
  var 巻 = 生.indexOf('\r\n') >= 0; if (巻 && /(^|[^\r])\n/.test(生)) return { わけ: '改行の形がまざっているので書かない' };
  return { 生: 生, 文: 巻 ? 生.replace(/\r\n/g, '\n') : 生, 巻: 巻 };
}
function hibiShokoGomi_() { var v = honkanVault_(), 上 = v && v.getParents(); return 上 && 上.hasNext() ? honkanFind_(上.next(), 'ゴミ箱') : null; }
function hibiShokoHanNoMei_(根, 道) { return [根 === 'w:now' ? '作品箱' : '資料室'].concat(道).join('__'); }
/** 今の形を ゴミ箱の日付の棚の「版」に控える → 控えの id。ゴミ箱が見つからない・読み返して同じでない時は投げる（＝本には何も書かない） */
function hibiShokoHikae_(根, 道, 生, あと) {
  var 箱 = hibiShokoGomi_(); if (!箱) throw new Error('ゴミ箱の棚が見つからないので、何も書かなかった');
  var 今 = new Date(), 棚 = honkanSub_(honkanSub_(honkanSub_(箱, Utilities.formatDate(今, 'Asia/Tokyo', 'yyyy-MM-dd')), '版'), hibiShokoHanNoMei_(根, 道));
  var 頭 = Utilities.formatDate(今, 'Asia/Tokyo', 'yyyy-MM-dd-HH-mm-ss'), 名 = 頭 + '.md'; for (var i = 2; i < 20 && 棚.getFilesByName(名).hasNext(); i++) 名 = 頭 + '-' + i + '.md';
  var c = 棚.createFile(名, 生, 'text/markdown'); c.setDescription(hibiShokoNafuda_(根, 道, あと));
  if (hibiShokoYomu_(c) !== 生) throw new Error('前の形を控えられなかったので、何も書かなかった');
  return c.getId();
}
function hibiShokoNafuda_(根, 道, あと) { return JSON.stringify({ 根: 根, 道: 道, あと: hibiShokoShirushi_(あと) }); }
/** この本の控えを id から → { c, あと } か null（棚の名が同じで、ゴミ箱の中にある物だけ） */
function hibiShokoHikaeWo_(根, 道, id) {
  if (!/^[A-Za-z0-9_-]{10,100}$/.test(id)) return null;
  var c = null; try { c = DriveApp.getFileById(id); if (c.isTrashed()) c = null; } catch (e) { c = null; } if (!c) return null;
  var 箱 = hibiShokoGomi_(), 親 = c.getParents(), p = 親.hasNext() ? 親.next() : null, 中 = false; if (!箱 || !p || p.getName() !== hibiShokoHanNoMei_(根, 道)) return null;
  for (var i = 0; p && i < 6 && !中; i++) { 中 = p.getId() === 箱.getId(); var u = p.getParents(); p = u.hasNext() ? u.next() : null; }
  if (!中) return null; var 印 = null; try { 印 = JSON.parse(c.getDescription()); } catch (e) { 印 = null; }
  return { c: c, あと: 印 && 印.あと || '' };
}
/** 書いて、読み返す。ちがったら前の形に戻して投げる */
function hibiShokoKaku_(f, 新, 前) {
  try { f.setContent(新); if (hibiShokoYomu_(f) === 新) return; } catch (e) { /* 下で戻す */ }
  try { f.setContent(前); } catch (e) { /* 控えは残っている */ }
  throw new Error('書けなかった（前の形に戻した。控えもある）');
}
/** 文書の直し.js の 当てる（厳しく）と同じ決まり: 元 が1か所だけにそのままある時だけ。重なりは断る */
function hibiShokoAteru_(文, 直し) {
  var 決 = 直し.map(function (x) {
    var 元 = x.元, 新 = x.新, r = { ok: false, 新: 新 };
    if (新.indexOf(HIBI_伏せ字) >= 0 || 元.indexOf(HIBI_伏せ字) >= 0) { r.わけ = '伏せ字'; return r; }
    if (!元) { if (文 || !新) { r.わけ = 'ない'; return r; } r.始 = r.終 = 0; r.ok = true; return r; }
    var p = 文.indexOf(元); if (p < 0) { r.わけ = 'ない'; return r; }
    if (文.indexOf(元, p + 1) >= 0) { r.わけ = 'いくつも'; return r; }
    r.始 = p; r.終 = p + 元.length; r.ok = true; return r;
  });
  決.forEach(function (r, i) { if (r.ok && 決.some(function (y, k) { return k < i && y.ok && r.始 < y.終 && y.始 < r.終; })) { r.ok = false; r.わけ = '重なり'; } });
  var 出 = '', 前 = 0; 決.filter(function (r) { return r.ok; }).sort(function (a, b) { return a.始 - b.始; }).forEach(function (r) { 出 += 文.slice(前, r.始) + r.新; 前 = r.終; });
  return { 文: 出 + 文.slice(前), 結果: 決.map(function (r) { return r.ok ? { ok: true } : { ok: false, わけ: r.わけ }; }) };
}
function hibiShokoMichi_(d) { return { 根: String(d && d.根 || ''), 道: Array.isArray(d && d.道) ? d.道.map(String) : [] }; }
/** 1度に1つだけ（別の端末と同時に書かない）。止まったら わけを返す */
function hibiShokoJunban_(する) {
  var lock = LockService.getScriptLock(); if (!lock.tryLock(15000)) return { 無: true, わけ: 'いま混んでいる。少し待ってもう一度' };
  try { return する(); } catch (e) { return { 無: true, わけ: String(e && e.message || e).slice(0, 80) }; } finally { lock.releaseLock(); }
}
function hibiShokoNaosu_(d) {
  var m = hibiShokoMichi_(d), 直し = Array.isArray(d && d.直し) ? d.直し : [];
  if (!直し.length || 直し.length > 200) return { 無: true, わけ: '直す所がない（または多すぎる）' };
  if (直し.some(function (x) { return !x || typeof x.元 !== 'string' || typeof x.新 !== 'string'; }) || JSON.stringify(直し).length > 600000) return { 無: true, わけ: '直しの形がちがう' };
  直し = 直し.map(function (x) { return { 元: x.元.replace(/\r\n/g, '\n'), 新: x.新.replace(/\r\n/g, '\n') }; });
  return hibiShokoJunban_(function () {
    var 本 = hibiShokoHon_(m.根, m.道); if (!本.f) return { 無: true, わけ: 本.わけ };
    var 版 = hibiShokoHan_(本.f), 字 = hibiShokoJi_(本.f); if (字.わけ) return { 無: true, わけ: 字.わけ };
    var o = hibiShokoAteru_(字.文, 直し);
    if (o.結果.some(function (r) { return !r.ok; })) return { 書かない: true, 文: hibiShokoMiseru_(字.生), 版: 版, 結果: o.結果 };
    if (o.文.length > HONKAN_TREE_TEXT_MAX) return { 無: true, わけ: '長すぎる' };
    var 新 = 字.巻 ? o.文.replace(/\n/g, '\r\n') : o.文; if (新 === 字.生) return { 版: 版, 控え: '', 結果: o.結果 };
    // 続き = 同じ人が書き続けている間の控え。今の字が その時に自分が書いた字のままなら、控えは はじめの1つのまま（5秒ごとに写しを増やさない。戻すと はじめの形へ）
    var 続 = hibiShokoHikaeWo_(m.根, m.道, String(d.続き || '')), 続く = !!(続 && 続.あと === hibiShokoShirushi_(字.生)), 控え = 続く ? 続.c.getId() : hibiShokoHikae_(m.根, m.道, 字.生, 新);
    hibiShokoKaku_(本.f, 新, 字.生); if (続く) 続.c.setDescription(hibiShokoNafuda_(m.根, m.道, 新));
    var 返 = { 版: hibiShokoHan_(本.f), 控え: 控え, 結果: o.結果 }; if (String(d.版 || '') !== 版) 返.文 = hibiShokoMiseru_(新);
    return 返;
  });
}
function hibiShokoTsukuru_(d) {
  d = d || {}; var 文 = String(d.文 == null ? '' : d.文).replace(/\r\n?/g, '\n'), 任せ = !Array.isArray(d.段), 根 = 任せ ? 'v:資料室' : String(d.根 || ''), 段 = 任せ ? [HONKAN_WRITE_SHELF] : d.段.map(String), 印 = String(d.印 || '');
  if (!文.trim()) return { 無: true, わけ: '文が空' }; if (文.length > HONKAN_WRITE_MAX) return { 無: true, わけ: '長すぎる（' + HONKAN_WRITE_MAX + ' 字まで）' };
  if (!/^[A-Za-z0-9_-]{4,60}$/.test(印)) return { 無: true, わけ: '紙の印がない' };
  var 題 = String(d.題 == null ? '' : d.題).replace(/\.md$/i, '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').replace(/^[._\s]+/, '').trim().slice(0, 60).trim() || '無題 ' + Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd_HHmm');
  if (HIBI_読むだけの本.test(題 + '.md')) return { 無: true, わけ: 'その名前は、愛莉たちが動くのに使う本とまぎれるので使えない' };
  var わけ = hibiShokoTana_(根, 段); if (わけ) return { 無: true, わけ: わけ };
  return hibiShokoJunban_(function () {
    var C = CacheService.getScriptCache(), 覚 = C.get('shoko_' + 印); if (覚) return JSON.parse(覚); // 返事が届かず もう1度来た時に、2枚作らない
    var dir = 任せ ? honkanSub_(honkanTreeDir_(根, []), HONKAN_WRITE_SHELF) : honkanTreeDir_(根, 段); if (!dir) return { 無: true, わけ: '棚が見つからない' };
    var 名 = 題 + '.md'; for (var i = 2; i < 100 && dir.getFilesByName(名).hasNext(); i++) 名 = 題 + '（' + i + '）.md';
    if (dir.getFilesByName(名).hasNext()) return { 無: true, わけ: '同じ名前が多すぎる' };
    var f = dir.createFile(名, 文, 'text/markdown'); if (hibiShokoYomu_(f) !== 文) throw new Error('書いた字を読み返せなかった。棚の「' + 名 + '」を見てね');
    var 返 = { 根: 根, 段: 段, 名: 名, 版: hibiShokoHan_(f), 更新: Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm') };
    try { C.put('shoko_' + 印, JSON.stringify(返), 21600); } catch (e) { }
    return 返;
  });
}
function hibiShokoMae_(d) {
  var m = hibiShokoMichi_(d), 本 = hibiShokoHon_(m.根, m.道), 並 = []; if (!本.f) return { 無: true, わけ: 本.わけ };
  var 箱 = hibiShokoGomi_(), 名 = hibiShokoHanNoMei_(m.根, m.道);
  for (var i = 0; 箱 && i < 9 && 並.length < 40; i++) {
    var 日 = honkanFind_(箱, Utilities.formatDate(new Date(Date.now() - i * 864e5), 'Asia/Tokyo', 'yyyy-MM-dd')), 版 = 日 && honkanFind_(日, '版'), 棚 = 版 && honkanFind_(版, 名), it = 棚 && 棚.getFiles();
    while (it && it.hasNext() && 並.length < 40) { var f = it.next(), t = /^(\d{4}-\d\d-\d\d)-(\d\d)-(\d\d)-(\d\d)(-\d+)?\.md$/.exec(f.getName()); if (t) 並.push({ 控え: f.getId(), 時: t[1] + ' ' + t[2] + ':' + t[3], 並び: f.getName().slice(0, -3), 大きさ: f.getSize() }); }
  }
  並.sort(function (a, b) { return a.並び < b.並び ? 1 : a.並び > b.並び ? -1 : 0; }); return { 並: 並.map(function (x) { return { 控え: x.控え, 時: x.時, 大きさ: x.大きさ }; }) };
}
function hibiShokoModosu_(d) {
  var m = hibiShokoMichi_(d);
  return hibiShokoJunban_(function () {
    var 控 = hibiShokoHikaeWo_(m.根, m.道, String(d && d.控え || '')); if (!控) return { 無: true, わけ: 'その前の形は見つからない（7日で消える）' };
    var 本 = hibiShokoHon_(m.根, m.道); if (!本.f) return { 無: true, わけ: 本.わけ };
    var 今 = hibiShokoYomu_(本.f), 前 = hibiShokoYomu_(控.c);
    if (今 === 前) return { 文: hibiShokoMiseru_(前), 版: hibiShokoHan_(本.f), 控え: '' };
    if (!(d.それでも === true) && 控.あと !== hibiShokoShirushi_(今)) return { 書かない: true, 変わった: true, 版: hibiShokoHan_(本.f) };
    var 控え = hibiShokoHikae_(m.根, m.道, 今, 前); hibiShokoKaku_(本.f, 前, 今);
    return { 文: hibiShokoMiseru_(前), 版: hibiShokoHan_(本.f), 控え: 控え };
  });
}

/** 返事の絵 { 鍵:'<12桁の16進>.<png|jpg|jpeg|gif|webp>' } → { 鍵, 型, b64 } か { 無: true, わけ }（12-26 けんじ「宿のチャットに画像出てない。前は出してくれてた」）
 *  読むだけ。パソコンのフック「宿の帳面へ」が 返事に付けた絵を 本館の箱の 写し/添付/ に写した物（名前は中身の印）を、1枚返す。
 *  鍵の形に合う名前だけ・絵だけ・3MBまで。棚も道も受けとらないので、ほかの物は読めない（本館の 添付を読む と同じ守り） */
var HIBI_E_KAGI = /^[0-9a-f]{12}\.(png|jpe?g|gif|webp)$/;
function hibiHenjiNoE_(d) {
  var k = d && typeof d.鍵 === 'string' ? d.鍵 : ''; if (!HIBI_E_KAGI.test(k)) return { 無: true, わけ: '鍵の形がちがう' };
  var 写 = honkanFind_(honkanBox_(), '写し'), 添 = 写 ? honkanFind_(写, '添付') : null, f = 添 ? honkanNewestFile_(添, k) : null;
  if (!f) return { 無: true, わけ: '絵が無い' };
  if (f.getSize() > 3 * 1024 * 1024) return { 無: true, わけ: '大きすぎる' };
  var 形 = k.split('.').pop();
  return { 鍵: k, 型: { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' }[形], b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}

/** 間柄 {} → { 間柄: ['・…'（20行まで・1行220字）], 表: '口調の目安の表の字' } か { 無: true, わけ }（12-26 けんじ「これまでの関係が全部リセットされたような感じ」「好感度の帳もあるでしょ」）
 *  読むだけ。保管庫の決まった2つの紙だけ: 塊/起動の荷造り/間柄_愛莉.md の「・」で始まる行（パソコンの話す係が起動で読む物と同じ）と、.claude/口調の目安の表.md（気持ちの帳が引く表）。
 *  棚も名前も受けとらないので、ほかの物は読めない。門（yado-aidagara.js）が、数字（個室/愛莉の気持ち）と合わせて 宿の愛莉の頭に足す字を組む。ここでは言葉を足さない・変えない */
function hibiAidagara_() {
  var v = honkanVault_(); if (!v) return { 無: true, わけ: '保管庫が見つからない' };
  var 読む = function (段, 名, 上限) {
    var d = v; for (var i = 0; i < 段.length && d; i++) d = honkanFind_(d, 段[i]);
    var f = d ? honkanNewestFile_(d, 名) : null; if (!f || f.getSize() > 上限 * 4) return '';
    return hibiShokoYomu_(f).replace(/\r\n/g, '\n').slice(0, 上限);
  };
  var 間 = 読む(['塊', '起動の荷造り'], '間柄_愛莉.md', 8000).split('\n').filter(function (l) { return /^・/.test(l); }).map(function (l) { return l.slice(0, 220); }).slice(0, 20);
  var 表 = 読む(['.claude'], '口調の目安の表.md', 30000);
  if (!間.length && !表) return { 無: true, わけ: '間柄の記録も 口調の目安の表も 見つからない' };
  return { 間柄: 間, 表: 表 };
}

// やること を直す（12-26 けんじ「やることは入れたあとも編集できるように。押したら直接編集できる感じ」）: { id, リスト, 題?, 期日?（'YYYY-MM-DD' か '' = 期日なし） } → { 済, id, 題, 期日 }
//   渡された所だけを直す。ほかの所（メモ・親子・済んだか）には触らない。何度届いても同じ形になる（二重に入らない）
function hibiYarukotoNaosu_(d) {
  try {
    d = d && typeof d === 'object' ? d : {};
    var id = String(d.id || ''), リスト = String(d.リスト || ''), 題も = typeof d.題 === 'string', 日も = typeof d.期日 === 'string', 並 = function (t) { return String(t || '').replace(/[\r\n]+/g, ' ').trim(); };
    if (!id || !リスト || id.length > 200 || リスト.length > 200) return { 無: true, わけ: 'やることが分からない' };
    var 題 = 題も ? 並(d.題).slice(0, 200) : ''; if (題も && !題) return { 無: true, わけ: '題がからっぽ' };
    if (日も && d.期日 && !/^\d{4}-\d\d-\d\d$/.test(d.期日)) return { 無: true, わけ: '期日が読めない' }; if (!題も && !日も) return { 無: true, わけ: '直す所がない' };
    var t = Tasks.Tasks.get(リスト, id); if (!t || t.deleted) return { 無: true, わけ: 'もう無いやること' };
    if (題も) t.title = (題 + 並(t.title).slice(120)).slice(0, 1000); // 一覧は題を120字で切って見せている。切れて見えなかった後ろは残す
    if (日も) { if (d.期日) t.due = d.期日 + 'T00:00:00.000Z'; else delete t.due; } // 期日を消すのは、期日の無い形で全部を置きかえる（patch では消えない）
    var r = Tasks.Tasks.update(t, リスト, id), 今 = r && r.due ? String(r.due).slice(0, 10) : ''; if (日も && 今 !== d.期日) return { 無: true, わけ: '期日が変わらなかった' };
    return { 済: true, id: id, 題: 並(r && r.title).slice(0, 120), 期日: 今 };
  } catch (e) { return { 無: true, わけ: String(e && e.message || e).slice(0, 80) }; }
}

/** 暦（予定のジャンル＝どのカレンダーか を、あとから変える・12-28）。Google の「移す」（Events.move）を使うので、写して消すのとちがい、メモ・お知らせ・招いた人・繰り返しがそのまま残る。招いた人へ知らせは送らない
 *  移し先 { 暦?, id?, 始ms? } → { 済, 先: [{ id, 人 }], 予定?: { 移せる, わけ, くり, 客 } }（読むだけ。先 = 書きこめるカレンダー。人 = ほかの人のカレンダー）
 *  移す { 暦, id, 先, 全部?, 人も? } → { 済, 暦, id }。くり返しは Google の決まりで全部まとめて移る（全部: true が無ければ止まる）。ほかの人のカレンダーが からむ時は 人も: true が要る
 *  同じ頼みが2回届いてもよい（もう移し先にあれば 済）。id は CalendarApp の getId と同じ物（iCalUID）で、移しても変わらない */
function hibiKoyomi_(すること) { return すること === '移す' ? hibiKoyomiUtsusu_ : hibiKoyomiSaki_; }
function hibiKoyomiWake_(e) {
  var s = String(e && e.message || e).replace(/\s+/g, ' ');
  if (/accessNotConfigured|has not been used|SERVICE_DISABLED|Calendar is not defined/i.test(s)) return '宿の口で、カレンダーを移す道がまだ開いていない';
  if (/cannotChangeOrganizer|organizer/i.test(s)) return 'ほかの人が作った予定なので、移せない';
  if (/already exists|duplicate/i.test(s)) return '移し先に、もう同じ予定がある';
  return s.slice(0, 80);
}
function hibiKoyomiList_() { // 書きこめるカレンダーだけ
  return ((Calendar.CalendarList.list({ maxResults: 250, minAccessRole: 'writer' }) || {}).items || []).filter(function (c) { return c && c.id && !c.deleted; }).map(function (c) {
    return { id: String(c.id), 人: c.accessRole !== 'owner' || (!c.primary && !/@group\.calendar\.google\.com$/.test(c.id)) }; // 名前が人のアドレスのままのカレンダー（自分の主な物のほか）は、預かっているだけの ほかの人の物
  });
}
function hibiKoyomiEvent_(暦, uid) { // 元の予定（くり返しなら その元）。無ければ null
  var 並 = ((Calendar.Events.list(暦, { iCalUID: uid, maxResults: 50 }) || {}).items || []).filter(function (x) { return x && x.status !== 'cancelled'; });
  var 元 = 並.filter(function (x) { return !x.recurringEventId; });
  if (元.length > 1) throw new Error('同じ予定が2つある');
  if (元.length) return 元[0];
  return 並.length ? Calendar.Events.get(暦, 並[0].recurringEventId) : null;
}
function hibiKoyomiDame_(暦, 予) { // 移せないわけ（移せるなら ''）
  if (予.eventType && 予.eventType !== 'default') return 'Google が自動で作った予定（誕生日・メールからの予定など）なので、移せない';
  var 主 = 予.organizer; if (主 && !主.self && String(主.email || '') !== 暦) return 'ほかの人が作った予定なので、移せない';
  return 予.locked ? '動かせないように留めてある予定' : '';
}
function hibiKoyomiSaki_(d) {
  try {
    d = d && typeof d === 'object' ? d : {}; var 先 = hibiKoyomiList_(), 出 = { 済: true, 先: 先 }, 暦 = String(d.暦 || ''), id = String(d.id || '');
    if (!暦 || !id || 暦.length > 300 || id.length > 300) return 出;
    if (!先.some(function (c) { return c.id === 暦; })) { 出.予定 = { 移せる: false, わけ: 'このカレンダーは見るだけなので、移せない', くり: false, 客: 0 }; return 出; }
    var 予 = hibiKoyomiEvent_(暦, id), わけ = 予 ? hibiKoyomiDame_(暦, 予) : '予定が見つからない';
    出.予定 = { 移せる: !わけ, わけ: わけ, くり: !!(予 && 予.recurrence), 客: 予 ? (予.attendees || []).filter(function (a) { return a && !a.self && !a.resource; }).length : 0 };
    return 出;
  } catch (e) { return { 無: true, わけ: hibiKoyomiWake_(e) }; }
}
function hibiKoyomiUtsusu_(d) {
  try {
    d = d && typeof d === 'object' ? d : {}; var 暦 = String(d.暦 || ''), id = String(d.id || ''), 先 = String(d.先 || '');
    if (!暦 || !id || !先 || 暦.length > 300 || id.length > 300 || 先.length > 300) return { 無: true, わけ: 'どの予定を どこへ移すかが分からない' };
    if (暦 === 先) return { 無: true, わけ: 'もうそのカレンダーに入っている' };
    var 並 = hibiKoyomiList_(), 探 = function (k) { return 並.filter(function (c) { return c.id === k; })[0]; }, a = 探(暦), b = 探(先);
    if (!a || !b) return { 無: true, わけ: '書きこめないカレンダーなので、移せない' };
    if ((a.人 || b.人) && d.人も !== true) return { 無: true, 人: true, わけ: 'ほかの人のカレンダーも変わるので、確かめてから' };
    var 予 = hibiKoyomiEvent_(暦, id);
    if (!予) return hibiKoyomiEvent_(先, id) ? { 済: true, 暦: 先, id: id, 変わらず: true } : { 無: true, わけ: '予定が見つからない（🔄 で読み直してね）' };
    var だめ = hibiKoyomiDame_(暦, 予); if (だめ) return { 無: true, わけ: だめ };
    if (予.recurrence && d.全部 !== true) return { 無: true, くり: true, わけ: '繰り返しの予定は 全部まとめて移るので、確かめてから' };
    var r = Calendar.Events.move(暦, 予.id, 先, { sendUpdates: 'none' }), 後 = Calendar.Events.get(先, r.id); // 移ったかを 移し先で見てから 済 と言う
    if (!後 || 後.status === 'cancelled') return { 無: true, わけ: '移したあとに、移し先で見つからなかった' };
    return { 済: true, 暦: 先, id: String(後.iCalUID || id) };
  } catch (e) { return { 無: true, わけ: hibiKoyomiWake_(e) }; }
}

/** 書庫の小絵 { 根, 道々: ['棚/…/名.webp|版', …（24まで）], 大きさ } → { 絵: { 同じ字: 'data:image/…;base64,…' } }（12-26 けんじ「サムネイルが一部しか表示されない」「初回の読み込みも早くしたい」）
 *  読むだけ。資料室と作品箱の絵だけ。前は 書庫の一覧の小さな枠にも 元の大きな絵（1枚300KBほど）を 1枚ずつ 宿に聞いていた（遅く、見えない所の絵が先に読まれて 見えている枠が空のまま）。
 *  ここは ドライブが作る小さな絵（thumbnailLink）を、棚ごとに1回の一覧と まとめての読み（fetchAll）で返す。| の後ろ（版）は 門の写しの鍵を分けるためだけで、読まない。
 *  動画（mp4・webm・mov・m4v）も同じ。ドライブが動画の中の1枚で作る小さな絵を返す（12-28 けんじ「動画もサムネイル出るようにしてほしい」）。動画の中身は読まない
 *  小さな絵が無い物・読めなかった物は入れない（画面は 前の道 木の絵 で1枚ずつ読む。動画は 端末が頭から1枚作る）。出さない棚・ずるい名前は 根幹の honkanTreeSegOk_・honkanTreeHidden_・honkanTreeDir_ が断る */
var HIBI_KOE_MAX = 24, HIBI_KOE_BYTES = 400000;
function hibiShokoKoE_(d) {
  var 根 = String(d && d.根 || ''), 並 = d && Array.isArray(d.道々) ? d.道々.slice(0, HIBI_KOE_MAX).map(String) : [], 大 = Math.max(120, Math.min(640, Math.round(Number(d && d.大きさ) || 360)));
  if (根 !== 'v:資料室' && 根 !== 'w:now') return { 無: true, わけ: '資料室と作品箱だけ' };
  if (!並.length) return { 無: true, わけ: '道々が無い' };
  var 棚々 = {}, 出 = {};
  並.forEach(function (s) {
    var 道 = s.split('|')[0].split('/'), 名 = 道.pop();
    if (!名 || !/\.(png|jpe?g|gif|webp|mp4|webm|mov|m4v)/i.test(名) || 道.length > 11 || !honkanTreeSegOk_(名) || 道.some(function (x) { return !honkanTreeSegOk_(x); }) || honkanTreeHidden_(根, 道.concat([名]), false)) return;
    var k = 道.join('/'); if (!棚々[k]) 棚々[k] = { 段: 道, 名々: {} }; if (!棚々[k].名々[名]) 棚々[k].名々[名] = s;
  });
  var 組 = Object.keys(棚々).map(function (k) { var dir = null; try { dir = honkanTreeDir_(根, 棚々[k].段); } catch (e) { dir = null; } return dir ? { 棚: 棚々[k], id: String(dir.getId()) } : null; }).filter(function (x) { return x && /^[\w-]+$/.test(x.id); });
  if (!組.length) return { 絵: 出 };
  var 頭 = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, 取る = [];
  var 一覧 = UrlFetchApp.fetchAll(組.map(function (x) { return { url: 'https://www.googleapis.com/drive/v3/files?pageSize=1000&fields=' + encodeURIComponent('files(name,mimeType,thumbnailLink)') + '&q=' + encodeURIComponent("'" + x.id + "' in parents and trashed=false and (mimeType contains 'image/' or mimeType contains 'video/')"), headers: 頭, muteHttpExceptions: true }; }));
  一覧.forEach(function (r, i) {
    if (r.getResponseCode() !== 200) return; var j = null; try { j = JSON.parse(r.getContentText()); } catch (e) { j = null; }
    ((j && j.files) || []).forEach(function (f) {
      var s = 組[i].棚.名々[f.name], u = String(f.thumbnailLink || '');
      if (!s || 出[s] === null || !/^https:\/\/[a-z0-9.-]+\.(googleusercontent|google)\.com\//.test(u)) return;
      出[s] = null; 取る.push({ s: s, u: u.replace(/=s\d+(-[a-z0-9-]+)?$/i, '') + '=s' + 大 }); // 同じ名前が2つある時は はじめの1つ
    });
  });
  var 絵々 = 取る.length ? UrlFetchApp.fetchAll(取る.map(function (x) { return { url: x.u, headers: 頭, muteHttpExceptions: true }; })) : [];
  var 返す = {};
  絵々.forEach(function (r, i) {
    if (r.getResponseCode() !== 200) return; var b = r.getBlob(), 型 = String(b.getContentType() || ''), 中 = b.getBytes();
    if (!/^image\/(png|jpeg|webp|gif)$/.test(型) || 中.length < 32 || 中.length > HIBI_KOE_BYTES) return;
    返す[取る[i].s] = 'data:' + 型 + ';base64,' + Utilities.base64Encode(中);
  });
  return { 絵: 返す };
}

/** 書庫の動画 { 根, 道:[棚…, 名.mp4], 始め, 長さ } → { b64, mime, 全体, 次, 版 } か { 無: true, わけ }（12-23 けんじ「リンクを押しても宿では出てこない」）
 *  読むだけ。資料室と作品箱の動画だけを、1切れずつ返す（絵と音は 木の絵 のまま）。出さない棚・ずるい名前は 根幹の honkanTreeDir_ が断る */
function hibiShokoDouga_(d) {
  var 根 = String(d && d.根 || ''), 道 = Array.isArray(d && d.道) ? d.道.map(String) : [], 名 = 道[道.length - 1] || '', 形 = /\.(mp4|webm|mov|m4v)$/i.exec(名);
  if (根 !== 'v:資料室' && 根 !== 'w:now') return { 無: true, わけ: '資料室と作品箱だけ' };
  if (!形 || 道.length > 12 || !honkanTreeSegOk_(名)) return { 無: true, わけ: '動画でない（mp4・webm・mov・m4v だけ）' };
  if (honkanTreeHidden_(根, 道, false)) return { 無: true, わけ: '宿には出さない棚' };
  var C = honkanTreeCache_(), ck = honkanTreeCacheKey_('m', 根, 道), 札 = null; // 1切れごとに棚をたどり直さない（10分）
  if (C) try { 札 = JSON.parse(C.get(ck) || 'null'); } catch (e) { 札 = null; }
  if (!札) {
    var dir = honkanTreeDir_(根, 道.slice(0, -1)); if (!dir) return { 無: true, わけ: '棚が見つからない' };
    var it = dir.getFilesByName(名), f = null; while (it.hasNext() && !f) { var x = it.next(); if (!x.isTrashed()) f = x; }
    if (!f) return { 無: true, わけ: '動画が無い（' + 名 + '）' };
    札 = { id: f.getId(), 全体: f.getSize(), 版: f.getLastUpdated().getTime() + ':' + f.getSize() }; if (C) try { C.put(ck, JSON.stringify(札), 600); } catch (e) { /* 覚えられなくてもよい */ }
  }
  var 始め = Math.max(0, Math.floor(Number(d.始め) || 0)); if (始め >= 札.全体) return { 無: true, わけ: '終わりの先' };
  var 終り = Math.min(札.全体, 始め + 塊_個室_長さ_(d.長さ)) - 1, b = honkanFileRange_({ getId: function () { return 札.id; }, getSize: function () { return 札.全体; } }, 始め, 終り);
  if (!b) { if (C) try { C.remove(ck); } catch (e) { /* 次は棚からたどる */ } return { 無: true, わけ: '読めなかった' }; }
  return { b64: Utilities.base64Encode(b), mime: { webm: 'video/webm', mov: 'video/quicktime' }[形[1].toLowerCase()] || 'video/mp4', 全体: 札.全体, 次: 終り + 1 < 札.全体 ? 終り + 1 : -1, 版: 札.版 }; // 版: 同じ名で作り直した動画を、端末が前の物と取りちがえないため
}
/** 絵日記に写真・動画の名前を足す（2026-12-25 セツナ。けんじの 12-20 の日記で、写真が28枚あるのに文に5枚しか残らなかったことがあった）
 *   本館の同じ名の関数とのちがいは1つだけ: 日記の紙はあるのに 文が空・途中までしか読めなかった時は、書かずに待って読み直す（前は 空の文に足して書き、前の文が消えることがあった）。
 *   5回とも読めない時は 書かずに { 済:true, 更新:0, 抜け:true }。写真はもう棚にあるので送り直させない（二重になる）。名前は、宿の画面が読み直して足す（写真がそろうまで・日記に戻す） */
function honkanDiaryAttachName_(日, 名) {
  日 = String(日); var q = null, 読めない = false;
  for (var k = 0; k < 5; k++) {
    if (k > 0) Utilities.sleep(500 + k * 400 + Math.floor(Math.random() * 400));
    var r = honkanDiaryRead_(日); 読めない = !hibiDiaryYometa_(日, r); if (読めない) continue;
    q = honkanDiaryWrite_(日, honkanDiaryChatPhotoAppend_(r.無 ? '' : r.文, 名), r.無 ? 0 : r.更新);
    if (q && !q.ぶつかった && !q.無) return { 済: true, 更新: q.更新 };
    if (q && q.無) break;
  }
  return 読めない ? { 済: true, 更新: 0, 抜け: true } : { わけ: String((q && q.わけ) || 'ほかの所で書かれていた') };
}
/** 日記を まるごと読めたか: 紙の重さ（バイト）と、読めた文の重さをくらべる。紙があるのに「無い」と返った時・20万字で切れた時も「読めていない」 */
function hibiDiaryYometa_(日, r) {
  if (!r) return false;
  var x = honkanDiaryDayFile_(日, false), 札 = x && x.札 || null, 冒 = honkanDiaryNoteFile_(日);
  if (r.無) return !札 && !冒;
  var f = r.出どころ ? 冒 : 札; if (!f || typeof r.文 !== 'string') return false;
  return Utilities.newBlob(r.文).getBytes().length + 8 >= f.getSize(); // 8 は 頭の見えない印（BOM）などの分
}
