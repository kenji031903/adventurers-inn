// 流す: 画面の試しを まとめて流し、× だけを出す（通った物は数だけ。長い記録を会話に入れないため。12-28）
//   node 流す.js 名前 名前…   題にその字が入る試し（「動画」で 動画の画面の試し・動画の芯の試し…）
//   node 流す.js 作業場の試し:板 作業場の試し:払   「:」の後は その試しの組（長い試しを 組ごとに分けて流す）
//   node 流す.js --直した      今 直しているファイル（置き場の main との差）の名を 使っている試し
//   幅（スマホ・小窓・パソコン）は 試しの中で もう回している。3本ずつ流し、落ちた物だけ 1本でもう1回（混んで落ちただけの物を × にしない）
//   全部の記録は 最後に出る置き場に残る。終わりの番は 落ちが1つでもあれば 1
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawn, execFileSync, execSync } = require('child_process');
const 全 = fs.readdirSync(__dirname).filter(f => /試し\.js$/.test(f)), 引 = process.argv.slice(2), 直した = 引.includes('--直した'), 名 = 引.filter(a => !a.startsWith('--'));
let 本 = 名.flatMap(n => { const [題, 組] = n.split(':'); return 全.filter(f => f.includes(題)).map(f => 組 ? f + ':' + 組 : f); }); 本 = [...new Set(本)];
if (直した) {
  const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: __dirname, encoding: 'utf8' }).split('\n').filter(Boolean);
  const 変 = [...new Set([...git('diff', '--name-only', 'origin/main'), ...git('ls-files', '--others', '--exclude-standard', '--full-name')])], 語 = 変.filter(f => !f.includes('/試し/') && /\.(js|css|html)$/.test(f)).map(f => path.basename(f).replace(/\.\w+$/, '')).filter(n => n !== 'index');
  本 = [...new Set([...本, ...変.filter(f => f.includes('chat-koe/試し/')).map(f => path.basename(f)).filter(f => 全.includes(f)), ...全.filter(f => { const 字 = fs.readFileSync(path.join(__dirname, f), 'utf8'); return 語.some(n => f.includes(n) || 字.includes(n)); })])];
}
if (!本.length) { console.log('流す試しが無い。使い方: node 流す.js 名前… ／ --直した'); process.exit(1); }
// playwright は npm の みんなの置き場にある（Windows は NODE_PATH が空のことがある）
const 環 = { ...process.env }; if (!環.NODE_PATH) try { 環.NODE_PATH = execSync('npm root -g', { encoding: 'utf8', windowsHide: true }).trim(); } catch (e) { /* 手元にあるなら要らない */ }
// ブラウザの場所も渡す（無いと 画面の試しの多くが 飛ばしたまま「通った」になる。12-28 に27本見つかった）
if (!環.CHROMIUM) try { const p = require(path.join(環.NODE_PATH || '', 'playwright')).chromium.executablePath(); if (fs.existsSync(p)) 環.CHROMIUM = p; } catch (e) { console.log('⚠ ブラウザが見つからない。画面の試しは飛ばされる'); }
const 記 = fs.mkdtempSync(path.join(os.tmpdir(), 'yado-tameshi-'));
const 走る = f => new Promise(終 => {
  const [紙, 組] = f.split(':'), p = spawn(process.execPath, [path.join(__dirname, 紙), ...(組 ? ['-', 組] : [])], { env: 環, windowsHide: true, cwd: __dirname }); let 出 = '', 切 = false;
  const 時 = setTimeout(() => { 切 = true; p.kill(); }, 240e3); for (const s of [p.stdout, p.stderr]) s.on('data', d => { 出 += d; });
  p.on('close', c => {
    clearTimeout(時); fs.writeFileSync(path.join(記, f.replace(':', '_') + '.txt'), 出); const 行 = 出.split(/\r?\n/), 落 = 行.filter(l => /^\s*(×|✗|❌|FAIL|NG)/.test(l) && !/^\s*❌\s*0/.test(l));
    if (切) 落.push('× 4分で終わらない'); else if (c && !落.length) 落.push('× 途中で止まった: ' + (行.find(l => /Error/.test(l)) || 行.filter(Boolean).pop() || '字なし'));
    終({ f, 落, 通: 行.filter(l => /^\s*(○|✓|✅|PASS|OK)/.test(l)).length, 飛: !c && 行.some(l => /(playwright|CHROMIUM).*(無い|ない|見つから)|飛ばす|飛ばした/.test(l)) });
  });
});
(async () => {
  const 始 = Date.now(), 果 = [], 列 = [...本]; await Promise.all([0, 1, 2].map(async () => { while (列.length) 果.push(await 走る(列.shift())); }));
  for (const r of 果.filter(x => x.落.length)) Object.assign(r, await 走る(r.f));
  const だめ = 果.filter(r => r.落.length);
  for (const r of だめ) { console.log(r.f + '（○' + r.通 + '）'); for (const l of r.落.slice(0, 6)) console.log('  ' + l.trim().slice(0, 220)); if (r.落.length > 6) console.log('  …ほか ' + (r.落.length - 6)); }
  for (const r of 果.filter(r => r.飛)) console.log('⚠ 走っていない: ' + r.f);
  console.log(`${果.length}本 ○${果.reduce((n, r) => n + r.通, 0)} 落ちた試し${だめ.length}本 ${Math.round((Date.now() - 始) / 1000)}秒 記録 ${記}`); process.exit(だめ.length ? 1 : 0);
})();
