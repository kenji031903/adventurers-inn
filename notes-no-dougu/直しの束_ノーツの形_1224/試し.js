// 試し: node 塊/ノーツ/試し/試し.js [ノーツ.js の道] （12-24 セツナ。一時フォルダの中だけで動かす。本物の箱・帳面には書かない）
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const 元の土台 = process.env.AIQ4_試しの土台 || path.resolve(__dirname, '../../../土台/土台.js');
const 元 = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '../ノーツ.js');
const 箱 = fs.mkdtempSync(path.join(os.tmpdir(), 'aiq4-ノーツ-')), 根 = path.join(箱, 'AIクエスト4'), 塊 = path.join(根, '塊', 'ノーツ'), 知 = path.join(箱, '本館の箱', '知らせ');
for (const d of [path.join(根, '土台'), 塊, 知, path.join(根, '帳面')]) fs.mkdirSync(d, { recursive: true });
fs.copyFileSync(元の土台, path.join(根, '土台', '土台.js')); fs.copyFileSync(元, path.join(塊, 'ノーツ.js')); fs.copyFileSync(path.join(path.dirname(元), 'ノーツの形.js'), path.join(塊, 'ノーツの形.js'));
fs.writeFileSync(path.join(根, '土台', '台帳.json'), JSON.stringify({ 場所: { 'loc-帳面': { 道: '帳面' }, 'loc-本館の箱': { 道: '../本館の箱' } }, 塊: { 'blk-ノーツ': { 場所: '塊/ノーツ', 入口: 'ノーツ.js' } } }));
const 環境 = { ...process.env }; delete 環境.AIQ4_土台; delete 環境.AIQ4_ROOT;
const 呼ぶ = (引, 入) => spawnSync(process.execPath, [path.join(塊, 'ノーツ.js'), ...引], { input: 入 || '', encoding: 'utf8', cwd: 根, env: 環境 });
const 土台 = require(path.join(根, '土台', '土台.js')), N = require(path.join(塊, 'ノーツ.js')), 置いた = () => fs.readdirSync(知).filter((n) => /^知らせ_/.test(n)), 札 = () => fs.readdirSync(知).filter((n) => /^直しの札_/.test(n));
let 落ち = 0; const 見る = (名, ok, 詳) => { console.log((ok ? 'PASS ' : 'FAIL ') + 名 + (ok ? '' : ' … ' + (typeof 詳 === 'string' ? 詳 : JSON.stringify(詳) || '').slice(0, 400))); if (!ok) 落ち++; };
const 紙 = path.join(箱, '紙.txt'), 書いて置く = (文, ...引) => { fs.writeFileSync(紙, 文); return 呼ぶ(['置く', 紙, ...引]); };

