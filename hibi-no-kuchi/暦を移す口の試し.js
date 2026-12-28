// 暦（予定を ほかのカレンダーへ移す＝ジャンルをあとから変える）の口の試し（12-28 セツナ・試しの中身は 外の係の下書き）。にせの Google カレンダーだけ。本物の Google には触らない
//   使い方: node hibi-no-kuchi/暦を移す口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); };
const 主 = 'omo' + '@' + 'example.com', 人 = 'hoka' + '@' + 'example.com', 仕 = 'shigoto' + '@' + 'group.calendar.google.com', 見 = 'iwai' + '@' + 'group.v.calendar.google.com', U = n => 'u' + n + '@' + 'google.com';
let 暦々, 移した, 止める = '', r, r1, r2, s; const 写 = x => JSON.parse(JSON.stringify(x)), 無い = () => { throw new Error('Not Found'); };
const 初め = () => { 移した = []; const 作 = (i, 添) => Object.assign({ id: 'u' + i, iCalUID: U(i), status: 'confirmed', summary: '作り物' + i, eventType: 'default', organizer: { self: true } }, 添);
  暦々 = { [主]: { u1: 作(1, { description: 'メモ', attendees: [{ email: 'a' }] }), u2: 作(2, { recurrence: ['RRULE:FREQ=WEEKLY'] }), u2_a: 作(2, { id: 'u2_a', recurringEventId: 'u2' }), u3: 作(3, { organizer: { email: 'dareka' } }), u4: 作(4, { eventType: 'birthday' }), u5: 作(5, { locked: true }) }, [仕]: {}, [人]: { u6: 作(6) }, [見]: {} }; };
const Calendar = {
  CalendarList: { list: o => { if (止める) throw new Error(止める); return { items: [{ id: 主, accessRole: 'owner', primary: true }, { id: 仕, accessRole: 'owner' }, { id: 人, accessRole: 'writer' }, { id: 見, accessRole: 'reader' }].filter(c => o.minAccessRole !== 'writer' || c.accessRole !== 'reader') }; } },
  Events: { list: (c, o) => ({ items: 写(Object.values(暦々[c]).filter(e => e.iCalUID === o.iCalUID)) }), get: (c, i) => 暦々[c][i] ? 写(暦々[c][i]) : 無い(),
    move: (a, i, b, o) => { 移した.push([a, i, b, o]); if (!暦々[a][i]) 無い(); Object.keys(暦々[a]).filter(k => k === i || 暦々[a][k].recurringEventId === i).forEach(k => { 暦々[b][k] = 暦々[a][k]; delete 暦々[a][k]; }); return 写(暦々[b][i]); },
    insert() { throw new Error('写そうとした'); }, remove() { throw new Error('消そうとした'); }, patch() { throw new Error('書きかえようとした'); } } };
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, Calendar, MimeType: {}, ScriptApp: {}, DriveApp: {}, DocumentApp: {}, CalendarApp: {}, UrlFetchApp: {}, Utilities: {}, CacheService: {}, PropertiesService: {}, LockService: {}, ContentService: {}, Logger: {}, Session: {}, Tasks: {} });
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
const 呼 = (する, d) => 写((組 ? vm.runInContext('hibiChoku_', g)('暦', する) : g.hibiKoyomi_(する))(d));

初め();
r = 呼('移し先', { 暦: 主, id: U(1) });
見る('移し先の一覧と予定', r.済 === true && !r.先.some(function (c) { return c.id === 見; }) && r.先.some(function (c) { return c.id === 人 && c.人 === true; }) && r.予定 && r.予定.移せる === true && r.予定.くり === false && r.予定.客 === 1, r);

初め();
r = 呼('移す', { 暦: 主, id: U(1), 先: 仕 });
見る('ふつうに移る・sendUpdatesはnone', r.済 === true && r.暦 === 仕 && r.id === U(1) && 移した.length === 1 && 移した[0][0] === 主 && 移した[0][1] === 'u1' && 移した[0][2] === 仕 && 移した[0][3] && 移した[0][3].sendUpdates === 'none', r);
見る('元から消え移し先にメモと客が残る', !暦々[主].u1 && !!暦々[仕].u1 && !!暦々[仕].u1.description && (暦々[仕].u1.attendees || []).length >= 1, 暦々[仕].u1);

初め();
r1 = 呼('移す', { 暦: 主, id: U(1), 先: 仕 });
r2 = 呼('移す', { 暦: 主, id: U(1), 先: 仕 });
見る('2回届いても済でmoveは1回', r1.済 === true && r2.済 === true && r2.変わらず === true && 移した.length === 1, r2);

初め();
r = 呼('移す', { 暦: 主, id: U(2), 先: 仕 });
見る('くり返しは全部trueが無いと止まる', r.無 === true && r.くり === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(2), 先: 仕, 全部: true });
見る('くり返しは全部trueで元の予定ごと移る', r.済 === true && 移した.length === 1 && 移した[0][1] === 'u2' && !暦々[主].u2 && !!暦々[仕].u2, r);

初め();
r1 = 呼('移す', { 暦: 主, id: U(1), 先: 人 });
見る('ほかの人のカレンダーへは人もtrueが無いと止まる', r1.無 === true && r1.人 === true && 移した.length === 0, r1);
r2 = 呼('移す', { 暦: 主, id: U(1), 先: 人, 人も: true });
見る('ほかの人のカレンダーへ人もtrueで移る', r2.済 === true && 移した.length === 1 && !暦々[主].u1 && !!暦々[人].u1, r2);

初め();
r1 = 呼('移す', { 暦: 人, id: U(6), 先: 仕 });
見る('ほかの人のカレンダーからは人もtrueが無いと止まる', r1.無 === true && r1.人 === true && 移した.length === 0, r1);
r2 = 呼('移す', { 暦: 人, id: U(6), 先: 仕, 人も: true });
見る('ほかの人のカレンダーから人もtrueで移る', r2.済 === true && 移した.length === 1 && !暦々[人].u6 && !!暦々[仕].u6, r2);

初め();
s = 呼('移し先', { 暦: 見, id: U(1) });
r = 呼('移す', { 暦: 主, id: U(1), 先: 見 });
見る('見るだけのカレンダーへは移せない', s.予定 && s.予定.移せる === false && r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(3), 先: 仕 });
見る('ほかの人が作った予定は移せない', r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(4), 先: 仕 });
見る('誕生日は移せない', r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(5), 先: 仕 });
見る('留めた予定は移せない', r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(99), 先: 仕 });
見る('無い予定は移せない', r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(1) });
見る('欄が足りない頼みは止まる', r.無 === true && 移した.length === 0, r);

初め();
r = 呼('移す', { 暦: 主, id: U(1), 先: 主 });
見る('同じカレンダーは止まる', r.無 === true && 移した.length === 0, r);

止める = 'Access Not Configured. accessNotConfigured'; r = 呼('移し先', {}); 止める = '';
見る('Google の側が まだ開いていない時は わけを返す', r.無 === true && /まだ開いていない/.test(r.わけ), r);
if (!失 && 組) console.log('通した道: 暦/移し先・暦/移す\n空でよい道: 暦/移し先'); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
