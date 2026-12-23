// ノーツの荷を作る（12-24 セツナ。Duet の thread 用）。 node notes-no-dougu/荷を作る.js 紙.txt [紙2.txt…] --出す <置き場> [--前 <前の荷の JSON（知らせ_*.json を並べた配列か、その入った置き場）>] [--帳 <ノーツの帳_*.json>] [--時 YYYYMMDD-HHMMSS]
//   紙は ==== の行で1スレずつ区切る。形は 直しの束_ノーツの形_1224/ノーツの形.js の 見本・書き方（node notes-no-dougu/荷を作る.js 見本）。係: 愛莉 と書いた紙だけ、答えが愛莉へ届く
//   だめな所が1つでもあれば、わけを全部出して、何も作らない。通ったら 知らせ_<id>.json を作る（宿が一度に受けとるのは新しい10個までなので、1つに2000字まで詰める）。置くのは Drive の 本館の箱/知らせ（作る人が自分で）
'use strict';
const fs = require('fs'), path = require('path'), N = require('./直しの束_ノーツの形_1224/ノーツの形.js');
const av = process.argv.slice(2); if (av[0] === '帳') { console.log(JSON.stringify(N.帳にする(fs.readdirSync(av[1]).filter((n) => /^知らせ_.*\.json$/.test(n)).map((n) => JSON.parse(fs.readFileSync(path.join(av[1], n), 'utf8')))))); process.exit(0); } // 帳 <荷の置き場> → ノーツの帳（書く番の覚え）を出す
if (av[0] === '見本' || !av.length) { console.log(N.見本 + '\n\n' + N.書き方); process.exit(0); }
const 取 = (k) => { const i = av.indexOf(k); return i < 0 ? '' : av.splice(i, 2)[1]; }; const 先 = 取('--出す'), 前道 = 取('--前'), 時の字 = 取('--時'), 帳道 = 取('--帳');
let 荷 = []; if (前道) 荷 = fs.statSync(前道).isDirectory() ? fs.readdirSync(前道).filter((n) => /^知らせ_.*\.json$/.test(n)).map((n) => JSON.parse(fs.readFileSync(path.join(前道, n), 'utf8'))) : JSON.parse(fs.readFileSync(前道, 'utf8'));
const 前 = N.前を拾う(荷), 帳の = 帳道 ? N.帳から(JSON.parse(fs.readFileSync(帳道, 'utf8'))) : []; for (const x of 帳の) { const y = 前.find((z) => z.id === x.id); if (!y) 前.push(x); else if (!y.機能) y.機能 = x.機能; }
const 紙々 = av.flatMap((p) => fs.readFileSync(p, 'utf8').split(/^====\s*$/m)).map((s) => s.trim()).filter(Boolean), 出 = []; let だめ = 0;
for (const 紙 of 紙々) {
  const 係 = (紙.match(/^係\s*[:：]\s*(\S+)/m) || [])[1] || '', r = N.読む(紙.replace(/^係\s*[:：].*\n?/m, ''), { 係, 宿の側: true, 前 });
  if (r.続き && !前.some((x) => x.id === r.続き)) r.止.push('続き の元が、前のノーツに見つからない: ' + r.続き);
  if (r.札) r.止.push('掛け合いが無い');
  if (r.止.length) { だめ++; console.error('✗ ' + (r.題 || '続き ' + r.続き) + '\n  ・' + r.止.join('\n  ・')); continue; }
  出.push(r); if (!r.続き) 前.push({ id: '（この荷の中）', 題: r.題, 機能: r.機能, 直し: r.直し, 版: r.版 });
}
if (だめ) { console.error('だめな紙 ' + だめ + '。何も作っていない'); process.exit(1); }
// 詰める: 1つの荷に 1950字まで・12スレまで（並びは変えない）
const 束 = []; for (const r of 出) { const 末 = 束[束.length - 1]; if (末 && 末.length < 12 && 末.map((x) => x.文).join('\n').length + 1 + r.文.length <= 1950) 末.push(r); else 束.push([r]); }
const 二 = (n) => ('0' + n).slice(-2), 始 = 時の字 ? Date.parse(時の字.replace(/^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)$/, '$1-$2-$3T$4:$5:$6+09:00')) : Date.now();
if (!先) { 束.forEach((b, i) => console.log((i + 1) + '荷目 ' + b.map((r) => r.文).join('\n').length + '字: ' + b.map((r) => r.題 || '続き').join(' / '))); process.exit(0); }
fs.mkdirSync(先, { recursive: true });
束.forEach((b, i) => { const t = 始 + i * 1000, d = new Date(t + 9 * 3600e3), id = d.toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + require('crypto').randomBytes(4).toString('hex').slice(0, 4), 文 = b.map((r) => r.文).join('\n'); fs.writeFileSync(path.join(先, '知らせ_' + id + '.json'), JSON.stringify({ 形: '知らせ1', id, だれ: '愛莉', 文, 時刻ms: t })); console.log('知らせ_' + id + '.json ' + 文.length + '字: ' + b.map((r) => r.題 || '続き').join(' / ')); });
