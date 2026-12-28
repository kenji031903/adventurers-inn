// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「書き出し」（版 3eab80120f）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 書き出し（棚）: 文書を Word・Excel・PowerPoint のファイルにする（外へ送らず、その場で作る）
//   var 段 = 借り.書き出し.段々に('# 報告書\n\n- 1つ目\n\n|品|数|\n|---|---|\n|机|2|');   // 見出し・箇条・番号・表・引用・太字・リンク（Markdown の書き方）
//   借り.書き出し.docx(段) ／ xlsx(段) ／ pptx(段) → ファイルの中身（Uint8Array）。借り.書き出し.落とす('報告書.docx', 中身) で 使う人の端末に保存
//   xlsx は 段の中の表だけを、見出しを名にしたシートにする。頭の行は太字。= で始まる字も 式にはならない
// ★ 外へ送らない（部品も通信も使わず その場で組む）。画像と、行をまたいだ結合は入らない
//   段の形: {k:'h', 深, 字} {k:'p', 字} {k:'li', 番, 深, 始?, 字} {k:'q', 字} {k:'pre', 字} {k:'hr'} {k:'表', 行:[[字…]…]}　　字: [[文, 太(0|1), 先('' か https://…), 飾り?: { 色: 'red'|'blue'|'green', ペン, 消 }]…]
// 売り物に: 使ってよい（素材もライブラリも使わず うちで書いた物）。.docx などの形は だれでも使える公の決まり
土台.部品を置く({ 名前: '書き出し', 役: '文書を Word・Excel・PowerPoint のファイルにする（外へ送らず、その場で作る）', 道具: [], 借りる: ['文書の直し'] }, function (道具) {
  function 字に(s, 太, 飾, 出) { // 太字・字の色・ペン・消し線・リンク・` ` を読む（重なっていてもよい）。よその場所へのリンクは https だけ
    var 位 = 0, m, 初 = !出, re = /\*\*([^*\n]+)\*\*|`([^`\n]+)`|!?\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)|\[\[([^\]\n]+)\]\]|<font color="(red|blue|green)">([\s\S]*?)<\/font>|==([^=\n]+)==|~~([^~\n]+)~~/g; 出 = 出 || [];
    function 足(t, 先) { if (t) 出.push([t, 太 ? 1 : 0, 先 || ''].concat(飾 ? [飾] : [])); }
    function 重(k, v) { var y = {}, n; for (n in (飾 || {})) y[n] = 飾[n]; y[k] = v; return y; }
    while ((m = re.exec(s))) { 足(s.slice(位, m.index)); if (m[1]) 字に(m[1], 1, 飾, 出); else if (m[2]) 足(m[2]); else if (m[3]) 足(m[3].replace(/\*\*|==|~~/g, ''), m[4]); else if (m[5]) 足('【' + m[5].split('|').pop() + '】'); else if (m[6]) 字に(m[7], 太, 重('色', m[6]), 出); else if (m[8]) 字に(m[8], 太, 重('ペン', 1), 出); else 字に(m[9], 太, 重('消', 1), 出); 位 = m.index + m[0].length; }
    足(s.slice(位)); return 出.length || !初 ? 出 : [['', 0, '']];
  }
  var 色の値 = { red: 'C81E1E', blue: '1D57C4', green: '0F7A43' };
  function 段々に(文, 直しの芯) {
    var 出 = [], 番の中 = false, 前終 = 0;
    (直しの芯 || 道具.借り.文書の直し).割る(文).forEach(function (b) {
      var 生 = 文.slice(b.始, b.終), m, 離 = /\n\s*\n/.test(文.slice(前終, b.始)); 前終 = b.終;
      if (b.種 === '見出し') { m = /^(#+)\s+([\s\S]*)$/.exec(生); 出.push({ k: 'h', 深: Math.min(4, m[1].length), 字: 字に(m[2].replace(/\s+#+\s*$/, '')) }); 番の中 = false; }
      else if (b.種 === '箇条') {
        m = /^(\s*)([-*+]|\d+[.)])\s+(?:\[([ xX])\]\s*)?([\s\S]*)$/.exec(生); var 番 = /\d/.test(m[2]), 深 = Math.min(4, Math.floor(m[1].replace(/\t/g, '  ').length / 2)), x = { k: 'li', 番: 番, 深: 深, 字: 字に((m[3] == null ? '' : m[3] === ' ' ? '☐ ' : '☑ ') + m[4].replace(/\n\s*/g, '\n')) };
        if (番 && 深 === 0) { if (!番の中 || (離 && /^1[.)]/.test(m[2]))) x.始 = Math.min(9999, parseInt(m[2], 10) || 1); // 始 = その番号から数え直す
          番の中 = true; } else if (!番 && 深 === 0) 番の中 = false; 出.push(x);
      }
      else if (b.種 === '引用') { 出.push({ k: 'q', 字: 字に(生.split('\n').map(function (l) { return l.replace(/^\s*>\s?(?:\[![^\]]*\]\s*)?/, ''); }).join('\n').trim()) }); 番の中 = false; }
      else if (b.種 === '線') { 出.push({ k: 'hr' }); 番の中 = false; }
      else if (b.種 === '符') 出.push({ k: 'pre', 字: [[生.replace(/^\s*```.*\n?/, '').replace(/\n?\s*```\s*$/, ''), 0, '']] });
      else if (b.種 === '頭書き') 出.push({ k: 'pre', 字: [[生.replace(/^---\n|\n---\s*$/g, ''), 0, '']] });
      else if (b.種 === '表') {
        var 行 = []; 生.split('\n').forEach(function (l) { if (/^\s*\|[\s:|-]+\|?\s*$/.test(l)) return; 行.push(l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return 字に(c.trim()); })); });
        var 幅 = Math.max.apply(null, 行.map(function (r) { return r.length; }).concat([1])); 行.forEach(function (r) { while (r.length < 幅) r.push([['', 0, '']]); }); if (行.length) 出.push({ k: '表', 行: 行 }); 番の中 = false;
      }
      else { 出.push({ k: 'p', 字: 字に(生) }); 番の中 = false; }
    });
    return 出;
  }
  // ---- Word の形
  function 逃(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"', 頭 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  function docx(段々) {
    var 先々 = [], 番数 = 1, 今の番 = 0, 始めの数 = {};
    function 走(字, 追) {
      return 字.map(function (x) {
        var 飾 = x[3] || {}, rp = (x[1] || 追 === '太' ? '<w:b/>' : '') + (飾.消 ? '<w:strike/>' : '') + (追 === '等' ? '<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/><w:sz w:val="19"/>' : '') + (x[2] ? '<w:color w:val="1155CC"/>' : 飾.色 ? '<w:color w:val="' + 色の値[飾.色] + '"/>' : '') + (飾.ペン ? '<w:highlight w:val="yellow"/>' : '') + (x[2] ? '<w:u w:val="single"/>' : '');
        var r = '<w:r>' + (rp ? '<w:rPr>' + rp + '</w:rPr>' : '') + String(x[0]).split('\n').map(function (l) { return '<w:t xml:space="preserve">' + 逃(l) + '</w:t>'; }).join('<w:br/>') + '</w:r>';
        if (!x[2]) return r; 先々.push(x[2]); return '<w:hyperlink r:id="s' + 先々.length + '">' + r + '</w:hyperlink>';
      }).join('');
    }
    function 段(pp, 中) { return '<w:p>' + (pp ? '<w:pPr>' + pp + '</w:pPr>' : '') + 中 + '</w:p>'; }
    var 体 = 段々.map(function (b) {
      if (b.k === 'h') return 段('<w:pStyle w:val="Heading' + b.深 + '"/>', 走(b.字));
      if (b.k === 'li') { if (b.番 && (b.始 || !今の番)) { 今の番 = ++番数; 始めの数[今の番] = b.始 || 1; } return 段('<w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="' + b.深 + '"/><w:numId w:val="' + (b.番 ? 今の番 : 1) + '"/></w:numPr>', 走(b.字)); }
      if (b.k === 'q') return 段('<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="BBBBBB"/></w:pBdr><w:ind w:left="240"/>', 走(b.字));
      if (b.k === 'pre') return 段('<w:shd w:val="clear" w:color="auto" w:fill="F3F3F3"/>', 走(b.字, '等'));
      if (b.k === 'hr') return 段('<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="BBBBBB"/></w:pBdr>', '');
      if (b.k === '表') {
        var n = b.行[0].length, w = Math.floor(9638 / n), 線 = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (k) { return '<w:' + k + ' w:val="single" w:sz="4" w:space="0" w:color="AAAAAA"/>'; }).join('');
        return '<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblBorders>' + 線 + '</w:tblBorders></w:tblPr><w:tblGrid>' + Array(n + 1).join('<w:gridCol w:w="' + w + '"/>') + '</w:tblGrid>' + b.行.map(function (r, i) { return '<w:tr>' + r.map(function (c) { return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/></w:tcPr>' + 段('<w:spacing w:after="40"/>', 走(c, i ? '' : '太')) + '</w:tc>'; }).join('') + '</w:tr>'; }).join('') + '</w:tbl>' + 段('', '');
      }
      return 段('', 走(b.字));
    }).join('');
    function 番の形(id, 番) { var L = ''; for (var i = 0; i < 5; i++) L += '<w:lvl w:ilvl="' + i + '"><w:start w:val="1"/><w:numFmt w:val="' + (番 ? 'decimal' : 'bullet') + '"/><w:lvlText w:val="' + (番 ? '%' + (i + 1) + '.' : ['•', '◦', '▪', '•', '◦'][i]) + '"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="' + (i + 1) * 480 + '" w:hanging="360"/></w:pPr></w:lvl>'; return '<w:abstractNum w:abstractNumId="' + id + '"><w:multiLevelType w:val="hybridMultilevel"/>' + L + '</w:abstractNum>'; }
    var 番たち = '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>', i; for (i = 2; i <= 番数; i++) 番たち += '<w:num w:numId="' + i + '"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="' + 始めの数[i] + '"/></w:lvlOverride></w:num>';
    var 大 = [0, 40, 30, 26, 24], 形 = '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Yu Gothic" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="ja-JP" w:eastAsia="ja-JP"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="60"/></w:pPr></w:style>';
    for (i = 1; i <= 4; i++) 形 += '<w:style w:type="paragraph" w:styleId="Heading' + i + '"><w:name w:val="heading ' + i + '"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="' + (i === 1 ? 0 : 280) + '" w:after="100"/><w:outlineLvl w:val="' + (i - 1) + '"/></w:pPr><w:rPr><w:b/><w:sz w:val="' + 大[i] + '"/><w:szCs w:val="' + 大[i] + '"/></w:rPr></w:style>';
    var 型 = 'application/vnd.openxmlformats-officedocument.wordprocessingml.', 関 = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
    return 束ねる([
      ['[Content_Types].xml', 頭 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="' + 型 + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + 型 + 'styles+xml"/><Override PartName="/word/numbering.xml" ContentType="' + 型 + 'numbering+xml"/></Types>'],
      ['_rels/.rels', 頭 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="' + 関 + 'officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/document.xml', 頭 + '<w:document ' + W + '><w:body>' + 体 + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>'],
      ['word/styles.xml', 頭 + '<w:styles ' + W + '>' + 形 + '</w:styles>'],
      ['word/numbering.xml', 頭 + '<w:numbering ' + W + '>' + 番の形(0, false) + 番の形(1, true) + 番たち + '</w:numbering>'],
      ['word/_rels/document.xml.rels', 頭 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="k1" Type="' + 関 + 'styles" Target="styles.xml"/><Relationship Id="k2" Type="' + 関 + 'numbering" Target="numbering.xml"/>' + 先々.map(function (u, i) { return '<Relationship Id="s' + (i + 1) + '" Type="' + 関 + 'hyperlink" Target="' + 逃(u) + '" TargetMode="External"/>'; }).join('') + '</Relationships>']
    ]);
  }
  var 関2 = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', 束関 = 'http://schemas.openxmlformats.org/package/2006/relationships', 束型 = 'http://schemas.openxmlformats.org/package/2006/content-types';
  function 平(字) { return (字 || []).map(function (x) { return x[0]; }).join(''); }
  function 関係(並) { return 頭 + '<Relationships xmlns="' + 束関 + '">' + 並.map(function (x) { return '<Relationship Id="' + x[0] + '" Type="' + 関2 + '/' + x[1] + '" Target="' + x[2] + '"/>'; }).join('') + '</Relationships>'; }
  function 型録(並) { return 頭 + '<Types xmlns="' + 束型 + '"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' + 並.map(function (x) { return '<Override PartName="' + x[0] + '" ContentType="application/vnd.openxmlformats-officedocument.' + x[1] + '+xml"/>'; }).join('') + '</Types>'; }
  function 列名(i) { var s = ''; i++; while (i > 0) { s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; }
  function 表々に(段々) {
    var 出 = [], 見出し = '', 使 = {}; 段々.forEach(function (b) {
      if (b.k === 'h') 見出し = 平(b.字); if (b.k !== '表') return;
      出.push({ 名: 見出し || '表', 頭: true, 行: b.行.map(function (r) { return r.map(平); }) });
    });
    if (!出.length) 出.push({ 名: '紙', 行: 段々.filter(function (b) { return b.k !== 'hr'; }).map(function (b) { return [平(b.字)]; }) });
    出.forEach(function (x) { var 名 = x.名.replace(/[\[\]:*?\/\\']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 26) || '表', n = 名, i = 2; while (使[n.toLowerCase()]) n = 名 + ' ' + i++; 使[n.toLowerCase()] = 1; x.名 = n; }); return 出;
  }
  function xlsx(段々) {
    var 表々 = 表々に(段々), X = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
    function 幅(s) { return String(s).split('\n').reduce(function (a, l) { var n = 0; for (var i = 0; i < l.length; i++) n += l.charCodeAt(i) > 255 ? 2 : 1; return Math.max(a, n); }, 0); }
    function マス(v, r, c, 太) {
      var 所 = 列名(c) + (r + 1), t = String(v).trim(), 点 = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t);
      if (!太 && t.length < 16 && (点 || /^-?(0|[1-9]\d*)(\.\d+)?$/.test(t))) return '<c r="' + 所 + '"' + (点 ? ' s="2"' : '') + '><v>' + t.replace(/,/g, '') + '</v></c>';
      return t ? '<c r="' + 所 + '" t="inlineStr" s="' + (太 ? 1 : 3) + '"><is><t xml:space="preserve">' + 逃(v) + '</t></is></c>' : 太 ? '<c r="' + 所 + '" s="1"/>' : '';
    }
    var 品 = [
      ['[Content_Types].xml', 型録([['/xl/workbook.xml', 'spreadsheetml.sheet.main'], ['/xl/styles.xml', 'spreadsheetml.styles']].concat(表々.map(function (x, i) { return ['/xl/worksheets/sheet' + (i + 1) + '.xml', 'spreadsheetml.worksheet']; })))],
      ['_rels/.rels', 関係([['r1', 'officeDocument', 'xl/workbook.xml']])],
      ['xl/workbook.xml', 頭 + '<workbook ' + X + ' xmlns:r="' + 関2 + '"><sheets>' + 表々.map(function (x, i) { return '<sheet name="' + 逃(x.名) + '" sheetId="' + (i + 1) + '" r:id="r' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', 関係(表々.map(function (x, i) { return ['r' + (i + 1), 'worksheet', 'worksheets/sheet' + (i + 1) + '.xml']; }).concat([['s1', 'styles', 'styles.xml']]))],
      ['xl/styles.xml', 頭 + '<styleSheet ' + X + '><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF6E7CF"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']
    ];
    表々.forEach(function (x, i) {
      var 列数 = Math.max.apply(null, x.行.map(function (r) { return r.length; }).concat([1])), 列々 = ''; for (var c = 0; c < 列数; c++) 列々 += '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + Math.min(48, Math.max(9, Math.max.apply(null, x.行.map(function (r) { return 幅(r[c] == null ? '' : r[c]); })) + 3)) + '" customWidth="1"/>';
      品.push(['xl/worksheets/sheet' + (i + 1) + '.xml', 頭 + '<worksheet ' + X + '><sheetViews><sheetView workbookViewId="0">' + (x.頭 ? '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' : '') + '</sheetView></sheetViews><cols>' + 列々 + '</cols><sheetData>' + x.行.map(function (r, n) { return '<row r="' + (n + 1) + '">' + r.map(function (v, c) { return マス(v, n, c, x.頭 && n === 0); }).join('') + '</row>'; }).join('') + '</sheetData></worksheet>']);
    });
    return 束ねる(品);
  }
  // ---- スライドの形（.pptx）: 見出し（# ##）ごとに1枚・--- でも次の枚へ。1枚に入りきらない分は「つづき」へ。表は表のまま
  function 枚々に(段々) {
    var 出 = [], 今 = null; function 次(題, 表紙) { 今 = { 題: 題, 表紙: !!表紙, 物: [], 量: 0 }; 出.push(今); }
    function 丈(b) { return 平(b.字).split('\n').reduce(function (a, l) { return a + Math.max(1, Math.ceil(l.length / 34)); }, 0); }
    function 続(題, か) { 題 = 題.replace(/（つづき）$/, ''); return か && 題 ? 題 + '（つづき）' : 題; }
    段々.forEach(function (b) {
      if (b.k === 'h' && (b.深 <= 2 || !今)) { 次(平(b.字), !出.length && b.深 === 1); return; }
      if (b.k === 'hr') { if (今 && 今.物.length) 今 = null; return; }
      if (b.k === 'p' && !平(b.字).trim()) return;
      if (!今) 次('', false);
      if (今.表紙 && (b.k !== 'p' || 今.物.length >= 2)) { var 題0 = 今.題; 次(題0, false); }
      if (b.k === '表') { for (var k = 1, 始 = true; 始 || k < b.行.length; k += 8, 始 = false) { if (今.物.length) 次(続(今.題, k > 1), false); 今.物.push({ k: '表', 行: [b.行[0]].concat(b.行.slice(k, k + 8)) }); 今.量 = 99; } return; }
      var n = 丈(b); if (今.物.length && 今.量 + n > 10) 次(続(今.題, true), false); 今.物.push(b); 今.量 += n;
    });
    if (!出.length) 次('', false); return 出.slice(0, 100);
  }
  function pptx(段々) {
    var 枚々 = 枚々に(段々), N = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="' + 関2 + '" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"', 色 = 'B9681C';
    var 木 = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
    function 所(x, y, w, h) { return '<a:xfrm><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + w + '" cy="' + h + '"/></a:xfrm>'; }
    function 走(字, 大, 追) { return 字.map(function (x) { return String(x[0]).split('\n').map(function (l) { return '<a:r><a:rPr lang="ja-JP" sz="' + 大 + '"' + (x[1] || 追 ? ' b="1"' : '') + (x[3] && x[3].消 ? ' strike="sngStrike"' : '') + (x[3] && x[3].色 ? '><a:solidFill><a:srgbClr val="' + 色の値[x[3].色] + '"/></a:solidFill></a:rPr>' : '/>') + '<a:t>' + 逃(l) + '</a:t></a:r>'; }).join('<a:br/>'); }).join(''); }
    function 枠(id, 名, ph, 位, 中, 本文) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="' + 名 + '"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ' + ph + '/></p:nvPr></p:nvSpPr><p:spPr>' + 位 + '</p:spPr><p:txBody><a:bodyPr' + (本文 || '') + '><a:normAutofit/></a:bodyPr><a:lstStyle/>' + 中 + '</p:txBody></p:sp>'; }
    function 帯(id, x, y, w, h) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="帯' + id + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>' + 所(x, y, w, h) + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="' + 色 + '"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>'; }
    var 題所 = 所(609600, 380000, 10972800, 860000), 体所 = 所(609600, 1420000, 10972800, 4900000), 表題所 = 所(914400, 2050000, 10363200, 1500000), 副所 = 所(914400, 3750000, 10363200, 1300000);
    function 段(b) {
      var 番 = b.k === 'li' && b.番, 点 = b.k === 'li' && !b.番, 深 = b.k === 'li' ? Math.min(4, b.深) : 0, 字下 = 点 || 番 ? 342900 + 深 * 400000 : b.k === 'q' ? 300000 : 0;
      return '<a:p><a:pPr marL="' + 字下 + '" indent="' + (点 || 番 ? -342900 : 0) + '"' + (深 ? ' lvl="' + 深 + '"' : '') + '><a:spcBef><a:spcPts val="600"/></a:spcBef>' + (点 ? '<a:buFont typeface="Arial"/><a:buChar char="•"/>' : 番 ? '<a:buFont typeface="+mj-lt"/><a:buAutoNum type="arabicPeriod"' + (b.始 > 1 ? ' startAt="' + b.始 + '"' : '') + '/>' : '<a:buNone/>') + '</a:pPr>' + 走(b.字, 2000, b.k === 'h') + '</a:p>';
    }
    function 表に(id, 行) {
      var 列 = 行[0].length, w = Math.floor(10972800 / 列), 高 = Math.min(560000, Math.floor(4700000 / 行.length));
      return '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="' + id + '" name="表"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="609600" y="1480000"/><a:ext cx="' + w * 列 + '" cy="' + 高 * 行.length + '"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1"/><a:tblGrid>' + Array(列 + 1).join('<a:gridCol w="' + w + '"/>') + '</a:tblGrid>' + 行.map(function (r, i) { return '<a:tr h="' + 高 + '">' + r.map(function (c) { var 線 = ['L', 'R', 'T', 'B'].map(function (k) { return '<a:ln' + k + ' w="9525"><a:solidFill><a:srgbClr val="C9B79A"/></a:solidFill></a:ln' + k + '>'; }).join(''); return '<a:tc><a:txBody><a:bodyPr/><a:lstStyle/><a:p>' + 走(c, 1600, i === 0) + '</a:p></a:txBody><a:tcPr anchor="ctr">' + 線 + '<a:solidFill><a:srgbClr val="' + (i ? 'FFFFFF' : 'F6E7CF') + '"/></a:solidFill></a:tcPr></a:tc>'; }).join('') + '</a:tr>'; }).join('') + '</a:tbl></a:graphicData></a:graphic></p:graphicFrame>';
    }
    function 頁(m) {
      if (!m.題 && !m.表紙) return m.物[0] && m.物[0].k === '表' ? 表に(4, m.物[0].行) : m.物.length ? 枠(3, '中身', 'idx="1"', '', m.物.map(段).join('')) : '';
      var 題 = '<a:p>' + 走([[m.題, 0]], m.表紙 ? 4000 : 2800, true) + '</a:p>';
      if (m.表紙) return 帯(9, 914400, 3600000, 1800000, 50000) + 枠(2, '題', 'type="ctrTitle"', '', 題) + (m.物.length ? 枠(3, '副題', 'type="subTitle" idx="1"', '', m.物.map(function (b) { return '<a:p><a:pPr marL="0" indent="0"><a:buNone/></a:pPr>' + 走(b.字, 2000) + '</a:p>'; }).join('')) : '');
      if (m.物[0] && m.物[0].k === '表') return 帯(9, 609600, 1260000, 1200000, 40000) + 枠(2, '題', 'type="title"', '', 題) + 表に(4, m.物[0].行);
      return 帯(9, 609600, 1260000, 1200000, 40000) + 枠(2, '題', 'type="title"', '', 題) + (m.物.length ? 枠(3, '中身', 'idx="1"', '', m.物.map(段).join('')) : '');
    }
    function 図(名, 中, 後) { return 頭 + '<p:' + 名 + ' ' + N + '><p:cSld><p:spTree>' + 木 + 中 + '</p:spTree></p:cSld>' + 後 + '</p:' + 名 + '>'; }
    var 空字 = '<a:p><a:endParaRPr lang="ja-JP"/></a:p>', 写 = '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>', 色々 = [['dk1', '3A2C1C'], ['lt1', 'FFFFFF'], ['dk2', '5A4630'], ['lt2', 'FBF5EA'], ['accent1', 色], ['accent2', 'D98A2B'], ['accent3', '4F7F6B'], ['accent4', '4F6FA8'], ['accent5', 'A05A7A'], ['accent6', '8A7A5C'], ['hlink', '1155CC'], ['folHlink', '6A4C93']];
    var 塗 = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', 主題 = 頭 + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="文書"><a:themeElements><a:clrScheme name="文書">' + 色々.map(function (c) { return '<a:' + c[0] + '><a:srgbClr val="' + c[1] + '"/></a:' + c[0] + '>'; }).join('') + '</a:clrScheme><a:fontScheme name="文書"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface="Noto Sans JP"/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface="Noto Sans JP"/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="文書"><a:fillStyleLst>' + 塗 + 塗 + 塗 + '</a:fillStyleLst><a:lnStyleLst><a:ln w="9525">' + 塗 + '</a:ln><a:ln w="9525">' + 塗 + '</a:ln><a:ln w="9525">' + 塗 + '</a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst>' + 塗 + 塗 + 塗 + '</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
    function 段形(名, 大, 太) { var L = ''; for (var i = 1; i <= 5; i++) L += '<a:lvl' + i + 'pPr marL="' + (名 === 'bodyStyle' ? 342900 + (i - 1) * 400000 : 0) + '" indent="' + (名 === 'bodyStyle' ? -342900 : 0) + '" algn="l"><a:buNone/><a:defRPr sz="' + 大 + '"' + (太 ? ' b="1"' : '') + '><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/></a:defRPr></a:lvl' + i + 'pPr>'; return '<p:' + 名 + '>' + L + '</p:' + 名 + '>'; }
    var P = 'presentationml.', 品 = [
      ['[Content_Types].xml', 型録([['/ppt/presentation.xml', P + 'presentation.main'], ['/ppt/slideMasters/slideMaster1.xml', P + 'slideMaster'], ['/ppt/slideLayouts/slideLayout1.xml', P + 'slideLayout'], ['/ppt/slideLayouts/slideLayout2.xml', P + 'slideLayout'], ['/ppt/theme/theme1.xml', 'theme']].concat(枚々.map(function (m, i) { return ['/ppt/slides/slide' + (i + 1) + '.xml', P + 'slide']; })))],
      ['_rels/.rels', 関係([['r1', 'officeDocument', 'ppt/presentation.xml']])],
      ['ppt/presentation.xml', 頭 + '<p:presentation ' + N + '><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="m1"/></p:sldMasterIdLst><p:sldIdLst>' + 枚々.map(function (m, i) { return '<p:sldId id="' + (256 + i) + '" r:id="s' + (i + 1) + '"/>'; }).join('') + '</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'],
      ['ppt/_rels/presentation.xml.rels', 関係([['m1', 'slideMaster', 'slideMasters/slideMaster1.xml'], ['t1', 'theme', 'theme/theme1.xml']].concat(枚々.map(function (m, i) { return ['s' + (i + 1), 'slide', 'slides/slide' + (i + 1) + '.xml']; })))],
      ['ppt/theme/theme1.xml', 主題],
      ['ppt/slideMasters/slideMaster1.xml', 図('sldMaster', 枠(2, '題', 'type="title"', 題所, 空字, ' anchor="b"') + 枠(3, '中身', 'type="body" idx="1"', 体所, 空字), '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="l1"/><p:sldLayoutId id="2147483650" r:id="l2"/></p:sldLayoutIdLst><p:txStyles>' + 段形('titleStyle', 2800, true) + 段形('bodyStyle', 2000) + 段形('otherStyle', 1800) + '</p:txStyles>')],
      ['ppt/slideMasters/_rels/slideMaster1.xml.rels', 関係([['l1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['l2', 'slideLayout', '../slideLayouts/slideLayout2.xml'], ['t1', 'theme', '../theme/theme1.xml']])],
      ['ppt/slideLayouts/slideLayout1.xml', 図('sldLayout', 枠(2, '題', 'type="ctrTitle"', 表題所, 空字, ' anchor="b"') + 枠(3, '副題', 'type="subTitle" idx="1"', 副所, 空字), 写).replace('<p:sldLayout ', '<p:sldLayout type="title" ').replace('<p:cSld>', '<p:cSld name="表紙">')],
      ['ppt/slideLayouts/_rels/slideLayout1.xml.rels', 関係([['m1', 'slideMaster', '../slideMasters/slideMaster1.xml']])],
      ['ppt/slideLayouts/slideLayout2.xml', 図('sldLayout', 枠(2, '題', 'type="title"', 題所, 空字, ' anchor="b"') + 枠(3, '中身', 'idx="1"', 体所, 空字), 写).replace('<p:sldLayout ', '<p:sldLayout type="obj" ').replace('<p:cSld>', '<p:cSld name="題と中身">')],
      ['ppt/slideLayouts/_rels/slideLayout2.xml.rels', 関係([['m1', 'slideMaster', '../slideMasters/slideMaster1.xml']])]
    ];
    枚々.forEach(function (m, i) { 品.push(['ppt/slides/slide' + (i + 1) + '.xml', 図('sld', 頁(m), 写)], ['ppt/slides/_rels/slide' + (i + 1) + '.xml.rels', 関係([['l1', 'slideLayout', '../slideLayouts/slideLayout' + (m.表紙 ? 1 : 2) + '.xml']])]); });
    return 束ねる(品);
  }
  // ---- zip（縮めずに束ねるだけ）
  var 表; function crc(b) { if (!表) { 表 = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; 表[n] = c >>> 0; } } var r = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) r = 表[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ 0xFFFFFFFF) >>> 0; }
  function 束ねる(品) {
    var 字 = new TextEncoder(), 片 = [], 目 = [], 位 = 0;
    function 数(幅々) { var a = []; 幅々.forEach(function (x) { for (var i = 0; i < x[0]; i++) a.push((x[1] >>> (8 * i)) & 255); }); return new Uint8Array(a); }
    品.forEach(function (x) {
      var 名 = 字.encode(x[0]), 中 = 字.encode(x[1]), c = crc(中), 共 = [[2, 20], [2, 0x0800], [2, 0], [2, 0], [2, 0x5B97], [4, c], [4, 中.length], [4, 中.length], [2, 名.length], [2, 0]];
      目.push([数([[4, 0x02014b50], [2, 20]].concat(共, [[2, 0], [2, 0], [2, 0], [4, 0], [4, 位]])), 名]); var h = 数([[4, 0x04034b50]].concat(共)); 片.push(h, 名, 中); 位 += h.length + 名.length + 中.length;
    });
    var 目始 = 位; 目.forEach(function (y) { 片.push(y[0], y[1]); 位 += y[0].length + y[1].length; }); 片.push(数([[4, 0x06054b50], [2, 0], [2, 0], [2, 品.length], [2, 品.length], [4, 位 - 目始], [4, 目始], [2, 0]]));
    var 出 = new Uint8Array(片.reduce(function (a, p) { return a + p.length; }, 0)), p = 0; 片.forEach(function (x) { 出.set(x, p); p += x.length; }); return 出;
  }
  function b64に(b) { var s = ''; for (var i = 0; i < b.length; i += 8190) s += String.fromCharCode.apply(null, b.subarray(i, i + 8190)); return btoa(s); }
  var 型 = { docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' };
  function 落とす(名, 中身) { var u = URL.createObjectURL(new Blob([中身], { type: 型[String(名).split('.').pop()] || 'application/octet-stream' })), a = document.createElement('a'); a.href = u; a.download = 名; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); }
  var 口 = { 落とす: 落とす, 段々に: 段々に, docx: docx, xlsx: xlsx, pptx: pptx, 表々に: 表々に, 枚々に: 枚々に, b64に: b64に };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
