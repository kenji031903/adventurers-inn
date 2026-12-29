// 傷みの試し（12-29）: 前からの傷みの控え（傷み.js）が、控えの行だけを 数えず、新しく落ちた所・途中で止まった所は 必ず だめにするか。node だけで動く
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { 分ける, 読む } = require('./傷み.js');
let 落ち = 0;
const 見る = (名, ok, 補) => { console.log((ok ? '✅ ' : '❌ ') + 名 + (ok || !補 ? '' : ' ← ' + JSON.stringify(補))); if (!ok) 落ち++; };
const 控え = [{ 試し: 'A', 行: '既知', わけ: '調査中', 日: '2026-12-29' }, { 試し: 'B', 行: '他試し', わけ: '調査中', 日: '2026-12-29' }];

const r1 = 分ける('A', '❌ 既知 ← 補足\n❌ 3 落ち\n❌ 落ちた 2 件\n❌ 2 件', 1, 控え);
見る('控えの行だけなら 新しい落ちは無い（補足・まとめの行は数えない）', r1.新.length === 0 && r1.前.length === 1 && r1.前[0].行 === '既知', r1);
const r2 = 分ける('A', '❌ 未知\n❌ 他試し', 1, 控え);
見る('控えに無い行は新しい落ち。ほかの試しの控えは使わない', r2.新.length === 2 && r2.前.length === 0, r2);
const r3 = 分ける('A.js:組1', '❌ 既知\n❌ 未知\n❌ 未知', 1, 控え);
見る('両方落ちたら 新しい方だけ（名に .js と :組 が付いていても当たる）', r3.新.length === 2 && r3.新.every((l) => l.includes('未知')) && r3.前.length === 1, r3);
const r4 = 分ける('A', '✅ 既知 ← ok', 0, 控え);
見る('控えの行が通ったら「直った」に入る', r4.新.length === 0 && r4.直った.length === 1 && r4.直った[0].行 === '既知', r4);
const r5 = 分ける('A', '', 1, 控え);
見る('終わりの番が1で ❌ が無ければ 途中で止まった', r5.新.length === 1 && r5.新[0].includes('途中で止まった'), r5);
const r6a = 分ける('A', '❌ 既知\n❌ 止まった', 1, 控え), r6b = 分ける('A', '❌ 既知\nError: boom\n    at f (a.js:1:1)', 1, 控え);
見る('途中で止まった時は 控えの行だけでも だめ', r6a.止まった && r6a.新.length >= 1 && r6b.止まった && r6b.新.length >= 1, { r6a, r6b });
const 長 = 'あ'.repeat(5000), r7 = 分ける('A', '❌ ' + 長, 1, [{ 試し: 'A', 行: 長, わけ: '長文', 日: '2026-12-29' }]);
見る('とても長い題でも当たる', r7.新.length === 0 && r7.前.length === 1, r7.新.length);
const tmp = path.join(os.tmpdir(), 'yado-itami-tameshi.json'); // いつも同じ名に書く（たまらない）
fs.writeFileSync(tmp, JSON.stringify([{ 試し: 'A', 行: '正', わけ: '理由', 日: '2026-12-29' }, { 試し: 'A', 行: 'わけ無', 日: '2026-12-29' }, { 試し: 'A', 行: '日無', わけ: '理由' }, { 試し: 'A', 行: '日不正', わけ: '理由', 日: '12-29' }]));
{ const 読 = 読む(tmp); 見る('わけ・日の無い控えは 使わない', 読.length === 1 && 読[0].行 === '正', 読); }
見る('本物の控えは ぜんぶ形がそろっている・その試しがある', (() => { let a = []; try { a = JSON.parse(fs.readFileSync(path.join(__dirname, '傷み.json'), 'utf8')); } catch (e) { return false; } return 読む().length === a.length && a.every((x) => fs.existsSync(path.join(__dirname, x.試し + '.js'))); })());
console.log(落ち ? '❌ ' + 落ち + ' 落ち' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
