// ノーツ（塊・12-23 セツナ。けんじ「愛莉にも同じように試しを入れて貰いたい」）
//   愛莉の直しを、宿の 🚪 裏口 の「📣 ノーツ」に1枚置く。けんじが宿で押した「試し〇」「ちがった」は、⚙【試しの結果】の手紙で愛莉に届く。
//   書くのは 本館の箱/知らせ に新しいファイルを1つだけ。前のファイルは変えない・消さない。AI は呼ばない。
//   入口: node 塊/ノーツ/ノーツ.js <置く 紙 [--空回し] | 見本 | 今 | UserPromptSubmit>
//     置く             … 紙（字のファイル。- なら標準入力）を確かめて置く。だめな所があれば、わけを全部出して、置かない
//     見本             … 紙の書き方
//     今               … 前に置いた分（続き: に使う id）
//     UserPromptSubmit … 頼みが新しく済んだ時だけ、ノーツに置けることを1回だけ1行で知らせる（作業の係には出さない）
'use strict';
const fs = require('fs'), path = require('path');
const 土台 = require(process.env.AIQ4_土台 || path.resolve(__dirname, '../../土台/土台.js'));
const 印の道 = () => path.join(__dirname, '声かけ.json');
const 版の形 = /\d{4}-\d{4}|小窓 ?v\d+(?:\.\d+)*|頼み ?\d{1,4}|hibi-\d+|本館 ?@\d+/g;
const 品たち = ['デザイン帳', 'お絵かき', '設定', '試着室', 'いっしょに書く', '知識の書庫', '円卓の会議', '絵日記', '動画を服にする', '株のシミュレーター'];
const 見本 = `題: （例）絵日記の写真が、順番どおりに並ぶよ
直し: 頼み999｜写真が、とった順に並ぶ｜🔧 道具 → 絵日記
愛莉: 並びかえは宿がするから、入れる順番は気にしなくていいよ
試し: 頼み999｜写真を3枚入れて、とった順に並べば〇｜絵日記`;

