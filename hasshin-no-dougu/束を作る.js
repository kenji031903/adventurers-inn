// 発信の束を作る（12-27 セツナ。けんじ「発信用に漫画作ってってお願いしたら作って入れてくれる形」）
//   使い方: node hasshin-no-dougu/束を作る.js 紙.json --出す <フォルダ> [--このまま]
//   紙.json = [{ "文": "Xに出す文の全部", "角": "4コマ", "場面": { "題", "添え", "コマ": [{ "せりふ": [{ "だれ", "言葉", "表情", "大きく" }], "出る", "地", "光", "寄" } ×4] } }, …] … 漫画はこの形で書く（書き方は 読んでね.md）。絵は宿が描く。コマもせりふも、あとから宿で直せる
//            漫画でない画像は [{ "文": "Xに出す文の全部", "絵": ["漫画.jpg"], "替": "絵が見えない人のための1文", "角": "4コマ", "後ろ": false }, …]（絵の道は 紙.json のある所から。絵の無い本は 文 だけ）。4コマを1枚の絵だけで入れると 宿で直せないので、止める（どうしても1枚の絵でよい時だけ "一枚絵": true）
//   ・宿が下書きに付ける「気になる所」を先に見る。あれば わけを全部出して、何も作らない（読んで よければ --このまま）
//   ・絵は JPEG で1枚110万バイトまで。ちがう形・重い絵は、Python の Pillow があれば自分で直す（元の絵は変えない）
//   ・できた 発信の束_日付-時刻.json を、名前を変えずに 発信の箱へ置く。📣 発信 を開くと下書きに並ぶ。Xに出るのは けんじが「まとめてOK」を押してから
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'), { pathToFileURL } = require('url');
const 引 = process.argv.slice(2), 値 = 名 => { const i = 引.indexOf(名); return i < 0 ? '' : 引.splice(i, 2)[1] || ''; }, 出す = 値('--出す'), このまま = 引.includes('--このまま'), 紙の道 = 引.find(x => !x.startsWith('--')), 上限 = 1100000;
const 終 = 列 => { console.log('✕ 作らなかった\n' + 列.map(x => '  ・' + x).join('\n')); process.exit(1); };
const 直す = `import sys
from PIL import Image
a = Image.open(sys.argv[1]); a.load()
if a.mode in ('RGBA', 'LA', 'P'):
    a = a.convert('RGBA'); b = Image.new('RGB', a.size, (255, 255, 255)); b.paste(a, mask=a.split()[3]); a = b
a = a.convert('RGB')
import os
for q in (90, 84, 78, 70, 60):
    a.save(sys.argv[2], 'JPEG', quality=q, optimize=True)
    if os.path.getsize(sys.argv[2]) <= int(sys.argv[3]): break`;
