// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場の公開」（版 0786352051）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場の公開（棚）: 直したページを公開へ出す
//  ・開いただけで、変わったページと 見せない言葉・知らない行き先・無い絵 を門（/_koukai・yado-koukai.js）に見てもらう。0か所の時だけ 押せる。だから ふだんは 1回押すだけ
//  ・入れる相手・見せない言葉は 門の向こうの置き場にある。ここには書かない（このリポは公開）
//  ・初めの1回だけ 鍵を貼る（その置き場だけに書ける物）。鍵は門が暗号にしてしまい、画面には残さない
//  ・出すボタンは、全部の項目に 仕上げの印がそろってから。それまでは 同じ所に「仕上げ あと○つ」（残り・残りを見せる）
//  借 = { 戻る, 残り() → 数, 残りを見せる(元, 済んだら), 頁々() → [{品, 名, 道}], 文を(品) → 字, 絵を(品, 道) → Blob, 置き場の名() }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場の公開', 役: '直したページを公開へ出す', 道具: [] }, function () {
  var 言 = { 鍵の名: 'site', 鍵の説明: 'site', 見本の題: '🧩 働きの見本', 見本の説明: '本物の画面が、作り物の中身で動くよ。', 見本の頁の題: 'できること', 見本の頁: function () { return 'about:blank'; } }; // 作品ごとのちがいは ここへ渡す: 決める({ … })
  function 決める(o) { Object.assign(言, o); }
  function 作る(道具, 台, 借) {
  var 部 = 道具.部品, 口 = 道具.口, 番 = 0, 忙 = false; 台.setAttribute('data-公開', '');
  function 要(名, 類, 親, 字) { var e = document.createElement(名); if (類) e.className = 類; if (字 != null) e.textContent = 字; 親.appendChild(e); return e; }
  var 頭 = 要('div', 'sg-題', 台); 部.ボタン(頭, { 字: '‹ 一覧', 形: '小', 押す: 借.戻る }); 要('span', '', 頭, 'サイトの準備'); 部.ボタン(頭, { 絵: '🔄', 形: '小', 題: 'もう一度 見る', 押す: function () { 見る(); } });
  var 中 = 要('div', '', 台), 見本台 = 要('div', '', 台), 鍵の住所 = 'https://github.com/settings/personal-access-tokens/new?name=' + 言.鍵の名 + '&description=' + 言.鍵の説明 + '&expires_in=360&contents=write';
  function わけ(e) { return String(e && (e.わけ || e.message) || e || '').slice(0, 120); }
  function 記(題, 字) { var g = 要('div', 'sg-記', 中); if (題) 要('b', '', g, 題); (Array.isArray(字) ? 字 : 字 ? [字] : []).forEach(function (t) { 要('div', '', g, t); }); return g; }
  function 時刻(t) { var d = new Date(t); return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 頁を集める() { return Promise.all(借.頁々().map(function (x) { return Promise.resolve(借.文を(x.品)).then(function (t) { return { 道: x.道, 文: t }; }); })); }
  function 名は(道) { var x = 借.頁々().filter(function (y) { return y.道 === 道; })[0]; return x ? x.名 : 道; }
  function 絵を集める(無) { // 置き場にまだ無い絵を、作業場の棚から持ってくる → { 絵, 残: [棚にも無い道] }
    var 残 = []; return Promise.all(無.map(function (道) { return Promise.resolve().then(function () { return 借.絵を(借.頁々()[0].品, 道); }).then(function (b) { if (!b) throw 0; return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { ok({ 道: 道, b64: String(f.result).split(',')[1] }); }; f.onerror = ng; f.readAsDataURL(b); }); }).catch(function () { 残.push(道); return null; }); })).then(function (a) { return { 絵: a.filter(Boolean), 残: 残 }; });
  }

  // 見本: 並べる働きを選ぶ（外に出るのは 上のボタンを押した時だけ）
  function 見本を見る() { return 口.公開({ 見本: { 様子: true } }).then(function (r) { 見本を描く(r.見本 || {}); }).catch(function () { 見本台.textContent = ''; }); }
  function 見本を描く(q) {
    見本台.textContent = ''; if (q.無い || !(q.機能 || []).length) return; 要('div', 'sg-組', 見本台, 言.見本の題); 要('div', 'sg-小', 見本台, 言.見本の説明 + '入れた物だけが サイトに並ぶよ');
    q.機能.forEach(function (m) { var g = 要('div', 'sg-記', 見本台); g.setAttribute('data-見本', m.道); 部.スイッチ(g, { 字: m.名, 値: m.載せる, 変わる: function (v) { 口.公開({ 見本: { 道: m.道, 入: v } }).then(function (r) { if (r.わけ) throw r; 見本を描く(r.見本); if (番 && !中.querySelector('input')) 見る(true); }).catch(function (e) { 道具.知らせ.出す('変えられなかったよ（' + わけ(e) + '）'); 見本を見る(); }); } }); 要('div', 'sg-小', g, m.ひとこと + (!m.載せる ? '' : m.様 === '同じ' ? '。サイトと同じ形' : m.様 === '新しい' ? '。✨ 新しくなったよ' : '。まだサイトに出ていないよ')); });
    部.ボタン(要('div', 'sg-列', 見本台), { 絵: '👀', 字: '並んだページを見る', 押す: 見本の頁 });
    (q.止 || []).forEach(function (x) { 要('div', 'sg-小', 見本台, '✋ 並べない: ' + x.道 + '（' + x.わけ + '）'); });
  }
  function 見本の頁() { // 出す前の形。宿の中で そのまま触れる（本物の しまった物には 届かない入れ物の中）
    var 幕 = 要('div', '', 台); 幕.setAttribute('data-見本の頁', ''); 幕.style.cssText = 'position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;background:#38200f'; var 帯 = 要('div', 'sg-列', 幕); 帯.style.cssText = 'padding:6px;margin:0'; 部.ボタン(帯, { 字: '‹ もどる', 形: '小', 押す: function () { 幕.remove(); } });
    var f = 要('iframe', '', 幕); f.title = 言.見本の頁の題; f.style.cssText = 'flex:1;width:100%;border:0;background:#fff'; f.src = 言.見本の頁();
  }

  function 見る(見本はそのまま) {
    if (見本はそのまま !== true) 見本を見る(); var この = ++番; 忙 = false; 中.textContent = ''; 部.空(中, 'ページを見ているよ…');
    var 頁; return 口.公開({ 様子: true }).then(function (r) {
      if (この !== 番) return; if (r.わけ) throw r; if (!r.鍵) { 鍵を頼む(); return; }
      return 頁を集める().then(function (a) { 頁 = a; return 口.公開({ 見る: { 頁: a } }); }).then(function (q) { if (この !== 番) return; if (q.わけ) throw q; if (!q.鍵) { 鍵を頼む(); return; } return 絵を集める(q.無い || []).then(function (w) { if (この === 番) 結果(q, 頁, w); }); });
    }).catch(function (e) { if (この !== 番) return; 中.textContent = ''; if (e && e.鍵切れ) { 鍵を頼む('鍵が切れているみたい。新しい鍵を貼ってね'); return; } 部.空(中, '見られなかったよ（' + わけ(e) + '）'); 部.ボタン(要('div', 'sg-列', 中), { 絵: '🔄', 字: 'もう一度', 押す: function () { 見る(); } }); 鍵替えボ(中.lastChild); });
  }
  function 結果(q, 頁, w) {
    中.textContent = ''; var 困 = (q.困 || []).map(function (k) { return k.何 + ': ' + k.所; }).concat(w.残.map(function (n) { return '絵が見つからない: ' + n; })), 本 = q.見本 || {}, 変 = (q.変 || []).map(名は).concat((本.変 || []).map(function (n) { return '🧩 ' + n; }));
    記('変わった所', 変.length ? 変 : 'まだ無いよ。サイトは いまの作業場と同じ形').setAttribute('data-変', 変.length);
    記(困.length ? '✋ 先に直す所が ' + 困.length + 'か所' : '✅ 見せない言葉も、開けない所も 0か所', 困).setAttribute('data-困', 困.length);
    if (本.待ち || (本.困 || []).length) 記('🧩 見本は まだ足さないよ', 本.待ち || 本.困.map(function (k) { return k.何 + ': ' + k.所; })).setAttribute('data-見本の待ち', '');
    var 列 = 要('div', 'sg-列', 中), 残 = 借.残り ? 借.残り() : 0;
    if (残) { var 残ボ = 部.ボタン(列, { 字: '仕上げ あと' + 残 + 'つ', 形: '送る', 押す: function () { 借.残りを見せる(残ボ, function () { 見る(); }); } }); 残ボ.setAttribute('data-残り', 残); 要('div', 'sg-小', 中, '全部の項目に ✓ が付くと、ここが 出すボタンに変わるよ'); }
    var ボ = 残 ? null : 部.ボタン(列, { 絵: '🌐', 字: q.出てる !== false ? 'この形をサイトに出す' : '公開の束に入れる', 形: '送る', 押す: 入れる }); if (ボ) { ボ.setAttribute('data-入れる', ''); ボ.disabled = !!困.length || !変.length; }
    if (ボ) 要('div', 'sg-小', 中, 困.length ? '直してから、もう一度開いてね' : !変.length ? '' : q.出てる !== false ? '押すと、1〜2分で だれでも見られるサイトが この形になるよ' : 'サイトは まだ外に出ていないよ。押しても、入るのは公開用の束だけ');
    if (q.前) 要('div', 'sg-小', 中, '前に入れた: ' + 時刻(q.前.時)); var 下 = 要('div', 'sg-列', 中); 下.style.marginTop = '18px'; 下.style.flexWrap = 'wrap'; if (q.出てる && q.住所) 部.ボタン(下, { 絵: '🔗', 字: 'サイトを開く', 形: '小', 押す: function () { 道具.小窓.外で開く(q.住所); } }); 鍵替えボ(下); 部.ボタン(下, { 字: '鍵を外す', 形: '小', 押す: function () { 道具.画面.確かめる('ここにしまった鍵を外す？\nサイトの中身は そのままだよ', function () { 口.公開({ 鍵: '' }).then(function () { 見る(); }, function () { 見る(); }); }); } });
    function 入れる() {
      if (忙 || !ボ) return; 忙 = true; ボ.disabled = true; var 字 = ボ.querySelector('.部-ボの字'); if (字) 字.textContent = '入れているよ…'; var この = 番;
      口.公開({ 入れる: { 頁: 頁, 絵: w.絵 } }).then(function (r) { if (この !== 番) return; 忙 = false; if (r.わけ) throw r; if (r.止めた || !r.鍵) { 見る(); return; }
        中.textContent = ''; 記(r.出てる !== false ? '🎉 サイトに出したよ' : '📦 公開の束に入れたよ', r.出てる !== false ? '1〜2分で、だれでも見られるサイトが この形になるよ' : '外にはまだ出ていないよ。サイトを出した時に、この形で見えるよ').setAttribute('data-済', ''); 部.ボタン(要('div', 'sg-列', 中), { 字: '‹ 一覧へ', 押す: 借.戻る });
      }).catch(function (e) { if (この !== 番) return; 忙 = false; 道具.知らせ.出す('入れられなかったよ（' + わけ(e) + '）'); 見る(); });
    }
  }
  function 鍵替えボ(親) { 部.ボタン(親, { 絵: '🔑', 字: '鍵を貼り替える', 形: '小', 押す: function () { ++番; 鍵を頼む('新しい鍵を貼ると、前の鍵と入れかわるよ。貼るまでは 前の鍵のまま'); } }); }
  function 鍵を頼む(前) {
    中.textContent = ''; var 名 = 借.置き場の名(); if (前) 記('', 前);
    記(前 ? '新しい鍵の作り方' : '初めの1回だけ、鍵を置いてね', (前 ? [] : ['そのあとは、ここのボタン1つで サイトが新しくなるよ。お金はかからないよ。']).concat(['1. 下の「鍵を作る」を押す（GitHub が開く。名前と「書ける」の印は もう入っているよ）', '2. Repository access で「Only select repositories」を選んで、' + (名 ? '「' + 名 + '」' : 'サイトの中身を入れている置き場') + ' を1つだけ選ぶ', '3. いちばん下の「Generate token」を押す（もう1回 確かめが出たら、そこでも同じボタン）', '4. 出てきた github_pat_ で始まる字をコピーする（見られるのは この1回だけ）', '5. ここに戻って、下の欄に貼って「つなぐ」']));
    部.ボタン(要('div', 'sg-列', 中), { 絵: '🔑', 字: '鍵を作る', 押す: function () { 道具.小窓.外で開く(鍵の住所); } });
    var 欄 = 部.欄(中, { 字: 'GitHub の鍵', 型: 'password', 印: 'ここに貼る' }), つなぐ = 部.ボタン(要('div', 'sg-列', 中), { 絵: '🔌', 字: 'つなぐ', 形: '送る', 押す: function () {
      var v = 欄.value.trim(); if (!v) { 道具.知らせ.出す('鍵を貼ってから押してね'); return; } つなぐ.disabled = true; 口.公開({ 鍵: v }).then(function (r) { if (r.わけ) throw r; 欄.value = ''; 道具.知らせ.出す('つながったよ'); 見る(); }).catch(function (e) { つなぐ.disabled = false; 道具.知らせ.出す(わけ(e)); });
    } });
    記('困った時', ['ログインを聞かれたら、いつもの GitHub の入り方で。スマホの確かめが出ることもあるよ', '選ぶ所に置き場が出ない時は、「Select repositories」の欄に 名前の初めの字を打つ', '貼って「入れない」と出たら、Permissions の Contents が「Read and write」かを見てね', '鍵は1年くらいで切れるよ。あと何日かは ⚙ 設定の「つながり」で見られるよ。切れたら ここにまた この画面が出るから、同じように作り直してね', '日数で断られたら、Expiration を Custom にして、少し近い日を選ぶ']);
  }
  見る();
}
  作る.決める = 決める; return 作る;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
物.決める({ 鍵の名: 'yado-site', 鍵の説明: 'yado', 見本の題: '🧩 宿の働きの見本', 見本の説明: '宿の本物の画面が、作り物の中身で動くよ。', 見本の頁の題: '宿でできること', 見本の頁: function () { return 'tana/kinou/?v=' + encodeURIComponent(window.宿の版 || ''); } });
})(typeof module === 'object' && module.exports ? module.exports : window.作業場の公開);
