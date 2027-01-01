// 「困りごと帳」の画面の中身（版1）2027-01-01。塊/困りごと帳.js が、部屋を初めて開いた時に読む
//  ・きょう = まだ印の無いカードを1枚ずつ。右へ払うと とっておく、左へ払うと いらない（下のボタンでも同じ。↩ で戻る）
//  ・多い声 = 日をまたいで出た同じ困りごとを、多い順に。数えるのは 門の機械（yado-komari.js の 多い声）
//  ・とっておき = 選んで「これで作る」→ Xの1本・売り物の案・サイトの1段 の下書き。公開はしない（X は 発信の下書きの列に入れるまで）
//  ・指で動かす所は「払える」の1か所だけ（あとで共通の部品「手ざわり」に入れ替える）
window.困りごと帳の中 = function (道具, 親) {
  var 部 = 道具.部品, 要 = 部.要, 今の面 = 'きょう', D = null, 誤 = '', 読中 = false, 見えて = false, 戻す列 = [], 選 = [], 作中 = '', 拾中 = false, 開 = {}, 送り列 = Promise.resolve();
  var 何々 = [['X', '𝕏', 'Xの1本'], ['売り物', '🛍', '売り物の案'], ['サイト', '🌐', 'サイトの1段']];
  function 門(d) { return 道具.口.困りごと(d).then(function (r) { if (r && r.わけ && r.増えた == null) throw r; return r; }); }
  function 知(t) { 道具.知らせ.出す(t); }
  function わけ(e, 他) { return (e && e.わけ) || 他; }
  function 日の字(d) { var a = String(d).split('-'); return +a[1] + '/' + +a[2]; }

  if (!document.getElementById('ko-形')) { var st = 要('style', '', document.head,
    '.ko-場{flex:1 1 0;min-height:0;overflow:auto;padding:8px 12px 24px;box-sizing:border-box}.ko-場>*{max-width:640px;margin-left:auto;margin-right:auto}' +
    '.ko-小{margin:0 0 8px;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-題{margin:18px auto 8px;font-size:15px;font-weight:700}' +
    '.ko-包み{touch-action:pan-y;overflow:hidden;padding:4px 0 10px}.ko-カード{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);box-shadow:var(--光);padding:16px;margin:0 0 10px;box-sizing:border-box}' +
    '.ko-一枚{min-height:max(190px,calc(48vh - 126px));display:flex;flex-direction:column;gap:12px;margin:0;will-change:transform}.ko-言{margin:0;font-size:20px;font-weight:700;line-height:1.55;overflow-wrap:anywhere}.ko-欲{margin:0;font-size:15px;line-height:1.6;overflow-wrap:anywhere}.ko-元{margin:auto 0 0;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-元 a{color:inherit;display:inline-flex;align-items:center;min-height:44px}' +
    '.ko-押々{display:grid;grid-template-columns:1fr .8fr 1.25fr;gap:8px}.ko-押々>button,.ko-作々>button{min-width:0;min-height:52px;padding:6px 4px;font:inherit;font-size:15px;line-height:1.3;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);cursor:pointer}.ko-押々>button:disabled,.ko-作々>button:disabled{opacity:.45;cursor:default}.ko-押々>button.ko-主{background:var(--差し色);border-color:var(--差し色);color:var(--差し色の上の字);font-weight:700}' +
    '.ko-選{display:block;width:100%;text-align:left;font:inherit;cursor:pointer}.ko-選[aria-pressed=true]{border-color:var(--差し色);box-shadow:inset 0 0 0 2px var(--差し色)}.ko-選>b,.ko-声>b{display:block;font-size:16px;line-height:1.55;overflow-wrap:anywhere}.ko-選>span,.ko-声>span{display:block;margin-top:4px;font-size:13px;line-height:1.55;color:var(--薄い文字);overflow-wrap:anywhere}' +
    '.ko-声{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:none;border:0;padding:0;min-height:44px;cursor:pointer}.ko-元々{margin:10px 0 0;padding:10px 0 0;border-top:1px solid var(--枠);list-style:none}.ko-元々>li{padding:0 0 8px;font-size:14px;line-height:1.6}' +
    '.ko-作{position:sticky;bottom:-24px;background:var(--面);border:1px solid var(--枠);border-radius:var(--角);padding:10px;box-shadow:var(--光)}.ko-作>p{margin:0 0 8px;font-size:14px;font-weight:700}.ko-作々{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}' +
    '.ko-下 pre{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:15px;line-height:1.7}.ko-気{margin:0 0 10px;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-下の押{display:flex;flex-wrap:wrap;gap:8px}.ko-場 button.部-ボ{min-height:44px}.ko-作々>button{white-space:pre-line}.ko-押々>button{white-space:nowrap;padding-inline:4px}'); st.id = 'ko-形'; }

  親.textContent = ''; var 札 = 部.札たち(親, [{ 名: 'きょう', 絵: '🌱' }, { 名: '多い声', 絵: '📣' }, { 名: 'とっておき', 絵: '⭐' }], function (n) { 今の面 = n; 塗る(); 場.scrollTop = 0; }), 場 = 要('div', 'ko-場', 親);

  // ---------- 数える
  function 印(id) { return D && D.印[id] ? D.印[id].印 : ''; }
  function まだ() { var 境 = new Date(Date.parse(D.きょう) - 6 * 864e5).toISOString().slice(0, 10); return D.カード.filter(function (c) { return !印(c.id) && c.日 >= 境; }).sort(function (a, b) { return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : 0; }); } // 新しい日から7日ぶん
  function とっておき() { return Object.keys(D.印).filter(function (k) { return D.印[k].印 === 'と'; }).sort(function (a, b) { return D.印[b].時 - D.印[a].時; }).map(function (k) { return D.印[k].札; }).filter(Boolean); }

  // ---------- 印を付ける（画面は先に変える。送れなかったら 元に戻して知らせる）
  function 付ける(c, 何, 戻し) {
    var 前 = D.印[c.id] || null; if (何) D.印[c.id] = { 印: 何, 時: Date.now(), 札: c }; else delete D.印[c.id]; if (!戻し) 戻す列.push({ c: c, 前: 前 ? 前.印 : null }); if (何 !== 'と') 選 = 選.filter(function (i) { return i !== c.id; }); 塗る();
    送り列 = 送り列.then(function () { return 門({ する: '印', id: c.id, 印: 何 || null }); }).then(null, function (e) { if (前) D.印[c.id] = 前; else delete D.印[c.id]; if (!戻し) 戻す列 = 戻す列.filter(function (x) { return x.c !== c; }); 塗る(); 知(わけ(e, 'しまえなかったから、元に戻したよ。電波を見て、もう一度押してね')); });
  }
  function 戻す() { var x = 戻す列.pop(); if (x) 付ける(x.c, x.前, true); }

  // ---------- 指で払う（ここだけ。右 = とっておく、左 = いらない）
  function 払える(包み, 板, 決まった) {
    var 横 = 0, 済 = false; function 置く(x, 滑) { 板.style.transition = 滑 ? 'transform .18s ease-out, opacity .18s' : 'none'; 板.style.transform = x ? 'translateX(' + x + 'px) rotate(' + Math.max(-8, Math.min(8, x / 24)) + 'deg)' : ''; 板.style.opacity = x ? String(Math.max(.25, 1 - Math.abs(x) / 420)) : ''; }
    function 受ける(段, 値) {
      if (済) return; if (段 === '動') { 横 = 値; 置く(横); return; } if (段 === '始') { 横 = 0; return; }
      if (段 === '終' && Math.abs(横) > 80) { 済 = true; 置く(横 > 0 ? 600 : -600, true); var 右 = 横 > 0; setTimeout(function () { 決まった(右); }, 170); } else { 横 = 0; 置く(0, true); }
    }
    window.指の払い(板, 受ける);
    // マウスでもつかんで払える（指の部品は指だけを見るため）
    板.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button || e.target.closest('a')) return; var x0 = e.clientX, 動いた = false; e.preventDefault();
      function 動(v) { var dx = v.clientX - x0; if (!動いた && Math.abs(dx) < 6) return; if (!動いた) { 動いた = true; 受ける('始'); } 受ける('動', dx); }
      function 終(v) { removeEventListener('pointermove', 動); removeEventListener('pointerup', 終); removeEventListener('pointercancel', 終); if (動いた) { if (v.type === 'pointercancel') 横 = 0; 受ける('終'); } }
      addEventListener('pointermove', 動); addEventListener('pointerup', 終); addEventListener('pointercancel', 終);
    });
  }

  // ---------- 描く
  function 元を書く(台, c) { var p = 要('p', 'ko-元', 台, 日の字(c.日) + '・拾ったのは ' + c.だれ + '・'); var a = 要('a', '', p, c.元.名 + ' ↗'); a.href = /^https:\/\//.test(c.元.先) ? c.元.先 : '#'; a.target = '_blank'; a.rel = 'noopener noreferrer'; return p; }
  function 押す物(台, 字, 押す, 主) { var b = 要('button', 主 ? 'ko-主' : '', 台, 字); b.type = 'button'; b.onclick = 押す; return b; }
  function きょうを塗る() {
    var 列 = まだ(), c = 列[0];
    if (!c) {
      部.空(場, D.カード.length || とっておき().length ? 'きょうの分は全部見たよ。新しいカードは、毎朝8時すぎに増えるよ' : 'まだカードがないよ。毎朝8時すぎに、仕事の募集とお出かけの話から増えるよ');
      var g = 要('div', 'ko-下の押', 場); g.style.justifyContent = 'center'; if (戻す列.length) 部.ボタン(g, { 絵: '↩', 字: '1つ戻す', 形: '小', 押す: 戻す }); var h = 部.ボタン(g, { 絵: '🧺', 字: 拾中 ? '拾っているよ…' : 'いま拾ってみる', 形: '小', 押す: 拾う }); h.disabled = 拾中 || !D.残り.拾う; return;
    }
    要('p', 'ko-小', 場, 'あと' + 列.length + '枚。右へ払うと とっておく、左へ払うと いらない'); var 包 = 要('div', 'ko-包み', 場); 包.setAttribute('data-払いなし', ''); var 板 = 要('article', 'ko-カード ko-一枚', 包); 板.setAttribute('data-札', c.id);
    要('p', 'ko-言', 板, c.言); if (c.欲) 要('p', 'ko-欲', 板, '💡 ' + c.欲); 元を書く(板, c);
    var 押 = 要('div', 'ko-押々', 場); 押す物(押, '✕ いらない', function () { 付ける(c, 'い'); }); 押す物(押, '↩ 戻す', 戻す).disabled = !戻す列.length; 押す物(押, '⭐ とっておく', function () { 付ける(c, 'と'); }, true);
    払える(包, 板, function (右) { 付ける(c, 右 ? 'と' : 'い'); });
  }
  function 多い声を塗る() {
    if (!D.多い.length) { 部.空(場, 'まだ数えられないよ。同じ困りごとが 2日以上にまたがって出たら、ここに多い順で並ぶよ'); return; }
    要('p', 'ko-小', 場, '3か月のカード' + D.カード.length + '枚から、機械が数えたよ。押すと、元のカードが見えるよ');
    D.多い.forEach(function (x) {
      var k = 要('section', 'ko-カード', 場), b = 要('button', 'ko-声', k); b.type = 'button'; b.setAttribute('aria-expanded', 開[x.仲] ? 'true' : 'false'); 要('b', '', b, x.言); 要('span', '', b, '🗓 ' + x.日数 + '日・元のカード' + x.枚 + '枚' + (x.欲 ? '・💡 ' + x.欲 : '')); b.onclick = function () { 開[x.仲] = !開[x.仲]; var y = 場.scrollTop; 塗る(); 場.scrollTop = y; };
      if (!開[x.仲]) return; var u = 要('ul', 'ko-元々', k), 札々 = D.カード.filter(function (c) { return x.元.indexOf(c.id) >= 0; }).sort(function (a, b) { return a.日 < b.日 ? 1 : -1; }); 札々.forEach(function (c) { var l = 要('li', '', u); 要('div', '', l, c.言); 元を書く(l, c); });
      var 新 = 札々[0], 有 = 札々.some(function (c) { return 印(c.id) === 'と'; }), t = 部.ボタン(k, { 絵: '⭐', 字: 有 ? 'とっておきに入っているよ' : 'とっておく', 形: '小', 押す: function () { 付ける(新, 'と'); } }); t.disabled = 有;
    });
  }
  function 字にする(x) { var m = x.中; return x.何 === 'X' ? m.文 : x.何 === '売り物' ? [m.名, m.だれに && 'だれに: ' + m.だれに].concat(m.中身.map(function (s) { return '・' + s; }), m.値段 ? '値段: ' + m.値段 : [], m.初めの1歩 ? '初めの1歩: ' + m.初めの1歩 : []).filter(Boolean).join('\n') : [m.見出し, m.文].concat(m.箇条.map(function (s) { return '・' + s; }), m.ボタン ? '［' + m.ボタン + '］' : []).filter(Boolean).join('\n'); }
  function とっておきを塗る() {
    var 列 = とっておき(); if (!列.length && !D.下書き.length) { 部.空(場, 'まだ無いよ。「きょう」のカードを右へ払うと、ここに貯まるよ'); return; }
    if (列.length) { 要('p', 'ko-小', 場, '作りたいカードを選んでね（5枚まで）'); 列.forEach(function (c) {
      var b = 要('button', 'ko-カード ko-選', 場); b.type = 'button'; b.setAttribute('aria-pressed', 選.indexOf(c.id) >= 0 ? 'true' : 'false'); b.setAttribute('data-札', c.id); 要('b', '', b, (選.indexOf(c.id) >= 0 ? '✓ ' : '') + c.言); 要('span', '', b, 日の字(c.日) + '・' + c.だれ + (c.欲 ? '・💡 ' + c.欲 : ''));
      b.onclick = function () { var i = 選.indexOf(c.id); if (i >= 0) 選.splice(i, 1); else if (選.length >= 5) { 知('一度に選べるのは5枚までだよ'); return; } else 選.push(c.id); var y = 場.scrollTop; 塗る(); 場.scrollTop = y; };
    }); }
    if (選.length || 作中) {
      var k = 要('div', 'ko-作', 場); 要('p', '', k, 作中 ? '「' + 作中 + '」を書いているよ。20秒くらい…' : 'これで作る（' + 選.length + '枚）').setAttribute('role', 'status'); var g = 要('div', 'ko-作々', k); 何々.forEach(function (n) { 押す物(g, n[1] + '\n' + n[2], function () { 作る(n); }).disabled = !!作中; });
      if (選.length === 1 && !作中) { var f = 要('div', 'ko-下の押', k); f.style.marginTop = '8px'; 部.ボタン(f, { 絵: '☆', 字: 'とっておきから外す', 形: '小', 押す: function () { var c = 列.find(function (x) { return x.id === 選[0]; }); if (c) { 付ける(c, null); 知('外したよ。「きょう」の ↩ で戻せるよ'); } } }); }
    }
    if (D.下書き.length) { 要('h3', 'ko-題', 場, '📝 できた下書き'); D.下書き.forEach(下書きの札); }
  }
  function 下書きの札(x) {
    var n = 何々.find(function (y) { return y[0] === x.何; }) || ['', '📝', '下書き'], k = 要('section', 'ko-カード ko-下', 場), 字 = 字にする(x); k.setAttribute('data-下', x.id); var d = new Date(x.時); 要('p', 'ko-小', k, n[1] + ' ' + n[2] + '・' + (d.getMonth() + 1) + '/' + d.getDate()); 要('pre', '', k, 字); if (x.気 && x.気.length) 要('p', 'ko-気', k, '👀 出す前に見てね: ' + x.気.join('／')); var g = 要('div', 'ko-下の押', k);
    部.ボタン(g, { 絵: '📋', 字: '写す', 形: '小', 押す: function () { (navigator.clipboard ? navigator.clipboard.writeText(字) : Promise.reject()).then(function () { 知('写したよ'); }, function () { 知('写せなかったよ。字を長押しして選んでね'); }); } });
    if (x.何 === 'X') { var b = 部.ボタン(g, { 絵: '📣', 字: x.入れた ? '発信の下書きに入っているよ' : '発信の下書きに入れる', 形: '小', 押す: function () { b.disabled = true; 門({ する: 'Xへ', id: x.id }).then(function (r) { x.入れた = Date.now(); 知(r.新しく ? '発信の下書きに入れたよ。出すかどうかは、そこで決めてね' : 'もう同じのが入っているよ'); 塗る(); }, function (e) { b.disabled = false; 知(わけ(e, '入れられなかったよ。もう一度押してね')); }); } }); b.disabled = !!x.入れた; }
  }
  function 作る(n) {
    if (作中) return; 作中 = n[2]; var ids = 選.slice(); 塗る();
    送り列.then(function () { return 門({ する: '作る', 何: n[0], ids: ids }); }).then(function (r) { 作中 = ''; 選 = []; D.下書き.unshift(r.下書き); D.残り.作る = r.残り; 塗る(); if (今の面 === 'とっておき') { var e = 場.querySelector('[data-下="' + r.下書き.id + '"]'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'center' }); } if (!見えて) 知('🌱 ' + n[2] + 'の下書きができたよ'); },
      function (e) { 作中 = ''; 塗る(); 知(わけ(e, '書けなかったよ。少しあとで もう一度押してね')); });
  }
  function 拾う() {
    if (拾中) return; 拾中 = true; 塗る(); 門({ する: '拾う' }).then(function (r) { 拾中 = false; 知(r.増えた ? r.増えた + '枚 増えたよ' : r.わけ || '新しい困りごとは無かったよ'); 読む(); }, function (e) { 拾中 = false; 塗る(); 知(わけ(e, '拾えなかったよ。少しあとで もう一度押してね')); });
  }
  function 塗る() {
    場.textContent = ''; if (!D) { 部.空(場, 誤 || '読んでいるよ…'); if (誤) 部.ボタン(場, { 絵: '🔄', 字: 'もう一度', 押す: 読む }); return; }
    if (今の面 === 'きょう') きょうを塗る(); else if (今の面 === '多い声') 多い声を塗る(); else とっておきを塗る();
  }
  function 読む() {
    if (読中) return; 読中 = true; 誤 = ''; if (!D) 塗る(); 送り列.then(function () { return 門({ する: '見る' }); }).then(function (r) { 読中 = false; D = r; 選 = 選.filter(function (i) { return 印(i) === 'と'; }); 塗る(); }, function (e) { 読中 = false; 誤 = わけ(e, '読めなかったよ。電波を見て、もう一度押してね'); if (!D) 塗る(); });
  }
  札.光らせる('きょう');
  return { 名のり: null, 見えた: function () { 見えて = true; 読む(); }, 隠れた: function () { 見えて = false; } };
};
