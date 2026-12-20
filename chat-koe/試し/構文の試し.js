// 宿（chat-koe）の構文の試し（戻り止め・頼み105）。使い方:  node chat-koe/試し/構文の試し.js
// ・chat-koe の下の .js（塊・配線・土台・帳面・受け口・sw）を1つずつ node --check して、書き間違いが1つでもあれば終了コード 1
// ・頼み105: 帽子の会議.js が書きかけの瞬間に点検に当たって赤になった。出す前に、書き終えた形で全部通ることを確かめる
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const 根 = path.resolve(__dirname, '..');
const 一覧 = [];
(function 歩く(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') 歩く(p); } else if (e.name.endsWith('.js')) 一覧.push(p);
  }
})(根);
const 落ち = [];
for (const f of 一覧) {
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  if (r.status !== 0) { 落ち.push(f); console.log('❌ ' + path.relative(根, f) + '\n' + String(r.stderr).split('\n').slice(0, 4).join('\n')); }
}
console.log(落ち.length ? '❌ 構文が落ちた ' + 落ち.length + ' 件 / 全 ' + 一覧.length + ' 件 → 出さない' : '✅ 構文 全 ' + 一覧.length + ' 件 通った');
process.exit(落ち.length ? 1 : 0);
