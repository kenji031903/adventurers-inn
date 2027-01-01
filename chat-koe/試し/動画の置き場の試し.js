// 動画の置き場の試し（Node だけ。端末の置き場と窓の鍵は にせ物）: node 試し/動画の置き場の試し.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', '塊', '動画の置き場.js'), 'utf8');
const mkF = (s) => ({ size: s.length, stream: () => ({ pipeTo: async (w) => w.write(s) }) });
function load(opt = {}) {
  const files = new Map(), win = {};
  const dir = {
    getDirectoryHandle: async () => dir,
    getFileHandle: async (k, o) => {
      if (!files.has(k) && !(o && o.create)) throw new Error('no');
      if (!files.has(k)) files.set(k, ''); // 本物と同じ: 作った時に 空の物ができる（片づけ忘れを見つけるため）
      return {
        createWritable: async () => ({ write: (v) => files.set(k, v) }),
        getFile: async () => { const v = files.get(k); return { size: opt.badSize ? v.length + 1 : v.length, data: v }; }
      };
    },
    removeEntry: async (k) => { files.delete(k); },
    keys: () => files.keys()
  };
  const storage = opt.noDir ? {} : { estimate: async () => ({ quota: opt.quota ?? 1e9, usage: opt.usage ?? 0 }), getDirectory: async () => dir };
  const locks = { request: async (_, o, cb) => cb(o && o.ifAvailable && opt.busy ? null : {}) };
  vm.runInNewContext(src, { window: win, navigator: { storage, locks } });
  return { 倉: win.動画の置き場, files };
}
(async () => {
  let ok = 0, ng = 0;
  const chk = (m, c) => { c ? ok++ : ng++; console.log((c ? '○ ' : '❌ ') + m); };
  {
    const { 倉 } = load(), long = 'あ'.repeat(50000);
    const r1 = await 倉.残す(mkF(long)), d1 = await 倉.残す(mkF('同じ')), d2 = await 倉.残す(mkF('同じ'));
    chk('残した物が 同じ中身で読める', (await 倉.読む(r1.鍵)).data === long);
    chk('同じ物を2回残しても 別の鍵で両方読める', d1.鍵 !== d2.鍵 && (await 倉.読む(d1.鍵)).data === '同じ' && (await 倉.読む(d2.鍵)).data === '同じ');
    chk('無い鍵は null', (await 倉.読む('')) === null && (await 倉.読む('ない')) === null);
  }
  {
    const { 倉, files } = load({ quota: 200e6 }), r = await 倉.残す(mkF('a'));
    chk('空きが足りない時は 残さず わけを言う', /空き/.test(r.わけ || '') && files.size === 0);
  }
  {
    const { 倉, files } = load({ badSize: true }), r = await 倉.残す(mkF('abc'));
    chk('大きさがちがう時は 書きかけを残さない', !!r.わけ && files.size === 0);
  }
  {
    const { 倉 } = load(), a = await 倉.残す(mkF('残す')), b = await 倉.残す(mkF('いらない'));
    const n = await 倉.片づける([a.鍵]);
    chk('片づけても 使っている物は残る', n === 1 && (await 倉.読む(a.鍵)).data === '残す' && (await 倉.読む(b.鍵)) === null);
  }
  {
    const { 倉, files } = load({ busy: true }); await 倉.残す(mkF('abc'));
    chk('ほかの窓が開いている間は 片づけない', (await 倉.片づける([])) === 0 && files.size === 1);
  }
  {
    const { 倉 } = load({ noDir: true });
    chk('残せないブラウザでも止まらない', !!(await 倉.残す(mkF('a'))).わけ && (await 倉.読む('a')) === null && (await 倉.片づける([])) === 0);
  }
  console.log(ng ? '❌ ' + ng + 'こ 落ちた' : '✅ 全部通った（' + ok + '）');
  if (ng) process.exit(1);
})();
