// 書き出しの芯（版1）2026-12-23 セツナ（けんじ「Google ドキュメントにエクスポートできるように」）: 紙（Markdown）を 段の並び に読み、Word の形（.docx）に組む。画面も通信も持たない（node でも動く＝試し/書き出しの試し.js）
//  ・段の並びは Google ドキュメントを作る口（hibi-no-kuchi の いっしょに書く/ドキュメントにする）へもそのまま渡す。見出し・箇条・番号・太字・表・引用・リンクの読み方はここ1か所
//  段: {k:'h', 深:1〜4, 字} {k:'p', 字} {k:'li', 番:false|true, 深:0〜4, 始?:番号, 字} {k:'q', 字} {k:'pre', 字} {k:'hr'} {k:'表', 行:[[字…]…]}　　字: [[文, 太(0|1), 先('' か https://…)]…]
(function (根) {
  function 字に(s) { // 太字・リンク・` ` を読む。よその場所へのリンクは https だけ
    var 出 = [], 位 = 0, m, re = /\*\*([^*\n]+)\*\*|`([^`\n]+)`|!?\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)|\[\[([^\]\n]+)\]\]/g;
    function 足(t, 太, 先) { if (t) 出.push([t, 太 ? 1 : 0, 先 || '']); }
    while ((m = re.exec(s))) { 足(s.slice(位, m.index)); if (m[1]) 足(m[1], 1); else if (m[2]) 足(m[2]); else if (m[3]) 足(m[3], 0, m[4]); else 足('【' + m[5].split('|').pop() + '】'); 位 = m.index + m[0].length; }
    足(s.slice(位)); return 出.length ? 出 : [['', 0, '']];
  }
  function 段々に(文, 直しの芯) {
    var 出 = [], 番の中 = false, 前終 = 0;
    直しの芯.割る(文).forEach(function (b) {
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
        var rp = (x[1] || 追 === '太' ? '<w:b/>' : '') + (追 === '等' ? '<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/><w:sz w:val="19"/>' : '') + (x[2] ? '<w:color w:val="1155CC"/><w:u w:val="single"/>' : '');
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
  var 口 = { 段々に: 段々に, docx: docx, b64に: b64に };
  if (typeof module === 'object' && module.exports) module.exports = 口; else 根.書き出し = 口;
})(typeof window === 'object' ? window : this);
