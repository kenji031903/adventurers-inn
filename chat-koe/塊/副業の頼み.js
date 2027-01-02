// 副業の頼み（版1）2027-01-02: 💼 副業の作業場の、機械だけで決まる所（純関数。画面・紙・しまう所・外には触らない。試し = 試し/副業の作業場の試し.js）
//  ・読む('値段は8000円、締切は1月10日', '2027-01-02') → { 事: [{ 名, 値 }], 残: ['分からなかった所'] }。聞いている文（？・かな）は 何も直さない
//  ・初め(カード, いまの品々, 時) = カードから作品を1つ（同じカードの 終わっていない物があれば それを返す）
//  ・混ぜる(a, b) = 端末と宿の2冊を、作品ごとに新しい方で。どちらかにしか無い作品は 決して減らさない ／ 絞る(品々, 限) = 宿へ送る分（新しい順に入るだけ）
//  ・集中(品々) = いま集中する1件 ／ 攻めの候補(依頼々, 好み々) = 両方付いた種類で、応募の数が分かっていて少ない、公開の依頼だけ
(function (世) {
  'use strict';
  var 段々 = ['見つける', '決める', '作る', '渡す'];
  function そろえる(s) { return String(s == null ? '' : s).normalize('NFKC'); }
  function 日の形(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? t.toISOString().slice(0, 10) : ''; }
  function ずらす(日, n) { return new Date(Date.parse(日 + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function 何日先(日, 今日) { return Math.round((Date.parse(日) - Date.parse(今日)) / 864e5); }
  function 近い年(m, d, 今日) { var y = +今日.slice(0, 4), a = 日の形(y, m, d); if (a && 何日先(a, 今日) < -60) a = 日の形(y + 1, m, d); if (a && 何日先(a, 今日) > 320) a = 日の形(y - 1, m, d) || a; return a; } // 2か月より前の日は 来年のこと・年の初めに言う12月の終わりは 去年のこと
  function 数を(s) { return parseFloat(String(s).replace(/,/g, '')); }

  var 金 = '(?:(\\d[\\d,]*(?:\\.\\d+)?)万(?:(\\d[\\d,]*)(千)?)?|(\\d[\\d,]*(?:\\.\\d+)?)(千)?)', 値の頭 = '(?:値段|金額|報酬|お代|価格)(?:を|は|が|も)?', 締の頭 = '(?:締め?切り?|納期|期限|しめきり)(?:日)?(?:を|は|が|も)?', 直 = '(?:まで)?(?:に|で|へ)?(?:して|する|変えて|かえて|直して|なおして|お願い(?:します)?)?(?:ね|よ)?';
  function 金を(m, i) { var n = m[i] ? 数を(m[i]) * 1e4 + (m[i + 1] ? 数を(m[i + 1]) * (m[i + 2] ? 1000 : 1) : 0) : 数を(m[i + 3]) * (m[i + 4] ? 1000 : 1); return n >= 0 && n <= 1e8 ? Math.round(n) : null; }
  // [形, function (m, 今日) → 事 ｜ null]。上から順に当て、当たった所を抜いて 残りをまた見る。新しい言い方は ここに1行
  var 読み方 = [
    [new RegExp('(?:' + 値の頭 + ')?(?:あと)?' + 金 + '円(?:だけ|ほど|くらい)?(上げ|あげ|足し|高く|増やし|下げ|さげ|引い|安く|減らし)(?:て|し|する|して)*'), function (m) { var n = 金を(m, 1); return n == null ? null : { 名: '値段だけ', 値: /上|あ|足|高|増/.test(m[6]) ? n : -n }; }],
    [new RegExp('(?:' + 値の頭 + ')?' + 金 + '円' + 直), function (m) { var n = 金を(m, 1); return n == null ? null : { 名: '値段', 値: n }; }],
    [new RegExp(値の頭 + 金 + 直), function (m) { var n = 金を(m, 1); return n == null ? null : { 名: '値段', 値: n }; }],
    [new RegExp('(?:' + 締の頭 + ')?(\\d{4})(?:年|[-/])(\\d{1,2})(?:月|[-/])(\\d{1,2})日?' + 直), function (m) { var d = 日の形(+m[1], +m[2], +m[3]); return d ? { 名: '締切', 値: d } : null; }],
    [new RegExp('(?:' + 締の頭 + ')?(\\d{1,2})(?:月|/)(\\d{1,2})日?' + 直), function (m, 今日) { var d = 近い年(+m[1], +m[2], 今日); return d ? { 名: '締切', 値: d } : null; }],
    [new RegExp(締の頭 + '(今日|明日|あした|明後日|あさって)' + 直), function (m, 今日) { return { 名: '締切', 値: ずらす(今日, { 今日: 0, 明日: 1, あした: 1 }[m[1]] === undefined ? 2 : { 今日: 0, 明日: 1, あした: 1 }[m[1]]) }; }],
    [new RegExp(締の頭 + '(\\d{1,3})(日|週間)後' + 直), function (m, 今日) { return { 名: '締切', 値: ずらす(今日, +m[1] * (m[2] === '日' ? 1 : 7)) }; }],
    [new RegExp(締の頭 + '(\\d{1,2})日' + 直), function (m, 今日) { var y = +今日.slice(0, 4), g = +今日.slice(5, 7), d = 日の形(y, g, +m[1]); if (!d || d < 今日) d = g === 12 ? 日の形(y + 1, 1, +m[1]) : 日の形(y, g + 1, +m[1]); return d ? { 名: '締切', 値: d } : null; }],
    [new RegExp(締の頭 + '(?:なし|無し|ない|消して|外して)(?:に)?(?:して)?'), function () { return { 名: '締切', 値: '' }; }],
    [/(?:かかる)?(?:時間(?:を|は|が)?)?(\d{1,3}(?:\.\d)?)時間(?:くらい|ぐらい|ほど)?(?!後|前|目)(?:に|で)?(?:して|する|かかる|直して|変えて)?/, function (m) { return { 名: '時間', 値: +m[1] }; }],
    [/(?:文(?:章)?(?:を|は)?)?(?:もっと|もう少し|少し|ちょっと)?(?:短く|みじかく)(?:して|直して|なおして|まとめて)?/, function () { return { 名: '短く', 値: true }; }],
    [/(?:お金|入金)(?:が|は)?(?:入った|入ってた|受け取った|もらった)(?:よ)?/, function () { return { 名: 'お金', 値: true }; }],
    [/(待ち|攻め)(?:に|で)(?:して|する|いく|行く|動く)?/, function (m) { return { 名: '動き', 値: m[1] }; }]
  ];
  // かぎかっこの中は 先に抜いておく（中の数字や日付を 値段・締切と取りちがえない）
  var かぎ = [
    [/(?:仕事の)?(?:名前|名|題)(?:を|は)?「([^」]+)」(?:に|へ)?(?:して|変えて|直して)?/, function (m) { return { 名: '名前', 値: m[1].trim().slice(0, 40) }; }],
    [/「([^」]+)」(?:を|は)「([^」]*)」(?:に|へ)(?:して|変えて|直して|替えて|かえて)?/, function (m) { return { 名: '置きかえ', 値: [m[1], m[2]] }; }],
    [/渡す物(?:に|へ|は)「([^」]+)」(?:を|も)?(?:足して|入れて|追加して|追加)?/, function (m) { return { 名: '渡す物', 値: m[1].trim().slice(0, 60) }; }],
    [/(?:やること(?:に|へ|は))「([^」]+)」(?:を|も)?(?:足して|入れて|追加して|追加)?/, function (m) { return { 名: 'やること', 値: m[1].trim().slice(0, 60) }; }],
    [/(?:文(?:章)?(?:を|は))?「([^」]+)」(?:に|へ)(?:して|変えて|直して|替えて|かえて)?/, function (m) { return { 名: '文', 値: m[1] }; }],
    [/文(?:章)?(?:を|は)「([^」]+)」/, function (m) { return { 名: '文', 値: m[1] }; }]
  ];
  function 空か(s) { return !s.replace(/(?:それと|それから|あと|で|と|を|は|に|も|ね|よ|お願い(?:します)?|ください|[\s、。,.!！・])/g, ''); }
  function 読む(文, 今日) {
    var 元 = String(文 == null ? '' : 文).trim(), 出 = [], 残 = [], 残文, m, i; if (!元 || 元.length > 2000) return { 事: [], 残: 元 ? [元] : [] };
    // 締切「1月10日」・値段「8000円」のように 数だけを囲んだ時は、かぎを外す
    残文 = 元.replace(new RegExp('(' + 値の頭 + '|' + 締の頭 + ')「([^」]{1,16})」', 'g'), '$1$2');
    for (i = 0; i < かぎ.length; i++) while ((m = かぎ[i][0].exec(残文))) { 出.push(かぎ[i][1](m)); 残文 = 残文.slice(0, m.index) + '、' + 残文.slice(m.index + m[0].length); }
    if (/[?？]|(?:かな|かしら|ですか|ますか|だっけ|思う|どう)[。!！\s]*$/.test(残文)) return { 事: [], 残: [元] };
    そろえる(残文).replace(/(\d),(?=\d{3}(?!\d))/g, '$1').split(/[、。\n,]+/).forEach(function (片) {
      var 前 = 片 = 片.trim(), 見つけ = [], 当, r, n; if (空か(片)) return;
      片 = 片.replace(/^.*(?:じゃなくて|ではなくて?|でなく)/, '').replace(/\s+/g, '');
      do { 当 = false; for (n = 0; n < 読み方.length; n++) if ((r = 読み方[n][0].exec(片))) { var x = 読み方[n][1](r, 今日); if (!x) continue; 見つけ.push(x); 片 = 片.slice(0, r.index) + ' ' + 片.slice(r.index + r[0].length); 当 = true; break; } } while (当 && 見つけ.length < 8);
      if (空か(片)) 出 = 出.concat(見つけ); else 残.push(前); // 分からない言葉が混ざる片は、まるごと触らない（話の中の数字で 値段を変えない）
    });
    return { 事: 出, 残: 残 };
  }
  // 文を短く: 段落が2つ以上なら 初めの段落だけ。1つなら 後ろの文から落として 6割まで。1文だけなら そのまま
  function 短く(文) {
    var s = String(文 || '').trim(), 段 = s.split(/\n+/).filter(function (x) { return x.trim(); }); if (段.length > 1) return 段[0].trim();
    var 文々 = s.match(/[^。！？!?]+[。！？!?]*/g) || [], 出 = 文々[0] || '', i; for (i = 1; i < 文々.length - 1 && (出 + 文々[i]).length <= s.length * .6; i++) 出 += 文々[i]; return 出.trim();
  }

  function 字を(v, n) { return (Array.isArray(v) ? v.join('\n') : typeof v === 'string' || typeof v === 'number' ? String(v) : '').trim().slice(0, n); }
  function 安い場所(u) { u = 字を(u, 600); return /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ''; }
  function 下書き(動, 名) {
    return 動 === '攻め' ? 'はじめまして。「' + 名 + '」の依頼を読みました。\n［ここに、どう作るかを1〜2文で］\n先に見本を1つお見せします。合わなければ、そこで止めてもらって大丈夫です。'
      : '「' + 名 + '」で困っていませんか。\n［ここに、作った物で何が楽になるかを1〜2文で］\n気になったら、気軽に声をかけてください。';
  }
  function 初め(カード, 品々, 時) {
    var c = カード || {}, 元id = 字を(c.id, 80) || ('m' + 時.toString(36)), 基 = 'k_' + 元id.replace(/[^\w぀-ヿ一-鿿-]/g, '_'), 題 = 字を(c.題, 200) || '名前のない仕事', i = 1, id = 基, ある;
    ある = 品々.filter(function (o) { return o.カード === 元id && !o.終; }).sort(function (a, b) { return b.時 - a.時; })[0]; if (ある) return { 品: ある, 新: false };
    while (品々.some(function (o) { return o.id === id; })) id = 基 + '_' + (++i);
    var 名 = 題.length > 16 ? 題.slice(0, 16) : 題;
    return { 新: true, 品: { id: id, カード: 元id, 名: 名, 題: 題, 種類: 字を(c.種類, 60), 中身: 字を(c.中身, 3000), 元: 安い場所(c.元), 応募: 応募の数(c), 段: 1, 動: '', 値: 0, 間: 0, 締: '', 文々: { 攻め: 下書き('攻め', 名), 待ち: 下書き('待ち', 名) }, やる: [['見本を1つ作る', 0], ['文を読み返す', 0], ['値段を決める', 0]], 渡: [['作った物', 0]], 金: 0, 終: 0, やめ: 0, 暦: '', 作: 時, 時: 時 } };
  }
  function 応募の数(c) { var n = c && c.応募; return typeof n === 'number' && n >= 0 && Math.floor(n) === n ? n : null; }
  function よい品(o) { return !!(o && typeof o === 'object' && typeof o.id === 'string' && o.id && typeof o.時 === 'number'); }
  function 並べ(a) { return a.sort(function (x, y) { return y.時 - x.時 || (x.id < y.id ? -1 : 1); }); }
  function 混ぜる(a, b) { var o = {}; [a, b].forEach(function (列) { (Array.isArray(列) ? 列 : []).filter(よい品).forEach(function (x) { var k = '$' + x.id; if (!o[k] || x.時 > o[k].時) o[k] = x; }); }); return 並べ(Object.keys(o).map(function (k) { return o[k]; })); }
  function 絞る(品々, 限) { var 長 = 2, 出 = []; 並べ(品々.slice()).forEach(function (x) { var n = JSON.stringify(x).length + 1; if (長 + n <= 限) { 長 += n; 出.push(x); } }); return 出; }
  function 集中(品々) { return 品々.filter(function (o) { return !o.終 && !o.やめ && o.段 >= 2; }).sort(function (a, b) { return b.段 - a.段 || (a.締 || '9') .localeCompare(b.締 || '9') || b.時 - a.時; })[0] || null; }
  function 好みの(好み々, 種類) { return (Array.isArray(好み々) ? 好み々 : []).filter(function (x) { return x && x.種類 && x.種類 === 種類; })[0] || null; }
  function 攻めの候補(依頼々, 好み々) { return (Array.isArray(依頼々) ? 依頼々 : []).filter(function (c) { var k = c && 好みの(好み々, c.種類), n = 応募の数(c); return k && k.やってみたい && k.できそう && n !== null && n <= 3 && 安い場所(c.元) && c.題; }).sort(function (a, b) { return a.応募 - b.応募; }).slice(0, 3); }
  var 口 = { 段々: 段々, 読む: 読む, 短く: 短く, 初め: 初め, 混ぜる: 混ぜる, 絞る: 絞る, 集中: 集中, 好みの: 好みの, 攻めの候補: 攻めの候補, 何日先: 何日先, そろえる: そろえる };
  if (typeof module !== 'undefined' && module.exports) module.exports = 口; else 世.副業の頼み = 口;
})(typeof window !== 'undefined' ? window : this);
