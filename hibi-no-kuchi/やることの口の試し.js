// やること/直す（入れたあとのやることの 題と期日を その場で書き直す）の口の試し（12-26 セツナ）。にせの Google ToDo だけ。本物の Google には触らない
//   使い方: node hibi-no-kuchi/やることの口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); };
let 書いた = [], やる = {}; const 初め = () => { 書いた = []; やる = { a: { id: 'a', title: '牛乳を買う', notes: '低脂肪', due: '2026-12-24T00:00:00.000Z', status: 'needsAction', position: '01' }, b: { id: 'b', title: '本を返す', status: 'needsAction' }, c: { id: 'c', title: 'あ'.repeat(120) + '見えない後ろ', status: 'needsAction' } }; };
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, MimeType: {}, ScriptApp: {}, DriveApp: {}, DocumentApp: {}, CalendarApp: {}, UrlFetchApp: {}, Utilities: {}, CacheService: {}, PropertiesService: {}, LockService: {}, ContentService: {}, Logger: {}, Session: {},
  Tasks: { Tasks: { get: (l, i) => { if (l !== 'L1' && l !== '@default' || !やる[i]) throw new Error('Not Found'); return JSON.parse(JSON.stringify(やる[i])); }, update: (o, l, i) => { 書いた.push([l, i]); やる[i] = JSON.parse(JSON.stringify(o)); return JSON.parse(JSON.stringify(やる[i])); }, patch() { throw new Error('patch は使わない'); }, insert() { throw new Error('足そうとした'); }, remove() { throw new Error('消そうとした'); } } } });
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
const 口 = 組 ? vm.runInContext('hibiChoku_', g)('やること', '直す') : vm.runInContext('hibiYarukotoNaosu_', g), 呼 = d => JSON.parse(JSON.stringify(口(d))); let 通 = false;
初め(); let r = 呼({ id: 'a', リスト: 'L1', 題: ' 牛乳を\n2本買う ', 期日: '2026-12-28' }); 通 = r.済 === true;
見る('題と期日を直す（改行は1行に）', r.済 && r.題 === '牛乳を 2本買う' && r.期日 === '2026-12-28' && やる.a.title === '牛乳を 2本買う' && やる.a.due === '2026-12-28T00:00:00.000Z', [r, やる.a]);
見る('メモ・まだの印・ほかのやることは そのまま', やる.a.notes === '低脂肪' && やる.a.status === 'needsAction' && やる.a.position === '01' && やる.b.title === '本を返す' && 書いた.length === 1, [やる, 書いた]);
初め(); r = 呼({ id: 'a', リスト: 'L1', 題: '牛乳' }); 見る('題だけ渡せば 期日は変わらない', r.済 && r.期日 === '2026-12-24' && やる.a.due, [r, やる.a]);
初め(); r = 呼({ id: 'a', リスト: 'L1', 期日: '' }); 見る('期日を空にすると 期日なしになる・題は変わらない', r.済 && r.期日 === '' && !('due' in やる.a) && やる.a.title === '牛乳を買う', [r, やる.a]);
初め(); 呼({ id: 'b', リスト: '@default', 題: '本を2冊返す' }); r = 呼({ id: 'b', リスト: '@default', 題: '本を2冊返す' }); 見る('同じ頼みが2回届いても同じ形・いつものリストの名でも直せる', r.済 && やる.b.title === '本を2冊返す' && Object.keys(やる).length === 3, やる);
初め(); r = 呼({ id: 'c', リスト: 'L1', 題: '短くした' }); 見る('一覧で見えていなかった 121字より後ろは消さない', やる.c.title === '短くした見えない後ろ', やる.c.title);
初め(); const だめ = [{}, null, { id: 'a', 題: 'x' }, { リスト: 'L1', 題: 'x' }, { id: 'a', リスト: 'L1', 題: ' \n ' }, { id: 'a', リスト: 'L1', 期日: '12/28' }, { id: 'a', リスト: 'L1' }, { id: 'zz', リスト: 'L1', 題: 'x' }].map(呼); 見る('形のちがう頼み・からっぽの題・無いやることは わけを返して 何も書かない', だめ.every(x => x.無 && x.わけ) && !書いた.length, [だめ, 書いた]);
if (!失 && 組 && 通) console.log('通した道: やること/直す'); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
