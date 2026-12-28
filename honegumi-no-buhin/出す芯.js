// これは機械が写した物。ここを手で直さない（直しても次の写しで消え、出す前の確かめでも止まる）。本物は骨組みの置き場の shin/出す芯.js。本物を直して node dasu.js 写す。印 8830a3ac360b
// 出す芯（芯・版1）。置き場の道具（dasu.js）の、どの置き場でも同じ所は ここ1か所。最新を取る・相手とぶつけずに合わせる・今ここ（枝）・直しの帳・組み立てを見る
//   const 芯 = require('…/出す芯.js')({ 根: __dirname, 決め: '頭の名', 係: { 箱: '…', 手元: '…' }, … }, process.argv.slice(2))
//   置き場ごとのちがいは 場 で渡す（ここに書き足さない）:
//     決め … git config の頭の名（<決め>.kakari・<決め>.ima-id）      係 … 名を書かない時の係の名（箱 = Duet の箱・手元 = パソコン）
//     メール … git に名前の無い所で commit に付ける宛名              わけ … 住所や番号を文に入れないわけ（「この置き場は公開」など）
//     版の形 … 題の頭にある版（無ければ 出さない）                 係を当てる(名) … 係の行が無い直しを だれの物と見るか
//     のせる前() … 相手の最新に合わせる前に、機械が作る物を元へ戻す   入れない … 置き場に入れない道（足す分の正規表現の字）
//     言葉の主 … 本人の呼び名（['名', …]）。引用も(道) … その道に 本人の言葉の引用を書いてはいけないか（'' は 出す時の文と「今ここ」）。書かなければ 引用は見ない
//     いくつもの物 … 1つの置き場から 組み立てがいくつも走る（まだつないでいない物もある）
(function (場, 作る) { if (typeof module === 'object' && module.exports) module.exports = 作る; else 場.出す芯 = 作る; })(typeof self !== 'undefined' ? self : this, function 出す芯(場, av) {
  'use strict';
  const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { spawnSync } = require('child_process');
  const 根 = 場.根, 鍵の名 = (k) => 場.決め + '.' + k; av = av || [];
  // ---------- 言う・止まる・打った字 ----------
  const 取 = (k) => { const i = av.indexOf(k); return i < 0 ? '' : (av.splice(i, 2)[1] || ''); };
  const 取みな = (k) => { const 列 = []; for (let v; (v = 取(k));) 列.push(v); return 列; };
  const 旗 = (k) => { const i = av.indexOf(k); if (i < 0) return false; av.splice(i, 1); return true; };
  const 言う = (s) => console.log(s);
  const 止まる = (s, 番) => { console.error('❌ ' + s); process.exit(番 || 1); };
  const 寝る = (秒) => spawnSync(process.execPath, ['-e', 'setTimeout(()=>{},' + Math.round(秒 * 1000) + ')']);

  // ---------- git ----------
  // git に名前の設定が無いパソコンでも出せるように、その commit にだけ 係の名（役の名）を渡す。設定は変えない。設定があれば 何もしない。
  // 渡さないと、止まるか、git がパソコンの使い手の名と機械の名から勝手に作って 消せない記録に残す
  function 名乗り() {
    const 出 = {}, 要る = (k, e) => !process.env['GIT_AUTHOR_' + e] && !決め読む('user.' + k);
    if (要る('name', 'NAME')) 出.GIT_AUTHOR_NAME = 出.GIT_COMMITTER_NAME = いつもの係();
    if (要る('email', 'EMAIL')) 出.GIT_AUTHOR_EMAIL = 出.GIT_COMMITTER_EMAIL = 場.メール || 'kakari@okiba.invalid';
    return 出;
  }
  function git(引, o) { // o: { 許す: しくじっても止まらない, 入: 渡す字, env, 生: 字にせず そのまま }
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

  // ---------- 係の名・置き場に書く文 ----------
  const いつもの係 = () => 決め読む(鍵の名('kakari')) || (process.env.CCR_AGENT_PROXY_ENABLED || fs.existsSync('/mnt/project-files') ? 場.係.箱 : 場.係.手元);
  function 係の名() {
    const k = 取('--係') || いつもの係();
    if (!/^[^\s:：|｜]{1,12}$/.test(k)) 止まる('係の名は12字まで: ' + k);
    return k;
  }
  // 置き場の記録に書いてよい文か（住所・メール・長い番号は入れない。記録は消せないので）
  function 文を見る(s, 長さ, 名) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!s) 止まる(名 + ' が無い');
    if (/^\$\S*$/.test(s)) 止まる(名 + ' が「' + s + '」のまま（変数が ほどけていない。文をそのまま書く）');
    if ([...s].length > 長さ) 止まる(名 + ' は ' + 長さ + '字まで（今 ' + [...s].length + '字）');
    if (/https?:|www\.|[@＠]|\d{7,}/.test(s)) 止まる(名 + ' に 住所・メール・長い番号は入れない（' + (場.わけ || '置き場の記録は消せない') + '）');
    if (場.引用も && 場.引用も('') && 引用(s).length) 止まる(名 + ' に 本人の言葉がそのまま入っている（' + (場.わけ || '置き場の記録は消せない') + '）。' + 言い換え);
    return s;
  }
  // 本人の言葉の引用（名「…」・名 12-27「…」・名の言葉「…」・名が「…」と言った・「…」（名））。3字までの返事（うん・いいよ）と、ボタンや画面の名（名が「載せる」を押す・名の「作業場」）は 引用と見ない
  const 言い換え = '言い換えて: かぎかっこの言葉を消して、頼まれた事だけを自分の字で書く（例「頼まれた事: マイクを送信の左にそろえる」）';
  function 引用(文) {
    if (!(場.言葉の主 || []).length) return []; const 名 = '(?:' + 場.言葉の主.join('|') + ')(?:さん)?', 中 = '「(?![\'"`$])[^「」\\n]{4,}';
    return [名 + '(?:の言葉|談|いわく)?[\\s:：、0-9０-９/.月日時分OK（）()-]{0,16}' + 中, 名 + '[がはも、]{1,2}' + 中 + '」\\s*(?:と|って)(?:言|い[っうわ]|話|頼|書い|返)', 中 + '」[（(][\\s0-9/:.-]*' + 名 + '[\\s0-9/:.、-]*[）)]'].flatMap((r) => String(文).match(new RegExp(r, 'g')) || []);
  }
  // メールの住所。見本の住所（example.com・1字の所）・機械の宛名・ファイルの名（絵@2x.png）は 見ない
  const メール = (文) => (String(文).match(/[A-Za-z0-9][A-Za-z0-9._%+-]*[@＠][A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?![A-Za-z0-9])/g) || []).filter((m) => !/[@＠.]example\.|\.(?:invalid|test|local|png|jpe?g|webp|gif|svg|js|mjs|cjs|ts|css|json|html?|md|mp[34]|webm)$|noreply|^git@|[@＠][a-z]\.[a-z]+$/i.test(m));
  // 出す手だけ: 知らない --旗 を文の一部と思って出してしまわない（使い方を見ようとして 本当に出た事がある）
  function 知らない旗で止まる() { const 列 = av.filter((x) => /^--/.test(x)); if (列.length) 止まる('知らない旗: ' + 列.join(' ') + '。出していない（使い方は node dasu.js を文なしで）'); }
  const 時の字 = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(5, 16).replace('T', ' '); // 日本の時刻 12-27 01:30
  const 前から = (ms) => { const 分 = Math.max(0, Math.round((Date.now() - ms) / 60000)); return 分 < 60 ? 分 + '分前' : 分 < 2880 ? Math.round(分 / 60) + '時間前' : Math.round(分 / 1440) + '日前'; };

  // ---------- 置き場（GitHub）に聞く ----------
  function 置き場の名() { const m = /github\.com[:/]+([^/]+)\/([^/\s]+?)(?:\.git)?\/?$/.exec(git(['remote', 'get-url', 'origin'], { 許す: true }).出 || ''); return m ? m[1] + '/' + m[2] : ''; }
  function 聞く(道) { // gh があれば gh、無ければ curl（公開の置き場なら 鍵は要らない）。どちらもだめなら null
    const 名 = 置き場の名(); if (!名) return null;
    for (const [c, 引] of [['gh', ['api', 'repos/' + 名 + '/' + 道]], ['curl', ['-sS', '--max-time', '25', '-H', 'Accept: application/vnd.github+json', '-H', 'User-Agent: dasu', 'https://api.github.com/repos/' + 名 + '/' + 道]]]) {
      const r = spawnSync(c, 引, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
      if (r.status === 0) { try { const j = JSON.parse(r.stdout); if (!(j && j.message && !Array.isArray(j) && !j.check_runs)) return j; } catch (e) { } }
    }
    return null;
  }

  // ---------- 直しの帳（git の記録）を読む ----------
  function 行にする(sha, ms, 名, 文) {
    const 行 = String(文 || '').split(/\r?\n/), 題 = 行[0] || '', 体 = 行.slice(1);
    const 見 = (k) => 体.map((l) => new RegExp('^' + k + '\\s*[:：]\\s*(.+)$').exec(l.trim())).filter(Boolean).map((m) => m[1]);
    return { sha, ms, 題, 版: 場.版の形 && (場.版の形.exec(題) || [])[1] || '', 係: 見('係')[0] || (場.係を当てる ? 場.係を当てる(名) : '（係の名なし）'), 知らせ: 見('相手へ'), 頼み: 見('頼み')[0] || '' };
  }
  function 帳を読む(数, から) { // 新しい順。から = commit の名札（そこより後だけ）
    const 形 = '--format=%H%x1f%ct%x1f%an%x1f%B%x1e', ほどく = (字) => 字.split('\x1e').map((s) => s.replace(/^\n/, '').split('\x1f')).filter((a) => a.length === 4).map((a) => 行にする(a[0], a[1] * 1000, a[2], a[3]));
    const 先 = 札('origin/main') || 'HEAD';
    if (から && 札(から)) { const r = git(['log', 形, から + '..' + 先], { 許す: true }); if (r.可) return ほどく(r.出).slice(0, 数); } // 手元に目印があれば、そこから先を手元の記録で
    if (git(['rev-parse', '--is-shallow-repository']).出 === 'true' && (Number(git(['rev-list', '--count', 先], { 許す: true }).出) || 0) < 数) { // 浅い写し（Duet の箱）は 置き場に聞く。写しは深くしない
      const j = 聞く('commits?sha=main&per_page=' + Math.min(100, 数));
      if (Array.isArray(j)) return j.map((c) => 行にする(c.sha, Date.parse(c.commit.committer.date), c.commit.author.name, c.commit.message));
    }
    return ほどく(git(['log', '-n', String(数), 形, 先], { 許す: true }).出);
  }
  function 帳を出す(列, 長さ) {
    長さ = 長さ || 110;
    for (const r of 列) {
      const 題 = [...(場.版の形 ? r.題.replace(場.版の形, '') : r.題)];
      言う('  ' + 時の字(r.ms) + ' ' + r.係 + (r.版 ? ' 版' + r.版 : '') + (r.頼み ? ' 〔頼み ' + r.頼み + ' 済み〕' : '') + ' ' + 題.slice(0, 長さ).join('') + (題.length > 長さ ? '…' : '') + ' (' + r.sha.slice(0, 7) + ')');
      for (const s of r.知らせ) 言う('      ↳ 相手へ: ' + s);
    }
  }

  // ---------- 今ここ（枝 ima）。main には入れない。ほかの枝の帳も 同じ口で読み書きする ----------
  function 今を取る(枝) { 枝 = 枝 || 'ima'; const r = git(['fetch', '-q', 'origin', '+refs/heads/' + 枝 + ':refs/remotes/origin/' + 枝], { 許す: true }); return r.可 ? 札('origin/' + 枝) : ''; }
  function 今を読む(枝) {
    枝 = 枝 || 'ima'; const 元 = 今を取る(枝); if (!元) return [];
    const 名 = git(['ls-tree', '-r', '--name-only', 元, '--', 枝 + '/'], { 許す: true }).出.split('\n').filter((n) => /^[a-z]+\/[a-z0-9]+\.json$/.test(n));
    return 名.map((n) => { try { return Object.assign(JSON.parse(git(['show', 元 + ':' + n]).出), { 名: n }); } catch (e) { return null; } }).filter(Boolean).sort((a, b) => b.時 - a.時);
  }
  function 今を書く(変える, わけ, 枝) { // 変える(今の列) → [{名, 中身|null}]。ぶつかったら取り直して もう一度
    枝 = 枝 || 'ima';
    for (let 回 = 0; 回 < 5; 回++) {
      const 元 = 今を取る(枝), 棚 = path.join(os.tmpdir(), 'dasu-ima-' + process.pid + '-' + 回), env = { GIT_INDEX_FILE: 棚 };
      try {
        if (元) git(['read-tree', 元], { env }); else git(['read-tree', '--empty'], { env });
        const 今 = 元 ? 今を読む(枝) : [], 変 = 変える(今); if (!変.length) return true;
        for (const v of 変) {
          if (v.中身 == null) git(['update-index', '--force-remove', v.名], { env });
          else git(['update-index', '--add', '--cacheinfo', '100644,' + git(['hash-object', '-w', '--stdin'], { 入: JSON.stringify(v.中身, null, 1) + '\n' }).出 + ',' + v.名], { env });
        }
        const 木 = git(['write-tree'], { env }).出; if (元 && 木 === git(['rev-parse', 元 + '^{tree}']).出) return true;
        const c = git(['commit-tree', 木].concat(元 ? ['-p', 元] : [], ['-m', わけ]), { env: { GIT_AUTHOR_NAME: 'dasu', GIT_AUTHOR_EMAIL: 'dasu@users.noreply.github.com', GIT_COMMITTER_NAME: 'dasu', GIT_COMMITTER_EMAIL: 'dasu@users.noreply.github.com' } }).出;
        if (git(['push', '-q', 'origin', c + ':refs/heads/' + 枝], { 許す: true }).可) return true;
      } finally { try { fs.unlinkSync(棚); } catch (e) { } }
      寝る(1 + 回);
    }
    return false;
  }
  const 古い = (r) => Date.now() - r.時 > 48 * 3600e3; // 2日たった「今ここ」は、だれかが次に書く時に下げる
  function 自分のid() { const k = 鍵の名('ima-id'); let id = 決め読む(k); if (!/^[a-z0-9]{6,12}$/.test(id)) { id = crypto.randomBytes(4).toString('hex'); 決め書く(k, id); } return id; }
  function 今を置く(中身) { const 名 = 'ima/' + 自分のid() + '.json'; return 今を書く((今) => 今.filter((x) => 古い(x) && x.名 !== 名).map((x) => ({ 名: x.名, 中身: null })).concat([{ 名, 中身 }]), '今ここ'); }
  function 今を下げる() { const 名 = 'ima/' + 自分のid() + '.json'; return 今を書く((今) => 今.filter((r) => r.名 === 名 || 古い(r)).map((r) => ({ 名: r.名, 中身: null })), '下げる'); }
  function 今を出す(自分も) {
    const 名 = 'ima/' + 自分のid() + '.json', 列 = 今を読む().filter((r) => !古い(r) && (自分も || r.名 !== 名));
    if (!列.length) { 言う('  （今 直している人は いない）'); return; }
    for (const r of 列) 言う('  ' + (r.名 === 名 ? '自分' : r.係) + '（' + 前から(r.時) + 'から）' + (r.頼み ? '〔頼み ' + r.頼み + ' 受けた〕' : '') + ' ' + r.文 + (Date.now() - r.時 > 12 * 3600e3 ? ' ※古い。もう止まっているかも' : ''));
  }

  // ---------- 最新を取る（自分の書きかけは 相手の最新の上に のせ直す） ----------
  function 変わった物() { return git(['status', '--porcelain', '-z', '--untracked-files=all']).出.split('\0').filter(Boolean).map((l) => ({ 印: l.slice(0, 2), 道: l.slice(3) })); } // HEAD からの変わり（新しいファイルも）
  function 最新を取る(静か) {
    const r = git(['fetch', '-q', 'origin', 'main'], { 許す: true });
    if (!r.可) { if (/couldn't find remote ref/i.test(r.困)) return { 進んだ: 0, 空: true }; 止まる('置き場から取れない（つながり・権限を見てね）\n' + r.困.trim()); }
    git(['update-ref', 'refs/remotes/origin/main', 'FETCH_HEAD']);
    const 先 = 札('origin/main'), 今 = 札('HEAD'); if (!今) { git(['reset', '-q', '--mixed', 先]); return { 進んだ: 0 }; } if (先 === 今) return { 進んだ: 0 };
    const 自分の = Number(git(['rev-list', '--count', 先 + '..' + 今], { 許す: true }).出) || 0, 相手の = Number(git(['rev-list', '--count', 今 + '..' + 先], { 許す: true }).出) || 0;
    if (自分の > 0) { // まだ出していない commit が手元にある → ほどいて 書きかけに戻す（出す時に1つにまとめる）
      const 元 = git(['merge-base', 今, 先], { 許す: true }).出; if (!元) 止まる('手元の記録が浅くて、置き場と合わせられない。新しく clone し直して、直しを入れ直してね');
      git(['reset', '-q', '--mixed', 元]); if (!静か) 言う('・手元の ' + 自分の + ' つの commit を ほどいて、書きかけに戻した（出す時に1つにまとめる）');
    }
    if (札('HEAD') === 先) return { 進んだ: 0 };
    if (変わった物().length && 場.のせる前) 場.のせる前();
    if (!変わった物().length) { git(['merge', '-q', '--ff-only', 先]); return { 進んだ: 相手の }; }
    // 自分の直しを いったん commit の形で控えて、相手の最新の上に のせ直す（控えの親は手元にあるので、浅い写しでも正しく合わさる）
    git(['add', '-A']); git(['commit', '-q', '--no-verify', '-m', 'dasu-控え（出さない）']); const 控え = 札('HEAD');
    git(['reset', '-q', '--hard', 先]);
    const p = git(['cherry-pick', '-n', 控え], { 許す: true }), ぶ = git(['diff', '--name-only', '--diff-filter=U'], { 許す: true }).出.split('\n').filter(Boolean);
    git(['reset', '-q'], { 許す: true }); // のせた物は 書きかけの形に戻す（ぶつかった所の印 <<<<<<< は ファイルの中に残る）
    if (!p.可) 止まる('相手が同じ所を直していた。次のファイルに ぶつかりの印（<<<<<<<）がある:\n  ' + (ぶ.join('\n  ') || p.困.trim()) + '\n今の手元は「相手の最新 ＋ 自分の直し」。印の所を、相手の側を残して自分の直しを入れ直してから、もう一度 出す。\n合わせる前の自分の形は git show ' + 控え.slice(0, 10) + ' で見られる', 3);
    return { 進んだ: 相手の };
  }

  // ---------- 出す ----------
  function 入れる物を見る(大きくてよい) { // 置き場に入れてはいけない種類・大きすぎる物（鍵らしい字は 鍵らしい字.js で 別に見る）
    const だめ = [], 種 = new RegExp('(^|/)(\\.env[^/]*|\\.dev\\.vars[^/]*|node_modules/.*' + (場.入れない ? '|' + 場.入れない : '') + '|.*\\.(pem|key|p12|keystore|jks|log|tmp))$');
    for (const f of git(['diff', '--cached', '--name-only', '-z', '--diff-filter=AM']).出.split('\0').filter(Boolean)) {
      if (種.test(f)) { だめ.push(f + ': 置き場に入れない種類'); continue; }
      let 大 = 0; try { 大 = fs.statSync(path.join(根, f)).size; } catch (e) { continue; }
      if (大 > 8 * 1024 * 1024 && !大きくてよい) だめ.push(f + ': ' + Math.round(大 / 1048576) + 'MB（大きい。' + (場.大きい時 || '置き場には入れない') + '）');
    }
    return だめ;
  }
  // 足した行の字だけを見る（add してある分）。前からある所・場所を動かしただけの所では止まらない。中身は出さず、場所だけを言う
  const 足した行々 = (引) => { const 列 = []; let 道 = '', 番 = 0, 頭 = false; for (const l of git(['diff', '--cached', '--no-color', '--no-ext-diff', '-U0'].concat(引)).出.split('\n')) { if (l.startsWith('diff --git ')) { 頭 = true; continue; } if (頭 && l.startsWith('+++ ')) { 道 = l.slice(4).replace(/^b\//, '').replace(/\t$/, ''); continue; } const m = /^@@ -\S+ \+(\d+)/.exec(l); if (m) { 番 = +m[1]; 頭 = false; continue; } if (!頭 && l[0] === '+') 列.push({ 道, 番: 番++, 字: l.slice(1) }); } return 列; };
  // 棚の部品と同じ働きを 自分で書き始めた所 → [{ 道, 番, 部品, 何 }]。表 = 部品のしるし。前から その字があるファイルと、とばす(道) が真の所（部品そのもの・試し）は 言わない
  function 自作を見る(表, とばす) {
    const 見 = {}, 出 = [], 前は = {}, 前の = (道) => (道 in 前は ? 前は[道] : (前は[道] = git(['show', 'HEAD:' + 道], { 許す: true }).出 || ''));
    for (const x of 足した行々([])) { if (とばす && とばす(x.道)) continue; for (const t of 表) { const k = x.道 + '\n' + t.部品; if (見[k] || !t.形.test(x.字)) continue; 見[k] = 1; if (!t.形.test(前の(x.道))) 出.push({ 道: x.道, 番: x.番, 部品: t.部品, 何: t.何 }); } }
    return 出;
  }
  function 足した字を見る(鍵) {
    const 行々 = 足した行々;
    const 所 = (x) => x.道 + ':' + x.番, だめ = [], 見つけた = [];
    if (鍵) for (const x of 行々(['--text'])) if (鍵.ある(x.字)) だめ.push(所(x) + ' 鍵らしい字（鍵は置き場に入れない。門の秘密にだけ置く）');
    for (const x of 行々([])) { // こちらは絵や声（字でない物）を見ない
      if (!/\.min\.|(^|\/)(LICENSE|NOTICE)/i.test(x.道)) メール(x.字).forEach((字) => 見つけた.push({ 字, 何: 所(x) + ' メールの住所（消すか、見本なら a@example.com に）' }));
      if (場.引用も && 場.引用も(x.道)) 引用(x.字).forEach((字) => 見つけた.push({ 字, 何: 所(x) + ' 本人の言葉' }));
    }
    const 前 = 見つけた.length ? git(['grep', '-hIF', '-f', '-', 'HEAD'], { 許す: true, 入: [...new Set(見つけた.map((x) => x.字))].join('\n') + '\n' }).出 : ''; // もう置き場にある字は、動かしただけ
    for (const x of 見つけた) if (!前.includes(x.字) && !だめ.includes(x.何)) だめ.push(x.何);
    if (だめ.some((s) => / 本人の言葉$/.test(s))) だめ.push('↑ ' + 言い換え);
    return だめ;
  }
  // 今の HEAD を main へ。true = 入った。false = 相手が先に出したので ほどいた（取り直して もう一度）。つながらない時は止まる
  function 押す(回) {
    let p = null; const 先に = () => /rejected|fetch first|non-fast-forward/.test(p.困), sha = 札('HEAD');
    for (let i = 0; i < 3; i++) { p = git(['push', '-q', 'origin', 'HEAD:main'], { 許す: true }); if (p.可 || 先に()) break; 寝る(4 * (i + 1)); }
    if (p.可) { git(['update-ref', 'refs/remotes/origin/main', sha]); 決め書く(鍵の名('mita'), sha); return true; }
    if (先に() && 回 < 4) { 言う('・出す間に相手が先に出した。取り直して もう一度（' + 回 + '回目）'); git(['reset', '-q', '--mixed', 'HEAD~1']); return false; }
    return 止まる('main に入れられなかった。commit は手元にある（' + sha.slice(0, 7) + '）。つながり・権限を見てから、もう一度 出す\n' + p.困.trim(), 2);
  }
  function 組み立てを見る(sha) { // Cloudflare の組み立て（Workers Builds）が通るまで見る。8分まで
    if (!置き場の名()) return '見ていない（置き場が GitHub でない）';
    let 見た = false;
    for (let i = 0; i < 48; i++) {
      寝る(i < 6 ? 8 : 10);
      const j = 聞く('commits/' + sha + '/check-runs'); if (!j || !j.check_runs) { if (i > 4 && !見た) return '見られなかった（置き場に聞けない）'; continue; }
      見た = true; const w = j.check_runs.filter((c) => /Workers Builds/.test(c.name));
      if (!w.length) { if (場.いくつもの物 && i >= 9) return 'Cloudflare の組み立てが見つからない（この物を まだ Cloudflare につないでいない時は これで合っている）'; continue; }
      if (w.every((c) => c.status === 'completed')) { const 落 = w.filter((c) => c.conclusion !== 'success'); return 落.length ? '落ちた（' + 落.map((c) => 場.いくつもの物 ? c.name.replace(/^Workers Builds:\s*/, '') : c.conclusion).join('・') + '）' : '通った' + (場.いくつもの物 ? '（' + w.length + 'つ）' : ''); }
    }
    return '8分たっても終わらない';
  }
  return { 取, 取みな, 旗, 言う, 止まる, 寝る, git, 札, 決め読む, 決め書く, 決め消す, いつもの係, 係の名, 文を見る, 知らない旗で止まる, 時の字, 前から, 置き場の名, 聞く, 帳を読む, 帳を出す, 今を読む, 今を書く, 今を置く, 今を下げる, 今を出す, 変わった物, 最新を取る, 入れる物を見る, 足した字を見る, 自作を見る, 引用, メール, 押す, 組み立てを見る };
});
