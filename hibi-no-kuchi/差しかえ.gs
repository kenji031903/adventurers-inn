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
function hibiSotoNoKabu_() {
  var 今 = Date.now(), 遅れ = 20 * 60000, 帳 = 塊_株の見張り_読む('外の値の帳.json', null) || {}, 日 = '', 前日 = '', 間 = null, わけ = '';
  帳.日々 = 帳.日々 || {}; 帳.済 = 帳.済 || '';
  for (var i = 0; i < 14 && !前日; i++) { var d = new Date(今 - i * 86400000).toISOString().slice(0, 10), t = hibiBeiJikan_(d); if (!t || 今 < t.始 + 遅れ) continue; if (日) 前日 = d; else { 日 = d; 間 = t; } }
  function 返す() { return { 日々: 帳.日々, 今: 今, 取った: 帳.取った || 0, わけ: わけ }; }
  if (!日 || 帳.済 === 日 || 今 - (帳.試した || 0) < 遅れ) return 返す();
  var 終わった = 今 >= 間.終 + 遅れ, 数 = 0, 待ち = 0;
  try {
    var 表 = honkanCalcSheet_('株の見張り', HIBI_外の株.map(function (c) { return [c].concat(['price', 'closeyest', 'changepct', 'priceopen'].map(function (k) { return '=IFERROR(GOOGLEFINANCE("NASDAQ:' + c + '","' + k + '"),"")'; })); }));
    待ち = 表.待ち || 0;
    (表.行 || []).forEach(function (r) {
      var c = String(r[0] || ''), 値 = 塊_株の見張り_数(r[1]), 前 = 塊_株の見張り_数(r[2]), 率 = 塊_株の見張り_数(r[3]), 始 = 塊_株の見張り_数(r[4]); if (HIBI_外の株.indexOf(c) < 0 || !(値 > 0)) return;
      var 品 = { 値: 値, 率: 率 }; if (始 > 0) 品.始 = 始; if (!終わった) 品.時 = Utilities.formatDate(new Date(今), 'Asia/Tokyo', 'HH:mm');
      (帳.日々[日] = 帳.日々[日] || {})[c] = 品; 数++;
      if (前 > 0 && 前日) { var p = 帳.日々[前日] = 帳.日々[前日] || {}; var 古 = p[c]; p[c] = { 値: 前, 率: 古 && !古.時 ? 古.率 : null }; if (古 && 古.始 > 0) p[c].始 = 古.始; } // 見ていなかった日も、前の日の終わりの値で埋まる
    });
  } catch (e) { わけ = String(e && e.message || e).slice(0, 80); }
  帳.試した = 数 && !待ち ? 今 : 今 - 17 * 60000; // 取れなかった時・読みこみ中の時は 3分あとにまた取る
  if (数) { 帳.取った = 今; if (終わった && 数 === HIBI_外の株.length) 帳.済 = 日; } else わけ = わけ || (待ち ? '表が読みこみ中' : '値が空');
  Object.keys(帳.日々).sort().slice(0, -120).forEach(function (k) { delete 帳.日々[k]; });
  塊_株の見張り_書く('外の値の帳.json', 帳);
  return 返す();
}
