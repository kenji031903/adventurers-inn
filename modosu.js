// 前の版に戻す（2026-12-24 セツナ・けんじ「だめなら前の版に戻す所まで、仕組みに入れる」）。main の最新の写しの中で:
//   node modosu.js <戻す先の commit>              宿の画面と門を、まるごと その時の形へ（あとの直しも いっしょに消えるので、急ぐ時だけ）
//   node modosu.js --消す <だめな commit> [...]    その直しだけを取り消す（あとの直しは残る。ぶつかったら 何も変えずに止まる。ふだんは こちら）
//     付けられる物:  --わけ "…"（commit の文）  --文 "…"（朝の一枚の「直したよ」に出る1行。60字まで・名前や話の中身は書かない）  --出す（main へ push まで）
// ・版の番号は いつも新しく打つ（前の番号に戻すと、もうその版を見た端末が 読み直さない）
// ・戻さない物: 小窓アプリ（komado-app・koe-no-mado。配った版は下げられない）・GAS の源（hibi-no-kuchi・honkan）・見まわりの物・直した帳・道具。ためた話や写真などの データには触らない
// ・Cloudflare の倉の表の作り方（wrangler.jsonc の migrations・name・bindings）が その時とちがう時は、wrangler.jsonc だけ今のまま残す
// ・最後に dasu-mae.js（出す前の確かめ）を通す。だめなら 全部元どおりにして止まる
const { execFileSync: 走 } = require('child_process'), fs = require('fs'), path = require('path'), 根 = process.cwd();
const git = (...a) => 走('git', ['-c', 'core.quotepath=off', ...a], { cwd: 根, encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd(), 引 = process.argv.slice(2);
const 値 = n => { const i = 引.indexOf(n); return i < 0 ? '' : String(引[i + 1] || ''); }, 有 = n => 引.includes(n), 止 = m => { console.error('❌ 戻していない: ' + m); process.exit(1); };
const 範囲 = f => (/^(chat-koe\/|yado-[a-z]+\.js$|index\.html$|sw\.js$|_headers$|_redirects$|wrangler\.jsonc$|manifest\.webmanifest$)/.test(f)) && !/^(chat-koe\/見まわり\/|yado-mimawari\.js$)/.test(f);
const 底 = '460ce97e'; // これより昔の門へは戻さない: チャットの古い話を「ドライブに残してから消す」が入る前なので、残していない話が消えてしまう
const 版を読む = 字 => (/この版 = '([^']+)'/.exec(字) || [])[1] || '？', 頁 = path.join(根, 'chat-koe/index.html');
if (!fs.existsSync(頁)) 止('宿の置き場の中で動かしてね'); if (git('status', '--porcelain')) 止('まだ commit していない物がある。きれいな写しで やり直してね');
const 頭 = git('rev-parse', 'HEAD'), 元に = () => { try { git('reset', '--hard', 頭); } catch (e) { } try { git('clean', '-fdq', 'chat-koe'); } catch (e) { } };
let 題 = '';
if (有('--消す')) {
  const i = 引.indexOf('--消す'), 列 = []; for (let k = i + 1; k < 引.length && !引[k].startsWith('--'); k++) 列.push(git('rev-parse', '--verify', 引[k] + '^{commit}')); if (!列.length) 止('取り消す commit が無い');
  try { for (const c of 列) git('revert', '--no-commit', c); }
  catch (e) { // 版の番号は どの直しも同じ行を変えるので、必ずぶつかる。そこだけなら 今の番号で片づけて続ける
    const ぶ = git('diff', '--name-only', '--diff-filter=U').split('\n').filter(Boolean), 番だけ = ぶ.every(f => /^chat-koe\/(index\.html|版\.json|帳面\.js)$/.test(f)); if (!ぶ.length || !番だけ || 列.length > 1) { try { git('revert', '--abort'); } catch (x) { } 元に(); 止('あとの直しと ぶつかった（' + (ぶ.join('、') || String(e.stderr || e.message).slice(0, 200)) + '）。手で直すか、まるごと戻す方で'); }
    for (const f of ぶ) { const 字 = fs.readFileSync(path.join(根, f), 'utf8'); if (f.endsWith('帳面.js')) continue; const 出 = 字.replace(/<{7}[^\n]*\n([\s\S]*?)={7}\n[\s\S]*?>{7}[^\n]*\n/g, (m, 今の) => /この版|"版"/.test(今の) && 今の.split('\n').length <= 2 ? 今の : m); if (/^<{7} /m.test(出)) { 元に(); 止('あとの直しと ぶつかった（' + f + '）'); } fs.writeFileSync(path.join(根, f), 出); }
    if (ぶ.some(f => f.endsWith('帳面.js'))) git('checkout', 'HEAD', '--', 'chat-koe/帳面.js'); // 塊の版は 下で 今ある塊に合わせて書き直す
  }
  try { git('checkout', 頭, '--', 'chat-koe/見まわり', 'komado-app', 'koe-no-mado', 'hibi-no-kuchi', 'honkan'); } catch (e) { }
  題 = '「' + 列.map(c => git('log', '-1', '--format=%s', c).slice(0, 60)).join('」「') + '」を取り消す';
} else {
  const 先名 = 引.find((x, i) => !x.startsWith('--') && !/^--(わけ|文)$/.test(引[i - 1] || '')); if (!先名) 止('戻す先の commit が無い'); let 先; try { 先 = git('rev-parse', '--verify', 先名 + '^{commit}'); } catch (e) { 止(先名 + ' が見つからない（浅い写しなら git fetch --unshallow）'); }
  try { git('merge-base', '--is-ancestor', 先, 'HEAD'); } catch (e) { 止(先名 + ' は 今の main の昔の姿ではない'); }
  try { git('cat-file', '-e', 底 + '^{commit}'); let 新しい = true; try { git('merge-base', '--is-ancestor', 底, 先); } catch (e) { 新しい = false; } if (!新しい) { 元に(); 止(先名 + ' は昔すぎる（チャットの古い話を守る仕組みが入る前）。' + 底.slice(0, 7) + ' より後の版を選んでね'); } } catch (e) { }
  const 物 = r => git('ls-tree', '-r', '--name-only', r).split('\n').filter(範囲), 昔 = 物(先), 今の = 物('HEAD'), 昔の組 = new Set(昔), 消す = 今の.filter(f => !昔の組.has(f)), 変 = git('diff', '--name-only', 先, 'HEAD').split('\n').filter(f => 昔の組.has(f)); if (!消す.length && !変.length) 止('もう その形と同じ');
  const 倉の形 = r => { const j = git('show', r + ':wrangler.jsonc').replace(/^\s*\/\/.*$/gm, ''); try { const o = JSON.parse(j); return JSON.stringify([o.name, o.main, o.migrations, o.durable_objects]); } catch (e) { return j; } }, 倉ちがう = 倉の形(先) !== 倉の形('HEAD');
  const 戻す = 変.filter(f => !(f === 'wrangler.jsonc' && 倉ちがう)); for (let i = 0; i < 戻す.length; i += 200) git('checkout', 先, '--', ...戻す.slice(i, i + 200)); for (let i = 0; i < 消す.length; i += 200) git('rm', '-q', '--', ...消す.slice(i, i + 200));
  // 門が見まわりを呼ぶ前の昔へ戻しても、yado-mimawari.js は残るだけ（じゃまにならない）
  題 = '前の版 ' + 版を読む(git('show', 先 + ':chat-koe/index.html')) + '（' + 先.slice(0, 7) + '）の形に戻す'; if (倉ちがう) console.log('（倉の形がちがうので wrangler.jsonc は今のまま）');
}
// 塊の版と帳面をそろえる（--消す の時に ずれることがある）
{ const p = path.join(根, 'chat-koe/帳面.js'); let 帳 = fs.readFileSync(p, 'utf8'), 前 = 帳; const 列 = JSON.parse(/var 読む = (\[[^\]]*\])/.exec(fs.readFileSync(頁, 'utf8'))[1]); for (const f of 列) { const q = path.join(根, 'chat-koe', f); if (fs.existsSync(q)) for (const m of fs.readFileSync(q, 'utf8').matchAll(/塊を登録\(\{ *名前: *'([^']+)', *版: *'(v\d+)'/g)) 帳 = 帳.replace(new RegExp("'" + m[1] + ": v\\d+'"), "'" + m[1] + ': ' + m[2] + "'"); } if (帳 !== 前) fs.writeFileSync(p, 帳); }
// 新しい番号。前に使った番号と同じになったら 1分ずつ進める
const 使った = new Set(git('log', '-300', '--format=%s').split('\n').map(s => (/宿 (\d{4}-\d{4})/.exec(s) || [])[1])), 今の版 = 版を読む(git('show', 'HEAD:chat-koe/index.html')); let t = Date.now(), 版; do { 版 = new Date(t + 9 * 3600e3).toISOString().replace(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d).*/, '$1$2-$3$4'); t += 60e3; } while (使った.has(版) || 版 === 今の版);
fs.writeFileSync(頁, fs.readFileSync(頁, 'utf8').replace(/この版 = '[^']+'/, "この版 = '" + 版 + "'")); fs.writeFileSync(path.join(根, 'chat-koe/版.json'), JSON.stringify({ 版 }) + '\n');
if (値('--文')) { const p = path.join(根, 'chat-koe/見まわり/直した帳.json'); let j = { 列: [] }; try { j = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { } j.列 = [{ 時: Date.now(), 文: 値('--文').slice(0, 60) }].concat(j.列 || []).slice(0, 20); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(j, null, 1) + '\n'); }
try { 走(process.execPath, ['dasu-mae.js'], { cwd: 根, encoding: 'utf8', env: Object.assign({}, process.env, { WORKERS_CI: '', KUMITATE: '' }) }); } catch (e) { 元に(); 止('出す前の確かめで落ちた\n' + (e.stderr || e.stdout || e.message)); }
git('add', '-A', '--', 'chat-koe', ...git('ls-files', '-m', '-d', '--', '.').split('\n').filter(Boolean)); git('commit', '-q', '-m', '宿 ' + 版 + ': ' + 題 + (値('--わけ') ? '\n\nわけ: ' + 値('--わけ') : ''));
console.log('✅ 宿 ' + 版 + ' = ' + 題 + '（' + git('rev-parse', '--short', 'HEAD') + '）');
if (有('--出す')) { git('fetch', '-q', 'origin', 'main'); if (git('rev-parse', 'origin/main') !== 頭) { 元に(); 止('そのあいだに main が進んだ。最新の写しで やり直してね'); } git('push', '-q', 'origin', 'HEAD:main'); console.log('✅ main に出した。Workers Builds が success になるまで見る'); } else console.log('つぎ: 試しを流して、よければ git push origin HEAD:main');
