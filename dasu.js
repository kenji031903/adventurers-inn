#!/usr/bin/env node
// 宿を直して出す道具（12-27 セツナ）。だれが直しても、同じ順・同じ確かめで出す。決まりは CLAUDE.md
//   node dasu.js 始め "何を直すか" [--頼み 鍵]   最新を取る・相手がこの間に出した直し・今だれが何をしているかを見る・自分の「今ここ」を置く
//   node dasu.js 出す "何がどう変わったか" [--知らせ "相手が知るべき事"]… [--試し 名,名] [--版なし|--版あり] [--見ない] [--開くか無し] [--借りない "わけ"] [--決め方外 "わけ"]
//                                                 最新を取り直す → 版と帳面を合わせる → 確かめ → main へ → 組み立てが通るまで見る → 「今ここ」を下げる
//        --並べる "題｜開く品｜何をする｜どうなれば〇"   直した塊を 前の塊と並べて置き、手ざわり（指・なめらかさ・見た目・声）は けんじが実機で見る（裏の掲示板の 🧪）。データを書く行が変わっても形が同じ時は --データ同じ "わけ"
//        --実機 "題｜開く品｜何をする｜どうなれば〇"…  並べずに、実機で見てもらう行だけを足す
//   node dasu.js 片づけ <鍵>                      〇の付いた行と「前」の写しを片づける（次の 出す で一緒に出る）
//   node dasu.js 進み [--日 3] [--数 40] [--誰 セツナ]   だれが・いつ・どの版で・何を（置き場の記録そのものから出す。別の紙には書かない）
//   node dasu.js 今                               今だれが何を直しているか
//   node dasu.js やめる                           自分の「今ここ」を下げる（出さずにやめた時）
//   （手紙で届いた仕事は 始め に --手紙 "題の一部" --段 1,2。出す は組み立てが通った時だけ その段を 📦 にする。--段 で選ぶ・まだ終わらない段なら --途中）
//   （出す は、棚の部品と同じ働きを 自分で書き始めた所があると止まって 部品の名を言う。借りられない時は --借りない "わけ"）
//   （--画面も計る を付けると、出す前に 宿ぜんぶの画面を スマホの幅で計る。いつもはしない。初めての画面のボタンが 6つ以上・大きさがばらばら・横に流れて隠れる なら止まる。わけがある時は --決め方外 "わけ"）
//   （足した行が40行からの直しは、骨組みを引いた跡が無いと 出す で1回止まって 引き方を出す。小さな直しは早道で、そのまま出る。引けない所・急ぎは --骨組み無し "わけ" で進める）
// ・帳は git の記録1つ。「今ここ」は枝 ima の ima/<id>.json（main には入れない。組み立ても走らない）
// ・版（index.html の この版・版.json）と 帳面.js の版は、この道具が合わせる。手で書かない
// ・この置き場は公開。文にも知らせにも、名前・話の中身・鍵・住所・仕事の事は書かない
// ・係の名は git config yado.kakari（無ければ: Duet の箱は セツナ、パソコンは 話す係）。直しの文の終わりに足す行は DASU_SHOMEI
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { spawnSync } = require('child_process');
const 根 = __dirname, 宿 = path.join(根, 'chat-koe'), 手 = process.argv[2] || '', av = process.argv.slice(3), 機械の名 = /^(komado-bot|yado-mimawari|github-actions(\[bot\])?)$/;
// どの置き場でも同じ所（git・今ここ・最新を取る・直しの帳・組み立てを見る）は 骨組みの部品（honegumi-no-buhin/出す芯.js。直すのは骨組みで）。ここには 宿だけの事を置く
const { 取, 取みな, 旗, 言う, 止まる, 寝る, git, 札, 決め読む, 決め書く, 決め消す, 係の名, 文を見る, 知らない旗で止まる, 帳を読む, 帳を出す, 今を置く, 今を下げる, 今を出す, 変わった物, 最新を取る, 入れる物を見る, 足した字を見る, 自作を見る, 押す, 組み立てを見る } = require('./honegumi-no-buhin/出す芯.js')({
  根, 決め: 'yado', 係: { 箱: 'セツナ', 手元: '話す係' }, メール: 'kakari@honegumi.invalid', わけ: 'この置き場は公開', 版の形: /^宿 (\d{4}-\d{4}): ?/, 大きい時: '入れるなら --大きい物も', 言葉の主: ['けんじ', 'ケンジ', '本人'], 引用も: () => true,
  係を当てる: (名) => (機械の名.test(名) ? '機械' : 名 === 'Claude' || 名 === 'setsuna' ? 'セツナ' : 'パソコンの係'), のせる前: () => 作る物を元へ('HEAD'),
}, av);
// 手紙の進み（01-01）: 何番まで済んだかの帳は 保管庫のある箱だけにある。無い箱・こけた時は 何もせず通す（出すのは止めない）。中身は この置き場に残さない
function 手紙へ(...a) {
  const 保 = git(['config', '--global', 'yado.hokanko']).出.trim(), f = 保 && path.join(保, '塊', '手紙の進み', '手紙の進み.js'); if (!f || !fs.existsSync(f)) return;
  const r = spawnSync(process.execPath, [f, ...a], { encoding: 'utf8', timeout: 40000, windowsHide: true }), 字 = String(r.status === 0 ? r.stdout : '⚠ 手紙の進みを変えられなかった: ' + (r.stderr || r.error || '時間切れ')).trim(); if (字) 言う('\n' + 字);
}
const 今の版 = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 16).replace(/-|:/g, '').replace('T', '-'); // 1227-0130

