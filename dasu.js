#!/usr/bin/env node
// 宿を直して出す道具（12-27 セツナ）。だれが直しても、同じ順・同じ確かめで出す。決まりは CLAUDE.md
//   node dasu.js 始め "何を直すか" [--頼み 鍵]   最新を取る・相手がこの間に出した直し・今だれが何をしているかを見る・自分の「今ここ」を置く
//   node dasu.js 出す "何がどう変わったか" [--知らせ "相手が知るべき事"]… [--試し 名,名] [--版なし|--版あり] [--見ない] [--開くか無し]
//                                                 最新を取り直す → 版と帳面を合わせる → 確かめ → main へ → 組み立てが通るまで見る → 「今ここ」を下げる
//   node dasu.js 進み [--日 3] [--数 40] [--誰 セツナ]   だれが・いつ・どの版で・何を（置き場の記録そのものから出す。別の紙には書かない）
//   node dasu.js 今                               今だれが何を直しているか
//   node dasu.js やめる                           自分の「今ここ」を下げる（出さずにやめた時）
//   （始め と 出す は、骨組みを引いた跡が無いと1回止まって 引き方を出す。引けない所・急ぎは --骨組み無し "わけ" で進める）
// ・帳は git の記録1つ。「今ここ」は枝 ima の ima/<id>.json（main には入れない。組み立ても走らない）
// ・版（index.html の この版・版.json）と 帳面.js の版は、この道具が合わせる。手で書かない
// ・この置き場は公開。文にも知らせにも、名前・話の中身・鍵・住所・仕事の事は書かない
// ・係の名は git config yado.kakari（無ければ: Duet の箱は セツナ、パソコンは 話す係）。直しの文の終わりに足す行は DASU_SHOMEI
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { spawnSync } = require('child_process');
const 根 = __dirname, 宿 = path.join(根, 'chat-koe');
const av = process.argv.slice(2), 手 = av.shift() || '';
const 取 = (k) => { const i = av.indexOf(k); return i < 0 ? '' : (av.splice(i, 2)[1] || ''); };
const 取みな = (k) => { const 列 = []; for (let v; (v = 取(k));) 列.push(v); return 列; };
const 旗 = (k) => { const i = av.indexOf(k); if (i < 0) return false; av.splice(i, 1); return true; };
const 言う = (s) => console.log(s);
const 止まる = (s, 番) => { console.error('❌ ' + s); process.exit(番 || 1); };
const 寝る = (秒) => spawnSync(process.execPath, ['-e', 'setTimeout(()=>{},' + Math.round(秒 * 1000) + ')']);

// git に名前の設定が無いパソコンでも出せるように、その commit にだけ 係の名（役の名）を渡す。設定は変えない。設定があれば 何もしない。
// 渡さないと、止まるか、git がパソコンの使い手の名と機械の名から勝手に作って 消せない記録に残す
function 名乗り() {
  const 出 = {}, 要る = (k, e) => !process.env['GIT_AUTHOR_' + e] && !決め読む('user.' + k);
  if (要る('name', 'NAME')) 出.GIT_AUTHOR_NAME = 出.GIT_COMMITTER_NAME = いつもの係();
  if (要る('email', 'EMAIL')) 出.GIT_AUTHOR_EMAIL = 出.GIT_COMMITTER_EMAIL = 'kakari@honegumi.invalid';
  return 出;
}
function git(引, o) {
  o = o || {}; if (引[0] === 'commit' || 引[0] === 'cherry-pick') o = Object.assign({}, o, { env: Object.assign(名乗り(), o.env) });
  const r = spawnSync('git', ['-c', 'core.quotepath=false'].concat(引), { cwd: 根, encoding: o.生 ? 'buffer' : 'utf8', input: o.入, env: Object.assign({}, process.env, o.env || {}), maxBuffer: 256 * 1024 * 1024 });
  const 出 = o.生 ? r.stdout : String(r.stdout || '').replace(/\r?\n$/, ''), 困 = String(r.stderr || '');
  if (r.error) 止まる('git が動かない: ' + r.error.message);
  if (r.status !== 0 && !o.許す) 止まる('git ' + 引.join(' ') + '\n' + 困.trim());
  return { 可: r.status === 0, 出, 困 };
}
const 札 = (名) => { const r = git(['rev-parse', '--verify', '-q', 名 + '^{commit}'], { 許す: true }); return r.可 ? r.出 : ''; };
const 決め読む = (k) => git(['config', '--get', k], { 許す: true }).出;
const 決め書く = (k, v) => git(['config', k, v]);
const 決め消す = (k) => git(['config', '--unset', k], { 許す: true });

