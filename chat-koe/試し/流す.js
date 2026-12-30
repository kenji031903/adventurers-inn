// 流す: 画面の試しを まとめて流し、× だけを出す（通った物は数だけ。長い記録を会話に入れないため。12-28）
//   node 流す.js 名前 名前…   題にその字が入る試し（「動画」で 動画の画面の試し・動画の芯の試し…）
//   node 流す.js 作業場の試し:板 作業場の試し:払   「:」の後は その試しの組（長い試しを 組ごとに分けて流す）
//   node 流す.js --直した      今 直しているファイル（置き場の main との差）の名を 使っている試し
//   さわった所と関わらない試しは3本まで、合わせて8本まで。それより多ければ 1本も走らせずに止まる。持ち主が「全部」と言った時だけ --全部と言われた（名を書かなければ全部）
//   幅（スマホ・小窓・パソコン）は 試しの中で もう回している。2本ずつ流し、落ちた物だけ 1本でもう1回（混んで落ちただけの物を × にしない）
//   node 流す.js --出す 名:組 …  宿の 出す が使う形（名は ちょうど同じ物だけ。画面の決め方も計る）。まったく同じ中身で もう通っている試しは、走らせ直さない（版の番号のちがいは 同じと見る）
//   前から落ちていると分かっている行（傷み.json）は 数えない。新しく落ちた行だけで × にする
//   全部の記録は 最後に出る置き場に残る。終わりの番は 落ちが1つでもあれば 1
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawn, execFileSync, execSync } = require('child_process');
const 全 = fs.readdirSync(__dirname).filter(f => /試し\.js$/.test(f)), 引 = process.argv.slice(2), 直した = 引.includes('--直した'), 出す用 = 引.includes('--出す'), 計る = 出す用 && !引.includes('--計らない'), 傷 = require('./傷み.js'), 名 = 引.filter(a => !a.startsWith('--')), 全部 = 引.includes('--全部と言われた');
let 本 = 名.flatMap(n => { const [題, 組] = n.split(':'); return 全.filter(f => 出す用 ? f === 題 + 'の試し.js' || f === 題 + '試し.js' : f.includes(題)).map(f => 組 ? f + ':' + 組 : f); }); 本 = [...new Set(本)];
if (全部 && !本.length) 本 = 全; else {
  const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: __dirname, encoding: 'utf8' }).split('\n').filter(Boolean);
  const 変 = [...new Set([...git('diff', '--name-only', 'origin/main'), ...git('ls-files', '--others', '--exclude-standard', '--full-name')])], 語 = 変.filter(f => !f.includes('/試し/') && /\.(js|css|html)$/.test(f)).map(f => path.basename(f).replace(/\.\w+$/, '')).filter(n => n !== 'index');
  const さわった = [...new Set([...変.filter(f => f.includes('chat-koe/試し/')).map(f => path.basename(f)).filter(f => 全.includes(f)), ...全.filter(f => { const 字 = fs.readFileSync(path.join(__dirname, f), 'utf8'); return 語.some(n => f.includes(n) || 字.includes(n)); })])]; if (直した) 本 = [...new Set([...本, ...さわった])];
  const 紙 = [...new Set(本.map(f => f.split(':')[0]))], 外 = 紙.filter(f => !さわった.includes(f)).length;
  if (!全部 && (紙.length > 8 || 外 > 3)) { console.log('止めた: ' + 紙.length + '本は多すぎる（さわった所と関わらない物 ' + 外 + '本）。1本も走らせていない。さわった所の試しの名を8本までで挙げる'); process.exit(1); }
}
if (!本.length) { console.log('流す試しが無い。使い方: node 流す.js 名前… ／ --直した'); process.exit(1); }
// playwright は npm の みんなの置き場にある（Windows は NODE_PATH が空のことがある）
const 環 = { ...process.env }; if (!環.NODE_PATH) try { 環.NODE_PATH = execSync('npm root -g', { encoding: 'utf8', windowsHide: true }).trim(); } catch (e) { /* 手元にあるなら要らない */ }
// ブラウザの場所も渡す（無いと 画面の試しの多くが 飛ばしたまま「通った」になる。12-28 に27本見つかった）
if (!環.CHROMIUM) try { const p = require(path.join(環.NODE_PATH || '', 'playwright')).chromium.executablePath(); if (fs.existsSync(p)) 環.CHROMIUM = p; } catch (e) { console.log('⚠ ブラウザが見つからない。画面の試しは飛ばされる'); }
const 記 = fs.mkdtempSync(path.join(os.tmpdir(), 'yado-tameshi-'));
// 同じ中身の印: 置き場ぜんぶの中身（まだ出していない直しも）から、版の番号と 読み物だけを のぞいた物。手元の git の荷には 触らない（写しの荷で数える）
const 帳道 = path.join(os.tmpdir(), 'yado-tameshi-tootta.json'), 根 = path.resolve(__dirname, '..', '..');
const 印 = (() => { try {
  const g = (a, env) => execFileSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: 根, encoding: 'utf8', maxBuffer: 64e6, env: env || process.env, stdio: ['ignore', 'pipe', 'ignore'] });
  const 荷 = path.join(記, 'ni'), env = { ...process.env, GIT_INDEX_FILE: 荷 }; fs.copyFileSync(path.resolve(根, g(['rev-parse', '--git-path', 'index']).trim()), 荷); g(['add', '-A'], env);
  const 列 = g(['ls-files', '-s'], env).split('\n').filter(l => l && !/\.md$|chat-koe\/(?:版\.json|帳面\.js|index\.html)$/.test(l)), 頁 = ['index.html', '帳面.js'].map(n => fs.readFileSync(path.join(__dirname, '..', n), 'utf8').replace(/\b1\d{3}-\d{4}\b/g, '版').replace(/: v\d+'/g, ": 版'"));
  return require('crypto').createHash('sha1').update([...列, ...頁, 環.HABA || '', 環.CHROMIUM || '', process.version].join('\n')).digest('hex');
} catch (e) { return ''; } })();
const 通った帳 = () => { try { return JSON.parse(fs.readFileSync(帳道, 'utf8')); } catch (e) { return {}; } }, 鍵 = f => f + '|' + (計る ? '計' : '');
const 覚える = r => { if (!印 || r.落.length || r.飛) return; const a = 通った帳(); a[鍵(r.f)] = { 印, 通: r.通, 時: Date.now() }; fs.writeFileSync(帳道, JSON.stringify(a)); };
const 走る = f => new Promise(終 => {
  const [紙, 組] = f.split(':'), p = spawn(process.execPath, [...(計る ? ['-r', path.join(__dirname, '画面を計る.js')] : []), path.join(__dirname, 紙), ...(組 ? ['-', 組] : [])], { env: 環, windowsHide: true, cwd: __dirname }); let 出 = '', 切 = false;
  const 時 = setTimeout(() => { 切 = true; p.kill(); }, 20 * 60e3); for (const s of [p.stdout, p.stderr]) s.on('data', d => { 出 += d; });
  p.on('close', c => {
    clearTimeout(時); fs.writeFileSync(path.join(記, f.replace(':', '_') + '.txt'), 出); const 行 = 出.split(/\r?\n/), 分 = 傷.分ける(紙, 出, c), 落 = 分.新.concat(行.filter(l => /^\s*(FAIL|NG)/.test(l)));
    if (組 && !落.length && !行.some(l => /^\s*(○|✓|✅|PASS|OK)/.test(l) && !/全部通った\s*$/.test(l))) 落.push('× 1行も試していない（組「' + 組 + '」が無い？）');
    if (切) 落.push('× 20分で終わらない');
    終({ f, 落, 前: 分.前, 直った: 分.直った, 通: 行.filter(l => /^\s*(○|✓|✅|PASS|OK)/.test(l)).length, 飛: !c && 行.some(l => /(playwright|CHROMIUM).*(無い|ない|見つから)|飛ばす|飛ばした/.test(l)) });
  });
});
(async () => {
  const 始 = Date.now(), 果 = [], 列 = [...本]; await Promise.all([0, 1].map(async () => { while (列.length) { const f = 列.shift(), 済 = 出す用 && 印 && 通った帳()[鍵(f)]; if (済 && 済.印 === 印) { 果.push({ f, 落: [], 前: [], 直った: [], 通: 済.通, 済: true }); continue; } const r = await 走る(f); 覚える(r); 果.push(r); } }));
  for (const r of 果.filter(x => x.落.length)) { Object.assign(r, await 走る(r.f)); 覚える(r); if (!r.落.length) console.log('・1回目は落ちて、1本で流し直したら通った: ' + r.f); }
  const だめ = 果.filter(r => r.落.length);
  for (const r of だめ) { console.log(r.f + '（○' + r.通 + '）'); for (const l of r.落.slice(0, 6)) console.log('  ' + l.trim().slice(0, 220)); if (r.落.length > 6) console.log('  …ほか ' + (r.落.length - 6)); }
  for (const r of 果.filter(r => r.済)) console.log('・同じ中身で もう通っている: ' + r.f);
  for (const r of 果) { if (r.前.length) console.log('・前からの傷み ' + r.前.length + '（数えない）: ' + r.f + ' … ' + r.前.map(x => x.行.slice(0, 40)).join('／').slice(0, 200)); for (const x of r.直った) console.log('⚠ もう直っている。傷み.json から外す: ' + x.試し + '「' + x.行 + '」'); }
  for (const r of 果.filter(r => r.飛)) console.log('⚠ 走っていない: ' + r.f);
  console.log(`${果.length}本 ○${果.reduce((n, r) => n + r.通, 0)} 落ちた試し${だめ.length}本 ${Math.round((Date.now() - 始) / 1000)}秒 記録 ${記}`); process.exit(だめ.length ? 1 : 0);
})();