let r = 書いて置く(N.見本, '--空回し'); 見る('見本の紙は通る・空回しは何も置かない', r.status === 0 && !fs.readdirSync(知).length, r.stderr);
r = 書いて置く(N.見本); const 一 = 置いた()[0] || '', j = 一 ? JSON.parse(fs.readFileSync(path.join(知, 一), 'utf8')) : {};
見る('置く: 名前・形・id がそろう', r.status === 0 && /^知らせ_\d{8}-\d{6}-[a-z0-9]{4}\.json$/.test(一) && j.形 === '知らせ1' && 一 === '知らせ_' + j.id + '.json' && j.だれ === '愛莉' && Math.abs(j.時刻ms - Date.now()) < 6e4, [一, j, r.stderr]);
const 行 = String(j.文 || '').split('\n'); 見る('置く: 1行目・係・直し・試しは話している行のすぐ下', 行[0] === '【アップデートノーツ】' && /^題: /.test(行[1]) && 行[2].startsWith('機能: ') && 行[3] === '係: 愛莉' && /^直し: 頼み999｜/.test(行[4]) && /^ヒナタ: /.test(行[8]) && /^試し: 頼み999｜/.test(行[9]), 行);
r = 書いて置く(N.見本.replace(/頼み999/g, '頼み1000')); 見る('同じ機能は2枚置かない・続きの書き方を教える', r.status === 1 && 置いた().length === 1 && r.stderr.includes('続き: ' + j.id), r.stderr);
r = 書いて置く(N.見本.replace('題: ', '別物: 並び順でなく大きさの話\n題: ')); 見る('別物: わけ を書けば置ける', r.status === 0 && 置いた().length === 2 && !/別物/.test(r.stdout), r.stderr);
r = 書いて置く(N.見本.replace('絵日記の写真の並び順', 'デザイン帳の一覧').replace(/写真/g, '絵').replace('題: 絵日記の絵が、とった順に並ぶ', '題: デザイン帳に一覧ができた').replace('とった順に並ぶようになった｜絵日記', '一覧で見渡せる｜デザイン帳')); 見る('同じ頼みの番号でも、ちがう機能なら別に置ける', r.status === 0 && 置いた().length === 3, r.stderr);
// ほかの係が書いた分も見る
fs.writeFileSync(path.join(知, '知らせ_' + new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '') + '-000001-zzzz.json'), JSON.stringify({ 形: '知らせ1', id: 'x', 文: '【裏の掲示板】\n題: 裏\nミスト: a\n【アップデートノーツ】\n題: 払える画面\n機能: 払って戻る\n直し: 1224-0311｜右へ払うと1つ前の画面へ戻る\nミスト: a', 時刻ms: Date.now() }));
const よその = '題: 右へ払うと戻る\n機能: 払って戻る\n直し: 頼み5｜右へ払うと1つ前の画面へ戻る\n' + N.見本.split('\n').filter((l) => /^(愛莉|奈央|ミスト|ヒナタ|セツナ)/.test(l)).join('\n');
r = 書いて置く(よその); 見る('ほかの係が書いたノーツとも重ねない（1つの荷の2つ目も）', r.status === 1 && /払える画面/.test(r.stderr) && /続き: x2/.test(r.stderr), r.stderr);
r = 書いて置く('続き: ' + j.id + '\n直し: 頼み999｜縦の写真も、とった順に並ぶ｜絵日記\n愛莉: 縦の写真も、とった順に並ぶようになったよ\n試し: 頼み999｜縦の写真を足して、順番どおりなら〇｜絵日記\nミスト: 縦も横も、分けへだてなくだな'); 見る('続き（追記）は、2人からの掛け合いで置ける', r.status === 0 && 置いた().length === 5, r.stderr);
r = 書いて置く('続き: 20200101-000000-aaaa\n愛莉: a\nミスト: b'); 見る('元の無い続きは断る', r.status === 1 && /14日/.test(r.stderr), r.stderr);
見る('今: 載っている分と id と機能が見える', (() => { const t = 呼ぶ(['今']).stdout; return t.includes(j.id) && t.includes('払える画面') && t.includes('【絵日記の写真の並び順】'); })());
// 話す行が無い紙は、札（宿には出ない）
r = 書いて置く('題: 声が早くなった\n機能: 返事の声の速さ\n直し: 頼み7｜返事の声が早く始まる｜チャット\n試し: 頼み7｜声が1秒以内に始まれば〇'); const 札一 = 札()[0] ? JSON.parse(fs.readFileSync(path.join(知, 札()[0]), 'utf8')) : {};
見る('話す行の無い紙は、書く番への札になる', r.status === 0 && /札で渡した/.test(r.stdout) && 札().length === 1 && 置いた().length === 5 && 札一.形 === '直しの札1' && /直し: 頼み7/.test(札一.文), r.stdout + r.stderr);
const 話 = N.見本.split('\n').slice(3).join('\n'), 頭 = (機) => '題: a\n機能: ' + 機 + '\n直し: 頼み999｜' + 機 + 'を直した\n';
for (const [名, 文, わけ] of [
  ['1人だけ', 頭('ひとりの話') + 話.replace(/^(奈央|ミスト|ヒナタ|セツナ)/gm, '愛莉'), '1人だけ'], ['2人だけ', 頭('ふたりの話') + 話.replace(/^(ミスト|ヒナタ|セツナ)/gm, '奈央'), '3人から'],
  ['見てない の言い方', 頭('見てない話') + 話 + '\n奈央: 本番の画面はまだ見てないです', 'まだ見ていない'], ['試してない の言い方', 頭('試してない話') + 話 + '\nミスト: 試していないがな', 'まだ見ていない'], ['試してね', 頭('試してねの話') + 話 + '\n奈央: 試してね', 'だれが試すか'],
  ['行が少ない', 頭('短い話') + 話.split('\n').slice(0, 4).join('\n'), '6行から'], ['みてみて が無い', 頭('誘わない話') + 話.replace('みてみて！', 'いいね'), '誘う行'], ['機能が無い', '題: a\n直し: 頼み999｜b\n' + 話, '機能 が無い'],
  ['番号の無い直し', 頭('番号なし').replace('頼み999', 'ある日') + 話, '番号が要る'], ['直しの番号とちがう試し', 頭('番号ちがい') + 話.replace('試し: 頼み999', '試し: 頼み2'), '同じ番号'], ['続けて並べた試し', 頭('試しの列') + 話 + '\n試し: 頼み999｜a なら〇\n試し: 頼み999｜b なら〇', '続けて並べない'],
  ['飛べない名', 頭('飛べない名') + 話.replace('〇｜絵日記', '〇｜台所'), '飛べる名'], ['リンク', 頭('リンク') + 話 + '\n奈央: https://example.com', 'リンク'], ['仕事の話', 頭('仕事') + 話 + '\n奈央: 利用者さんの表', '仕事'], ['パソコンの道', 頭('道') + 話 + '\n奈央: C:\\Users\\x です', '道'],
  ['先の無い >>', 頭('先の無い番号') + 話 + '\n奈央: >>40 はい', '先が無い'], ['長い題', 頭('長い題').replace('題: a', '題: ' + 'あ'.repeat(31)) + 話, '30字'], ['からっぽ', '', '題 が無い']]) { r = 書いて置く(文); 見る('置かない: ' + 名, r.status === 1 && r.stderr.includes(わけ) && 置いた().length === 5 && 札().length === 1, r.stderr + r.stdout); }

