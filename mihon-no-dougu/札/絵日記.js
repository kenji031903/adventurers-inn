// 札: 絵日記。写真も文も ぜんぶ作り物（写真は 風景を描いた絵）
見本の札({
  塊: '絵日記', 道: 'nikki', 順: 2, 組: '毎日の道具', 名: '絵日記', ひとこと: '写真1枚に、紙が1枚。めくって読む日記',
  触り方: ['日にちを押して、その日を開く', '紙の角をめくって、次の写真へ', '「書く」を押して、写真を見ながら書き足す'],
  絵: ['yuuyake.webp', 'hoshi.webp', 'umi.webp', 'densha.webp', 'hana.webp', 'asa.webp', 'momiji.webp', 'ame.webp']
}, function (具) {
  var 記 = {}, 写 = {}, 更 = 1;
  function 頭(日, 天) { return '---\ntitle: ' + 日 + '\ntags: [日記]\n' + (天 ? 'weather: ' + 天 + '\n' : '') + '---\n'; }
  function 置(n, 天, 文, 絵々) { var 日 = 具.日(-n), 字 = 文; (絵々 || []).forEach(function (e, i) { var 名 = 日 + '_1' + i + '3000.webp'; 写[名] = e[0]; 字 += '\n\n![[' + 名 + ']]' + (e[1] ? '\n\n%%文:' + 名 + '%%\n' + e[1] + '\n%%文おわり%%' : ''); }); 記[日] = { 文: 頭(日, 天) + 字 + '\n', 更新: 更++ }; }
  置(0, '晴れ', '屋上まで階段で上がった。町の明かりが、下から順番についていく。', [['yuuyake.webp', ''], ['momiji.webp', '昼に通った山道。黄色い木のところで、車がみんな遅くなる。']]);
  置(1, 'くもり', '手ぶくろの片方を探して30分。右のポケットに両方いた。', []);
  置(3, '晴れ', '寒いのに、テントの外に長くいた。流れ星は、見た人だけが得をする。', [['hoshi.webp', '']]);
  置(4, '晴れ', '各駅停車で、いちばん遠くまで。お茶だけで3時間いられた。', [['densha.webp', ''], ['umi.webp', '着いた。かさの下から動かない、という予定どおりの1日。']]);
  置(7, '雨', '黄色いかさにした。雨の日のほうが、よく声をかけられる。', [['ame.webp', '']]); 置(10, '晴れ', '名前を知らない花を、名前を知らないまま買った。', [['hana.webp', '']]); 置(13, 'くもり', '本を3ページ読んだところで寝た。3ページは、おもしろかった。', []);
  置(16, '晴れ', '朝ごはんだけ、ちゃんとした日。', [['asa.webp', '']]); 置(22, '晴れ', 'パンを焼いた。ふくらまなかったほうが、おいしかった。', []); 置(31, 'くもり', '落ち葉の道を、わざと音を立てて歩く。', [['momiji.webp', '']]); 置(38, '晴れ', '港でしばらく船を見ていた。', [['umi.webp', '']]);
  function 名々(文) { var a = []; String(文).replace(/!\[\[([^\]|]+)/g, function (_, n) { a.push(n.trim()); return ''; }); return a; }
  function 素(文) { return String(文).replace(/^---[\s\S]*?---\n?/, '').replace(/%%[^%]*%%|!\[\[[^\]]*\]\]/g, '').trim(); }
  function 行(日) { var x = 記[日], 天 = (/weather: (.+)/.exec(x.文) || [])[1] || '', n = 名々(x.文); return { 題: 日, 写真: n, 表紙: n[0] || '', 初め: 素(x.文).slice(0, 40), 天気: 天, タグ: ['日記'], 更新: x.更新 }; }
  function 絵は(名) { return 具.絵(写[名] || 'asa.webp'); }
  function 書く(日, 文) { 記[日] = { 文: 文, 更新: ++更 }; return { 済: true, 行: 行(日), 更新: 更 }; }
  return {
    絵日記の目録: function () { var 日 = {}, 升 = {}; Object.keys(記).forEach(function (d) { 日[d] = 行(d); if (日[d].表紙) 升[d] = { 名: 日[d].表紙, u: 小(日[d].表紙) }; }); return { 目録: { 日: 日 }, at: 具.日(0) + ' 08:00', 升: 升 }; },
    絵日記の1日: function (d) { return 記[d.日] ? { 文: 記[d.日].文, 更新: 記[d.日].更新 } : { 無: true, わけ: 'まだ書いていない日だよ' }; },
    絵日記の写真: function (d) { var b = 絵は(d.名); return { b64: b, mime: 'image/webp', 全体: Math.floor(b.replace(/=+$/, '').length * 3 / 4), 次: d.長さ ? -1 : null }; },
    絵日記の小さな絵: function (d) { var o = {}; (d.名たち || []).forEach(function (n) { o[n] = 'data:image/webp;base64,' + 絵は(n); }); return { 絵: o }; },
    絵日記を書く: function (d) { return 記[d.日] && 記[d.日].文 === d.文 ? { 同じ: true } : 書く(d.日, String(d.文 || '')); },
    絵日記の日を動かす: function (d) { delete 記[d.元]; return 書く(d.先, String(d.文 || '')); },
    写真を日記へ: function (d) { var 名 = d.想い出の名 + '.webp'; 写[名] = 'asa.webp'; return Object.assign({ 名: 名, 日: d.日 }, 書く(d.日, ((記[d.日] || {}).文 || 頭(d.日)).replace(/\s*$/, '\n\n') + '![[' + 名 + ']]\n')); },
    絵日記の写真を置く: function (d) { return { 済: true, 名: d.想い出の名 + '.' + (d.拡張子 || 'webp') }; }, 絵日記の写真を消す: function () { return { 済: true }; },
    絵日記をさがす: function (d) { return { 日々: Object.keys(記).filter(function (k) { return 素(記[k].文).indexOf(String(d.言葉 || '')) >= 0; }) }; },
    絵日記のひな形: function () { return { ひな形: [{ 名: 'いつもの', 文: '---\ntitle: {{date}}\ntags: [日記]\n---\n今日のひとこと: \n' }] }; }, 絵日記の目録づくり: function () { return { 読んだ: 0 }; }, 絵日記の近く: function () { return { 読んだ: 0 }; }
  };
  function 小(名) { return 'data:image/webp;base64,' + 絵は(名); }
});
