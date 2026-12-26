// 頭.gs の hibiChoku_（塊の窓口を通さない道）が受ける塊の名を、頭.gs の字から読む（2026-12-26 セツナ）。組む.js と 試しの両方がここを使う
//   わけ: 前は 組む.js に「本館に窓口が無くていい塊」の名前を手で並べていて、新しい この口だけの道（書庫の小絵）を足し忘れ、愛莉の 組む が止まった。
//   今は hibiChoku_ に書いた塊なら、それだけで 本館の源に窓口が無くても組める（足すのは 頭.gs の1か所だけ）
function 直の塊(頭文) {
  const m = /\nfunction hibiChoku_\([^)]*\)\s*\{([\s\S]*?)\n\}/.exec('\n' + 頭文); if (!m) throw new Error('頭.gs に hibiChoku_ が見つからない');
  const 出 = new Set(); let x; const 形 = /塊\s*===\s*'([^']+)'/g; while ((x = 形.exec(m[1]))) 出.add(x[1]); return 出;
}
module.exports = { 直の塊 };
