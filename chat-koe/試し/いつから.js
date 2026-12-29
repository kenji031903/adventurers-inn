// いつから: 落ちている試しの1行が、どの直しから落ちるようになったかを、前の版を機械に走らせて絞る（12-29）。コードを読むのは 見つかった直しだけでよい
//   node いつから.js 名:組 "落ちる行の題の一部" [古い版（通っていた頃）] [新しい版（いま落ちる）]
//   古い版が無ければ 60個前の直しから。半分ずつ見るので 60個でも6〜7回。試しは いつも今の形（古い版にも 今の試しを当てる）
//   版は 別の置き場（パソコンの一時の場所の yado-itsukara）に出して走らせる。手元の直しには 触らない
//   行が出てこない版（試しが途中で止まった・その頃はまだ無い働き）は「分からない」として となりの版を見る
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync, execSync, spawnSync } = require('child_process');
const 根 = path.resolve(__dirname, '..', '..'), 写 = path.join(os.tmpdir(), 'yado-itsukara'), git = (...a) => execFileSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: 根, encoding: 'utf8', maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
// 半分ずつ見る。見る(版) → true 落ちる / false 通る / null 分からない。両はしは 先に確かめる。返り: {前: 通った最後, 後: 落ちた最初, 間: 分からなかった版}
function 絞る(列, 見る) {
  let 左 = 0, 右 = 列.length - 1; if (見る(列[右]) !== true) return { わけ: '新しい方で 落ちていない（または 行が出てこない）' }; if (見る(列[左]) !== false) return { わけ: '古い方で もう落ちている（または 行が出てこない）。もっと前の版から' };
  const 不明 = new Set();
  while (true) {
    const 候 = []; for (let i = 左 + 1; i < 右; i++) if (!不明.has(i)) 候.push(i); if (!候.length) break;
    const 中 = (左 + 右) / 2, i = 候.sort((a, b) => Math.abs(a - 中) - Math.abs(b - 中))[0], v = 見る(列[i]);
    if (v === null) 不明.add(i); else if (v) 右 = i; else 左 = i;
  }
  return { 前: 列[左], 後: 列[右], 間: 列.slice(左 + 1, 右) };
}
module.exports = { 絞る };
if (require.main === module) {
  const [的, 行, 古い, 新しい] = process.argv.slice(2); if (!的 || !行) { console.log('使い方: node いつから.js 名:組 "落ちる行の題の一部" [古い版] [新しい版]'); process.exit(1); }
  const [名, 組] = 的.split(':'), 紙 = [名 + 'の試し.js', 名 + '試し.js'].find(f => fs.existsSync(path.join(__dirname, f))) || 名 + 'の試し.js'; if (!fs.existsSync(path.join(__dirname, 紙))) { console.log('試しが無い: ' + 紙); process.exit(1); }
  const 新 = git('rev-parse', 新しい || 'HEAD'), 古 = git('rev-parse', 古い || 新 + '~60'), 列 = [古, ...git('rev-list', '--reverse', '--first-parent', 古 + '..' + 新, '--', 'chat-koe').split('\n').filter(Boolean)]; if (列[列.length - 1] !== 新) 列.push(新);
  const 環 = { ...process.env }; if (!環.NODE_PATH) 環.NODE_PATH = execSync('npm root -g', { encoding: 'utf8', windowsHide: true }).trim(); if (!環.CHROMIUM) 環.CHROMIUM = require(path.join(環.NODE_PATH, 'playwright')).chromium.executablePath();
  if (!fs.existsSync(path.join(写, '.git'))) git('worktree', 'add', '--detach', 写, 新);
  const 見る = 版 => {
    execFileSync('git', ['checkout', '--force', '--detach', 版], { cwd: 写, stdio: 'ignore' }); fs.cpSync(__dirname, path.join(写, 'chat-koe', '試し'), { recursive: true, force: true });
    const 始 = Date.now(), r = spawnSync(process.execPath, [path.join('試し', 紙), ...(組 ? ['-', 組] : [])], { cwd: path.join(写, 'chat-koe'), env: 環, encoding: 'utf8', maxBuffer: 64e6, windowsHide: true, timeout: 20 * 60e3 });
    const 出 = String(r.stdout || '').split(/\r?\n/).filter(l => l.includes(行) && /^\s*[✅❌]/u.test(l)), v = 出.length ? 出.some(l => l.includes('❌')) : null;
    console.log((v === null ? '？ 分からない' : v ? '❌ 落ちる' : '✅ 通る') + ' ' + Math.round((Date.now() - 始) / 1000) + '秒 ' + git('log', '-1', '--format=%h %ad %s', '--date=format:%m-%d %H:%M', 版).slice(0, 110)); return v;
  };
  console.log(列.length + '個の版から探す（多くて ' + (Math.ceil(Math.log2(列.length)) + 2) + '回ほど）'); const 果 = 絞る(列, 見る); if (果.わけ) { console.log(果.わけ); process.exit(1); }
  console.log('→ この直しから: ' + git('log', '-1', '--format=%h %ad %s', '--date=format:%m-%d %H:%M', 果.後).slice(0, 200)); if (果.間.length) console.log('  （手前の ' + 果.間.length + '個は 分からなかった。その中かもしれない）'); console.log('  変わったファイル: ' + git('diff', '--name-only', 果.前, 果.後, '--', 'chat-koe').split('\n').filter(f => !/試し\/|帳面\.js|版\.json|index\.html/.test(f)).slice(0, 20).join('、'));
}
