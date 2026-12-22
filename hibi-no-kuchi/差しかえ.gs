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
