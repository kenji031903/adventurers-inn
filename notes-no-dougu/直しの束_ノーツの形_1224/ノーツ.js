// ノーツ（塊・12-23 セツナ。版2 12-24: けんじ「〇〇になったからみてみて！みたいな方がいいし…掛け合いで作ってほしいな」「新機能や直し1つに対し、ノーツもひとつ！同じようなのは追記！」）
//   話す係の直しを、宿の 🚪 裏口 の「📣 ノーツ」に載せる。けんじが宿で押した「試し〇」「ちがった」は、⚙【試しの結果】の手紙で話す係に届く。
//   形の決まりは ノーツの形.js の1か所。だめな所があれば、わけを全部出して、何も置かない。前のファイルは変えない・消さない。AI は呼ばない。
//   入口: node 塊/ノーツ/ノーツ.js <置く 紙 [--空回し] | 見本 | 今 | UserPromptSubmit>
//     置く … 掛け合いのある紙 → 本館の箱/知らせ に 知らせ_<id>.json（次に宿を開いた時から出る）
//            話す行が1つも無い紙 → 同じ所に 直しの札_<id>.json（宿には出ない。書く番が、昼か夜に掛け合いを書いて出す）
//     見本 … 紙の見本と書き方
//     今   … 前に載っている分（続き: に使う id）。ほかの係が書いた分も出る
//     UserPromptSubmit … 頼みが新しく済んだ時だけ、ノーツに置けることを1回だけ1行で知らせる（作業の係には出さない）
'use strict';
const fs = require('fs'), path = require('path');
const 土台 = require(process.env.AIQ4_土台 || path.resolve(__dirname, '../../土台/土台.js'));
const 形 = require('./ノーツの形.js'), { 見本, 書き方, 品たち } = 形;
const 印の道 = () => path.join(__dirname, '声かけ.json'), 覚えの道 = () => path.join(__dirname, '前のノーツ.json');
const 箱の道 = () => 土台.道('loc-本館の箱', '知らせ');

