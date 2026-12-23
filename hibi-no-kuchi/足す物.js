// 本館の源に まだ無い物を、組む時に足す（2026-12-23 セツナ）。組む.js と 比べる試し.js の両方が ここを通すので、足した物も 本館の側と新しい口の側で そろう
//   ・源には何も書かない（読んだ文に足すだけ）　・源にもう入っている物は足さない（本館を直した後も そのまま使える）
//   ・足し先が見つからない・足した後の数が合わない時は、だまって抜かさずに止まる
const 株 = [ // 株の見張りの会社（けんじ「AI 関連の企業も」）。並びは chat-koe/塊/株の見張り.js の AIの会社と同じ
  { 名: 'ソフトバンクグループ', コード: '9984', 種: 'サイバー', 業: '通信・遊び・電気', 言葉: 'ソフトバンクグループ' },
  { 名: 'さくらインターネット', コード: '3778', 種: 'サイバー', 業: '通信・遊び・電気', 言葉: 'さくらインターネット' },
  { 名: 'PKSHA', コード: '3993', 種: 'サイバー', 業: '通信・遊び・電気', 言葉: 'PKSHA Technology' },
  { 名: 'ABEJA', コード: '5574', 種: 'サイバー', 業: '通信・遊び・電気', 言葉: 'ABEJA' }
];
const 行 = x => '  { ' + Object.keys(x).map(k => k + ": '" + x[k] + "'").join(', ') + ' }', 形 = /((?:^|\n)(?:var|const|let) 塊_株の見張り_見張る = )(\[[\s\S]*?\n\])(;)/;
const 読む = s => new Function('return ' + s)();
// 進捗の行に 作業机の仕分け（12-23 セツナ・けんじ「外の係を呼ばなかったわけを宿で見たい」）を添える。
//   帳面の 型:'仕分け' の行のうち 答え（分けた・外の係へ・自分で）と 種:'束'（束が済んだ）だけを読み、頼みの行に 仕分け: { 答え, わけ, 渡さない, 束:[{名,状,数,済}] } を付ける。
//   仕分けの行が無い頼みには何も付けない（前と同じ形）。源にもう入っていれば足さない。足し先が1つでも見つからなければ止まる
const 進捗の足し = [
  ["const 頼み = {}, 作業 = {};", "const 頼み = {}, 作業 = {}, 仕分け = {};"],
  ["    else if (r['型'] === '作業' && typeof r['本文'] === 'string') {",
   "    else if (r['型'] === '仕分け' && +r['番号'] > 0 && (r['答え'] || r['種'] === '束')) {\n" +
   "      const n = +r['番号'], o = 仕分け[n] = 仕分け[n] || { 済: {} };\n" +
   "      if (r['答え']) { o.答え = String(r['答え']).slice(0, 10); o.わけ = String(r['わけ'] || '').slice(0, 80); o.渡さない = String(r['渡さないわけ'] || '').slice(0, 120); o.束 = (Array.isArray(r['束']) ? r['束'] : []).slice(0, 4).map(function (b) { return { 名: String(b && b['名'] || '').slice(0, 20), 状: String(b && b['状'] || '').slice(0, 10), 数: Array.isArray(b && b['部品']) ? b['部品'].length : 0 }; }); o.済 = {}; }\n" +
   "      else o.済[String(r['束'] || '')] = 1;\n" +
   "    }\n" +
   "    else if (r['型'] === '作業' && typeof r['本文'] === 'string') {"],
  ["時: String(r['日時'] || '') });\n  });\n  return { 行: 行,",
   "時: String(r['日時'] || '') });\n" +
   "    const 分 = 仕分け[k]; if (分 && 分.答え) 行[行.length - 1].仕分け = { 答え: 分.答え, わけ: 分.わけ, 渡さない: 分.渡さない, 束: 分.束.map(function (b) { return { 名: b.名, 状: 分.済[b.名] ? '済み' : b.状, 数: b.数 }; }) };\n" +
   "  });\n  return { 行: 行,"]
];
function 足す進捗(文) {
  const i = 文.indexOf('function honkanProgressRows_()'); if (i < 0) return { 文, 当たり: false, 足した: false };
  const 終 = 文.indexOf('\n}', i); if (終 < 0) throw new Error('進捗の行の関数の終わりが見つからない');
  let 中 = 文.slice(i, 終 + 2); if (中.indexOf('仕分け = {}') >= 0) return { 文, 当たり: true, 足した: false };
  for (const [前, 後] of 進捗の足し) { const n = 中.split(前).length - 1; if (n !== 1) throw new Error('進捗の行に 仕分けを足せない（足し先「' + 前.slice(0, 30) + '」が ' + n + ' か所）'); 中 = 中.replace(前, () => 後); }
  return { 文: 文.slice(0, i) + 中 + 文.slice(終 + 2), 当たり: true, 足した: true };
}
// 文 = 源の1つの紙。返り { 文, 足した: [会社の名], 当たり: 株の足し先があったか, 進捗: 進捗の行の足し先があったか }
function 足す(文) { const 進 = 足す進捗(文), r = 株を足す(進.文); r.進捗 = 進.当たり; return r; }
function 株を足す(文) {
  const m = 形.exec(文); if (!m) return { 文, 足した: [], 当たり: false };
  const 今 = 読む(m[2]), 無い = 株.filter(x => !今.some(y => String(y.コード) === x.コード)); if (!無い.length) return { 文, 足した: [], 当たり: true };
  const 尾 = m[2].lastIndexOf('}') + 1, 並 = m[2].slice(0, 尾) + ',\n' + 無い.map(行).join(',\n') + m[2].slice(尾).replace(/^\s*,/, ''), 後 = 読む(並);
  if (JSON.stringify(後) !== JSON.stringify(今.concat(無い))) throw new Error('株の見張りの会社を足せない（一覧の形が思っていた物とちがう）');
  return { 文: 文.slice(0, m.index) + m[1] + 並 + m[3] + 文.slice(m.index + m[0].length), 足した: 無い.map(x => x.名), 当たり: true };
}
module.exports = { 足す, 株 };
