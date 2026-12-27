// 日曜の全体の試し（12-24 セツナ・けんじ「直すとこまでやってほしい」）。使い方: node mimawari/nichiyou.mjs [--出す 先.json] [--だけ 名の一部,名の一部] [--前 前の結果.json] [--並 数] [--組 2/4]（4つに分けた2つめだけ流す）
//   node mimawari/nichiyou.mjs --合わせる <組ごとの結果の置き場> --出す 先.json（分けて流した分を1つにまとめる）
// ・chat-koe/試し/ の「〜の試し.js」を全部流し、落ちた物は あとで1つずつ流し直す。2回とも落ちた物だけを「落ち」とする
// ・ついでに 宿の重さ（部品の合計）と、だれも読んでいない部品も数える。前の週の結果があれば くらべる
// ・本物の宿・鍵・AI・お金には触らない（試しは どれも にせの門）。結果は 作りものの試しの名と ❌ の行だけ＝公開の置き場に置いてよい物だけ
// ・落ちが何件でも終わりは 0（GitHub の「Run failed」のメールを けんじに飛ばさない）。結果を読んで直すのは 番
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const 根 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 宿 = path.join(根, 'chat-koe'), 試 = path.join(宿, '試し');
const 引 = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] || '' : ''; }, 読む = f => fs.readFileSync(f, 'utf8');
const 日本 = t => new Date(t + 9 * 3600e3).toISOString(), 始め = Date.now(), だけ = 引('--だけ').split(',').filter(Boolean), 上限 = 15 * 60e3, 全体の上限 = (+process.env.ZENTAI_FUN || 240) * 60e3;
// 組に分けて流す試し（1つが長いので。組の名は その試しの頭の説明どおり）
process.env.TZ = 'Asia/Tokyo'; // 機械は世界の時刻なので、日本の朝9時までは「今日」が1日ずれて、日にちを見る試しが にせの落ちになっていた（12-27）
const 分ける = { '作業場の試し.js': ['芯', '390前', '330前', '1280前', '390あと', '330あと', '1280あと', '切', '板', '編390', '編1280', '欄', '印', '塊', '案390', '案330', '案1280', '鎖390', '鎖1280', '早', '絵390', '絵330', '絵1280', '漫390', '漫1280', '動'].map(k => ['-', k]), '欄の試し.js': ['パソコン', 'スマホ', '小窓', '小さい小窓'].map(k => ['-', k]), '最低限の試し.js': ['子', '話', '切', '外', '窓', '裏', '束', '左', '約'].map(k => ['-', k]), '文書の試し.js': ['芯', '390', '1280', 'しまう', '切', '声', '息', '相手', 'まぜ', 'はやさ', '頼', '束', '書出', '席', '作る'].map(k => ['-', k]) }; // 文書は組ごと（組で にせのマイクの音が変わる。続けて流すと「相手」が にせの落ちになる）
function 流す(f, 引数) {
  return new Promise(ok => {
    const t = Date.now(), c = spawn(process.execPath, [path.join(試, f), ...引数], { cwd: 根, env: process.env, stdio: ['ignore', 'pipe', 'pipe'], detached: true }); let 字 = '', 切 = false; const 足す = b => { 字 = (字 + b).slice(-200000); };
    c.stdout.on('data', 足す); c.stderr.on('data', 足す); const 針 = setTimeout(() => { 切 = true; try { process.kill(-c.pid, 'SIGKILL'); } catch (e) { } }, 上限);
    c.on('close', 番号 => { clearTimeout(針); try { process.kill(-c.pid, 'SIGKILL'); } catch (e) { } const 行 = 字.split('\n'), だめ = 行.filter(l => /^\s*❌/.test(l)).map(l => l.trim().slice(0, 220));
      ok({ ok: 番号 === 0 && !切, 秒: Math.round((Date.now() - t) / 1000), 通: 行.filter(l => /^\s*✅/.test(l)).length, だめ: だめ.slice(0, 8), わけ: 切 ? '15分で終わらない' : 番号 === 0 ? '' : だめ.length ? '' : '途中で止まった: ' + 行.filter(l => /Error|error/.test(l)).slice(0, 2).join(' / ').slice(0, 300) }); });
  });
}
const 品 = []; for (const f of fs.readdirSync(試).filter(f => /の試し\.js$/.test(f)).sort()) if (!だけ.length || だけ.some(n => f.includes(n))) for (const a of 分ける[f] || [[]]) 品.push([f, a]);
const 組 = /^(\d+)\/(\d+)$/.exec(引('--組')); if (組) { const 残 = 品.filter((_, i) => i % +組[2] === +組[1] - 1); 品.splice(0, 品.length, ...残); }
// 1回目は 並（はじめは機械の芯の半分）で同時に流し、落ちた物だけを あとで1つずつ流し直す（同時に流したための にせの落ちを、落ちに数えない）
const 落ち = [], たまに = [], 秒 = {}, 見ていない = [], あとで = [], 分け = 引('--合わせる'); if (分け) 品.length = 0; const 並 = Math.max(1, +引('--並') || Math.floor((await import('node:os')).cpus().length / 2)); let 通 = 0, 番 = 0, 流した数 = 0, 分たち = [];
const 名の = ([f, a]) => f.replace(/\.js$/, '') + (a[1] ? '/' + a[1] : ''), 時間切れ = () => Date.now() - 始め > 全体の上限;
const 記す = (名, r, 二) => { 秒[名] = r.秒; if (r.ok) 通++; console.log((r.ok ? '✅ ' : 二 ? '❌ ' : '… ') + 名 + ' ' + r.秒 + '秒' + (r.ok ? '' : ' ' + (r.わけ || r.だめ[0] || ''))); };
await Promise.all(Array.from({ length: 並 }, async () => { while (番 < 品.length) { const x = 品[番++], 名 = 名の(x); if (時間切れ()) { 見ていない.push(名); continue; } const r = await 流す(...x); 記す(名, r); if (!r.ok) あとで.push([x, r]); } }));
for (const [x, 前の] of あとで) { const 名 = 名の(x); if (時間切れ()) { 見ていない.push(名); continue; } const r = await 流す(...x); 記す(名, r, true); if (r.ok) たまに.push({ 名, だめ: 前の.だめ.slice(0, 2), わけ: 前の.わけ }); else 落ち.push({ 名, だめ: r.だめ, わけ: r.わけ }); }
流した数 = 品.length - 見ていない.length;
if (分け) { const 枚 = fs.readdirSync(分け, { recursive: true }).map(String).filter(f => f.endsWith('.json')), 組数 = +引('--組数') || 枚.length; for (const f of 枚) { const j = JSON.parse(読む(path.join(分け, f))); 落ち.push(...j.落ち); たまに.push(...j.たまに落ちる); 見ていない.push(...j.見ていない); Object.assign(秒, j.秒); 通 += j.通った; 流した数 += j.流した; 分たち.push(j.かかった分); } if (枚.length < 組数) 見ていない.push('（' + (組数 - 枚.length) + '組 が結果を出さなかった）'); }
// 重さ（開く時に読む部品の合計）と、だれも読んでいない部品
const 頁 = 読む(path.join(宿, 'index.html')), 列 = JSON.parse(/var 読む = (\[[^\]]*\])/.exec(頁)[1]), 大 = f => fs.statSync(path.join(宿, f)).size, 重さ = [...列, '骨組み.css', '飾り.css'].reduce((s, f) => s + 大(f), 0);
const 全文 = [頁, ...列.map(f => 読む(path.join(宿, f)))].join('\n'), 塊々 = fs.readdirSync(path.join(宿, '塊')).filter(f => f.endsWith('.js')), 使っていない = 塊々.filter(f => !列.includes('塊/' + f) && !全文.includes('塊/' + f) && !塊々.some(g => g !== f && 読む(path.join(宿, '塊', g)).includes(f)));
// 門の囲い（Cloudflare Access）が外れていないか: 印を持たずに外から見て、宿の中身が返ってこないこと。鍵も中身も送らない・読まない
const 囲い = await (async () => { try { const r = await fetch('https://yado-k7m3q9.kenji031903.workers.dev/chat-koe/' + encodeURIComponent('版.json'), { redirect: 'manual', signal: AbortSignal.timeout(20000) }); return r.status >= 300 && r.status < 400 || r.status === 401 || r.status === 403 ? '閉まっている' : r.ok ? '開いている' : '分からない（' + r.status + '）'; } catch (e) { return '見られない'; } })();
let 前 = null; try { 前 = JSON.parse(読む(引('--前') || path.join(宿, '見まわり', '日曜.json'))); } catch (e) { }
const 前の落ち = new Set(((前 && 前.落ち) || []).map(x => x.名)), 出 = { 形: '日曜の試し', 日: 日本(始め).slice(0, 10), 時: 始め, かかった分: 分たち.length ? Math.max(...分たち) : Math.round((Date.now() - 始め) / 60e3), 版: JSON.parse(読む(path.join(宿, '版.json'))).版, 元: String(process.env.GITHUB_SHA || '').slice(0, 7), 外から見た門: 囲い, 流した: 流した数, 通った: 通,
  落ち: 落ち.map(x => Object.assign(x, { 前から: 前の落ち.has(x.名) })), たまに落ちる: たまに, 見ていない, 重さKB: Math.round(重さ / 1024), 前の重さKB: 前 ? 前.重さKB : null, 使っていない部品: 使っていない,
  遅くなった: 前 && 前.秒 ? Object.keys(秒).filter(k => 前.秒[k] >= 5 && 秒[k] > 前.秒[k] * 2).map(k => k + ' ' + 前.秒[k] + '→' + 秒[k] + '秒') : [], 秒 };
const 先 = 引('--出す'); if (先) { fs.mkdirSync(path.dirname(path.resolve(先)), { recursive: true }); fs.writeFileSync(先, JSON.stringify(出, null, 1) + '\n'); }
console.log((落ち.length ? '落ち ' + 落ち.length + '件: ' + 落ち.map(x => x.名).join('、') : 'ぜんぶ通った') + ' ／ ' + 出.かかった分 + '分 ／ 重さ ' + 出.重さKB + 'KB ／ 門は ' + 囲い);