const いつもの係 = () => 決め読む('yado.kakari') || (process.env.CCR_AGENT_PROXY_ENABLED || fs.existsSync('/mnt/project-files') ? 'セツナ' : '話す係');
function 係の名() {
  const k = 取('--係') || いつもの係();
  if (!/^[^\s:：|｜]{1,12}$/.test(k)) 止まる('係の名は12字まで: ' + k);
  return k;
}
// 公開の置き場に書いてよい文か（住所・メール・長い番号は入れない）
function 文を見る(s, 長さ, 名) {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (!s) 止まる(名 + ' が無い');
  if ([...s].length > 長さ) 止まる(名 + ' は ' + 長さ + '字まで（今 ' + [...s].length + '字）');
  if (/https?:|www\.|[@＠]|\d{7,}/.test(s)) 止まる(名 + ' に 住所・メール・長い番号は入れない（この置き場は公開）');
  return s;
}
const 時の字 = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(5, 16).replace('T', ' '); // 日本の時刻 12-27 01:30
const 今の版 = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 16).replace(/-|:/g, '').replace('T', '-'); // 1227-0130
const 前から = (ms) => { const 分 = Math.max(0, Math.round((Date.now() - ms) / 60000)); return 分 < 60 ? 分 + '分前' : 分 < 2880 ? Math.round(分 / 60) + '時間前' : Math.round(分 / 1440) + '日前'; };

