// 覚えた声 版1（12-23 けんじ「初めて生成するときに、声を覚えておくようにするのはどうかな。最初の1回だけ作るのに時間かかるかもしれないけど、それが終わったら今度からは、すでに出来上がってる声で流れるようになるじゃん」）
// ・決まった言い方（「LINEが来てるよ」「〇〇さんからLINEが来てるよ」「〇〇の通知が来てるよ」）を、出ているマスコットの子の声で1回だけパソコンに作ってもらい、この端末に覚える。2回目からは すぐ鳴る。
// ・作るのは 宿を開いている間に、裏で1つずつ。パソコンが寝ていたら 間をあけてまた頼む。声だけ の道なので AI は使わず、文はパソコンの中の声のソフトにだけ渡る。
// ・覚える所は IndexedDB「宿の覚えた声」。鍵は 子と文を混ぜた数だけで、文そのものは書かない。頼みの一覧から外れた物（外した人・外したアプリ）は、声も消す。
//   文と名前は、記録（口.記す）・話の帳・しまう・画面の知らせ に1文字も渡さない。
// ・版2（12-24）: 声の聞きくらべ（作業場）が、ほかの子の新しい読ませ方を頼む時にも使う（組 '見本'、{文, 子} = その子だけ）。見本は 選ぶまで7日のこす
// ・版3（12-24 けんじ「秘密の部屋のセツナの声、愛莉と同じ要領で作ってほしい」）: 秘密の部屋が、部屋のセリフを その子の声で頼む（組 '秘密'、{文, 子}）。いちばん後に1つずつ作る。
//   部屋を開けていない日も 覚えた声は消さない（印 守）。音(文, 子) で、鳴らさずに音だけ借りられる（ささやきに作りかえるため）
// ・版4（12-27 けんじ「声、もっと感情的な感じに」）: 話し方 = 気持ちを足した声（初め）か 今までの声か。⚙ 声 から替えると、合図を声だけの道でパソコンへ渡し、パソコンの返事の声も その場で替わる。覚えた声は 話し方ごとに別に覚える
// ・版6（01-02）: 気持ちを足した声だけ作り方が新しくなった子は 気の版 に数を書く（今までの声は 覚えた分をそのまま使う）
// ・声の版: 子の声（パソコンの割り当て）を替えた時に、その子の数を1つ上げる → その子の分だけ作り直す
土台.塊を登録({ 名前: '覚えた声', 版: 'v6', 道具: ['覚えた声', '口', '鍵', '声', '画面', '小窓', '掲示板', 'しまう'], 席: 'なし', 聞く: ['今の子'], 出す: [] }, function (道具) {
  var 声の版 = { 愛莉: 2, ミスト: 1, 奈央: 1, ヒナタ: 1, セツナ: 1 }, 気の版 = { 愛莉: 3 }, みな = Object.keys(声の版), 宿の子 = '愛莉';
  var DB = null, 手元 = {}, 組々 = {}, 中 = false, 休み = 0, だめ = 0, 起きた時 = 0, ちがう声 = 0, 聞き手 = [];
  function 今の子() { var m = 道具.小窓.ある() ? 道具.小窓.設定を読む('mascot', '') : ''; return みな.indexOf(m) >= 0 ? m : 宿の子; }
  道具.掲示板.聞く(道具.合図.今の子, function (d) { if (d && みな.indexOf(d.子) >= 0) { 宿の子 = d.子; setTimeout(回す, 1500); } });

  // ---------- 覚える所
  function 開く() {
    return DB || (DB = new Promise(function (ok, ng) { var r = indexedDB.open('宿の覚えた声', 1); r.onupgradeneeded = function () { r.result.createObjectStore('声', { keyPath: 'k' }); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ng(r.error); }; }).catch(function () { return null; }));
  }
  function する(形, f) { return 開く().then(function (db) { if (!db) return null; return new Promise(function (ok) { var t = db.transaction('声', 形), q = f(t.objectStore('声')); t.oncomplete = function () { ok(q ? q.result : null); }; t.onerror = t.onabort = function () { ok(null); }; }); }).catch(function () { return null; }); }
  function 数(s) { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); }
  function 話し方(子) { return 道具.しまう.そろえて読む('話し方/' + 子, true) !== false; } // true = 気持ちを足した声（まだ作っていない子は 今までの声と同じ）
  function 今の版(子) { return 話し方(子) ? 気の版[子] || 声の版[子] : 声の版[子] + 'A'; }
  function 鍵(子, 文) { return 子 + 今の版(子) + '-' + 数(子 + '|' + 今の版(子) + '|' + 文); }
  function 取る(子, 文) { var k = 鍵(子, 文); if (手元[k]) return Promise.resolve(手元[k]); return する('readonly', function (s) { return s.get(k); }).then(function (x) { return x && Array.isArray(x.片) && x.片.length ? (手元[k] = x.片) : null; }); }
  function しまう(子, 文, 片) { var k = 鍵(子, 文); 手元[k] = 片; return する('readwrite', function (s) { s.put({ k: k, 片: 片, 時: Date.now(), 見: 組にあるか('見本', 子, 文), 守: 組にあるか('秘密', 子, 文) }); }); }
  function 組にあるか(組, 子, 文) { return (組々[組] || []).some(function (x) { return x.子 === 子 && x.文 === 文; }); }
  function 忘れる(子, 文) { var k = 鍵(子, 文); delete 手元[k]; return する('readwrite', function (s) { s.delete(k); }); }
  // 頼みの一覧に無い声を消す（全部の組がそろってから。どれかの組がまだ言ってきていない時は消さない）
  var 要る組 = ['LINE', '通知'];
  function 片づける() {
    if (要る組.some(function (g) { return !組々[g]; })) return;
    var 残す = {}; Object.keys(組々).forEach(function (g) { 組々[g].forEach(function (x) { (x.子 ? [x.子] : みな).forEach(function (n) { 残す[鍵(n, x.文)] = 1; }); }); });
    Object.keys(手元).forEach(function (k) { if (!残す[k]) delete 手元[k]; });
    する('readonly', function (s) { return s.getAll(); }).then(function (l) { var 消 = (l || []).filter(function (x) { return !残す[x.k] && !(x.守 && !組々.秘密) && !(x.見 && Date.now() - x.時 < 7 * 864e5); }).map(function (x) { return x.k; }); if (消.length) する('readwrite', function (s) { 消.forEach(function (k) { s.delete(k); }); }); });
  }

  // ---------- 作る（パソコンの声だけ の道。AI は使わない）
  function 声id() { var d = new Date(Date.now() + 9 * 3600e3), z = function (n) { return ('0' + n).slice(-2); }; return d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()) + '-' + z(d.getUTCHours()) + z(d.getUTCMinutes()) + z(d.getUTCSeconds()) + '-' + Math.random().toString(36).slice(2, 6).replace(/[^a-z0-9]/g, 'x').padEnd(4, '0'); }
  function 作る(子, 文) { // → 片（base64 の列）。だめなら null
    var id = 声id(), 始め = Date.now(), 次 = 0, 片 = [];
    return 道具.口.呼ぶ(道具.道.声だけ, { id: id, 欄: 'みんな', 種類: '声だけ', 本文: 文, 宛先: 子, 送り方: 'チャット' }, { ms: 20000 }).then(function () {
      return new Promise(function (おしまい) {
        (function 一回() {
          道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
            v = v || {}; var ちがう = false;
            (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (x) { if (!x || x.n <= 次) return; 次 = x.n; if (x.who && x.who !== 子) ちがう = true; if (x.mp3) 片.push(String(x.mp3)); });
            if (ちがう || v.失敗) return おしまい(null);
            if (v.済み && 片.length && 片.length >= (v.合計 || 1)) return おしまい(片);
            if (Date.now() - 始め > (片.length ? 90000 : 40000)) return おしまい(null);
            setTimeout(一回, v.待った ? 0 : 900);
          }, function () { if (Date.now() - 始め > 40000) おしまい(null); else setTimeout(一回, 3000); });
        })();
      });
    }, function () { return null; });
  }
  // パソコンの声のソフトが起きたてだと、別の人の代わりの声で返ってくる。それを覚えると ずっとその声になるので、覚える前に見分ける。
  //   愛莉の本当の声は 64k・代わりの声は 40k（音の1つ目の枠は印だけなので、2つ目の枠で見る）。10分に1回、愛莉の声で確かめてから ほかの子を作る
  function 細かさ(b64) {
    try {
      var s = atob(b64), i = 0, c = function (n) { return s.charCodeAt(n); }; if (s.slice(0, 3) === 'ID3') i = 10 + ((c(6) << 21) | (c(7) << 14) | (c(8) << 7) | c(9));
      for (var 回 = 0; 回 < 2; 回++) { while (i < s.length - 4 && !(c(i) === 255 && (c(i + 1) & 0xE0) === 0xE0)) i++; if (((c(i + 1) >> 3) & 3) !== 2) return 0; var k = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0][c(i + 2) >> 4]; if (回) return k; i += Math.floor(72 * k * 1000 / [22050, 24000, 16000, 24000][(c(i + 2) >> 2) & 3]) + ((c(i + 2) >> 1) & 1); }
    } catch (e) { } return 0;
  }
  function 代わりの声か(片) { var k = 細かさ(片[0]); return k > 0 && k < 48 && ちがう声 < 6; } // 6回続けて細かい → 愛莉の声の作り方が変わったと見て、そのまま使う
  var 確かめの文 = 'ラインが来てるよ';
  function 作って覚える(子, 文) {
    var 先 = 子 === '愛莉' || Date.now() - 起きた時 < 10 * 60e3 ? Promise.resolve(true) : 作る('愛莉', 確かめの文).then(function (片) { if (!片) return false; if (代わりの声か(片)) { ちがう声++; return false; } ちがう声 = 0; 起きた時 = Date.now(); return しまう('愛莉', 確かめの文, 片).then(function () { return true; }); });
    return 先.then(function (よし) {
      if (!よし) return null;
      return 作る(子, 文).then(function (片) {
        if (!片) return null;
        if (子 === '愛莉') { if (代わりの声か(片)) { ちがう声++; return null; } ちがう声 = 0; 起きた時 = Date.now(); }
        return しまう(子, 文, 片).then(function () { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); return 片; });
      });
    });
  }
  // まだ無い声を1つさがす。今の子の分 → みんな で頼まれた文（名前の入らない物）の、ほかの子の分
  function 無い物() {
    var 子 = 今の子(), 並 = [], 後 = [], 末 = [];
    (組々.見本 || []).forEach(function (x) { 並.push([x.子, x.文]); });
    Object.keys(組々).forEach(function (g) { 組々[g].forEach(function (x) { if (x.子) { if (g !== '見本') 末.push([x.子, x.文]); return; } 並.push([子, x.文]); if (x.みんな) みな.forEach(function (n) { if (n !== 子) 後.push([n, x.文]); }); }); });
    return 並.concat(後, 末).reduce(function (p, y) { return p.then(function (a) { return a || 取る(y[0], y[1]).then(function (片) { return 片 ? null : y; }); }); }, Promise.resolve(null));
  }
  function 作れるか() { return 道具.鍵.使える() && !道具.鍵.見本か(); }
  function 回す() {
    if (中 || document.hidden || Date.now() < 休み || !作れるか() || 道具.声.鳴っているか()) return;
    中 = true;
    return 無い物().then(function (y) {
      if (!y) { 中 = false; return; }
      return 作って覚える(y[0], y[1]).then(function (片) {
        中 = false; if (片) { だめ = 0; setTimeout(回す, 1200); } else 休み = Date.now() + Math.min(30, 3 * Math.pow(2, だめ++)) * 60e3; // 寝ている時は 3分 → 6分 → … 30分おき
      });
    }).catch(function () { 中 = false; 休み = Date.now() + 10 * 60e3; });
  }
  道具.画面.毎(30000, 回す);

  // ---------- 鳴らす
  function 出口は起きるか() { // 小窓を閉じている間など、音の出口が起きない時は false（呼んだ側が端末の声で言う）
    var 場 = 道具.声.音の場(); if (!場) return Promise.resolve(false); if (場.state === 'running') return Promise.resolve(true);
    return Promise.race([Promise.resolve(場.resume()).catch(function () { }), new Promise(function (f) { setTimeout(f, 1500); })]).then(function () { return 場.state === 'running'; });
  }
  function 足す(片々) { 片々.forEach(function (片) { 片.forEach(function (b) { 道具.声.足す(b); }); }); }
  // 言う(文々, 名なし, 端末の文): 覚えた声がある文は その子の声で。まだ無い文があれば 名なし（名前の入らない言い方）を1回足す。どれも無ければ端末の声で 端末の文
  function 言う(文々, 名なし, 端末の文) {
    var 子 = 今の子();
    return Promise.all(文々.concat([名なし]).map(function (t) { return 取る(子, t); })).then(function (l) {
      var 代 = l.pop(), ある = l.filter(Boolean), 列 = ある.length === 文々.length && ある.length ? ある : 代 ? ある.concat([代]) : [];
      if (!列.length) return false;
      return 出口は起きるか().then(function (起) { if (起) 足す(列); return 起; });
    }).catch(function () { return false; }).then(function (鳴った) { if (!鳴った) 道具.声.読む(端末の文, { 高さ: 1.1, 速さ: 1.05 }); setTimeout(回す, 4000); return 鳴った; });
  }
  道具.覚えた声.預ける(Object.freeze({
    言う: 言う,
    // 頼む(組, [{文, みんな?}]): この組で要る文の全部。書いた時に まだ無い分を作りはじめ、外れた分は消す
    頼む: function (組, 文々) { var 前 = JSON.stringify(組々[組] || null); 組々[組] = (文々 || []).filter(function (x) { return x && x.文; }).slice(0, 120); if (JSON.stringify(組々[組]) === 前) return; 片づける(); setTimeout(回す, 1500); },
    あるか: function (文) { return 取る(今の子(), 文).then(function (x) { return !!x; }); },
    // 音: 覚えていれば 片（base64 の列）、まだなら null。鳴らさない
    音: function (文, 子) { return みな.indexOf(子) >= 0 ? 取る(子, 文) : Promise.resolve(null); },
    // 頼む の x.子: その子の声だけ作る（組 見本・秘密）。聞く の 名: その子の声で（無ければ今の子）
    // 聞いてみる: 覚えていれば鳴らす。無ければ今すぐ作って鳴らす → 'ok' / 'だめ'
    聞く: function (文, 作り直す, 名) {
      var 子 = みな.indexOf(名) >= 0 ? 名 : 今の子(); 道具.声.温める(); if (!作れるか()) return 取る(子, 文).then(function (x) { if (x) 足す([x]); return x ? 'ok' : 'だめ'; });
      return (作り直す ? 忘れる(子, 文).then(function () { return null; }) : 取る(子, 文)).then(function (x) { return x || 作って覚える(子, 文); }).then(function (x) { if (!x) return 'だめ'; 足す([x]); return 'ok'; });
    },
    話し方: 話し方,
    // 話し方がある: その子の 気持ちを足した声が できているか（目録の「気持ち」。パソコンの側にも入っている印になる）
    話し方がある: function (子) { return fetch('声/目録.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { return !!(j && j.気持ち && j.気持ち[子] && Object.keys(j.気持ち[子]).length); }).catch(function () { return false; }); },
    // 話し方を替える: パソコンに合図を渡して、新しい話し方のひとことが返ってきたら 替わった印を付ける → 'ok' / 'だめ'（だめなら何も変わらない）
    話し方を替える: function (子, 入) {
      道具.声.温める(); if (!作れるか()) return Promise.resolve('だめ');
      return 作る(子, '《気持ちの声 ' + (入 ? '入' : '切') + '》この声で話すね。大好きだよ。').then(function (片) { if (!片) return 'だめ'; 道具.しまう.そろえて書く('話し方/' + 子, !!入); if (道具.声.鳴っているか()) 道具.声.さえぎる(); 足す([片]); 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); setTimeout(回す, 4000); return 'ok'; });
    },
    今の子: 今の子, 変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }
  }));
});
