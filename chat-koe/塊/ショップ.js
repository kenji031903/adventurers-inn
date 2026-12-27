// ショップ 版7（12-28）: 窓が最大から開くようになったので、広い画面では品を2列より多く並べる（スマホは2列のまま）
// ショップ 版6 2026-12-18 セツナ（新しい宿へ。ケンジ「前の宿にあった品を戻して」）: v243 の版5 をほぼそのまま、受け口（受け口.js）の上で動かす。変えた所だけ:
//  ・絵の置き場は 絵/ショップ/。床と壁紙の棚は外した（新しい宿の部屋は1枚の殻の絵なので、まだ替えられない）
//  ・家具（ソファ・本棚・ランプ・テレビ・サイドテーブル）は、古い宿の窓口（window.__fif家具）を使わず、置いた家具をここで覚えて
//    合図「ショップの置き物」の 家具 で宿の広間に渡す（広間が家具表に足して描く。動かすのは ⚙ 広間 の 🪑 家具を動かす）
//  ・ゴールドは、チャットでケンジが話すと増える（合図「話が増えた」で数える。1回 5G・1日 50G まで＝古い上限表のまま）
var shp元 = "絵/ショップ/";
本館.塊を登録(
  {
    名前: "ショップ",
    版: "v7",
    頭: "shp",
    道具: ["席", "画面", "しまう", "知らせ", "掲示板", "時計"],
    席: "メニュー",
    設定: [],
    聞く: ["ゴールドが増えた", "話が増えた"],
    出す: ["ゴールドの様子", "ショップの置き物"],
    見た目:
      ".shp-箱{box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:12px 12px 24px;max-width:100%;overflow-x:hidden;color:var(--本館-文字)}" +
      ".shp-箱 *{box-sizing:border-box;max-width:100%}" +
      ".shp-金{display:flex;align-items:center;justify-content:center;gap:8px;font-size:22px;font-weight:bold;border:1px solid var(--本館-差し色);border-radius:12px;padding:10px;background:var(--本館-面)}" +
      ".shp-タブ{display:flex;gap:6px;flex-wrap:wrap}" +
      ".shp-棚{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(150px,16%),1fr));gap:10px}" +
      ".shp-カード{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;border:1px solid var(--本館-枠);border-radius:12px;background:var(--本館-面)}" +
      '.shp-カード[data-置="1"]{border-color:var(--本館-差し色)}' +
      ".shp-絵{width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;font-size:44px;overflow:hidden}" +
      ".shp-絵 img{width:100%;height:100%;object-fit:contain;display:block}" +
      ".shp-名{font-size:14px;text-align:center;line-height:1.3;min-height:2.6em}" +
      ".shp-値{font-size:14px;color:var(--本館-薄い文字)}" +
      ".shp-ボタン{font:inherit;font-size:14px;color:var(--本館-文字);background:var(--本館-面);border:1px solid var(--本館-枠);border-radius:10px;padding:6px 14px;cursor:pointer;min-height:36px}" +
      '.shp-ボタン[data-主="1"]{border-color:var(--本館-差し色);font-weight:bold}' +
      '.shp-ボタン[aria-disabled="true"]{opacity:.45;cursor:default}' +
      ".shp-札{font-size:13px;color:var(--本館-差し色);font-weight:bold}",
  },
  function (道具) {
    var 家具の表 = [
      {
        種: "ラグ",
        絵文字: "🟫",
        品: [
          ["rug1", "まるい小さなラグ", 40, "家具_ラグ1.webp"],
          ["rug2", "四角い深い色のラグ", 60, "家具_ラグ2.webp"],
          ["rug3", "花がらのラグ", 80, "家具_ラグ3.webp"],
          ["rug4", "星がらのラグ", 120, "家具_ラグ4.webp"],
          ["rug5", "ふかふかの大きなラグ", 200, "家具_ラグ5.webp"],
        ],
      },
      {
        種: "観葉植物",
        絵文字: "🪴",
        品: [
          ["plant1", "小さな多肉", 30, "家具_観葉植物1.webp"],
          ["plant2", "ポトス", 50, "家具_観葉植物2.webp"],
          ["plant3", "サボテン", 70, "家具_観葉植物3.webp"],
          ["plant4", "モンステラ", 100, "家具_観葉植物4.webp"],
          ["plant5", "大きなゴムの木", 160, "家具_観葉植物5.webp"],
        ],
      },
      {
        種: "家具",
        絵文字: "🛋",
        家具: true,
        品: [
          ["sofaW", "ソファ", 150, "家具_ソファ反対.webp"],
          ["sofaG", "緑のソファ", 180, "家具_ソファ緑.webp"],
          ["shelf2", "青い本棚", 120, "家具_本棚青.webp"],
          ["lamp2", "青いランプ", 60, "家具_ランプ青.webp"],
          ["tv", "テレビ", 200, "家具_テレビ.webp"],
          ["sofaP", "ピンクのソファ", 180, "家具_ソファピンク.webp"],
          ["shelfG", "緑の本棚", 120, "家具_本棚緑.webp"],
          ["lampP", "ピンクのランプ", 60, "家具_ランプピンク.webp"],
          ["side1", "サイドテーブル", 70, "家具_サイドテーブル.webp"],
        ],
      },
    ];
    var 上限表 = { チャット: 50, ご飯: 60, ミニゲーム: 100, ほか: 30 };
    var ページ = null,
      地 = null,
      今のタブ = 家具の表[0].種;
    function shp要素(タグ, 型, 親, 文) {
      var e = document.createElement(タグ);
      if (型) e.className = 型;
      if (文 != null) e.textContent = 文;
      if (親) 親.appendChild(e);
      return e;
    }
    function shp数(v) {
      var n = parseInt(String(v), 10);
      return isFinite(n) && n > 0 ? n : 0;
    }
    function shp額() {
      return shp数(道具.しまう.読む("額", 0));
    }
    function shp今日の日付() {
      var d = new Date(道具.時計.今()),
        z = function (n) {
          return (n < 10 ? "0" : "") + n;
        };
      return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
    }
    function shp今日の分() {
      var o = 道具.しまう.読む("今日の分", null),
        日 = shp今日の日付();
      if (!o || typeof o !== "object" || String(o.日) !== 日) return { 日, 分: {} };
      return { 日, 分: o.分 && typeof o.分 === "object" ? o.分 : {} };
    }
    function shp持ち物() {
      var o = 道具.しまう.読む("持ち物", null),
        r = {};
      家具の表.forEach(function (k) {
        r[k.種] = o && Array.isArray(o[k.種]) ? o[k.種].map(String) : [];
      });
      return r;
    }
    function shp置き() {
      var o = 道具.しまう.読む("置き物", null),
        r = {};
      家具の表.forEach(function (k) {
        r[k.種] = o && o[k.種] != null && String(o[k.種]) ? String(o[k.種]) : null;
      });
      return r;
    }
    function shp品を探す(種, id) {
      for (var i = 0; i < 家具の表.length; i++)
        if (家具の表[i].種 === 種)
          for (var j = 0; j < 家具の表[i].品.length; j++) if (家具の表[i].品[j][0] === id) return 家具の表[i].品[j];
      return null;
    }
    function shpゴールドが増えた(m) {
      var 量 = Math.floor(Number(m && m.量));
      if (!isFinite(量) || 量 < 1) return;
      var 理由 = m && Object.prototype.hasOwnProperty.call(上限表, String(m.理由)) ? String(m.理由) : "ほか";
      var 今日 = shp今日の分(),
        済 = shp数(今日.分[理由]),
        残り = 上限表[理由] - 済;
      if (残り < 1) {
        道具.しまう.書く("今日の分", 今日);
        return;
      }
      var 増える = Math.min(量, 残り);
      今日.分[理由] = 済 + 増える;
      道具.しまう.書く("今日の分", 今日);
      道具.しまう.書く("額", shp額() + 増える);
      道具.掲示板.出す("ゴールドの様子", { 額: shp額(), 増えた量: 増える });
      if (ページ) shp描く();
    }
    function shp置き物を知らせる() {
      var 置 = shp置き(),
        d = { 元: shp元 };
      家具の表.forEach(function (k) {
        if (k.家具) return;
        var 品 = 置[k.種] ? shp品を探す(k.種, 置[k.種]) : null;
        d[k.種] = 品 ? 品[3] : null;
      });
      d.家具 = shp置いた家具()
        .map(function (id) { var 品 = shp品を探す("家具", id); return 品 ? { id: id, 絵: 品[3], 名: 品[1] } : null; })
        .filter(Boolean);
      道具.掲示板.出す("ショップの置き物", d);
    }
    function shp買う(種, 品) {
      var 持 = shp持ち物();
      if (持[種].indexOf(品[0]) >= 0) return;
      if (shp額() < 品[2]) {
        道具.知らせ.出す("ゴールドが足りないよ〜。もうちょっと貯めよっか♪");
        return;
      }
      道具.しまう.書く("額", shp額() - 品[2]);
      持[種].push(品[0]);
      道具.しまう.書く("持ち物", 持);
      道具.知らせ.出す(品[1] + "を買ったよ〜♡ 置いてみる？");
      shp描く();
    }
    function shp置いた家具() {
      var l = 道具.しまう.読む("置いた家具", []);
      return Array.isArray(l) ? l.map(String) : [];
    }
    function shp家具が置いてある(id) {
      return shp置いた家具().indexOf(id) >= 0;
    }
    function shp置く(種, 品) {
      if (shp持ち物()[種].indexOf(品[0]) < 0) return;
      if (種 === "家具") {
        var 置家 = shp置いた家具();
        if (置家.indexOf(品[0]) < 0) 置家.push(品[0]);
        道具.しまう.書く("置いた家具", 置家);
        道具.知らせ.出す(品[1] + "を置いたよ✨ ⚙ 広間 の 🪑 で動かせるよ");
        shp置き物を知らせる();
        shp描く();
        return;
      }
      var 置 = shp置き();
      置[種] = 品[0];
      道具.しまう.書く("置き物", 置);
      道具.知らせ.出す(品[1] + "を置いたよ✨");
      shp置き物を知らせる();
      shp描く();
    }
    function shpしまう(種, 品) {
      if (種 === "家具") {
        道具.しまう.書く("置いた家具", shp置いた家具().filter(function (x) { return x !== 品[0]; }));
        道具.知らせ.出す(品[1] + "をしまったよ");
        shp置き物を知らせる();
        shp描く();
        return;
      }
      var 置 = shp置き();
      if (置[種] !== 品[0]) return;
      置[種] = null;
      道具.しまう.書く("置き物", 置);
      道具.知らせ.出す(品[1] + "をしまったよ");
      shp置き物を知らせる();
      shp描く();
    }
    function shp絵を作る(親, 種の絵文字, 品) {
      var 枠 = shp要素("div", "shp-絵", 親),
        画 = new Image();
      画.alt = "";
      画.draggable = false;
      画.onerror = function () {
        if (画.parentNode) 画.parentNode.removeChild(画);
        枠.textContent = 種の絵文字;
      };
      画.src = shp元 + 品[3] + "?v=v4";
      枠.appendChild(画);
    }
    function shpボタン(親, 文, 押す, 印) {
      var b = shp要素("button", "shp-ボタン", 親, 文);
      b.type = "button";
      if (印)
        Object.keys(印).forEach(function (k) {
          b.setAttribute("data-" + k, 印[k]);
        });
      b.onclick = 押す;
      return b;
    }
    function shp描く() {
      if (!ページ || !地) return;
      var 上 = 地.parentNode ? 地.parentNode.scrollTop : 0;
      地.textContent = "";
      var 箱 = shp要素("div", "shp-箱", 地);
      shp要素("div", "shp-金", 箱, "💰 " + shp額() + " G").setAttribute("data-shp", "金");
      道具.画面.タブ(
        箱,
        家具の表.map(function (k) {
          return {
            鍵: k.種,
            題: k.絵文字 + " " + k.種,
            札: "shp-ボタン 本館部品-木のボタン",
            属: { "data-shp": "タブ" },
          };
        }),
        {
          役: "group",
          札: "shp-タブ",
          名: "家具の種類",
          今: 今のタブ,
          選んだ: function (鍵) {
            今のタブ = 鍵;
            shp描く();
          },
        },
      );
      var 種 = null;
      家具の表.forEach(function (k) {
        if (k.種 === 今のタブ) 種 = k;
      });
      if (!種) 種 = 家具の表[0];
      var 持 = shp持ち物()[種.種],
        置 = 種.家具 ? null : shp置き()[種.種],
        額 = shp額();
      var 棚 = shp要素("div", "shp-棚", 箱);
      種.品.forEach(function (品) {
        var 有 = 持.indexOf(品[0]) >= 0,
          今置 = 種.家具 ? shp家具が置いてある(品[0]) : 置 === 品[0];
        var カ = shp要素("div", "shp-カード", 棚);
        カ.setAttribute("data-shp", "カード");
        カ.setAttribute("data-id", 品[0]);
        if (今置) カ.setAttribute("data-置", "1");
        shp絵を作る(カ, 種.絵文字, 品);
        shp要素("div", "shp-名", カ, 品[1]);
        shp要素("div", "shp-値", カ, 品[2] + " G");
        if (!有) {
          var 足りる = 額 >= 品[2];
          var b = shpボタン(
            カ,
            "買う",
            function () {
              shp買う(種.種, 品);
            },
            { 主: 足りる ? "1" : "0", 操作: "買う" },
          );
          if (!足りる) b.setAttribute("aria-disabled", "true");
        } else if (今置) {
          shp要素("div", "shp-札", カ, "置いている");
          shpボタン(
            カ,
            "しまう",
            function () {
              shpしまう(種.種, 品);
            },
            { 操作: "しまう" },
          );
        } else {
          shpボタン(
            カ,
            "置く",
            function () {
              shp置く(種.種, 品);
            },
            { 主: "1", 操作: "置く" },
          );
        }
      });
      if (地.parentNode) 地.parentNode.scrollTop = 上;
    }
    function shp開く() {
      if (ページ) return;
      ページ = 道具.画面.ページを開く({
        題: "ショップ",
        閉じた: function () {
          ページ = null;
          地 = null;
        },
      });
      地 = shp要素("div", "", ページ.中身);
      shp描く();
    }
    道具.掲示板.聞く("ゴールドが増えた", shpゴールドが増えた);
    // 新しい宿: チャットでケンジが話したら 5G（写しのまとめ・直しは数えない）
    道具.掲示板.聞く("話が増えた", function (d) {
      if (d && !d.まとめて && !d.直した && d.行 && d.行.だれ === "けんじ") shpゴールドが増えた({ 量: 5, 理由: "チャット" });
    });
    道具.席.置く({ 名前: "ショップ", 絵: "🛒", 押す: shp開く });
    shp置き物を知らせる();
    道具.時計.あとで(2e3, shp置き物を知らせる);
  },
);
