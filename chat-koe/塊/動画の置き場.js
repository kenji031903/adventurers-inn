// 動画の置き場（版1）2027-01-01: 編集に使う動画と音を、この端末の中（OPFS）に残す。閉じても選び直さなくてよいように。外へは出さない
//  使い方: var 倉 = window.動画の置き場; 倉.残す(File) → Promise<{ 鍵 } ｜ { わけ }> ／ 倉.読む(鍵) → Promise<Blob|null> ／ 倉.片づける([使っている鍵]) → Promise<片づけた数>
//  ・書き出しの置き場（動画の芯。使い終わったら空にする）とは 別の部屋。片づけるのは「紙と歩みのどこからも指されていない物」だけ・ほかの窓が開いている間は 何もしない
(function (世) {
  'use strict';
  var 名 = '動画の素材', 余り = 200e6, 札 = '動画の素材-使用中';
  function 有る() { return !!(navigator.storage && navigator.storage.getDirectory); }
  function 部屋() { return navigator.storage.getDirectory().then(function (d) { return d.getDirectoryHandle(名, { create: true }); }); }
  async function 残す(f) {
    if (!有る()) return { わけ: 'このブラウザでは動画を残しておけないから、次に開いた時は選び直してね' };
    try { var e = await navigator.storage.estimate(); if (e.quota && e.quota - (e.usage || 0) < f.size + 余り) return { わけ: '端末の空きが足りないから、動画は残していないよ。次に開いた時は選び直してね' }; } catch (x) { }
    var 鍵 = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), 場 = null;
    try { 場 = await 部屋(); var h = await 場.getFileHandle(鍵, { create: true }); if (!h.createWritable) throw new Error('書けない'); var w = await h.createWritable(); await f.stream().pipeTo(w); if ((await h.getFile()).size !== f.size) throw new Error('大きさがちがう'); return { 鍵: 鍵 }; }
    catch (x) { try { if (場) await 場.removeEntry(鍵); } catch (y) { } return { わけ: '動画を端末に残せなかったよ。次に開いた時は選び直してね' }; }
  }
  function 読む(鍵) { return !有る() || !鍵 ? Promise.resolve(null) : 部屋().then(function (d) { return d.getFileHandle(鍵); }).then(function (h) { return h.getFile(); }).catch(function () { return null; }); }
  var 持 = false; function 持つ() { if (持 || !navigator.locks) return; 持 = true; navigator.locks.request(札, { mode: 'shared' }, function () { return new Promise(function () { }); }).catch(function () { }); } // この窓が開いている間の しるし
  async function 片づける(使う) {
    if (!有る() || !navigator.locks || 持) return 0; var 数 = 0;
    try { await navigator.locks.request(札, { ifAvailable: true }, async function (鍵) { if (!鍵) return; var d = await 部屋(), 名々 = []; for await (var k of d.keys()) 名々.push(k); for (var i = 0; i < 名々.length; i++) if (使う.indexOf(名々[i]) < 0) { try { await d.removeEntry(名々[i]); 数++; } catch (e) { } } }); } catch (e) { }
    持つ(); return 数;
  }
  世.動画の置き場 = Object.freeze({ 残す: 残す, 読む: 読む, 片づける: 片づける });
})(window);
