// 外の株の値 の口の試し（12-23 セツナ）。差しかえ.gs の hibiSotoNoKabu_ を、にせの表と にせの時計の上で動かす。本物の Google には触らない。使い方: node hibi-no-kuchi/外の株の口の試し.js [組んだフォルダ]（渡すと 組んだ物の上で）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2], 源 = fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), 通した = new Set();
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補).slice(0, 700))); };
let 今 = 0, 表 = null, 回 = 0, 行々 = null; const 紙 = {}, 開いた = new Set();
class D extends Date { constructor(...a) { if (a.length) super(...a); else super(今); } static now() { return 今; } }
const c = vm.createContext({ JSON, Math, String, Array, Object, Number, Date: D, PropertiesService: {}, DriveApp: {}, DocumentApp: {},
  Utilities: { formatDate: (d, z, f) => { if (z !== 'Asia/Tokyo' || f !== 'HH:mm') throw new Error('形'); return new Date(d.getTime() + 9 * 3600e3).toISOString().slice(11, 16); } },
  塊_株の見張り_読む: (名, 既) => { 開いた.add(名); return 名 in 紙 ? JSON.parse(紙[名]) : 既; }, 塊_株の見張り_書く: (名, x) => { 開いた.add(名); 紙[名] = JSON.stringify(x); },
  塊_株の見張り_数: s => { const n = Number(String(s == null ? '' : s).replace(/,/g, '')); return isFinite(n) && String(s).trim() !== '' ? n : null; },
  honkanCalcSheet_: (名, 行) => { 回++; 行々 = 行; if (表 === '止') throw new Error('表を読めない'); return { 行: 行.map((r, i) => [r[0]].concat(表 === '空' ? ['', '', '', ''] : 表(r[0], i))), 待ち: 表 === '空' ? 3 : 0 }; } });
{ const 代 = Object.assign({}, c); vm.runInContext(源, c); Object.assign(c, 代); } /* 組んだ物でも、帳と表だけは にせの物に戻す */ const 呼ぶ = () => { const r = JSON.parse(JSON.stringify((組 ? vm.runInContext('hibiChoku_', c)('外の株', '値') : vm.runInContext('hibiSotoNoKabu_', c))())); if (r.日々 && Object.keys(r.日々).length) 通した.add('外の株/値'); return r; }, 時 = s => { 今 = Date.parse(s + '+09:00'); };
const 値 = (p, 前, 率, 始) => (x, i) => [String(p + i), String(前 + i), String(率), 始 ? String(始 + i) : ''];
const 間 = d => { const t = vm.runInContext('hibiBeiJikan_', c)(d); return t && [t.始, t.終].map(x => new Date(x + 9 * 3600e3).toISOString().slice(5, 16)).join('〜'); };
見る('取引の時間: 冬は 23:30〜翌6:00', 間('2026-12-22') === '12-22T23:30〜12-23T06:00', 間('2026-12-22'));
見る('取引の時間: 夏は 22:30〜翌5:00（変わり目も）', 間('2027-03-12') === '03-12T23:30〜03-13T06:00' && 間('2027-03-15') === '03-15T22:30〜03-16T05:00' && 間('2027-11-05') === '11-05T22:30〜11-06T05:00' && 間('2027-11-08') === '11-08T23:30〜11-09T06:00');
見る('早じまい・休みの日・土日', 間('2026-12-24') === '12-24T23:30〜12-25T03:00' && !間('2026-12-25') && !間('2026-12-26') && !間('2026-12-27'));
時('2026-12-23T09:00'); 表 = 値(137.85, 148.5, -7.17); let r = 呼ぶ();
見る('朝に開くと、アメリカの 12/22 の終わりの値と 前の日の値が入る', r.日々['2026-12-22'].ANT.値 === 137.85 && r.日々['2026-12-22'].ANT.率 === -7.17 && !('時' in r.日々['2026-12-22'].ANT) && r.日々['2026-12-21'].ANT.値 === 148.5 && Object.keys(r.日々['2026-12-22']).length === 7, r);
見る('表の式は7行5列・1つ200字まで', 行々.length === 7 && 行々.every(x => x.length === 5 && x.every(y => y.length <= 200)) && 行々[0][1] === '=IFERROR(GOOGLEFINANCE("NASDAQ:ANT","price"),"")', 行々);
時('2026-12-23T22:00'); 呼ぶ(); 見る('終わりの値を取ったら、次に始まるまで表を読みに行かない', 回 === 1, 回);
時('2026-12-23T23:40'); 呼ぶ(); 見る('始まって20分は、前の日の値を今日の物と間違えないよう待つ', 回 === 1, 回);
時('2026-12-24T00:10'); 表 = 値(140, 137.85, 1.56, 139); r = 呼ぶ(); 見る('始まりの値段も入る（取れない日は付けない）', r.日々['2026-12-23'].ANT.始 === 139 && !('始' in r.日々['2026-12-22'].ANT), r); 見る('取引の途中の値には 日本の時刻が付く・前の日の率は消えない', 回 === 2 && r.日々['2026-12-23'].ANT.時 === '00:10' && r.日々['2026-12-22'].ANT.率 === -7.17, r);
時('2026-12-24T00:25'); 呼ぶ(); 見る('20分たつまでは、覚えた値を返す', 回 === 2, 回); 時('2026-12-24T00:31'); 呼ぶ(); 見る('20分たったら取り直す', 回 === 3, 回);
時('2026-12-24T06:30'); 表 = 値(141, 137.85, 2.29); r = 呼ぶ(); 見る('終わったら 時刻の印が取れて 終わりの値になる', r.日々['2026-12-23'].ANT.値 === 141 && !('時' in r.日々['2026-12-23'].ANT), r);
時('2026-12-28T10:00'); 表 = 値(150, 145, 3.4); r = 呼ぶ(); 見る('休みの日と土日は飛ばす（金曜が休みなら木曜の値）', JSON.stringify(Object.keys(r.日々).sort()) === '["2026-12-21","2026-12-22","2026-12-23","2026-12-24"]' && r.日々['2026-12-24'].ANT.値 === 150, r);
時('2026-12-29T00:00'); 表 = '空'; let n = 回; r = 呼ぶ(); 見る('値が空の時は 0円を書かず、わけを返す', !r.日々['2026-12-28'] && !!r.わけ, r); 時('2026-12-29T00:04'); 表 = '止'; r = 呼ぶ(); 見る('3分たてば取り直す・表が止まっても前の値は返る', 回 === n + 2 && r.日々['2026-12-24'].ANT.値 === 150 && /読めない/.test(r.わけ), [回 - n, r]);
表 = 値(1, 1, 0); for (let d = Date.parse('2026-12-29T07:00:00+09:00'), i = 0; i < 260; i++) { 今 = d + i * 864e5; r = 呼ぶ(); } 見る('覚えるのは120日ぶんまで', Object.keys(r.日々).length === 120, Object.keys(r.日々).length);
見る('触る帳は 外の値の帳 だけ（練習の帳・値の帳は開かない）', JSON.stringify([...開いた]) === '["外の値の帳.json"]', [...開いた]);
{ const 前 = fs.readFileSync(path.join(__dirname, '..', 'chat-koe', '塊', '株の見張り.js'), 'utf8'), 拾 = 名 => JSON.parse(new RegExp(名 + ' = (\\[[^\\]]*\\])').exec(前)[1]), 米 = [...前.matchAll(/コード: "([A-Z]+)"[^\n]*国: "米"|国: "米"[^\n]*コード: "([A-Z]+)"/g)].map(m => m[1] || m[2]);
  見る('休みの日の表が 画面と同じ', JSON.stringify(拾('米の休み')) === JSON.stringify(vm.runInContext('HIBI_米の休み', c)) && JSON.stringify(拾('米の早じまい')) === JSON.stringify(vm.runInContext('HIBI_米の早じまい', c)));
  見る('会社の並びが 画面と同じ', JSON.stringify(米.sort()) === JSON.stringify([...vm.runInContext('HIBI_外の株', c)].sort()), 米); }
if (!失 && 組) console.log('通した道: ' + [...通した].join('・')); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