function 絵を読む(道, 仮) {
  if (!fs.existsSync(道)) throw new Error('絵が無い: ' + 道); let b = fs.readFileSync(道); const よい = b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff && b.length <= 上限; if (よい(b)) return b;
  const 先 = path.join(仮, 'e' + Math.random().toString(36).slice(2) + '.jpg'); for (const p of ['python', 'python3', 'py']) { const r = spawnSync(p, ['-c', 直す, 道, 先, String(上限)], { encoding: 'utf8' }); if (r.status === 0 && fs.existsSync(先)) { b = fs.readFileSync(先); if (よい(b)) return b; } }
  throw new Error('JPEG（110万バイトまで）に直せなかった: ' + 道);
}
(async () => {
  if (!紙の道 || !出す) 終(['使い方: node hasshin-no-dougu/束を作る.js 紙.json --出す <フォルダ> [--このまま]']); if (!fs.existsSync(出す) || !fs.statSync(出す).isDirectory()) 終(['出すフォルダが無い: ' + 出す]);
  let 紙; try { 紙 = JSON.parse(fs.readFileSync(紙の道, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { 終(['紙が読めない: ' + e.message]); } if (紙 && Array.isArray(紙.下書き)) 紙 = 紙.下書き; if (!Array.isArray(紙) || !紙.length || 紙.length > 60) 終(['紙は 1〜60本の並び（[ … ]）で書く']);
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'taba-')), だめ = [], 気々 = [], 本 = []; fs.copyFileSync(path.join(__dirname, '..', 'yado-hasshin.js'), path.join(仮, 'h.mjs')); fs.copyFileSync(path.join(__dirname, '..', 'yado-soto.js'), path.join(仮, 'yado-soto.js')); const m = await import(pathToFileURL(path.join(仮, 'h.mjs'))), よこ = require('../chat-koe/塊/よこ漫画.js'), 形 = require('../chat-koe/塊/場面の形.js'), 描 = require('../chat-koe/塊/四コマ.js');
  // 簡単な書き方（せりふ）を、人と吹き出しの場所まで決めた場面にする
  const 場面に = b => { if (!b) return null; const 簡 = (b.コマ || []).some(k => k && Array.isArray(k.せりふ)), o = 簡 ? よこ.起こす(Object.assign({ 作り話: true }, b)) : b, わけ = 形.見る(o); if (わけ.length) throw new Error('場面: ' + わけ.join('・')); if (!m.場面を整える(o)) throw new Error('場面の形が読めない'); return o; };
  紙.forEach((x, i) => {
    const 頭 = (i + 1) + '本目: ', 文 = x && typeof x.文 === 'string' ? x.文.trim() : ''; if (!文) return だめ.push(頭 + '文が無い'); const 絵々 = [].concat(x.絵 || []), 替 = [].concat(x.替 || []); if (絵々.length > 4) return だめ.push(頭 + '絵は4枚まで'); const 絵 = []; let 場面 = null, 場面元 = null; try { 場面 = 場面に(x.場面); 場面元 = 場面に(x.場面元); } catch (e) { return だめ.push(頭 + e.message); } if (場面 && 絵々.length) return だめ.push(頭 + '場面 と 絵 は どちらか1つ（描いてある絵に部品を付ける時は 場面元）'); if (絵々.length && !場面元 && !x.一枚絵 && /^(4コマ|漫画|)$/.test(String(x.角 || ''))) return だめ.push(頭 + '4コマは 絵でなく 場面 で書く（1枚の絵だと、宿でコマやせりふを直せない。漫画でない画像なら "一枚絵": true）');
    絵々.forEach((p, n) => { try { if (!替[n]) throw new Error('替（絵の説明の1文）が無い'); 絵.push({ e: 'data:image/jpeg;base64,' + 絵を読む(path.resolve(path.dirname(紙の道), String(p)), 仮).toString('base64'), 替: String(替[n]) }); } catch (e) { だめ.push(頭 + e.message); } });
    const 中 = m.形にする('X', { 文, 絵: null, 場面 }), 気 = m.見はる('X', 中, null, 本.map(y => y.文)).concat(m.分かるか(中), ...替.map(t => m.見はる('X', { 文: String(t) }, null, []))); [...new Set(気)].forEach(t => 気々.push(頭 + t));
    本.push(Object.assign({ 先: 'X', 文, 角: String(x.角 || (絵.length || 場面 ? '4コマ' : '')).slice(0, 12) }, 絵.length ? { 絵 } : {}, 場面 ? { 場面 } : {}, 場面元 && 絵.length ? { 場面元 } : {}, x.後ろ ? { 後ろ: true } : {}));
  });
  fs.rmSync(仮, { recursive: true, force: true }); if (だめ.length || 気々.length && !このまま) 終(だめ.concat(気々.map(t => t + (このまま ? '' : '（よければ --このまま）'))));
  const 時 = new Date(Date.now() + 9 * 36e5).toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 13); let 先 = '', n = 0; do 先 = path.join(出す, '発信の束_' + 時 + (n ? '-' + n : '') + '.json'); while (fs.existsSync(先) && ++n);
  fs.writeFileSync(先, JSON.stringify({ 形: '発信の束', 下書き: 本 })); console.log('○ ' + 先 + '\n  ' + 本.length + '本（絵 ' + 本.reduce((a, x) => a + (x.絵 || []).length, 0) + '枚・部品で描く漫画 ' + 本.filter(x => x.場面 || x.場面元).length + '本）・' + Math.round(fs.statSync(先).size / 1024) + 'KB' + 本.filter(x => x.場面).map(x => '\n  ' + 描.替わりの字(x.場面)).join('') + (気々.length ? '\n  気になる所（そのまま入れた）:\n' + 気々.map(t => '  ・' + t).join('\n') : ''));
})();
