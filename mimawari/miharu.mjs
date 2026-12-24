// 出した直後の見張り（12-24 セツナ・けんじ「だめなら前の版に戻す所まで」）。.github/workflows/miharu.yml が main への push のたびに流す。AI なし
//   いまの版を 開くかの試し で見て、3回とも「開かない」時だけ、最後に開いた版を探して modosu.js で戻し、main に出す
//   ・試し自体が動かない（番号2）・チャットの部品の名が変わった（番号3）時は 戻さない ・見ているあいだに だれかが次を出していたら 何もしない（次の版は 次の見張りが見る）
//   ・終わりの番号は いつも 0（GitHub の「Run failed」のメールを けんじに飛ばさない）。何をしたかは commit の文と、朝の一枚の「直したよ」に残る
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync, execFileSync } from 'node:child_process';
const 根 = process.cwd(), git = (...a) => execFileSync('git', a, { cwd: 根, encoding: 'utf8', maxBuffer: 1e9 }).trim(), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'miharu-')), 物 = path.join(仮, 'aku.js'), 言う = s => console.log(s);
try {
  fs.copyFileSync(path.join(根, 'chat-koe/試し/開くかの試し.js'), 物); const 今 = git('rev-parse', 'HEAD');
  const 見る = d => { const r = spawnSync(process.execPath, [物, d], { encoding: 'utf8', timeout: 240e3, env: process.env }), 字 = String(r.stdout || ''); return { 番号: r.status == null ? 2 : r.status, だめ: (字.split('\n').find(l => /^❌/.test(l)) || '').slice(0, 200), 字 }; };
  let 前の = null, 回 = 0; for (; 回 < 3; 回++) { 前の = 見る(根); 言う('--- ' + (回 + 1) + '回目: ' + 前の.番号 + '\n' + 前の.字.trim()); if (前の.番号 !== 1) break; }
  if (前の.番号 !== 1) 言う(前の.番号 === 2 ? '（見られなかった。戻さない）' : '✅ この版は開く');
  else {
    const 列 = git('log', '--first-parent', '-30', '--format=%H', 'HEAD~1', '--', 'chat-koe', ':(glob)yado-*.js', 'wrangler.jsonc').split('\n').filter(Boolean).slice(0, 8); let 先 = '';
    for (const c of 列) { const d = path.join(仮, c.slice(0, 7)); git('worktree', 'add', '-q', '--detach', d, c); let r = 見る(d); if (r.番号 === 1) r = 見る(d); 言う('昔の ' + c.slice(0, 7) + ': ' + r.番号); try { git('worktree', 'remove', '--force', d); } catch (e) { } if (r.番号 === 0 || r.番号 === 3) { 先 = c; break; } }
    if (!先) 言う('❌ 前の8つにも 開く版がない。試しの方がおかしいかもしれないので、戻さない');
    else { git('fetch', '-q', 'origin', 'main'); if (git('rev-parse', 'origin/main') !== 今) 言う('（そのあいだに次の版が出た。戻さない）');
      else { const 題 = git('log', '-1', '--format=%s').slice(0, 80), r = spawnSync(process.execPath, ['modosu.js', 先, '--わけ', '出した直後の見張り: 「' + 題 + '」（' + 今.slice(0, 7) + '）が3回とも開かなかった。' + 前の.だめ + '\n直したい時は、この commit を取り消してから 直して出す', '--文', '新しい版が開かなかったから、前の版に戻した', '--出す'], { cwd: 根, encoding: 'utf8' }); 言う((r.stdout || '') + (r.stderr || '')); } }
  }
} catch (e) { 言う('見張りが途中で止まった: ' + String(e && e.stack || e).slice(0, 600)); }
process.exit(0);