// ---------- 骨組みを引いたか ----------
// 12-27 けんじ「自動にしよ！」: 作る・直す前に骨組み（近い技・踏んだ穴・もう宿にある働き）を見るのを、頼む人や係が忘れても抜けないように 道具が見る
// 跡は 骨組みの置き場の「引く --宿」が、この箱の git config --global yado.honegumi に「時|始まり」で残す（置き場には入らない。写しが いくつあっても効く）。前に出したあとの跡だけを、新しい直しの分と見る
const 一日 = 24 * 3600e3, 跡の時 = (k) => { const t = Number(決め読む(k).split('|')[0]) || 0; return Date.now() - t < 一日 ? t : 0; };
function 骨組みの所() { const 決 = git(['config', '--global', '--get', 'honegumi.basho'], { 許す: true }).出; return [決, path.join(根, '..', 'honegumi')].find((p) => p && fs.existsSync(path.join(p, 'dasu.js'))) || ''; }
// 外の係に頼んだか・わけの1語（12-29）。見る物は 骨組みの shin/下仕事.js 1か所。となりに無い箱（クラウド・相手）では何もしない
function 下仕事を() { const 所 = 骨組みの所(), 道 = 所 && path.join(所, 'shin', '下仕事.js'); return 道 && fs.existsSync(道) ? require(道) : null; }
function 骨組みを見る(場, わけ, 文) { // 引いていれば ''。引かない わけがあれば その わけ。どちらも無ければ ここで止まる
  if (わけ) { わけ = 文を見る(わけ, 100, '骨組みを引かない わけ'); 決め書く('yado.honegumi-nashi', Date.now() + '|' + わけ); return わけ; }
  if (場 === '始め') 決め消す('yado.honegumi-nashi');
  if (跡の時('yado.honegumi') > (場 === '始め' ? 跡の時('yado.dashita') : 0)) return '';
  if (場 === '出す' && 跡の時('yado.honegumi-nashi')) return 決め読む('yado.honegumi-nashi').split('|').slice(1).join('|');
  const 所 = 骨組みの所(), 題 = String(文).replace(/["`$\\]/g, '').slice(0, 60);
  止まる('まだ 骨組みを引いていない。' + (場 === '始め' ? '「今ここ」は置いていない。' : '出していない（直しは手元に残っている）。') + '近い技・前に踏んだ穴・もう宿にある働きを、先に見るため:\n'
    + (所 ? '  1. cd ' + 所 + '\n' : '  1. 骨組みの置き場 honegumi（非公開）へ行く。Duet の係: 置き場をつないで、宿の写しの となりに clone。パソコンの係: 場所は git config --global --get honegumi.basho\n')
    + '  2. node dasu.js 引く --宿 --始まり 直したい "' + 題 + '"   （機能を足す時は --始まり 機能が欲しい）\n'
    + '  3. ここへ戻って、同じ命令を もう1回（引いたのに また止まる時は、骨組みの道具が古かった。もう1回引くと新しくなっている）\n'
    + '引けない所・急ぎの時は、わけを書けば進める: --骨組み無し "わけ"', 4);
}

// ---------- 版と帳面 ----------
const 頁の道 = path.join(宿, 'index.html'), 版の道 = path.join(宿, '版.json'), 帳面の道 = path.join(宿, '帳面.js'), 版の形 = /(var この版 = ')([^']+)(')/;
const 元の字 = (名札, 道) => { const r = git(['show', 名札 + ':' + 道], { 許す: true }); return r.可 ? r.出 + '\n' : null; };
let 並べた = null; // この回に --並べる・--実機 で書いた分（やり直す時・止まる時に戻す）
function 作る物を元へ(元) { if (並べた) { 並べた.戻す(); 並べた = null; } // 版と帳面の版は、元（HEAD）の値に戻しておく。相手の直しと合わせる時に、ここでぶつからないように
  const 元頁 = 元の字(元, 'chat-koe/index.html'), 元帳 = 元の字(元, 'chat-koe/帳面.js'), 元版 = 元の字(元, 'chat-koe/版.json');
  if (元版 != null && fs.existsSync(版の道)) { const 今 = fs.readFileSync(版の道, 'utf8'); if (今.trim() !== 元版.trim()) fs.writeFileSync(版の道, git(['show', 元 + ':chat-koe/版.json'], { 生: true }).出); }
  if (元頁 && fs.existsSync(頁の道)) { const m = 版の形.exec(元頁), 今 = fs.readFileSync(頁の道, 'utf8'); if (m && 版の形.test(今)) { const 新 = 今.replace(版の形, (_, a, b, c) => a + m[2] + c); if (新 !== 今) fs.writeFileSync(頁の道, 新); } }
  if (元帳 && fs.existsSync(帳面の道)) { const 表 = {}; for (const m of 元帳.matchAll(/'([^':]+): (v\d+)'/g)) 表[m[1]] = m[2]; const 今 = fs.readFileSync(帳面の道, 'utf8'), 新 = 今.replace(/'([^':]+): (v\d+)'/g, (全, n) => 表[n] ? "'" + n + ': ' + 表[n] + "'" : 全); if (新 !== 今) fs.writeFileSync(帳面の道, 新); }
}
function 帳面を合わせる() { // 帳面.js の版を、塊が自分で名のっている版に合わせる（dasu-mae.js と同じ見方）
  if (!fs.existsSync(帳面の道) || !fs.existsSync(頁の道)) return [];
  const 読 = JSON.parse((/var 読む = (\[[^\]]*\])/.exec(fs.readFileSync(頁の道, 'utf8')) || [0, '[]'])[1]), 本 = {};
  for (const f of 読) { const p = path.join(宿, f); if (fs.existsSync(p)) for (const m of fs.readFileSync(p, 'utf8').matchAll(/塊を登録\(\s*\{\s*名前: *['"]([^'"]+)['"],\s*版: *['"](v\d+)['"]/g)) 本[m[1]] = m[2]; }
  const 今 = fs.readFileSync(帳面の道, 'utf8'), 変 = [], 新 = 今.replace(/'([^':]+): (v\d+)'/g, (全, n, v) => { if (本[n] && 本[n] !== v) { 変.push(n + ' ' + v + '→' + 本[n]); return "'" + n + ': ' + 本[n] + "'"; } return 全; });
  if (新 !== 今) fs.writeFileSync(帳面の道, 新);
  return 変;
}
function 版を打つ() {
  const 頁 = fs.readFileSync(頁の道, 'utf8'), 前 = (版の形.exec(頁) || [])[2]; if (!前) 止まる('index.html に この版 の行が無い');
  let 版 = 今の版(); for (let i = 0; 版 === 前 && i < 70; i++) { 寝る(1); 版 = 今の版(); } // 同じ分に2回出る時は 次の分まで待つ（版が同じだと 端末が読み直さない）
  fs.writeFileSync(頁の道, 頁.replace(版の形, (_, a, b, c) => a + 版 + c)); fs.writeFileSync(版の道, JSON.stringify({ 版 }));
  return 版;
}
const 見える道 = (f) => /^chat-koe\//.test(f) && !/^chat-koe\/(試し|見まわり)\//.test(f) && !/\.md$/.test(f) && f !== 'chat-koe/版.json';

// ---------- 確かめ ----------
const 鍵 = require('./honegumi-no-buhin/鍵らしい字.js'); // 鍵の形は 骨組みの部品1つだけが知っている（ここに形を書き足さない）
function 混ざり物() { // 公開の置き場に入れてはいけない物（種類・大きさ・鍵・メールの住所・本人の言葉の引用）
  return [...new Set(入れる物を見る(旗の大きい).concat(足した字を見る(鍵)))].filter((s) => !/^chat-koe\/前\//.test(s)); // 見るのは 足した行だけ。形は 骨組みの部品（出す芯・鍵らしい字）が知っている
}
// 骨組みから写した部品・道具と、試しと、前の宿の写しは 見ない（12-28。引いたのに棚の部品を見ないまま 同じ物を作っていた所があった）
const 部品か試し = (道) => /(^|\/)試し\/|試し\.js$|^honegumi-no-buhin\/|^honkan\/|^chat-koe\/前\//.test(道) || Object.values((() => { try { return JSON.parse(fs.readFileSync(path.join(宿, '部品表.json'), 'utf8')).部品; } catch (e) { return {}; } })()).some((x) => x.先 === 道);
function 走らせる(名, 引, 尾の数) {
  const r = spawnSync(process.execPath, 引, { cwd: 根, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const 尾 = (String(r.stdout || '') + String(r.stderr || '')).trim().split('\n').slice(-(尾の数 || 12)).join('\n');
  if (r.status !== 0) { console.error(尾); return false; }
  言う('  ○ ' + 名 + ': ' + 尾.split('\n').pop()); 尾.split('\n').filter((s) => /^(?:⚠|🧩|・)/.test(s)).forEach((s) => 言う('    ' + s)); return true;
}
// 出す前に「宿が開くか」を この箱で見る（12-27）。見た版には commit に「開くか: 見た」と付き、GitHub の見張り（miharu.yml）は もう1回は見ない（非公開にすると GitHub の自動の作業は 月2,000分まで。前は出すたびに1分使っていた）
//   → '見た' / '開かない' / わけ（見られなかった。GitHub の見張りが 今までどおり見る）
const 開くかに効く = (道) => (/^chat-koe\//.test(道) && !/^chat-koe\/(見まわり|声|曲)\//.test(道) && !/\.md$/.test(道)) || /^yado-[^/]*\.js$/.test(道) || 道 === 'wrangler.jsonc'; // miharu.yml の paths と同じ
function ブラウザの所() {
  const 有 = (p) => { try { return !!p && fs.statSync(p).isFile(); } catch (e) { return false; } }, 窓 = ['ProgramFiles', 'ProgramFiles(x86)', 'LOCALAPPDATA'].map((k) => process.env[k]).filter(Boolean);
  return [process.env.CHROMIUM, '/tmp/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].concat(窓.map((d) => path.join(d, 'Google', 'Chrome', 'Application', 'chrome.exe')), 窓.map((d) => path.join(d, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))).find(有) || '';
}
function 開くかを見る() {
  const 覧 = ブラウザの所(), 部 = [process.env.NODE_PATH, '/opt/node22/lib/node_modules'].filter(Boolean).join(path.delimiter); if (!覧) return 'この箱にブラウザが無い';
  for (let i = 0; i < 2; i++) {
    const r = spawnSync(process.execPath, [path.join('chat-koe', '試し', '開くかの試し.js')], { cwd: 根, encoding: 'utf8', timeout: 180e3, maxBuffer: 64 * 1024 * 1024, env: Object.assign({}, process.env, { NODE_PATH: 部, CHROMIUM: 覧 }) }), 字 = String(r.stdout || '');
    if (r.status === 0 || r.status === 3) { 言う('  ○ 宿が開くか: ' + 字.trim().split('\n').pop()); return '見た'; }
    if (r.status !== 1) return 'ブラウザの試しが この箱では動かない'; if (i === 1) console.error(字.split('\n').filter((l) => /^❌/.test(l)).join('\n'));
  }
  return '開かない';
}
// 画面の決め方（12-28）: 宿の画面を スマホの幅で全部計る。初めての画面が外れた・前からの画面が前より悪くなった → '外れ'
const 画面に効く = (道) => /^chat-koe\/(塊\/.*\.(js|css)|骨組み\.css|飾り\.css|土台\.js|index\.html)$/.test(道);
function 画面を計る() {
  const r = spawnSync(process.execPath, [path.join('chat-koe', '試し', '画面を計る.js')], { cwd: 根, encoding: 'utf8', timeout: 180e3, maxBuffer: 64 * 1024 * 1024, env: Object.assign({}, process.env, { NODE_PATH: [process.env.NODE_PATH, '/opt/node22/lib/node_modules'].filter(Boolean).join(path.delimiter), CHROMIUM: ブラウザの所() }) }), 字 = String(r.stdout || '').trim().split('\n');
  if (r.status === 0) { 言う('  ○ ' + 字.pop()); return '見た'; } if (r.status === 1) { console.error(字.join('\n')); return '外れ'; } return 'この箱では動かない: ' + (字.pop() || '').slice(0, 120);
}
const 決 = require('./mimawari/決め.js'), 直しの数 = () => { git(['add', '-A']); const 字 = git(['-c', 'core.quotepath=false', 'diff', '--cached', '--numstat']).出; git(['reset', '-q']); return 字; };
let 旗の大きい = false; const 新と前 = require('./narabe.js');
// ================= 手ごと =================
if (手 === '始め') {
  const 手紙 = 取('--手紙'), 段 = 取('--段'), 頼み = 取('--頼み'), 引かない = 取('--骨組み無し'), 係 = 係の名(), 文 = av.length ? 文を見る(av.join(' '), 120, '何を直すか') : '';
  if (頼み && !/^[\w\-一-龠ぁ-んァ-ヶ]{1,16}$/.test(頼み)) 止まる('頼みの鍵は16字までの短い名（例 D3）');
  const 前 = 決め読む('yado.mita'), r = 最新を取る(), 先 = 札('origin/main');
  言う('✅ 最新を取った' + (r.進んだ ? '（' + r.進んだ + ' つ進んだ）' : '（もう最新）') + ' 宿の版 ' + ((版の形.exec(fs.readFileSync(頁の道, 'utf8')) || [])[2] || '?') + (変わった物().length ? '\n・書きかけがある（そのまま続けてよい。出す時に最新と合わせる）' : ''));
  const 列 = 前 && 札(前) && 前 !== 先 ? 帳を読む(60, 前) : 前 === 先 ? [] : 帳を読む(8);
  言う(前 && 札(前) ? '\n前に見てから出た直し（' + 列.length + '）:' : '\nこのところ出た直し:');
  if (列.length) 帳を出す(列.slice(0, 15)); else 言う('  （無い）');
  if (列.length > 15) 言う('  …ほか ' + (列.length - 15) + ' つ → node dasu.js 進み');
  { const L = 新と前.一覧(); if (L.length) 言う('\nけんじが 新と前を見ている所（同じ塊を直す時は --並べる で上に重ねる。〇が来たら 片づけ <鍵>）:\n' + L.join('\n')); }
  try { const 忘 = 決.今の忘れ(); if (忘.length) 言う('\n決めの帳で 忘れられている物（決めの帳.md）:\n' + 忘.map((x) => '  ' + x.種 + ': ' + x.文).join('\n')); } catch (e) { 言う('⚠ 決めの帳を見られない: ' + e.message); }
  言う('\n今 直している人:'); 今を出す(false);
  決め書く('yado.mita', 先);
  try { const 預 = require('./sagyouba-no-dougu/預かり.js'), 場 = 預.棚の所(true); if (場) { 預.要点を置く(場); const n = 預.待ち(場); if (n) 言う('\n・宿の作業場の預かりが ' + n + 'つ 順番待ち: node sagyouba-no-dougu/預かり.js 一覧'); } } catch (e) { } // 保管庫のある箱だけ。骨組みの要点の紙も ここで新しくなる
  if (文) {
    if (引かない) 骨組みを見る('始め', 引かない, 文); else { 決め消す('yado.honegumi-nashi'); if (跡の時('yado.honegumi') <= 跡の時('yado.dashita')) 言う('\n・40行より小さな直しは 早道: このまま直して 出す。大きくなりそうなら、先に骨組みを引く（言う1行「〇 の段から」も出る）。画面や新しい機能は 決めの帳に 📌 で止め、「作って」で始める'); }
    const 可 = 今を置く({ 係, 文, 頼み, 時: Date.now(), 元: 先.slice(0, 7) });
    if (頼み) 決め書く('yado.tanomi', 頼み); else 決め消す('yado.tanomi');
    言う('\n' + (可 ? '✅ 自分の「今ここ」を置いた: ' : '⚠ 「今ここ」は置けなかった（直しは続けてよい）: ') + 係 + ' ' + 文 + (頼み ? '〔頼み ' + 頼み + '〕' : ''));
    手紙へ('始め', ...(手紙 ? ['--手紙', 手紙] : []), ...(段 ? ['--段', 段] : []));
  } else 言う('\n（何を直すかを書くと、相手に「今ここ」が見える: node dasu.js 始め "〇〇を直す"）');
} else if (手 === '今') { 言う('今 直している人:'); 今を出す(true);
} else if (手 === '片づけ') {
  try { const x = 新と前.片づける(av[0] || '', 決め読む('yado.gomi')); 言う('✅ 片づけた: ' + x.題 + '（「前」の写しはゴミ箱へ移した。宿には 次の 出す で効く）'); } catch (e) { 止まる(e.message); }
} else if (手 === 'やめる') { 言う(今を下げる() ? '✅ 自分の「今ここ」を下げた' : '⚠ 下げられなかった'); 決め消す('yado.tanomi');
} else if (手 === '進み') {
  const 日 = Number(取('--日')) || 0, 数 = Math.min(100, Number(取('--数')) || 40), 誰 = 取('--誰'); 最新を取る(true);
  let 列 = 帳を読む(日 ? 100 : 数); if (日) 列 = 列.filter((r) => Date.now() - r.ms < 日 * 86400e3); if (誰) 列 = 列.filter((r) => r.係 === 誰);
  言う('宿に出た直し（新しい順' + (日 ? '・この ' + 日 + ' 日' : '') + (誰 ? '・' + 誰 : '') + '）:'); if (列.length) 帳を出す(列.slice(0, 数), 160); else 言う('  （無い）');
  言う('\n今 直している人:'); 今を出す(true);
} else if (手 === '出す') {
  const 段 = 取('--段'), 途中 = 旗('--途中'), 知らせ = 取みな('--知らせ').map((s) => 文を見る(s, 300, '知らせ')), 試し = 取('--試し').split(/[,、]/).map((s) => s.trim()).filter(Boolean), 版なし = 旗('--版なし'), 版あり = 旗('--版あり'), 見ない = 旗('--見ない'), 開くか無し = 旗('--開くか無し'), 引かない = 取('--骨組み無し'), 借りない = 取('--借りない'), 決め外 = 取('--決め方外'), 全画面 = 旗('--画面も計る'), 並べる = 取('--並べる'), 実機 = 取みな('--実機'), 同じ = 取('--データ同じ'), 頼み = 取('--頼み') || 決め読む('yado.tanomi'), 係 = 係の名(); 旗の大きい = 旗('--大きい物も');
  知らない旗で止まる();
  const 文 = 文を見る(av.join(' '), 400, '何がどう変わったか');
  for (const n of 試し) if (!['の試し.js', '試し.js'].some((尾) => fs.existsSync(path.join(宿, '試し', n.replace(/:.*$/, '') + 尾)))) 止まる('試しが無い: chat-koe/試し/' + n + 'の試し.js');
  if (並べる && !試し.includes('新と前')) 試し.push('新と前');
  const 早道 = 決.早道か(直しの数()); if (早道) 言う('・小さな直しなので 早道（骨組みも 外の係も 要らない）');
  const 引かないわけ = 早道 && !引かない ? '' : 骨組みを見る('出す', 引かない, 文), 借りないわけ = 借りない ? 文を見る(借りない, 100, '部品を借りない わけ') : '', 決め外わけ = 決め外 ? 文を見る(決め外, 100, '画面の決め方から外す わけ') : '';
  let sha = '', 版 = '', 見える = false;
  for (let 回 = 1; ; 回++) {
    git(['reset', '-q'], { 許す: true }); // 手で add した物も いったん外す（中身はそのまま）
    const r = 最新を取る(); if (r.進んだ) 言う('・相手の直しを ' + r.進んだ + ' つ取りこんだ');
    作る物を元へ('HEAD');
    let 変 = 変わった物(); if (!変.length && !実機.length) 止まる('出す物が無い（何も変わっていない）');
    { const 手 = 決.手の見えた(元の字('HEAD', 決.帳の名), fs.readFileSync(path.join(根, 決.帳の名), 'utf8')); if (手.length) 止まる('決めの帳に 手で足した ✅ がある。出していない。✅ は毎朝の機械だけが付ける（今すぐなら gh workflow run kime.yml）→ 📦 に戻す:\n  ' + 手.join('\n  '), 2); }
    git(['add', '-A']); const 下仕 = !早道 && 回 === 1 && 下仕事を(), 下止 = 下仕 ? 下仕.見る(git(['-c', 'core.quotepath=false', 'diff', '--cached', '--numstat']).出) : ''; if (下止) { git(['reset', '-q']); 止まる(下止, 2); }
    const 先だめ = 混ざり物(), 作り直し = 借りないわけ ? [] : 自作を見る(require('./honegumi-no-buhin/部品のしるし.js'), 部品か試し); git(['reset', '-q']); if (先だめ.length) 止まる('公開の置き場に入れない字や物が まざっている。出していない（直しは手元に残っている）:\n  ' + 先だめ.join('\n  '), 2); // 試しで待たせる前に止める
    if (作り直し.length) 止まる('同じ働きの部品が もう骨組みの棚にある。出していない（直しは手元に残っている）:\n  ' + 作り直し.map((x) => x.道 + ':' + x.番 + ' → 部品「' + x.部品 + '」（' + x.何 + '）').join('\n  ') + '\n  1. 骨組みの置き場で node dasu.js 部品 <名>（使い方）→ まだ宿に無ければ node dasu.js 取りこむ 宿 <名>\n  2. 借りる形に替えて、もう1回 出す\n中身がちがって借りられない時・部品の方を広げるのが大きすぎる時は、わけを書けば進める: --借りない "わけ"', 2);
    if (並べる || 実機.length) { // 最新に合わせたあとに並べる
      const 並 = 新と前.並べて置く({ git, 変わった物, 文を見る, 版: 今の版(), 並べる, 実機, 同じ }); if (並.だめ.length) 止まる('並べられない。出していない（直しは手元に残っている）:\n  ' + 並.だめ.join('\n  ') + '\n共通の物・データの形が変わる直しは、並べずに 今までどおり全部試してから出す', 2);
      並べた = 並; 並.言.forEach((s) => 言う(s)); 変 = 変わった物();
    }
    見える = 版あり || (!版なし && 変.some((v) => 見える道(v.道)));
    const 帳変 = 帳面を合わせる(); if (帳変.length) 言う('・帳面を合わせた: ' + 帳変.join('・'));
    版 = 見える ? 版を打つ() : ''; if (版) 言う('・版 ' + 版);
    言う('確かめ:');
    if (!走らせる('出す前の確かめ', ['dasu-mae.js']) || !走らせる('構文', [path.join('chat-koe', '試し', '構文の試し.js')])) { 作る物を元へ('HEAD'); 止まる('確かめが落ちた。出していない（直しは手元に残っている）', 2); }
    if (試し.length && !走らせる('試し ' + 試し.length + '本', [path.join('chat-koe', '試し', '流す.js'), '--出す'].concat(決め外わけ ? ['--計らない'] : [], 試し), 40)) { 作る物を元へ('HEAD'); 止まる('新しく落ちた試しがある（前からの傷みは数えていない）。出していない（直しは手元に残っている）', 2); } // 2本ずつ・同じ中身で通った物は飛ばす・傷み.json の行は数えない（12-29）
    if (変.some((v) => 開くかに効く(v.道)) && !走らせる('書いた物が消えない', [path.join('chat-koe', '試し', '話の控えの試し.js')])) { 作る物を元へ('HEAD'); 止まる('書いた物が消えるかもしれない。出していない（直しは手元に残っている）', 2); }
    if (!試し.length && 変.some((v) => 開くかに効く(v.道))) 言う('  ・さわった所の試しは 付いていない（あれば --試し 名）');
    const 開 = 開くか無し || !変.some((v) => 開くかに効く(v.道)) ? '' : 開くかを見る();
    if (開 === '開かない') { 作る物を元へ('HEAD'); 止まる('この直しだと 宿が開かない（2回見た）。出していない（直しは手元に残っている）。試しの方がおかしいと分かっている時だけ --開くか無し', 2); }
    if (開 && 開 !== '見た') 言う('  ・宿が開くかは 見ていない（' + 開 + '）。出したあと GitHub の見張りが見る');
    const 計 = 全画面 && !決め外わけ ? 画面を計る() : ''; if (計 === '外れ') { 作る物を元へ('HEAD'); 止まる('画面の決め方から外れた。出していない（直しは手元に残っている）。\n  出しておくボタンは5つまで（残りは「⋯」）・同じ仲間は同じ大きさ・押すボタンを横に流さない → 並べる所は 部品「ボタンの列」（塊/ボタンの列.js）を借りる\n  絵や型を眺めて選ぶ所なら、並べた箱に data-眺める を付ける。どうしても外す時は --決め方外 "わけ"', 2); }
    if (計 && 計 !== '見た') 言う('  ・画面の決め方は 見ていない（' + 計 + '）');
    git(['add', '-A']);
    const だめ = 混ざり物(); if (だめ.length) { git(['reset', '-q']); 作る物を元へ('HEAD'); 止まる('置き場に入れない物が まざっている。出していない:\n  ' + だめ.join('\n  '), 2); }
    const 新 = 変.filter((v) => v.印 === '??').map((v) => v.道); if (新.length) 言う('・新しく入るファイル: ' + 新.slice(0, 12).join('、') + (新.length > 12 ? ' ほか' + (新.length - 12) : ''));
    const 題 = (版 ? '宿 ' + 版 + ': ' : '') + 文 + (!版 && !/版は変わらない/.test(文) ? '（画面の版は変わらない）' : '');
    const 体 = 知らせ.map((s) => '相手へ: ' + s).concat(頼み ? ['頼み: ' + 頼み] : [], 並べる || 実機.length ? ['けんじに回した数: ' + (実機.length + (並べる ? 1 : 0))] : [], 同じ ? ['データの形は同じ: ' + 文を見る(同じ, 100, 'データが同じ わけ')] : [], 開 === '見た' ? ['開くか: 見た'] : [], 引かないわけ ? ['骨組み: 引いていない（' + 引かないわけ + '）'] : [], 借りないわけ ? ['部品: 借りていない（' + 借りないわけ + '）'] : [], 決め外わけ ? ['画面の決め方: 外した（' + 決め外わけ + '）'] : [], ['係: ' + 係]).join('\n') + (process.env.DASU_SHOMEI ? '\n\n' + process.env.DASU_SHOMEI.trim() : '');
    git(['commit', '-q', '-m', 題 + '\n\n' + 体]); sha = 札('HEAD');
    if (押す(回)) break;
  }
  決め書く('yado.dashita', String(Date.now())); { const 下 = 下仕事を(); if (下) { 言う(下.報告の文()); 下.区切る(); } }
  言う('📦 main に入れた（' + sha.slice(0, 7) + '）' + (版 ? ' 宿の版 ' + 版 : ' 画面の版は変わらない'));
  言う('・出すのは1つの頼みに1回。まだ見ていない所は 報告に書く（持ち主に試しを頼まない・アップデートノーツは無し）');
  const 下 = 今を下げる(); 決め消す('yado.tanomi');
  const 結 = 見ない ? '見ていない（--見ない）' : (言う('組み立てを見ている…（Cloudflare。1〜2分）'), 組み立てを見る(sha));
  言う((結 === '通った' ? '📦' : '⚠') + ' 組み立て: ' + 結 + (結 === '通った' ? '。宿に出た' : /落ちた/.test(結) ? '。前の版が出たまま。GitHub の Workers Builds のわけを見て直す' : '。あとで node dasu.js 進み と GitHub の印で確かめる'));
  手紙へ('出す', 結 === '通った' ? '通った' : /落ちた/.test(結) ? '落ちた' : 'ほか', '--版', 版 || sha.slice(0, 7), ...(段 ? ['--段', 段] : []), ...(途中 ? ['--途中'] : []));
  if (!下) 言う('⚠ 「今ここ」を下げられなかった（node dasu.js やめる）');
  言う('・ここまでは 📦。✅ と言えるのは、本物で動いたのを見てから');
  if (頼み) 言う('・頼み ' + 頼み + ' は、この直しで「済み」と帳に出る');
  if (/落ちた/.test(結)) process.exit(2);
} else {
  言う(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 18).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}