// 声かけ
const 話す = (文) => 呼ぶ(['UserPromptSubmit'], JSON.stringify({ session_id: 'M1', prompt: 文 })).stdout, 前へ = () => { const p = path.join(塊, '声かけ.json'), x = JSON.parse(fs.readFileSync(p, 'utf8')); x.時 = '2020-01-01 00:00:00'; fs.writeFileSync(p, JSON.stringify(x)); };
土台.書く('頼み', '古い頼み', { 番号: 100, 状態: '完了' }); 見る('声かけ: 初めは、今までの分では黙っている', 話す('おはよう') === '');
土台.書く('頼み', '途中', { 番号: 181, 状態: '進行中' }); 見る('声かけ: 済んでいなければ黙っている', 話す('どう？') === '');
土台.書く('頼み', '新しい', { 番号: 182, 状態: '完了' }); 土台.書く('頼み', '置いた分', { 番号: 999, 状態: '完了' }); 前へ();
見る('声かけ: 作業の係には出さない', 話す('【作業の係】続き。') === ''); const 声 = 話す('どう？'); 見る('声かけ: 済んだ頼みを1行で・もう置いた分は言わない・掛け合いと言う・短い', 声.includes('頼み182') && !声.includes('頼み999') && 声.includes('掛け合い') && 声.trim().split('\n').length === 1 && [...声].length < 280, 声);
見る('声かけ: 同じ分は2回言わない', 話す('それで？') === ''); 見る('お知らせの箱に、知らせと札のほかは置かない', fs.readdirSync(知).every((n) => /^(知らせ|直しの札)_.*\.json$/.test(n)));
try { fs.rmSync(箱, { recursive: true, force: true }); } catch (_) { /* 残ってもよい */ }
console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exitCode = 落ち ? 1 : 0;
