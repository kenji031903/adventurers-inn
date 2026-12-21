// BGM 版11 2026-12-21 セツナ（ケンジ「宿で音が出ない」）: 部屋の曲を戻した。置き場は古い宿の ../honkan/塊/BGM/曲/（同じ門から出ているので写さない・重さ0）。
//   部屋は 宿（作業部屋）からはじまる。曲は 🔊 の長押しで選べる。宿じゅうの音の入り切り（⚙ 小窓の段の 🎵 BGM ＝ 共/音:BGM）にも合わせる（3秒ごとに見る）
// BGM 版10 2026-12-18 セツナ（新しい宿へ）: v243 の版9 をほぼそのまま、受け口（受け口.js）の上で動かす。変えた所だけ:
//  ・曲の置き場は 曲/。いまはゲームの曲（星降りの陣・カードの塔の8曲）だけ入れた。部屋の曲（7部屋・22曲）はまだ入れていない（重いので、入れるかはケンジに聞く）
//    → 部屋の表 bg部屋 は空。入れるときは、下の「部屋の曲」の行を戻して 曲/ に mp3 を置くだけ
//  ・メニューの 🔊 を押すと曲えらびの窓（古い宿の長押し）。鳴らす／消すは窓の中の ✅
var bg元 = "曲/";
var bg部屋の元 = "../honkan/塊/BGM/曲/";
本館.塊を登録(
  {
    名前: "BGM",
    版: "v11",
    頭: "bg",
    道具: ["席", "画面", "放送室", "しまう", "時計", "知らせ", "掲示板", "モード"],
    席: "下の帯",
    設定: [],
    聞く: ["話しはじめ", "話しおわり", "モード", "部屋が変わった", "BGM切替", "BGM戻す"],
    出す: [],
    見た目:
      ".bg-地{padding:12px 12px calc(var(--本館-帯) + 12px);font-size:var(--本館-字)} .bg-地 p{margin:0 0 8px;color:var(--本館-着-薄,var(--本館-薄い文字))} .bg-地 h2{font-size:1em;margin:14px 0 4px} .bg-ボタン{display:block;width:100%;min-height:44px;text-align:left;background:var(--本館-着-面,var(--本館-面));color:var(--本館-着-字,var(--本館-文字));border:1px solid var(--本館-着-枠,var(--本館-枠));border-radius:10px;padding:8px 12px;font:inherit;margin:0 0 8px} .bg-選ぶ{font:inherit;font-size:15px;padding:4px;width:100%;min-height:44px;margin:2px 0 6px;background:var(--本館-着-面,var(--本館-面));color:var(--本館-着-字,var(--本館-文字));border:1px solid var(--本館-着-枠,var(--本館-枠));border-radius:8px} .bg-注{background:var(--本館-着-面,var(--本館-面));border:1px dashed var(--本館-着-枠,var(--本館-枠));border-radius:10px;padding:8px 12px;margin:0 0 8px}",
  },
  function (道具) {
    // 部屋の曲（v243）: ["tavern","宿（作業部屋・マイルーム）",3] ["fairy","妖精の村",2] ["starsea","星の海",5] ["herb","ハーブ店",5] ["minna","みんなの部屋",2] ["bar","1階の酒場",2] ["fortune","占いの小部屋",2]
    var bg部屋 = [
      ["tavern", "宿（作業部屋・マイルーム）", 3],
      ["fairy", "妖精の村", 2],
      ["starsea", "星の海", 5],
      ["herb", "ハーブ店", 5],
      ["minna", "みんなの部屋", 2],
      ["bar", "1階の酒場", 2],
      ["fortune", "占いの小部屋", 2],
    ];
    var bg音量 = 0.35,
      bg小さく = 0.3,
      bg切りかえ秒 = 1.2,
      bg待ち = 1500;
    var bg消す = !!道具.しまう.読む("mute", false);
    function bg共() { try { return 道具.しまう.共に読む ? 道具.しまう.共に読む("音:BGM", null) : null; } catch (e) { return null; } }
    if (bg共() === false) bg消す = true;
    else if (bg共() === true) bg消す = false;
    var bg選び = 道具.しまう.読む("pick", {}) || {};
    var bg部屋の今 = String(道具.しまう.読む("room", "tavern"));
    if (
      !bg部屋.some(function (r) {
        return r[0] === bg部屋の今;
      })
    )
      bg部屋の今 = "tavern";
    var bg話し中 = 0,
      bgシークレット = 道具.モード.止める("BGM");
    var bg鳴らす曲 = "",
      bg取り消し = null,
      bgページ = null;
    var bg口 = 道具.放送室 && 道具.放送室.BGM ? 道具.放送室.BGM : null;
    var bg一時曲 = null;
    var ボタン = 道具.席.置く({
      名前: "BGM",
      絵: "🔊",
      分類: "設定",
      押す: function () {
        bg消す切替(!bg消す);
      },
      長押し: function () {
        bgページを開く();
      },
    });
    function bg曲の名前(部屋, n) {
      return "bgm_" + 部屋 + "_" + n;
    }
    function bg曲々(部屋) {
      var r = bg部屋.filter(function (x) {
          return x[0] === 部屋;
        })[0],
        出 = [];
      for (var i = 1; i <= (r ? r[2] : 0); i++) 出.push(bg曲の名前(部屋, i));
      return 出;
    }
    function bg曲(部屋) {
      var L = bg曲々(部屋),
        選 = bg選び[部屋];
      return L.indexOf(選) >= 0 ? 選 : L[0] || "";
    }
    function bg今の音量() {
      var 基本 = bg一時曲 && bg一時曲.音量 != null ? bg一時曲.音量 : bg音量;
      return bg話し中 > 0 ? 基本 * bg小さく : 基本;
    }
    function bg印を直す() {
      var 鳴る = !bg消す && !bgシークレット;
      ボタン.絵(鳴る ? "🔊" : "🔇");
      ボタン.札(鳴る ? "BGM" : "BGM 切");
    }
    function bg止める(秒) {
      if (bg口 && bg鳴らす曲) {
        try {
          bg口.止める(秒);
        } catch (e) {}
      }
      bg鳴らす曲 = "";
    }
    function bg合わせる(待たない) {
      bg印を直す();
      if (bg取り消し) {
        bg取り消し();
        bg取り消し = null;
      }
      if (!bg口) return;
      if (bg消す || bgシークレット) {
        bg止める(bgシークレット ? 0.1 : 0.4);
        return;
      }
      if (bg一時曲 && bg一時曲.しずか) {
        bg止める(bg一時曲.秒 || 0.8);
        return;
      }
      if (bg一時曲) {
        if (bg鳴らす曲 === bg一時曲.場所) return;
        bg鳴らす曲 = bg一時曲.場所;
        try {
          bg口.流す(bg一時曲.場所, {
            音量: bg今の音量(),
            秒: bg一時曲.秒 || bg切りかえ秒,
            くりかえす: bg一時曲.くりかえす !== false,
          });
        } catch (e) {
          bg鳴らす曲 = "";
        }
        return;
      }
      var 曲 = bg曲(bg部屋の今);
      if (!曲) {
        bg止める(bg切りかえ秒);
        return;
      }
      if (曲 === bg鳴らす曲 || !bg元) return;
      var 切る = function () {
        bg取り消し = null;
        bg鳴らす曲 = 曲;
        try {
          bg口.流す(bg部屋の元 + 曲 + ".mp3", { 音量: bg今の音量(), 秒: bg切りかえ秒, くりかえす: true });
        } catch (e) {
          bg鳴らす曲 = "";
        }
      };
      if (bg鳴らす曲 && !待たない) bg取り消し = 道具.時計.あとで(bg待ち, 切る);
      else 切る();
    }
    function bg音量を合わせる(秒) {
      if (bg口 && bg鳴らす曲) {
        try {
          bg口.音量(bg今の音量(), 秒);
        } catch (e) {}
      }
    }
    function bg消す切替(消す) {
      bg消す = !!消す;
      道具.しまう.書く("mute", bg消す);
      try { if (道具.しまう.共に書く) 道具.しまう.共に書く("音:BGM", !bg消す); } catch (e) {}
      bg合わせる(true);
      if (bgページ) bgページを描く();
      道具.知らせ.出す(
        bg消す ? "BGMを消したよ" : bg口 ? "BGMを鳴らすよ" : "BGMの音の口がまだ無いよ（鳴らせるのは根幹の追加のあと）",
      );
    }
    var bg戻す取り消し = null;
    道具.掲示板.聞く("話しはじめ", function () {
      if (bg戻す取り消し) {
        bg戻す取り消し();
        bg戻す取り消し = null;
      }
      bg話し中++;
      bg音量を合わせる(0.3);
    });
    道具.掲示板.聞く("話しおわり", function () {
      bg話し中 = Math.max(0, bg話し中 - 1);
      if (bg戻す取り消し) bg戻す取り消し();
      bg戻す取り消し = 道具.時計.あとで(1200, function () {
        bg戻す取り消し = null;
        bg音量を合わせる(0.8);
      });
    });
    道具.掲示板.聞く("部屋が変わった", function (m) {
      var 部屋 = m && String(m.部屋 || "");
      if (
        !bg部屋.some(function (r) {
          return r[0] === 部屋;
        }) ||
        部屋 === bg部屋の今
      )
        return;
      bg部屋の今 = 部屋;
      道具.しまう.書く("room", bg部屋の今);
      bg一時曲 = null;
      bg合わせる(false);
      if (bgページ) bgページを描く();
    });
    道具.掲示板.聞く("BGM切替", function (m) {
      if (!m) return;
      if (m.止める) {
        bg一時曲 = { しずか: true, 秒: Number(m.秒) || 0.8 };
        bg合わせる(true);
        return;
      }
      var bg名 = m.曲名;
      if (Object.prototype.toString.call(bg名) === "[object Array]")
        bg名 = bg名.length ? bg名[Math.floor(Math.random() * bg名.length)] : null;
      var bg場所 = m.曲
        ? String(m.曲)
        : bg名 && bg元
          ? bg元 + String(bg名).replace(/[^0-9A-Za-z_\-]/g, "") + ".mp3"
          : "";
      if (!bg場所) return;
      bg一時曲 = {
        場所: bg場所,
        音量: m.音量 != null ? Number(m.音量) : 0.15,
        秒: Number(m.秒) || bg切りかえ秒,
        くりかえす: m.くりかえす !== false,
      };
      bg合わせる(true);
    });
    道具.掲示板.聞く("BGM戻す", function () {
      bg一時曲 = null;
      bg合わせる(true);
    });
    道具.掲示板.聞く("モード", function (m) {
      bgシークレット = 道具.モード.止める("BGM", m.今);
      bg合わせる(true);
      if (bgページ) bgページを描く();
    });
    function bg要素(タグ, 組, 親, 文) {
      var e = document.createElement(タグ);
      if (組) e.className = 組;
      if (文 != null) e.textContent = 文;
      if (親) 親.appendChild(e);
      return e;
    }
    function bgページを描く() {
      if (!bgページ) return;
      var 地 = bgページ.地;
      地.textContent = "";
      if (!bg口)
        bg要素(
          "div",
          "bg-注",
          地,
          "音を出す口が、まだ本館の根幹に無いよ。選んだ曲と「鳴らす／消す」は覚えておくから、口がついたら鳴りはじめます。",
        );
      if (bgシークレット) bg要素("div", "bg-注", 地, "シークレットモードのあいだは、鳴らさないよ。");
      var 鳴 = bg要素("button", "bg-ボタン", 地, (bg消す ? "⬜ " : "✅ ") + "BGMを鳴らす（席の🔊と同じ）");
      鳴.type = "button";
      鳴.addEventListener("click", function () {
        bg消す切替(!bg消す);
      });
      if (!bg部屋.length) {
        bg要素("p", "", 地, "いまはゲームの曲だけ入っているよ（星降りの陣・カードの塔を遊ぶと鳴る）。部屋の曲はまだ入れていないよ。");
        return;
      }
      bg要素("h2", "", 地, "いま鳴らす部屋");
      var 今 = bg要素("select", "bg-選ぶ", 地);
      今.setAttribute("aria-label", "いま鳴らす部屋");
      bg部屋.forEach(function (r) {
        var o = bg要素("option", "", 今, r[1]);
        o.value = r[0];
        if (r[0] === bg部屋の今) o.selected = true;
      });
      今.addEventListener("change", function () {
        bg部屋の今 = 今.value;
        道具.しまう.書く("room", bg部屋の今);
        bg合わせる(false);
      });
      bg部屋.forEach(function (r) {
        bg要素("h2", "", 地, r[1]);
        var s = bg要素("select", "bg-選ぶ", 地);
        s.setAttribute("data-room", r[0]);
        s.setAttribute("aria-label", r[1] + "の曲");
        bg曲々(r[0]).forEach(function (n) {
          var o = bg要素("option", "", s, n.replace("bgm_" + r[0] + "_", ""));
          o.value = n;
          if (n === bg曲(r[0])) o.selected = true;
        });
        s.addEventListener("change", function () {
          bg選び[r[0]] = s.value;
          道具.しまう.書く("pick", bg選び);
          if (r[0] === bg部屋の今) bg合わせる(false);
        });
      });
      bg要素(
        "p",
        "",
        地,
        "この端末（このブラウザ）に覚えます。部屋は、部屋を移ると自動で変わります（変わらないときの予備に、ここでも選べます）。",
      );
    }
    function bgページを開く() {
      var p = 道具.画面.ページを開く({
        題: "BGM（曲えらび）",
        閉じた: function () {
          bgページ = null;
        },
      });
      var 地 = document.createElement("div");
      地.className = "bg-地";
      p.中身.appendChild(地);
      bgページ = { 地 };
      bgページを描く();
    }
    bg合わせる(true);
    // 版11: ブラウザ（Chrome）は、人が画面を押すまで曲を鳴らせない決まり。断られたら1回だけ そう知らせる（押せば すぐ鳴る）
    if (bg口 && bg口.断られたら) bg口.断られたら(function () { 道具.知らせ.出す("🔈 ブラウザの決まりで、画面のどこかを1回さわると音が出るよ"); });
    // 版11: ⚙ 小窓の段の 🎵 BGM（共/音:BGM）が変わったら合わせる
    setInterval(function () {
      var c = bg共();
      if (c === null || !c !== bg消す) return;
      bg消す = !c;
      道具.しまう.書く("mute", bg消す);
      bg合わせる(true);
      if (bgページ) bgページを描く();
    }, 3000);
  },
);
