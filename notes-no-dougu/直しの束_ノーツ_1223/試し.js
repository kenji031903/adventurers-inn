// 試し: node 塊/ノーツ/試し/試し.js [ノーツ.js の道] （12-23 セツナ。一時フォルダの中だけで動かす。本物の箱・帳面には書かない）
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const 元の土台 = process.env.AIQ4_試しの土台 || path.resolve(__dirname, '../../../土台/土台.js');
const 元 = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '../ノーツ.js');
const 箱 = fs.mkdtempSync(path.join(os.tmpdir(), 'aiq4-ノーツ-')), 根 = path.join(箱, 'AIクエスト4'), 塊 = path.join(根, '塊', 'ノーツ'), 知 = path.join(箱, '本館の箱', '知らせ');
for (const d of [path.join(根, '土台'), 塊, 知, path.join(根, '帳面')]) fs.mkdirSync(d, { recursive: true });
fs.copyFileSync(元の土台, path.join(根, '土台', '土台.js')); fs.copyFileSync(元, path.join(塊, 'ノーツ.js'));
fs.writeFileSync(path.join(根, '土台', '台帳.json'), JSON.stringify({ 場所: { 'loc-帳面': { 道: '帳面' }, 'loc-本館の箱': { 道: '../本館の箱' } }, 塊: { 'blk-ノーツ': { 場所: '塊/ノーツ', 入口: 'ノーツ.js' } } }));
const 環境 = { ...process.env }; delete 環境.AIQ4_土台; delete 環境.AIQ4_ROOT;
const 呼ぶ = (引, 入) => spawnSync(process.execPath, [path.join(塊, 'ノーツ.js'), ...引], { input: 入 || '', encoding: 'utf8', cwd: 根, env: 環境 });
const 土台 = require(path.join(根, '土台', '土台.js')), N = require(path.join(塊, 'ノーツ.js')), 置いた = () => fs.readdirSync(知);
let 落ち = 0; const 見る = (名, ok, 詳) => { console.log((ok ? 'PASS ' : 'FAIL ') + 名 + (ok ? '' : ' … ' + (typeof 詳 === 'string' ? 詳 : JSON.stringify(詳) || '').slice(0, 400))); if (!ok) 落ち++; };
const 紙 = path.join(箱, '紙.txt'), 書いて置く = (文, ...引) => { fs.writeFileSync(紙, 文); return 呼ぶ(['置く', 紙, ...引]); };

let r = 書いて置く(N.見本, '--空回し'); 見る('見本の紙は通る・空回しは何も置かない', r.status === 0 && !置いた().length, r.stderr);
r = 書いて置く(N.見本); const 一 = 置いた()[0] || '', j = 一 ? JSON.parse(fs.readFileSync(path.join(知, 一), 'utf8')) : {};
見る('置く: 名前・形・id がそろう', r.status === 0 && /^知らせ_\d{8}-\d{6}-[a-z0-9]{4}\.json$/.test(一) && j.形 === '知らせ1' && 一 === '知らせ_' + j.id + '.json' && j.だれ === '愛莉' && Math.abs(j.時刻ms - Date.now()) < 6e4, [一, j, r.stderr]);
const 行 = String(j.文 || '').split('\n'); 見る('置く: 1行目・係・直し・試しは 愛莉の行のすぐ下', 行[0] === '【アップデートノーツ】' && /^題: /.test(行[1]) && 行[2] === '係: 愛莉' && /^直し: 頼み999｜/.test(行[3]) && /^愛莉: /.test(行[4]) && /^試し: 頼み999｜/.test(行[5]), 行);
r = 書いて置く(N.見本); 見る('同じ頼みは2枚置かない・続きの書き方を教える', r.status === 1 && 置いた().length === 1 && r.stderr.includes('続き: ' + j.id), r.stderr);
r = 書いて置く('続き: ' + j.id + '\n直し: 頼み999｜直した本の題が消えないようにした｜本を開く\n愛莉: ごめんね、題だけ消えてた分、直したよ\n試し: 頼み999｜もう1回直して、題が残っていれば〇'); 見る('続き（追記）は置ける', r.status === 0 && 置いた().length === 2, r.stderr);
見る('今: 置いた分と id が見える', 呼ぶ(['今']).stdout.includes(j.id));
for (const [名, 文, わけ] of [
  ['番号の無い直し', '題: a\n直し: よくなった｜b\n愛莉: c', '番号が要る'], ['直しの番号とちがう試し', '題: a\n直し: 頼み1｜b\n愛莉: c\n試し: 頼み2｜d', '同じ番号'],
  ['ひとことより上の試し', '題: a\n直し: 頼み1｜b\n試し: 頼み1｜d\n愛莉: c', 'すぐ下'], ['ひとことが無い', '題: a\n直し: 頼み1｜b', 'ひとこと'], ['ほかの子の言葉', '題: a\n直し: 頼み1｜b\n愛莉: c\nミスト: d', '読めない行'],
  ['飛べない名', '題: a\n直し: 頼み1｜b\n愛莉: c\n試し: 頼み1｜d｜台所', '飛べる名'], ['リンク', '題: a\n直し: 頼み1｜b\n愛莉: https://example.com', 'リンク'], ['仕事の話', '題: 利用者さんの表\n直し: 頼み1｜b\n愛莉: c', '仕事'],
  ['パソコンの道', '題: a\n直し: 頼み1｜b｜C:\\Users\\x\n愛莉: c', '道'], ['長い題', '題: ' + 'あ'.repeat(31) + '\n直し: 頼み1｜b\n愛莉: c', '30字'], ['試し4つ', '題: a\n直し: 頼み1｜b\n愛莉: c' + '\n試し: 頼み1｜d'.repeat(4), '3つまで'], ['からっぽ', '', '題 が無い']]) { r = 書いて置く(文); 見る('置かない: ' + 名, r.status === 1 && r.stderr.includes(わけ) && 置いた().length === 2, r.stderr + r.stdout); }

// 声かけ
const 話す = (文) => 呼ぶ(['UserPromptSubmit'], JSON.stringify({ session_id: 'M1', prompt: 文 })).stdout, 前へ = () => { const p = path.join(塊, '声かけ.json'), x = JSON.parse(fs.readFileSync(p, 'utf8')); x.時 = '2020-01-01 00:00:00'; fs.writeFileSync(p, JSON.stringify(x)); };
土台.書く('頼み', '古い頼み', { 番号: 100, 状態: '完了' }); 見る('声かけ: 初めは、今までの分では黙っている', 話す('おはよう') === '');
土台.書く('頼み', '途中', { 番号: 181, 状態: '進行中' }); 見る('声かけ: 済んでいなければ黙っている', 話す('どう？') === '');
土台.書く('頼み', '新しい', { 番号: 182, 状態: '完了' }); 土台.書く('頼み', '置いた分', { 番号: 999, 状態: '完了' }); 前へ();
見る('声かけ: 作業の係には出さない', 話す('【作業の係】続き。') === ''); const 声 = 話す('どう？'); 見る('声かけ: 済んだ頼みを1行で・もう置いた分は言わない・短い', 声.includes('頼み182') && !声.includes('頼み999') && 声.trim().split('\n').length === 1 && [...声].length < 260, 声);
見る('声かけ: 同じ分は2回言わない', 話す('それで？') === ''); 見る('本館の箱のほかに何も置かない', 置いた().length === 2 && 置いた().every((n) => /^知らせ_.*\.json$/.test(n)));
try { fs.rmSync(箱, { recursive: true, force: true }); } catch (_) { /* 残ってもよい */ }
console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exitCode = 落ち ? 1 : 0;