// 紙を読んで、{ 文, 題, 続き, 版, 止 } にする
function 読む(紙) {
  const 止 = [], 行 = [], 版 = [], 試 = {}; let 題 = '', 続き = '', 直 = 0, 言 = 0;
  const 字 = (s) => [...s].length;
  for (const 生 of String(紙 || '').replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const l = 生.trim(); if (!l) continue;
    const m = l.match(/^(題|続き|直し|試し|愛莉)\s*[:：]\s*(.+)$/);
    if (!m) { 止.push('読めない行（題・続き・直し・試し・愛莉 のどれかで始める）: ' + l.slice(0, 40)); continue; }
    const 分 = m[2].split(/[｜|]/).map((x) => x.trim());
    if (m[1] === '題') { if (題) 止.push('題は1つだけ'); 題 = m[2]; if (字(題) > 30) 止.push('題は30字まで: 今 ' + 字(題) + '字'); continue; }
    if (m[1] === '続き') { if (!/^\d{8}-\d{6}-[a-z0-9]{4,6}$/.test(m[2])) 止.push('続き の id の形がちがう: ' + m[2]); 続き = m[2]; continue; }
    if (m[1] === '直し') {
      const v = (分[0] || '').match(版の形);
      if (!v) 止.push('直し の頭に番号が要る（頼み179・hibi-5・本館@595・1223-1448 など）: ' + l.slice(0, 40)); else 版.push(...v.map((x) => x.replace(/ /g, '')));
      if (!分[1]) 止.push('直し に、何が変わったかが無い: ' + l.slice(0, 40)); else if (字(分[1]) > 60) 止.push('何が変わったか は60字まで: ' + 分[1].slice(0, 30) + '…');
      if (字(分[2] || '') > 60) 止.push('どこで見られるか は60字まで: ' + 分[2].slice(0, 30) + '…');
      if (言) 止.push('直し は、愛莉: の行より上に書く');
      if (++直 > 8) 止.push('直し は8つまで'); 行.push('直し: ' + [分[0].replace(/ /g, ''), ...分.slice(1, 3)].join('｜')); continue;
    }
    if (m[1] === '愛莉') { 言++; if (字(m[2]) > 60) 止.push('愛莉: は1行60字まで: ' + m[2].slice(0, 30) + '…'); 行.push('愛莉: ' + m[2]); continue; }
    const v = ((分[0] || '').match(版の形) || []).map((x) => x.replace(/ /g, ''));
    if (!言) 止.push('試し は、その話をしている 愛莉: の行のすぐ下に書く: ' + l.slice(0, 40));
    if (!v.length || !v.some((x) => 版.includes(x))) 止.push('試し の頭に、上の 直し と同じ番号を書く: ' + l.slice(0, 40));
    if (!分[1]) 止.push('試し に、どこを押して、どうなれば〇かが無い: ' + l.slice(0, 40)); else if (字(分[1]) > 80) 止.push('試し の文は80字まで: ' + 分[1].slice(0, 30) + '…');
    if (分[2] && !品たち.includes(分[2])) 止.push('「開く」で飛べる名ではない: ' + 分[2] + '（使えるのは ' + 品たち.join('・') + '。無ければ書かない）');
    if (v[0] && (試[v[0]] = (試[v[0]] || 0) + 1) > 3) 止.push('試し は、1つの直しに3つまで');
    行.push('試し: ' + [v[0] || '', 分[1] || '', ...(分[2] ? [分[2]] : [])].join('｜'));
  }
  if (!続き && !題) 止.push('題 が無い'); if (続き && 題) 止.push('続き の時は 題 を書かない');
  if (!直) 止.push('直し が無い'); if (!言) 止.push('愛莉: のひとことが1つは要る（書くのは愛莉の言葉だけ。ほかの子の分は、セツナの番があとで足す）');
  if (言 > 6) 止.push('愛莉: は6行まで');
  const 全 = [題, ...行].join('\n');
  // 宿の画面とよその目に出したくないもの
  for (const [形, わけ] of [[/https?:|www\./i, 'リンク'], [/[A-Za-z]:\\|\/Users\/|マイドライブ/, 'パソコンの中の道'], [/[\w.+-]+@[\w-]+\.[\w.]+/, 'メールの宛先'], [/\d{2,4}-\d{2,4}-\d{4}(?!\d)/, '電話番号のような数'], [/包括|利用者|ケアマネ|居宅|要介護|要支援/, '仕事の話'], [/秘密の部屋|パスワード|暗証|合鍵|トークン|API ?キー/i, '秘密・鍵の話'], [/【|】/, '【 】のかっこ'], [/だれも見て|見られて|読まれて/, 'だれが読むかの話']]) if (形.test(全)) 止.push('入れないもの: ' + わけ + '（' + (全.match(形) || [''])[0] + '）');
  const 文 = ['【アップデートノーツ】', 続き ? '続き: ' + 続き : '題: ' + 題, '係: 愛莉', ...行].join('\n');
  if (文.length > 1800) 止.push('長すぎる: ' + 文.length + '字（1800字まで）');
  return { 文, 題, 続き, 版: [...new Set(版)], 止 };
}
const 前の分 = () => 土台.絞る({ 型: 'ノーツ', 日数: 60, 最大: 200 });
function 置く(紙, 空回し) {
  const r = 読む(紙);
  if (!r.続き) for (const x of 前の分()) { const 同 = (x.版 || []).filter((v) => r.版.includes(v)); if (同.length) { r.止.push(同.join('・') + ' は、もう置いてある（「' + x.本文 + '」）。足す時は、題 のかわりに「続き: ' + (x.元 || x.id) + '」と書く'); break; } }
  if (r.止.length) return { ok: false, 止: r.止 };
  const 箱 = 土台.道('loc-本館の箱', '知らせ');
  if (!fs.existsSync(箱)) return { ok: false, 止: ['置き場が見つからない: 本館の箱/知らせ（Drive の同期が止まっているかも）'] };
  const 今 = Date.now(), id = new Date(今 + 9 * 3600e3).toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + require('crypto').randomBytes(4).toString('hex').slice(0, 4);
  const 中 = JSON.stringify({ 形: '知らせ1', id, だれ: '愛莉', 文: r.文, 時刻ms: 今 }), 先 = path.join(箱, '知らせ_' + id + '.json');
  if (空回し) return { ok: true, 空回し: true, id, 文: r.文 };
  fs.writeFileSync(先, 中, { encoding: 'utf8', flag: 'wx' });
  try { 土台.書く('ノーツ', r.題 || '続き', { id, 元: r.続き || id, 版: r.版, 塊: 'blk-ノーツ' }); } catch (_) { /* 記録できなくても、置いたのは残る */ }
  return { ok: true, id, 文: r.文 };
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
  return '【ノーツ】' + 番.slice(-4).join('・') + ' が済んだ。けんじが宿の画面で見て分かる直しなら、試しを付けて宿の裏口に1枚置ける（書き方は node 塊/ノーツ/ノーツ.js 見本、置くのは node 塊/ノーツ/ノーツ.js 置く 紙）。画面で分からない直しなら、置かない。この知らせのことは、けんじへの返事に書かない。';
}
function 主(av) {
  if (av[0] === 'UserPromptSubmit') { try { let j = {}; try { j = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch (_) { /* 空 */ } const s = 声かけ(j); if (s) process.stdout.write(s + '\n'); } catch (e) { try { 土台.書く('失敗', 'ノーツ: ' + e.message, { 塊: 'blk-ノーツ' }); } catch (_) { /* 会話は止めない */ } } return 0; }
  if (av[0] === '見本') { console.log(見本 + '\n\n・直しは8つまで。頭は 頼みの番号か版。続きを足す時は、題 のかわりに 続き: <id>（今 で見られる）\n・試しは、その話をしている 愛莉: の行のすぐ下。けんじが宿の画面で見て分かるものだけ。1つの直しに3つまで\n・「開く」で飛べる名: ' + 品たち.join('・') + '（合うものが無ければ書かない）\n・本当にしたことだけ。まだ確かめていないことは「まだ見てない」と書く\n・仕事の相手・お金・体・住所・鍵・リンク・パソコンの中の道は書かない'); return 0; }
  if (av[0] === '今') { const L = 前の分().slice(-8); console.log(L.length ? L.map((x) => x.日時 + '  ' + (x.元 || x.id) + '  ' + x.本文 + '（' + (x.版 || []).join('・') + '）').join('\n') : 'まだ1枚も置いていない'); return 0; }
  if (av[0] === '置く' && av[1]) {
    let 紙; try { 紙 = fs.readFileSync(av[1] === '-' ? 0 : av[1], 'utf8'); } catch (e) { console.error('紙が読めない: ' + e.message); return 1; }
    const r = 置く(紙, av.includes('--空回し')); if (!r.ok) { console.error('【置いていない】\n・' + r.止.join('\n・')); return 1; }
    console.log((r.空回し ? '【空回し・置いていない】' : '【置いた】' + r.id + '（次に宿を開いた時から、裏口に出る）') + '\n' + r.文); return 0;
  }
  console.error('使い方: node 塊/ノーツ/ノーツ.js <置く 紙 [--空回し] | 見本 | 今>'); return 1;
}
module.exports = { 読む, 置く, 声かけ, 見本 };
if (require.main === module) process.exitCode = 主(process.argv.slice(2));
