// チャットの絵 版2（12-27 けんじ「愛莉からの画像が読み込めなくなっちゃった」）: 返事に付いた絵の大きい絵は、先に 門の棚の「元の絵」（パソコンの見張りが 合鍵で直に置く。ドライブの同期を待たない）を読む。無ければ 今までどおり 宿の道 返事の絵
// チャットの絵 版1（12-26 けんじ「チャット画面、画像とかの読み込みちょっと早くしたい」「俺が送った画像も残るようにしたい…裏では圧縮して小さくして読んでほしい、チャットに表示されるのは絵のまま」）:
//   チャットの泡に出す絵を 読む・置く、ただ1つの所（前の 塊 返事の絵 版1 は ここに入った。横: チャットの絵を読む所は ここ1か所）。
//   絵は2とおり。どちらも 鍵 で引く:
//   ・けんじが送った絵（鍵 = k＋11字.jpg。チャットが送る時に付ける）: 送る時に 表示用を2枚作る（小さい絵 320・押した時の中くらいの絵 1280まで）。
//     この端末の 絵の倉 に置き、門の「チャットの絵の棚」（口.チャットの絵 → /_chate）にも置く。ほかの端末・開き直した時は そこから出す。
//     話す係に届ける絵（荷の上げ口）は今までどおりで、ここは 画面に出すための控えだけ
//   ・返事に付いた絵（鍵 = 12桁の16進.webp など。パソコンのフックが付ける）: 大きい絵は 宿の道 返事の絵（日々の口。門が写しを持つ）。
//     はじめて読んだ端末が 小さい絵（400）を作って 門の棚に置く。次からは どの端末も 小さい絵をまとめて1回で受けとる（宿まで行かない）
//   速くする決まり（書庫と同じ形）: ①端末にあればすぐ ②無ければ 小さい絵を まとめて1回で（24枚まで）③大きい絵は 押した時だけ。押したら 小さい絵をすぐ出して、届いたら入れかえる
//   合図: チャットの絵を {並:[{鍵, 名}], 待てる?, 来た(番, URL か '')}・チャットの絵を大きく {鍵, 来た(URL か '', 仮か)}・チャットの絵を置く {鍵, b64, 型}
//   門が無い・止まっている・いっぱい の時: この端末の絵はそのまま出る。門へ置けなかった分は覚えておいて、次に開いた時にもう一度置く（8回まで）
土台.塊を登録({ 名前: 'チャットの絵', 版: 'v3', 道具: ['口', '絵', '掲示板', '荷物', 'しまう'], 席: 'なし', 聞く: ['チャットの絵を', 'チャットの絵を大きく', 'チャットの絵を置く', 'チャットの絵が着いたら'], 出す: [] }, function (道具) {
  var 送の形 = /^k[0-9a-z]{11}\.(png|jpe?g|webp)$/, 返の形 = /^[0-9a-f]{12}\.(png|jpe?g|gif|webp)$/;
  var 小の上 = 60000, 大の上 = 380000; // 門の棚（yado-chat-e.js）と同じ数
  function 源(鍵) { return 送の形.test(鍵) ? '送' : 返の形.test(鍵) ? '返' : ''; }
  // 端末の倉の鍵。返事の大きい絵は 前からの名（返事の絵/鍵）のまま（もう端末にある絵を読み直さない）
  function 倉鍵(鍵, 種) { return 種 === '大' && 源(鍵) === '返' ? '返事の絵/' + 鍵 : 'チャットの絵/' + 種 + '/' + 鍵; }
  function 字を塊に(u) { var m = /^data:(image\/[a-z0-9.+-]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String(u || '')); if (!m) return null; try { return 道具.荷物.b64から(m[2], m[1]); } catch (e) { return null; } }
  function 後で(fn) { if (typeof requestIdleCallback === 'function') requestIdleCallback(function () { fn(); }, { timeout: 4000 }); else setTimeout(fn, 600); }

  // ---------------- 門の棚から 小さい絵をまとめて（40ミリ秒 集めて、24枚ずつ1回で）
  var 束 = [], 束の針 = 0, 門の休み = 0, 門に無い = {}; // 門に無い: 門の棚に小さい絵が無かった鍵（開いている間は聞き直さない）
  function 門の小(鍵) {
    if (門に無い[鍵] || Date.now() < 門の休み) return Promise.resolve(null);
    return new Promise(function (ok) { 束.push({ 鍵: 鍵, ok: ok }); if (!束の針) 束の針 = setTimeout(束を送る, 40); });
  }
  function 束を送る() {
    束の針 = 0; var 分 = 束.splice(0, 24); if (束.length) 束の針 = setTimeout(束を送る, 40); if (!分.length) return;
    var 鍵々 = []; 分.forEach(function (x) { if (鍵々.indexOf(x.鍵) < 0) 鍵々.push(x.鍵); });
    道具.口.チャットの絵({ 読む: 鍵々, 種: '小' }).then(function (r) {
      var 絵 = (r && r.絵) || {}, 残り = (r && Array.isArray(r.残り) && r.残り) || [];
      分.forEach(function (x) {
        var b = 字を塊に(絵[x.鍵]);
        // 返事が大きくなるので門が今回は見なかった鍵（残り）は、もう1回だけ聞く
        if (!b && 残り.indexOf(x.鍵) >= 0 && !x.二度目) { x.二度目 = true; 束.push(x); if (!束の針) 束の針 = setTimeout(束を送る, 40); return; }
        if (!b) 門に無い[x.鍵] = 1;
        x.ok(b);
      });
    }, function () { 門の休み = Date.now() + 60e3; 分.forEach(function (x) { x.ok(null); }); });
  }

  // ---------------- 門の棚へ置く（置けなかった分は覚えておく）
  var 待ち = 道具.しまう.読む('上げ待ち', []) || [], 上げ中 = false, 上げ針 = 0, 着いた = {}, 着かない = {}, 急ぎ = 0; // [[鍵, 種, 回]]。着いた・着かない = 中くらいの絵（大）が棚に置けた・置けない鍵。急ぎ = 話す係へ届けるのを待っている数
  function 待ちを書く() { 道具.しまう.書く('上げ待ち', 待ち.slice(-60)); }
  function 上げに並べる(鍵, 種) { if (待ち.some(function (x) { return x[0] === 鍵 && x[1] === 種; })) return; 待ち.push([鍵, 種, 0]); 待ちを書く(); 上げる(急ぎ ? 0 : 1500); }
  function 上げる(ms) { clearTimeout(上げ針); 上げ針 = setTimeout(上げを回す, ms || 0); }
  function 上げを回す() {
    if (上げ中 || !待ち.length || (document.hidden && !急ぎ)) return;
    var 鍵 = 待ち[0][0], 組 = 待ち.filter(function (x) { return x[0] === 鍵; }); 上げ中 = true;
    Promise.all(組.map(function (x) {
      return 道具.絵.あるなら(倉鍵(鍵, x[1])).then(function (u) { return u ? fetch(u).then(function (r) { return r.blob(); }) : null; }).then(function (b) {
        if (!b || b.size > (x[1] === '小' ? 小の上 : 大の上) || !/^image\/(png|jpeg|gif|webp)$/.test(b.type)) return null; // 端末にもう無い・大きすぎる: 置かない
        return 道具.荷物.b64にする(b).then(function (s) { return { 鍵: 鍵, 種: x[1], 型: b.type, b64: s }; });
      }).catch(function () { return null; });
    })).then(function (物) {
      物 = 物.filter(Boolean);
      if (!物.length) return { 受けた: [], 断った: [], 無: true };
      return 道具.口.チャットの絵({ 置く: 物 });
    }).then(function (r) {
      上げ中 = false;
      // 受けた・断った（いっぱい・形がちがう）・端末にもう無い: どれも待ちから外す。もう一度送っても同じなので
      var 送った = 組.map(function (x) { return x[1]; }); 待ち = 待ち.filter(function (x) { return x[0] !== 鍵 || 送った.indexOf(x[1]) < 0; }); 待ちを書く(); // 小を送っている間に並んだ大は残す
      if (送った.indexOf('大') >= 0) { if (r && Array.isArray(r.受けた) && r.受けた.indexOf(鍵 + '|大') >= 0) 着いた[鍵] = 1; else 着かない[鍵] = 1; }
      if (r && Array.isArray(r.受けた) && r.受けた.indexOf(鍵 + '|小') >= 0) delete 門に無い[鍵];
      if (待ち.length) 上げる(急ぎ ? 0 : 800);
    }, function (e) {
      上げ中 = false; var 門なし = /門がない/.test(String(e && e.message || e));
      待ち.forEach(function (x) { if (x[0] === 鍵) x[2]++; }); 待ち = 待ち.filter(function (x) { return x[2] < 8; });
      if (待ち.length > 1) 待ち.push(待ち.shift()); // 同じ1枚で止まり続けない
      待ちを書く(); if (!門なし) 上げる(急ぎ ? 2000 : Math.min(600e3, 30e3 * Math.pow(2, Math.min(5, (待ち[0] || [0, 0, 0])[2])))); // 門が無い所（見本）では くり返さない
    });
  }
  if (待ち.length) 上げる(6000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && 待ち.length) 上げる(3000); });

  // ---------------- 小さい絵を作る（返事の絵: はじめて大きい絵を読んだ端末が1回だけ）
  var 小作り中 = {};
  function 小を作る(鍵, 元) {
    if (小作り中[鍵]) return 小作り中[鍵];
    var p = 道具.荷物.縮める(元, { 型: 'image/webp', 次の型: 'image/jpeg', 段: [[400, 0.78], [400, 0.6], [320, 0.6]], 重さ: 小の上 - 2000 }).then(function (r) {
      if (!r || !r.blob || r.blob.size > 小の上) return null;
      return 道具.絵.しまう(倉鍵(鍵, '小'), r.blob).then(function (u) { 上げに並べる(鍵, '小'); return u; });
    }).catch(function () { return null; }).then(function (u) { delete 小作り中[鍵]; return u; });
    小作り中[鍵] = p; return p;
  }

  // ---------------- 大きい絵（押した時・返事の小さい絵がまだどこにも無い時）
  var 宿の休み = 0, 宿に無い = {};
  function 大を取る(鍵) {
    var 元 = 源(鍵); if (!元 || 宿に無い[鍵]) return Promise.resolve('');
    return Promise.resolve().then(function () {
      return 道具.絵.取る(倉鍵(鍵, '大'), function () {
        if (元 === '送') return 道具.口.チャットの絵({ 読む: [鍵], 種: '大' }).then(function (r) { return 字を塊に(r && r.絵 && r.絵[鍵]); }, function () { return null; });
        // 版2: 先に 門の棚の「元の絵」（パソコンの見張りが 返事より先に直に置いた分）。無ければ 今までどおり 宿（ドライブ）から
        return 元を取る(鍵).then(function (元の) {
          if (元の) { 後で(function () { 道具.絵.あるなら(倉鍵(鍵, '小')).then(function (u) { if (!u) 小を作る(鍵, 元の); }); }); return 元の; }
          return 宿から取る(鍵);
        });
      });
    }).then(function (u) { return u || ''; }, function () { return ''; });
  }
  function 元を取る(鍵) {
    var 片 = [];
    function 次(番) {
      return 道具.口.チャットの絵({ 読む: [鍵], 種: '元', 番: 番 }).then(function (r) {
        if (!r || r.無 || typeof r.切れ !== 'string' || !r.切れ) return null;
        var 全 = Math.min(7, +r.全部 || 1), 型 = /^image\/(png|jpeg|gif|webp)$/.test(r.型 || '') ? r.型 : 'image/png'; 片.push(道具.荷物.b64から(r.切れ, 型));
        if (番 + 1 < 全) return 次(番 + 1);
        return 片.length === 全 ? new Blob(片, { type: 型 }) : null;
      });
    }
    return 次(0).then(null, function () { return null; });
  }
  function 宿から取る(鍵) {
    {
      {
        if (Date.now() < 宿の休み) return Promise.resolve(null);
        return 道具.口.呼ぶ(道具.道.返事の絵, { 鍵: 鍵 }, { ms: 60000 }).then(function (r) {
          if (r && r.b64 && !r.無) { var b = 道具.荷物.b64から(r.b64, /^image\//.test(r.型 || '') ? r.型 : 'image/webp'); 後で(function () { 道具.絵.あるなら(倉鍵(鍵, '小')).then(function (u) { if (!u) 小を作る(鍵, b); }); }); return b; }
          if (!r || r.道がない || r.まちがい) 宿の休み = Date.now() + 600e3; // 口が古い・止まっている
          else if (r.無) 宿に無い[鍵] = 1;
          return null;
        }, function () { 宿の休み = Date.now() + 60e3; return null; });
      }
    }
  }

  // ---------------- 泡の小さな枠に出す絵: 端末の小 → 門の棚の小（まとめて）→ 返事の絵だけ 大きい絵（その端末が小さい絵を作る）
  //   待てる（けんじが今しがた送った絵の行）: 送った端末が棚に置くより先に、ほかの端末へ行だけ着く事がある。その時は 4・8・15秒あとに聞き直す
  function 枠の絵(鍵, 待てる) {
    if (!(待てる > 0) || 源(鍵) !== '送') return 枠の絵を一度(鍵);
    return 枠の絵を一度(鍵).then(function (u) {
      if (u || Date.now() < 門の休み) return u; // 門の棚が止まっている時は待たない（すぐ名前の札）
      return new Promise(function (ok) { setTimeout(ok, [15000, 8000, 4000][待てる - 1] || 4000); }).then(function () { delete 門に無い[鍵]; return 枠の絵(鍵, 待てる - 1); });
    });
  }
  function 枠の絵を一度(鍵) {
    var 元 = 源(鍵); if (!元) return Promise.resolve('');
    return 道具.絵.あるなら(倉鍵(鍵, '小')).then(function (u) {
      if (u) return u;
      return 門の小(鍵).then(function (b) {
        if (b) return 道具.絵.しまう(倉鍵(鍵, '小'), b);
        // けんじの絵: 小さい絵が無くても 中くらいの絵が この端末か門にあれば それを出す。返事の絵: 宿から大きい絵を
        return 大を取る(鍵);
      });
    }).then(function (u) { return u || ''; }, function () { return ''; });
  }

  // {並: [{鍵, 名}], 来た(番, URL か '')}。絵でない物（pdf など）と 読めなかった絵は ''
  道具.掲示板.聞く(道具.合図.チャットの絵を, function (d) {
    var 並 = d && Array.isArray(d.並) ? d.並 : [], 来た = d && typeof d.来た === 'function' ? d.来た : null; if (!来た) return;
    並.slice(0, 6).forEach(function (x, i) { 枠の絵(String((x && x.鍵) || ''), d.待てる ? 3 : 0).then(function (u) { try { 来た(i, u); } catch (e) { } }); });
  });
  // {鍵, 来た(URL か '', 仮か)}: 大きい絵が端末にあれば それを1回（仮でない）。無ければ 小さい絵を先に（仮）、大きい絵が届いたらもう1回（仮でない）。どちらも無ければ '' を1回
  道具.掲示板.聞く(道具.合図.チャットの絵を大きく, function (d) {
    var 鍵 = String((d && d.鍵) || ''), 来た = d && typeof d.来た === 'function' ? d.来た : null; if (!来た) return;
    function 渡す(u, 仮) { try { 来た(u || '', !!仮); } catch (e) { } }
    if (!源(鍵)) return 渡す('', false);
    道具.絵.あるなら(倉鍵(鍵, '大')).then(function (u) {
      if (u) return 渡す(u, false);
      return 道具.絵.あるなら(倉鍵(鍵, '小')).then(function (s) {
        if (s) 渡す(s, true);
        return 大を取る(鍵).then(function (u2) { if (u2 || !s) 渡す(u2, false); });
      });
    }).catch(function () { 渡す('', false); });
  });
  // {鍵, b64, 型}: けんじが今送った絵（送る大きさの物）。表示用の2枚を作って この端末に置き、門の棚へ並べる。話す係へ届ける分には さわらない
  道具.掲示板.聞く(道具.合図.チャットの絵を置く, function (d) {
    var 鍵 = String((d && d.鍵) || ''); if (源(鍵) !== '送' || !d.b64) return;
    var 字 = String(d.b64), 型 = String(d.型 || 'image/jpeg');
    後で(function () {
      var 元 = null; try { 元 = 道具.荷物.b64から(字, 型); } catch (e) { return; }
      道具.荷物.縮める(元, { 型: 'image/jpeg', 段: [[1280, 0.82], [1280, 0.7], [1024, 0.7], [800, 0.65]], 重さ: 大の上 - 20000, 小: [320, 0.72] }).then(function (r) {
        if (!r || !r.blob) { 着かない[鍵] = 1; return; }
        if (r.blob.size > 大の上) 着かない[鍵] = 1;
        var 小 = r.小 ? 道具.荷物.b64から(r.小, 'image/jpeg') : null, 置く = [];
        if (小 && 小.size <= 小の上) 置く.push(道具.絵.しまう(倉鍵(鍵, '小'), 小).then(function () { 上げに並べる(鍵, '小'); }));
        if (r.blob.size <= 大の上) 置く.push(道具.絵.しまう(倉鍵(鍵, '大'), r.blob).then(function () { 上げに並べる(鍵, '大'); }));
        return Promise.all(置く);
      }).catch(function () { 着かない[鍵] = 1; });
    });
  });
  // 版3（12-27 けんじの写真「画像が見えてない」）: {鍵々, 済んだ(b)}。送った絵の 中くらいの絵 が全部 棚に着いたら true、置けない・25秒で着かないなら false。
  //   着いてから チャットが 荷札に 絵:[鍵] を付けて門へ出し、パソコンの見張りが 棚からじかに読む（ドライブの同期を待たない）
  道具.掲示板.聞く(道具.合図.チャットの絵が着いたら, function (d) {
    var 鍵々 = d && Array.isArray(d.鍵々) ? d.鍵々.map(String) : [], 済んだ = d && typeof d.済んだ === 'function' ? d.済んだ : null; if (!済んだ) return;
    var 始 = Date.now(), 見た = {}; 急ぎ++; 上げる(0);
    (function 見る() {
      var 残 = 鍵々.filter(function (k) { return !着いた[k]; }), だめ = 残.some(function (k) { return 着かない[k] || 源(k) !== '送'; }) || Date.now() - 始 > 25000;
      if (!残.length || だめ) { 急ぎ = Math.max(0, 急ぎ - 1); try { 済んだ(!残.length && !!鍵々.length); } catch (e) { } return; }
      // 閉じて開き直した後など: 端末に絵はあるのに 並んでいない → 並べ直す（もう有れば 門は「受けた」と返す）
      残.forEach(function (k) { if (見た[k] || Date.now() - 始 < 2500 || 待ち.some(function (x) { return x[0] === k && x[1] === '大'; })) return; 見た[k] = 1; 道具.絵.あるなら(倉鍵(k, '大')).then(function (u) { if (u) 上げに並べる(k, '大'); }); });
      setTimeout(見る, 250);
    })();
  });
});
