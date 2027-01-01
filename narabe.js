// 新と前（12-29）: 直した塊を、前の塊と並べて宿に置く道具。dasu.js の 出す（--並べる・--実機）と 片づけ、dasu-mae.js の見はりが借りる
// ・手ざわり（指の動き・なめらかさ・キーボード・見た目・声）は、試しのブラウザで長く追わず、けんじが実機で見る。いつでも「前」に戻れるので先に出せる
// ・表は index.html の 新前 の1行だけ。前の塊は chat-koe/前/<名>.<前の版>.js（出ていた中身そのまま）。差しかえと「ひとりでに前へ」は index.html、印を押す所は 塊/裏の掲示板.js
// ・置くのは塊1つに1つだけ。同じ塊をもう1回並べたら、いちばん前の「前」を残して上に重ねる（鍵は新しくなり、また「新」から始まる）
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), 根 = __dirname, 宿 = path.join(根, 'chat-koe'), 頁の道 = path.join(宿, 'index.html');
const 行の形 = /(\n  var 新前 = )(\[[^\n]*\])(;\r?\n)/, 荷札の形 = /塊を登録\(\s*(\{[\s\S]*?\})\s*,\s*function/g, 上限 = 5;
// 何枚もの塊が頼っている物。片方だけ前にすると 合わなくなるので 並べない（今までどおり全部試してから出す）
const 共通の名 = new Set(['入力欄', '編集の枠', '道具の2段', '絵の手', '紙の手', '下の板', '部品', '小窓の橋', '話の帳', '裏の掲示板', '節電', 'しまう', '後読み', '人柄', '設定', '鍵']);
const 書きこみ = /しまう\.書く|localStorage(?:\.(?:setItem|removeItem|clear)|\[)|indexedDB|\.createObjectStore|objectStore\(|\.put\(|method: *['"](?:POST|PUT|DELETE|PATCH)['"]/;
const 級 = (字) => new Set(字.match(/\.[^\s.,:>+~(){}\[\]#"'*;]+/g) || []);
const 読む = (p) => fs.readFileSync(p, 'utf8');
const 塊の版 = (字) => { const 出 = {}; for (const m of 字.matchAll(/塊を登録\(\s*\{\s*名前: *['"]([^'"]+)['"],\s*版: *['"](v\d+)['"]/g)) 出[m[1]] = m[2]; return 出; };
const 荷札 = (字) => [...字.matchAll(荷札の形)].map((m) => m[1].replace(/版: *['"]v\d+['"]/, '').replace(/\s+/g, ' ')).join('\n');
const 表を読む = () => { const m = 行の形.exec(読む(頁の道)); if (!m) throw new Error('index.html に 新前 の1行が無い'); return JSON.parse(m[2]); };
const 行を書く = (字) => fs.writeFileSync(頁の道, 読む(頁の道).replace(行の形, (_, a, b, c) => a + 字 + c)), 表を書く = (表) => 行を書く(JSON.stringify(表).replace(/</g, '\\u003c'));
const 短く = (道) => 道.replace(/^(塊|前)\/|\.js$/g, '');

function 見る() { // 出す直前の見はり（だめな所の列）
  const だめ = [], 表 = 表を読む(), 使 = new Set(), 塊 = new Set(), 鍵 = new Set(), 言 = (s) => だめ.push('新と前: ' + s);
  if (表.length > 上限) 言('けんじに回すのは ' + 上限 + 'つまで（今 ' + 表.length + '）');
  for (const x of 表) {
    if (!x.鍵 || !x.題 || !x.する || !x.丸 || !Array.isArray(x.組)) { 言('形がおかしい行 ' + JSON.stringify(x).slice(0, 80)); continue; }
    if (鍵.has(x.鍵)) 言('同じ鍵が2つ ' + x.鍵); 鍵.add(x.鍵);
    for (const k of x.組) {
      const 新 = path.join(宿, k.道), 前 = path.join(宿, k.前); if (塊.has(k.道)) 言(k.道 + ' が2つの行にある'); 塊.add(k.道); 使.add(k.前);
      if (!fs.existsSync(新) || !fs.existsSync(前)) { 言('ファイルが無い ' + k.道 + '・' + k.前); continue; }
      const 新字 = 読む(新), 前字 = 読む(前); if (JSON.stringify(塊の版(前字)) !== JSON.stringify(k.塊)) 言(k.前 + ' の版が 表とちがう');
      if (荷札(新字) !== 荷札(前字)) 言(k.道 + ' は 借りる物（荷札）が前とちがう。並べたままにできない → 片づけてから出す');
    }
  }
  const d = path.join(宿, '前'); if (fs.existsSync(d)) for (const n of fs.readdirSync(d)) if (!使.has('前/' + n)) 言('使っていない前の写し 前/' + n);
  return だめ;
}
function 行を分ける(字, 文を見る) {
  const L = String(字).split(/[｜|]/).map((s) => s.trim()); if (L.length !== 4 || !L[0] || !L[2] || !L[3]) throw new Error('形は "題｜開く品の名（無ければ空）｜何をする｜どうなれば〇"');
  return { 題: 文を見る(L[0], 40, '題'), 開: L[1], する: 文を見る(L[2], 80, '何をする'), 丸: 文を見る(L[3], 80, 'どうなれば〇') };
}
function 並べる物を見る({ git, 変わった物, 同じ }) { // 変わった物が 並べてよい物だけか。返り: {だめ, 組}
  const 出てた = (道) => git(['show', 'HEAD:' + 道], { 生: true }).出, 共 = new Set(Object.values(JSON.parse(読む(path.join(宿, '部品表.json'))).部品).map((x) => x.先)), だめ = [], 組 = [];
  for (const { 印, 道 } of 変わった物()) {
    if (/^chat-koe\/(前|試し|見まわり)\/|\.md$|^chat-koe\/版\.json$/.test(道)) continue;
    if (道 === 'chat-koe/帳面.js') { const 平 = (s) => String(s).replace(/v\d+/g, 'v').replace(/\r/g, ''); if (平(出てた(道)) !== 平(読む(path.join(根, 道)))) だめ.push(道 + ': 版の番号のほかも変わった（前に戻しても 帳面は戻らない）'); continue; }
    if (/^yado-.*\.js$|^wrangler/.test(道)) { だめ.push(道 + ': 門の直し'); continue; }
    if (!/^chat-koe\//.test(道)) continue;
    if (道 === 'chat-koe/index.html') { const 平 = (s) => String(s).replace(行の形, '\n').replace(/var この版 = '[^']+'/, '').replace(/\r/g, ''); if (平(出てた(道)) !== 平(読む(頁の道))) だめ.push(道 + ': 入口の直し'); continue; }
    if (道 === 'chat-koe/骨組み.css') { if (Number(git(['diff', '--numstat', 'HEAD', '--', 道]).出.split('\t')[1])) だめ.push(道 + ': 前からある形を変えた（足すだけなら よい）');
      const 前級 = 級(String(出てた(道))), 上 = git(['diff', '-U0', 'HEAD', '--', 道]).出.split('\n').filter((l) => /^\+(?!\+\+)/.test(l) && l.includes('{') && !/^\+\s*@/.test(l)).filter((l) => l.slice(1).replace(/\/\*.*?\*\//g, '').split('{')[0].split(',').some((g) => g.trim() && ![...級(g)].some((c) => !前級.has(c)))); // 新しい名の無い決まりは、前の画面にも効いてしまう
      if (上.length) だめ.push(道 + ': 足した決まりが 前からある物にも効く: ' + 上[0].trim().slice(0, 100)); continue; }
    const m = /^chat-koe\/塊\/([^/]+)\.js$/.exec(道); if (!m) { だめ.push(道 + ': 塊でない'); continue; } if (印 === '??') continue;
    if (印.includes('D')) { だめ.push(道 + ': 塊が無くなる'); continue; }
    if (共.has(道) || 共通の名.has(m[1].replace(/_中$/, ''))) { だめ.push(道 + ': ほかの塊も使う共通の物'); continue; }
    const 前字 = 出てた(道), 塊 = 塊の版(前字.toString('utf8')); if (荷札(前字.toString('utf8')) !== 荷札(読む(path.join(根, 道)))) だめ.push(道 + ': 借りる物・置き方（荷札）が変わった');
    const 書 = git(['diff', '-U0', 'HEAD', '--', 道]).出.split('\n').filter((l) => /^[+-](?![+-]{2})/.test(l) && 書きこみ.test(l));
    if (書.length && !同じ) だめ.push(道 + ': データを書く行が変わった。形が同じなら --データ同じ "わけ"\n      ' + 書.slice(0, 3).map((l) => l.trim().slice(0, 120)).join('\n      '));
    if (!書.length && !同じ && 書きこみ.test(読む(path.join(根, 道)))) だめ.push(道 + ': データを書く塊。しまう物の形が前と同じと確かめて --データ同じ "わけ" を付ける');
    組.push({ 道: '塊/' + m[1] + '.js', 前: '前/' + m[1] + '.' + (Object.values(塊)[0] || git(['rev-parse', 'HEAD:' + 道]).出.slice(0, 7)) + '.js', 塊, 前字 });
  }
  if (!組.length && !だめ.length) だめ.push('変わった塊が無い');
  return { だめ, 組 };
}
function 並べて置く(場) { // 場: {git, 変わった物, 文を見る, 版, 並べる, 実機, 同じ}。返り: {だめ, 言, 戻す()}
  const 元の行 = 行の形.exec(読む(頁の道))[2], 作った = [], 言 = []; let だめ = [], 表 = JSON.parse(元の行), 番 = 0;
  const 外へ = (p) => { if (fs.existsSync(p)) fs.renameSync(p, path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'narabe-')), path.basename(p))); }; // この回に作った写しは、置き場の外の仮の所へどける
  const 戻す = () => { 行を書く(元の行); 作った.splice(0).forEach(外へ); };
  const 足す = (字, 組) => { do 番++; while (表.some((y) => y.鍵 === 場.版 + '-' + 番)); const x = Object.assign({ 鍵: 場.版 + '-' + 番 }, 行を分ける(字, 場.文を見る), { 組 }); 表.push(x); return x; };
  try {
    if (場.並べる) {
      const 見 = 並べる物を見る(場); だめ = 見.だめ;
      if (!だめ.length) { // 同じ塊が もう並んでいる: いちばん前の「前」を残し、組を1つにまとめる
        const 重 = 表.filter((x) => x.組.some((k) => 見.組.some((y) => y.道 === k.道))), 残 = 重.flatMap((x) => x.組), 新しい = 見.組.filter((y) => !残.some((k) => k.道 === y.道)); 表 = 表.filter((x) => !重.includes(x));
        for (const y of 新しい) { const p = path.join(宿, y.前); fs.mkdirSync(path.dirname(p), { recursive: true }); if (fs.existsSync(p)) throw new Error(y.前 + ' が もうある'); fs.writeFileSync(p, y.前字); 作った.push(p); }
        const x = 足す(場.並べる, 残.concat(新しい.map((y) => ({ 道: y.道, 前: y.前, 塊: y.塊 }))));
        言.push('・新と前を並べた: ' + x.鍵 + ' ' + x.題 + '（' + x.組.map((k) => 短く(k.道) + '→' + 短く(k.前)).join('・') + '）' + (重.length ? ' 前の行 ' + 重.map((y) => y.鍵).join('・') + ' に重ねた' : ''));
      }
    }
    for (const s of 場.実機) { const x = 足す(s, []); 言.push('・実機で見る行: ' + x.鍵 + ' ' + x.題); }
    if (表.length > 上限) だめ.push('けんじに回すのは ' + 上限 + 'つまで（今 ' + 表.length + '）。印の付いた物から 片づける: ' + 表.map((x) => x.鍵 + ' ' + x.題).join('、'));
    if (!だめ.length) 表を書く(表);
  } catch (e) { だめ.push(String(e.message || e)); }
  if (だめ.length) 戻す();
  return { だめ, 言, 戻す };
}
function 片づける(鍵, ゴミ箱) { // 行を表から抜き、「前」の写しは 置き場の外のゴミ箱へ移す（消さない）
  const 表 = 表を読む(), x = 表.find((y) => y.鍵 === 鍵); if (!x) throw new Error('その鍵の行が無い: ' + 鍵 + '（今ある物: ' + (表.map((y) => y.鍵).join('・') || '無い') + '）');
  const 先 = ゴミ箱 || path.join(os.homedir(), 'ゴミ箱に移すフォルダ'); if (x.組.length && !fs.existsSync(先)) throw new Error('ゴミ箱のフォルダが無い（git config yado.gomi で場所を書く）');
  for (const k of x.組) { const p = path.join(宿, k.前); if (fs.existsSync(p)) fs.renameSync(p, path.join(先, 鍵 + '_' + path.basename(k.前))); }
  表を書く(表.filter((y) => y !== x)); return x;
}
const 一覧 = () => 表を読む().map((x) => '  ' + x.鍵 + ' ' + x.題 + '（' + (x.組.length ? x.組.map((k) => 短く(k.道)).join('・') + ' の新と前' : '実機で見るだけ') + '）');
module.exports = { 見る, 並べて置く, 片づける, 一覧 };