// 宿に載っているノーツ（ほかの係が書いた分も）を、お知らせの箱から読む。14日分。前に読んだ荷は 前のノーツ.json に覚えて、新しい分だけ読む
function 前のノーツ() {
  const 箱 = 箱の道(); let 覚 = {}; try { 覚 = JSON.parse(fs.readFileSync(覚えの道(), 'utf8')) || {}; } catch (_) { /* 初めて */ }
  const 端 = new Date(Date.now() + 9 * 3600e3 - 14 * 864e5).toISOString().slice(0, 10).replace(/-/g, ''), 新 = {}; let 変 = false;
  let 名々 = []; try { 名々 = fs.readdirSync(箱).filter((n) => /^知らせ_\d{8}-\d{6}-[a-z0-9]{4,6}\.json$/.test(n) && n.slice(4, 12) >= 端); } catch (_) { return []; }
  for (const n of 名々) {
    if (n in 覚) { 新[n] = 覚[n]; continue; } 変 = true;
    try { const j = JSON.parse(fs.readFileSync(path.join(箱, n), 'utf8').replace(/^\uFEFF/, '')); 新[n] = /【アップデートノーツ】/.test(j.文 || '') ? { id: j.id, 文: j.文, 時刻ms: j.時刻ms } : 0; } catch (_) { /* 書きかけ・読めない分は、次にまた見る */ }
  }
  if (変 || Object.keys(覚).length !== Object.keys(新).length) try { 土台.置きかえる(覚えの道(), JSON.stringify(新)); } catch (_) { /* 覚えられなくても、次にまた読むだけ */ }
  return 形.前を拾う(Object.values(新).filter(Boolean));
}
const 読む = (紙, o) => 形.読む(紙, o || {});
const 前の分 = () => 土台.絞る({ 型: 'ノーツ', 日数: 60, 最大: 200 });
function 置く(紙, 空回し) {
  const 箱 = 箱の道();
  if (!fs.existsSync(箱)) return { ok: false, 止: ['置き場が見つからない: 本館の箱/知らせ（Drive の同期が止まっているかも）'] };
  const 前 = 前のノーツ(), r = 読む(紙, { 前 });
  if (r.続き && !前.some((x) => x.id === r.続き)) r.止.push('続き の元のノーツが、この14日の分に無い: ' + r.続き + '（今 で見られる。無ければ 題 と 機能 で新しく書く）');
  if (r.止.length) return { ok: false, 止: r.止 };
  const 今 = Date.now(), id = new Date(今 + 9 * 3600e3).toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + require('crypto').randomBytes(4).toString('hex').slice(0, 4);
  const 名 = (r.札 ? '直しの札_' : '知らせ_') + id + '.json', 中 = r.札 ? { 形: '直しの札1', id, 文: r.文, 似た前のノーツ: r.似た ? r.似た.id + '「' + r.似た.題 + '」' : '', 時刻ms: 今 } : { 形: '知らせ1', id, だれ: '愛莉', 文: r.文, 時刻ms: 今 };
  if (空回し) return { ok: true, 空回し: true, 札: r.札, 名, id, 文: r.文 };
  fs.writeFileSync(path.join(箱, 名), JSON.stringify(中), { encoding: 'utf8', flag: 'wx' });
  try { 土台.書く('ノーツ', (r.札 ? '札: ' : '') + (r.題 || '続き'), { id, 元: r.続き || id, 版: r.版, 塊: 'blk-ノーツ' }); } catch (_) { /* 記録できなくても、置いたのは残る */ }
  return { ok: true, 札: r.札, 名, id, 文: r.文 };
}
// 前に声をかけた時より後に済んだ頼みだけ。初めの1回は、今までの分では声をかけない
function 声かけ(j) {
  if (/^\s*【作業の係】/.test(String(j.prompt || ''))) return '';
  let 前 = ''; try { 前 = JSON.parse(fs.readFileSync(印の道(), 'utf8')).時 || ''; } catch (_) { /* 初めて */ }
  const 済 = 土台.絞る({ 型: '頼み', 日数: 3, 最大: 20000, 条件: (x) => x.状態 === '完了' }), 終 = 済.length ? 済[済.length - 1].日時 : '';
  if (!前) { 土台.置きかえる(印の道(), JSON.stringify({ 時: 終 || 土台.日時() })); return ''; }
  const 新 = 済.filter((x) => x.日時 > 前); if (!新.length) return '';
  土台.置きかえる(印の道(), JSON.stringify({ 時: 終 }));
  const 置いた = new Set(前の分().flatMap((x) => x.版 || [])), 番 = [...new Set(新.map((x) => '頼み' + x.番号))].filter((v) => !置いた.has(v)); if (!番.length) return '';
  return '【ノーツ】' + 番.slice(-4).join('・') + ' が済んだ。けんじが宿の画面で見て分かる直しなら、機能1つにノーツ1つ、掛け合いで宿の裏口に載せる（書き方は node 塊/ノーツ/ノーツ.js 見本、置くのは node 塊/ノーツ/ノーツ.js 置く 紙）。画面で分からない直しなら、載せない。この知らせのことは、けんじへの返事に書かない。';
}
function 主(av) {
  if (av[0] === 'UserPromptSubmit') { try { let j = {}; try { j = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch (_) { /* 空 */ } const s = 声かけ(j); if (s) process.stdout.write(s + '\n'); } catch (e) { try { 土台.書く('失敗', 'ノーツ: ' + e.message, { 塊: 'blk-ノーツ' }); } catch (_) { /* 会話は止めない */ } } return 0; }
  if (av[0] === '見本') { console.log(見本 + '\n\n' + 書き方 + '\n・「開く」で飛べる名: ' + 品たち.join('・') + '（合うものが無ければ書かない）'); return 0; }
  if (av[0] === '今') { const L = 前のノーツ().slice(-40); console.log(L.length ? L.map((x) => x.id + '  ' + x.題 + (x.機能 ? '【' + x.機能 + '】' : '') + '（' + [...new Set(x.版)].slice(-4).join('・') + '）').join('\n') : 'まだ1枚も載っていない'); return 0; }
  if (av[0] === '置く' && av[1]) {
    let 紙; try { 紙 = fs.readFileSync(av[1] === '-' ? 0 : av[1], 'utf8'); } catch (e) { console.error('紙が読めない: ' + e.message); return 1; }
    const r = 置く(紙, av.includes('--空回し')); if (!r.ok) { console.error('【置いていない】\n・' + r.止.join('\n・')); return 1; }
    console.log((r.空回し ? '【空回し・置いていない】' : r.札 ? '【札で渡した】' + r.id + '（掛け合いは、書く番が昼か夜に書いて宿に出る）' : '【置いた】' + r.id + '（次に宿を開いた時から、裏口に出る）') + '\n' + r.文); return 0;
  }
  console.error('使い方: node 塊/ノーツ/ノーツ.js <置く 紙 [--空回し] | 見本 | 今>'); return 1;
}
module.exports = { 読む, 置く, 声かけ, 前のノーツ, 見本, 書き方, 品たち };
if (require.main === module) process.exitCode = 主(process.argv.slice(2));