// ---------- 置き場（GitHub）に聞く ----------
function 置き場の名() { const m = /github\.com[:/]+([^/]+)\/([^/\s]+?)(?:\.git)?\/?$/.exec(git(['remote', 'get-url', 'origin'], { 許す: true }).出 || ''); return m ? m[1] + '/' + m[2] : ''; }
function 聞く(道) { // gh があれば gh、無ければ curl（公開の置き場なので鍵は要らない）。どちらもだめなら null
  const 名 = 置き場の名(); if (!名) return null;
  for (const [c, 引] of [['gh', ['api', 'repos/' + 名 + '/' + 道]], ['curl', ['-sS', '--max-time', '25', '-H', 'Accept: application/vnd.github+json', '-H', 'User-Agent: dasu', 'https://api.github.com/repos/' + 名 + '/' + 道]]]) {
    const r = spawnSync(c, 引, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (r.status === 0) { try { const j = JSON.parse(r.stdout); if (!(j && j.message && !Array.isArray(j) && !j.check_runs)) return j; } catch (e) { } }
  }
  return null;
}

// ---------- 帳（git の記録）を読む ----------
const 機械の名 = /^(komado-bot|yado-mimawari|github-actions(\[bot\])?)$/;
function 行にする(sha, ms, 名, 文) {
  const 行 = String(文 || '').split(/\r?\n/), 題 = 行[0] || '', 体 = 行.slice(1);
  const 見 = (k) => 体.map((l) => new RegExp('^' + k + '\\s*[:：]\\s*(.+)$').exec(l.trim())).filter(Boolean).map((m) => m[1]);
  const 版 = (/^宿 (\d{4}-\d{4})/.exec(題) || [])[1] || '';
  return { sha, ms, 題, 版, 係: 見('係')[0] || (機械の名.test(名) ? '機械' : 名 === 'Claude' || 名 === 'setsuna' ? 'セツナ' : 'パソコンの係'), 知らせ: 見('相手へ'), 頼み: 見('頼み')[0] || '' };
}
function 帳を読む(数, から) { // 新しい順。から = commit の名札（そこより後だけ）
  const 浅い = git(['rev-parse', '--is-shallow-repository']).出 === 'true', 先 = 札('origin/main') || 'HEAD';
  const 持つ = Number(git(['rev-list', '--count', 先]).出) || 0;
  if (から && 札(から)) { // 手元に目印があれば、そこから先を手元の記録で
    const r = git(['log', '--format=%H%x1f%ct%x1f%an%x1f%B%x1e', から + '..' + 先], { 許す: true });
    if (r.可) return r.出.split('\x1e').map((s) => s.replace(/^\n/, '').split('\x1f')).filter((a) => a.length === 4).map((a) => 行にする(a[0], a[1] * 1000, a[2], a[3])).slice(0, 数);
  }
  if (浅い && 持つ < 数) { // 浅い写し（Duet の箱）は 置き場に聞く。写しは深くしない
    const j = 聞く('commits?sha=main&per_page=' + Math.min(100, 数));
    if (Array.isArray(j)) return j.map((c) => 行にする(c.sha, Date.parse(c.commit.committer.date), c.commit.author.name, c.commit.message));
  }
  return git(['log', '-n', String(数), '--format=%H%x1f%ct%x1f%an%x1f%B%x1e', 先]).出.split('\x1e').map((s) => s.replace(/^\n/, '').split('\x1f')).filter((a) => a.length === 4).map((a) => 行にする(a[0], a[1] * 1000, a[2], a[3]));
}
function 帳を出す(列, 長さ) {
  for (const r of 列) {
    言う('  ' + 時の字(r.ms) + ' ' + r.係 + (r.版 ? ' 版' + r.版 : '') + (r.頼み ? ' 〔頼み ' + r.頼み + ' 済み〕' : '') + ' ' + [...r.題.replace(/^宿 \d{4}-\d{4}: ?/, '')].slice(0, 長さ || 110).join('') + ([...r.題].length > (長さ || 110) + 14 ? '…' : '') + ' (' + r.sha.slice(0, 7) + ')');
    for (const s of r.知らせ) 言う('      ↳ 相手へ: ' + s);
  }
}

// ---------- 今ここ（枝 ima） ----------
function 今を取る() { const r = git(['fetch', '-q', 'origin', '+refs/heads/ima:refs/remotes/origin/ima'], { 許す: true }); return r.可 ? 札('origin/ima') : ''; }
function 今を読む() {
  const 元 = 今を取る(); if (!元) return [];
  const 名 = git(['ls-tree', '-r', '--name-only', 元, '--', 'ima/'], { 許す: true }).出.split('\n').filter((n) => /^ima\/[a-z0-9]+\.json$/.test(n));
  return 名.map((n) => { try { return Object.assign(JSON.parse(git(['show', 元 + ':' + n]).出), { 名: n }); } catch (e) { return null; } }).filter(Boolean).sort((a, b) => b.時 - a.時);
}
function 今を書く(変える, わけ) { // 変える(今の列) → [{名, 中身|null}]。ぶつかったら取り直して もう一度
  for (let 回 = 0; 回 < 5; 回++) {
    const 元 = 今を取る(), 棚 = path.join(os.tmpdir(), 'dasu-ima-' + process.pid + '-' + 回), env = { GIT_INDEX_FILE: 棚 };
    try {
      if (元) git(['read-tree', 元], { env }); else git(['read-tree', '--empty'], { env });
      const 今 = 元 ? 今を読む() : [], 変 = 変える(今); if (!変.length) return true;
      for (const v of 変) {
        if (v.中身 == null) git(['update-index', '--force-remove', v.名], { env });
        else git(['update-index', '--add', '--cacheinfo', '100644,' + git(['hash-object', '-w', '--stdin'], { 入: JSON.stringify(v.中身, null, 1) + '\n' }).出 + ',' + v.名], { env });
      }
      const 木 = git(['write-tree'], { env }).出; if (元 && 木 === git(['rev-parse', 元 + '^{tree}']).出) return true;
      const c = git(['commit-tree', 木].concat(元 ? ['-p', 元] : [], ['-m', わけ]), { env: { GIT_AUTHOR_NAME: 'dasu', GIT_AUTHOR_EMAIL: 'dasu@users.noreply.github.com', GIT_COMMITTER_NAME: 'dasu', GIT_COMMITTER_EMAIL: 'dasu@users.noreply.github.com' } }).出;
      if (git(['push', '-q', 'origin', c + ':refs/heads/ima'], { 許す: true }).可) return true;
    } finally { try { fs.unlinkSync(棚); } catch (e) { } }
    寝る(1 + 回);
  }
  return false;
}
const 古い = (r) => Date.now() - r.時 > 48 * 3600e3; // 2日たった「今ここ」は、だれかが次に書く時に下げる
function 自分のid() { let id = 決め読む('yado.ima-id'); if (!/^[a-z0-9]{6,12}$/.test(id)) { id = crypto.randomBytes(4).toString('hex'); 決め書く('yado.ima-id', id); } return id; }
function 今を下げる() { const 名 = 'ima/' + 自分のid() + '.json'; return 今を書く((今) => 今.filter((r) => r.名 === 名 || 古い(r)).map((r) => ({ 名: r.名, 中身: null })), '下げる'); }
function 今を出す(自分も) {
  const 名 = 'ima/' + 自分のid() + '.json', 列 = 今を読む().filter((r) => !古い(r) && (自分も || r.名 !== 名));
  if (!列.length) { 言う('  （今 直している人は いない）'); return; }
  for (const r of 列) 言う('  ' + (r.名 === 名 ? '自分' : r.係) + '（' + 前から(r.時) + 'から）' + (r.頼み ? '〔頼み ' + r.頼み + ' 受けた〕' : '') + ' ' + r.文 + (Date.now() - r.時 > 12 * 3600e3 ? ' ※古い。もう止まっているかも' : ''));
}

// ---------- 骨組みを引いたか ----------
// 12-27 けんじ「自動にしよ！」: 作る・直す前に骨組み（近い技・踏んだ穴・もう宿にある働き）を見るのを、頼む人や係が忘れても抜けないように 道具が見る
// 跡は 骨組みの置き場の「引く --宿」が、この箱の git config --global yado.honegumi に「時|始まり」で残す（置き場には入らない。写しが いくつあっても効く）。前に出したあとの跡だけを、新しい直しの分と見る
const 一日 = 24 * 3600e3, 跡の時 = (k) => { const t = Number(決め読む(k).split('|')[0]) || 0; return Date.now() - t < 一日 ? t : 0; };
function 骨組みの所() { const 決 = git(['config', '--global', '--get', 'honegumi.basho'], { 許す: true }).出; return [決, path.join(根, '..', 'honegumi')].find((p) => p && fs.existsSync(path.join(p, 'dasu.js'))) || ''; }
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
function 作る物を元へ(元) { // 版と帳面の版は、元（HEAD）の値に戻しておく。相手の直しと合わせる時に、ここでぶつからないように
  const 元頁 = 元の字(元, 'chat-koe/index.html'), 元帳 = 元の字(元, 'chat-koe/帳面.js'), 元版 = 元の字(元, 'chat-koe/版.json');
  if (元版 != null && fs.existsSync(版の道)) { const 今 = fs.readFileSync(版の道, 'utf8'); if (今.trim() !== 元版.trim()) fs.writeFileSync(版の道, git(['show', 元 + ':chat-koe/版.json'], { 生: true }).出); }
  if (元頁 && fs.existsSync(頁の道)) { const m = 版の形.exec(元頁), 今 = fs.readFileSync(頁の道, 'utf8'); if (m && 版の形.test(今)) { const 新 = 今.replace(版の形, (_, a, b, c) => a + m[2] + c); if (新 !== 今) fs.writeFileSync(頁の道, 新); } }
  if (元帳 && fs.existsSync(帳面の道)) { const 表 = {}; for (const m of 元帳.matchAll(/'([^':]+): (v\d+)'/g)) 表[m[1]] = m[2]; const 今 = fs.readFileSync(帳面の道, 'utf8'), 新 = 今.replace(/'([^':]+): (v\d+)'/g, (全, n) => 表[n] ? "'" + n + ': ' + 表[n] + "'" : 全); if (新 !== 今) fs.writeFileSync(帳面の道, 新); }
}
function 帳面を合わせる() { // 帳面.js の版を、塊が自分で名のっている版に合わせる（dasu-mae.js と同じ見方）
  if (!fs.existsSync(帳面の道) || !fs.existsSync(頁の道)) return [];
  const 読 = JSON.parse((/var 読む = (\[[^\]]*\])/.exec(fs.readFileSync(頁の道, 'utf8')) || [0, '[]'])[1]), 本 = {};
  for (const f of 読) { const p = path.join(宿, f); if (fs.existsSync(p)) for (const m of fs.readFileSync(p, 'utf8').matchAll(/塊を登録\(\{ *名前: *'([^']+)', *版: *'(v\d+)'/g)) 本[m[1]] = m[2]; }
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
function 変わった物() { // HEAD からの変わり（新しいファイルも）
  return git(['status', '--porcelain', '-z', '--untracked-files=all']).出.split('\0').filter(Boolean).map((l) => ({ 印: l.slice(0, 2), 道: l.slice(3) }));
}

// ---------- 最新を取る ----------
function 最新を取る(静か) {
  const r = git(['fetch', '-q', 'origin', 'main'], { 許す: true });
  if (!r.可) 止まる('置き場から取れない（つながり・権限を見てね）\n' + r.困.trim());
  git(['update-ref', 'refs/remotes/origin/main', 'FETCH_HEAD']);
  const 先 = 札('origin/main'), 今 = 札('HEAD'); if (先 === 今) return { 進んだ: 0 };
  const 自分の = Number(git(['rev-list', '--count', 先 + '..' + 今], { 許す: true }).出) || 0, 相手の = Number(git(['rev-list', '--count', 今 + '..' + 先], { 許す: true }).出) || 0;
  if (自分の > 0) { // まだ出していない commit が手元にある → ほどいて 書きかけに戻す（出す時に1つにまとめる）
    const 元 = git(['merge-base', 今, 先], { 許す: true }).出; if (!元) 止まる('手元の記録が浅くて、置き場と合わせられない。新しく clone し直して、直しを入れ直してね');
    git(['reset', '-q', '--mixed', 元]); if (!静か) 言う('・手元の ' + 自分の + ' つの commit を ほどいて、書きかけに戻した（出す時に1つにまとめる）');
  }
  if (札('HEAD') === 先) return { 進んだ: 0 };
  const 汚 = 変わった物();
  if (!汚.length) { git(['merge', '-q', '--ff-only', 先]); return { 進んだ: 相手の }; }
  作る物を元へ('HEAD');
  if (!変わった物().length) { git(['merge', '-q', '--ff-only', 先]); return { 進んだ: 相手の }; }
  // 自分の直しを いったん commit の形で控えて、相手の最新の上に のせ直す（控えの親は手元にあるので、浅い写しでも正しく合わさる）
  git(['add', '-A']); git(['commit', '-q', '--no-verify', '-m', 'dasu-控え（出さない）']); const 控え = 札('HEAD');
  git(['reset', '-q', '--hard', 先]);
  const p = git(['cherry-pick', '-n', 控え], { 許す: true }), ぶ = git(['diff', '--name-only', '--diff-filter=U'], { 許す: true }).出.split('\n').filter(Boolean);
  git(['reset', '-q'], { 許す: true }); // のせた物は 書きかけの形に戻す（ぶつかった所の印 <<<<<<< は ファイルの中に残る）
  if (!p.可) 止まる('相手が同じ所を直していた。次のファイルに ぶつかりの印（<<<<<<<）がある:\n  ' + (ぶ.join('\n  ') || p.困.trim()) + '\n今の手元は「相手の最新 ＋ 自分の直し」。印の所を、相手の側を残して自分の直しを入れ直してから、もう一度 出す。\n合わせる前の自分の形は git show ' + 控え.slice(0, 10) + ' で見られる', 3);
  return { 進んだ: 相手の };
}

// ---------- 確かめ ----------
const 秘密の形 = [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bsk-[A-Za-z0-9_-]{24,}/, /\bgh[pousr]_[A-Za-z0-9]{30,}/, /\bgithub_pat_[A-Za-z0-9_]{30,}/, /\bAIza[0-9A-Za-z_-]{30,}/, /\bAKIA[0-9A-Z]{16}\b/, /\bxox[baprs]-[A-Za-z0-9-]{12,}/, /\bgsk_[A-Za-z0-9]{30,}/, /CF-Access-Client-Secret['"]?\s*[:=]\s*['"]?[a-f0-9]{32,}/i];
function 入れる物を見る() { // 公開の置き場に入れてはいけない物が まざっていないか
  const だめ = [], 列 = git(['diff', '--cached', '--name-only', '-z', '--diff-filter=AM']).出.split('\0').filter(Boolean);
  for (const f of 列) {
    if (/(^|\/)(\.env[^/]*|\.dev\.vars[^/]*|node_modules\/.*|.*\.(pem|key|p12|keystore|jks|log|tmp))$/.test(f)) { だめ.push(f + ': 置き場に入れない種類'); continue; }
    const p = path.join(根, f); let 大 = 0; try { 大 = fs.statSync(p).size; } catch (e) { continue; }
    if (大 > 8 * 1024 * 1024 && !旗の大きい) だめ.push(f + ': ' + Math.round(大 / 1048576) + 'MB（大きい。入れるなら --大きい物も）');
  }
  const 足 = git(['diff', '--cached', '--no-color', '-U0', '--text']).出.split('\n'); let 今 = '';
  for (const l of 足) { if (l.startsWith('+++ b/')) 今 = l.slice(6); else if (l[0] === '+' && l.length < 4000 && 秘密の形.some((re) => re.test(l)) && !/dasu\.js$/.test(今)) だめ.push(今 + ': 鍵らしい字が入っている（中身は出さない）'); }
  return [...new Set(だめ)];
}
function 走らせる(名, 引) {
  const r = spawnSync(process.execPath, 引, { cwd: 根, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const 尾 = (String(r.stdout || '') + String(r.stderr || '')).trim().split('\n').slice(-12).join('\n');
  if (r.status !== 0) { console.error(尾); return false; }
  言う('  ○ ' + 名 + ': ' + 尾.split('\n').pop()); 尾.split('\n').filter((s) => /^(?:⚠|🧩)/.test(s)).forEach((s) => 言う('    ' + s)); return true;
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
function 組み立てを見る(sha) { // Cloudflare の組み立て（Workers Builds）が通るまで見る。8分まで
  if (!置き場の名()) return '見ていない（置き場が GitHub でない）';
  let 見た = false;
  for (let i = 0; i < 48; i++) {
    寝る(i < 6 ? 8 : 10);
    const j = 聞く('commits/' + sha + '/check-runs'); if (!j || !j.check_runs) { if (i > 4 && !見た) return '見られなかった（置き場に聞けない）'; continue; }
    見た = true; const w = j.check_runs.find((c) => /Workers Builds/.test(c.name)); if (!w) continue;
    if (w.status === 'completed') return w.conclusion === 'success' ? '通った' : '落ちた（' + w.conclusion + '）';
  }
  return '8分たっても終わらない';
}

let 旗の大きい = false;
// ================= 手ごと =================
if (手 === '始め') {
  const 頼み = 取('--頼み'), 引かない = 取('--骨組み無し'), 係 = 係の名(), 文 = av.length ? 文を見る(av.join(' '), 120, '何を直すか') : '';
  if (頼み && !/^[\w\-一-龠ぁ-んァ-ヶ]{1,16}$/.test(頼み)) 止まる('頼みの鍵は16字までの短い名（例 D3）');
  const 前 = 決め読む('yado.mita'), r = 最新を取る(), 先 = 札('origin/main');
  言う('✅ 最新を取った' + (r.進んだ ? '（' + r.進んだ + ' つ進んだ）' : '（もう最新）') + ' 宿の版 ' + ((版の形.exec(fs.readFileSync(頁の道, 'utf8')) || [])[2] || '?') + (変わった物().length ? '\n・書きかけがある（そのまま続けてよい。出す時に最新と合わせる）' : ''));
  const 列 = 前 && 札(前) && 前 !== 先 ? 帳を読む(60, 前) : 前 === 先 ? [] : 帳を読む(8);
  言う(前 && 札(前) ? '\n前に見てから出た直し（' + 列.length + '）:' : '\nこのところ出た直し:');
  if (列.length) 帳を出す(列.slice(0, 15)); else 言う('  （無い）');
  if (列.length > 15) 言う('  …ほか ' + (列.length - 15) + ' つ → node dasu.js 進み');
  言う('\n今 直している人:'); 今を出す(false);
  決め書く('yado.mita', 先);
  try { const 預 = require('./sagyouba-no-dougu/預かり.js'), 場 = 預.棚の所(true); if (場) { 預.要点を置く(場); const n = 預.待ち(場); if (n) 言う('\n・宿の作業場の預かりが ' + n + 'つ 順番待ち: node sagyouba-no-dougu/預かり.js 一覧'); } } catch (e) { } // 保管庫のある箱だけ。骨組みの要点の紙も ここで新しくなる
  if (文) {
    骨組みを見る('始め', 引かない, 文);
    const 名 = 'ima/' + 自分のid() + '.json', 可 = 今を書く((今) => 今.filter((x) => 古い(x) && x.名 !== 名).map((x) => ({ 名: x.名, 中身: null })).concat([{ 名, 中身: { 係, 文, 頼み, 時: Date.now(), 元: 先.slice(0, 7) } }]), '今ここ');
    if (頼み) 決め書く('yado.tanomi', 頼み); else 決め消す('yado.tanomi');
    言う('\n' + (可 ? '✅ 自分の「今ここ」を置いた: ' : '⚠ 「今ここ」は置けなかった（直しは続けてよい）: ') + 係 + ' ' + 文 + (頼み ? '〔頼み ' + 頼み + '〕' : ''));
  } else 言う('\n（何を直すかを書くと、相手に「今ここ」が見える: node dasu.js 始め "〇〇を直す"）');
} else if (手 === '今') { 言う('今 直している人:'); 今を出す(true);
} else if (手 === 'やめる') { 言う(今を下げる() ? '✅ 自分の「今ここ」を下げた' : '⚠ 下げられなかった'); 決め消す('yado.tanomi');
} else if (手 === '進み') {
  const 日 = Number(取('--日')) || 0, 数 = Math.min(100, Number(取('--数')) || 40), 誰 = 取('--誰'); 最新を取る(true);
  let 列 = 帳を読む(日 ? 100 : 数); if (日) 列 = 列.filter((r) => Date.now() - r.ms < 日 * 86400e3); if (誰) 列 = 列.filter((r) => r.係 === 誰);
  言う('宿に出た直し（新しい順' + (日 ? '・この ' + 日 + ' 日' : '') + (誰 ? '・' + 誰 : '') + '）:'); if (列.length) 帳を出す(列.slice(0, 数), 160); else 言う('  （無い）');
  言う('\n今 直している人:'); 今を出す(true);
} else if (手 === '出す') {
  const 知らせ = 取みな('--知らせ').map((s) => 文を見る(s, 300, '知らせ')), 試し = 取('--試し').split(/[,、]/).map((s) => s.trim()).filter(Boolean), 版なし = 旗('--版なし'), 版あり = 旗('--版あり'), 見ない = 旗('--見ない'), 開くか無し = 旗('--開くか無し'), 引かない = 取('--骨組み無し'), 頼み = 取('--頼み') || 決め読む('yado.tanomi'), 係 = 係の名(); 旗の大きい = 旗('--大きい物も');
  const 文 = 文を見る(av.join(' '), 400, '何がどう変わったか');
  for (const n of 試し) if (!fs.existsSync(path.join(宿, '試し', n + 'の試し.js'))) 止まる('試しが無い: chat-koe/試し/' + n + 'の試し.js');
  const 引かないわけ = 骨組みを見る('出す', 引かない, 文);
  let sha = '', 版 = '', 見える = false;
  for (let 回 = 1; ; 回++) {
    git(['reset', '-q'], { 許す: true }); // 手で add した物も いったん外す（中身はそのまま）
    const r = 最新を取る(); if (r.進んだ) 言う('・相手の直しを ' + r.進んだ + ' つ取りこんだ');
    作る物を元へ('HEAD');
    const 変 = 変わった物(); if (!変.length) 止まる('出す物が無い（何も変わっていない）');
    見える = 版あり || (!版なし && 変.some((v) => 見える道(v.道)));
    const 帳変 = 帳面を合わせる(); if (帳変.length) 言う('・帳面を合わせた: ' + 帳変.join('・'));
    版 = 見える ? 版を打つ() : ''; if (版) 言う('・版 ' + 版);
    言う('確かめ:');
    if (!走らせる('出す前の確かめ', ['dasu-mae.js']) || !走らせる('構文', [path.join('chat-koe', '試し', '構文の試し.js')])) { 作る物を元へ('HEAD'); 止まる('確かめが落ちた。出していない（直しは手元に残っている）', 2); }
    for (const n of 試し) if (!走らせる(n, [path.join('chat-koe', '試し', n + 'の試し.js')])) { 作る物を元へ('HEAD'); 止まる('試し「' + n + '」が落ちた。出していない（直しは手元に残っている）', 2); }
    const 開 = 開くか無し || !変.some((v) => 開くかに効く(v.道)) ? '' : 開くかを見る();
    if (開 === '開かない') { 作る物を元へ('HEAD'); 止まる('この直しだと 宿が開かない（2回見た）。出していない（直しは手元に残っている）。試しの方がおかしいと分かっている時だけ --開くか無し', 2); }
    if (開 && 開 !== '見た') 言う('  ・宿が開くかは 見ていない（' + 開 + '）。出したあと GitHub の見張りが見る');
    git(['add', '-A']);
    const だめ = 入れる物を見る(); if (だめ.length) { git(['reset', '-q']); 作る物を元へ('HEAD'); 止まる('置き場に入れない物が まざっている。出していない:\n  ' + だめ.join('\n  '), 2); }
    const 新 = 変.filter((v) => v.印 === '??').map((v) => v.道); if (新.length) 言う('・新しく入るファイル: ' + 新.slice(0, 12).join('、') + (新.length > 12 ? ' ほか' + (新.length - 12) : ''));
    const 題 = (版 ? '宿 ' + 版 + ': ' : '') + 文 + (!版 && !/版は変わらない/.test(文) ? '（画面の版は変わらない）' : '');
    const 体 = 知らせ.map((s) => '相手へ: ' + s).concat(頼み ? ['頼み: ' + 頼み] : [], 開 === '見た' ? ['開くか: 見た'] : [], 引かないわけ ? ['骨組み: 引いていない（' + 引かないわけ + '）'] : [], ['係: ' + 係]).join('\n') + (process.env.DASU_SHOMEI ? '\n\n' + process.env.DASU_SHOMEI.trim() : '');
    git(['commit', '-q', '-m', 題 + '\n\n' + 体]); sha = 札('HEAD');
    let p = null; for (let i = 0; i < 3; i++) { p = git(['push', '-q', 'origin', 'HEAD:main'], { 許す: true }); if (p.可 || /rejected|fetch first|non-fast-forward/.test(p.困)) break; 寝る(4 * (i + 1)); }
    if (p.可) break;
    if (/rejected|fetch first|non-fast-forward/.test(p.困) && 回 < 4) { 言う('・出す間に相手が先に出した。取り直して もう一度（' + 回 + '回目）'); git(['reset', '-q', '--mixed', 'HEAD~1']); continue; }
    止まる('main に入れられなかった。commit は手元にある（' + sha.slice(0, 7) + '）。つながり・権限を見てから、もう一度 出す\n' + p.困.trim(), 2);
  }
  git(['update-ref', 'refs/remotes/origin/main', sha]); 決め書く('yado.mita', sha); 決め書く('yado.dashita', String(Date.now()));
  言う('✅ main に入れた（' + sha.slice(0, 7) + '）' + (版 ? ' 宿の版 ' + 版 : ' 画面の版は変わらない'));
  const 下 = 今を下げる(); 決め消す('yado.tanomi');
  const 結 = 見ない ? '見ていない（--見ない）' : (言う('組み立てを見ている…（Cloudflare。1〜2分）'), 組み立てを見る(sha));
  言う((結 === '通った' ? '✅' : '⚠') + ' 組み立て: ' + 結 + (結 === '通った' ? '。宿に出た' : /落ちた/.test(結) ? '。前の版が出たまま。GitHub の Workers Builds のわけを見て直す' : '。あとで node dasu.js 進み と GitHub の印で確かめる'));
  if (!下) 言う('⚠ 「今ここ」を下げられなかった（node dasu.js やめる）');
  if (見える) 言う('・画面で見て分かる直しなら、アップデートノーツも置く（まだ画面で見ていない所は 試し の行に）');
  if (頼み) 言う('・頼み ' + 頼み + ' は、この直しで「済み」と帳に出る');
  if (/落ちた/.test(結)) process.exit(2);
} else {
  言う(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 14).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}
