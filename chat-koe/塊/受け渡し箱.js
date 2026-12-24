/* 📦 受け渡し箱 版21 2026-12-25 セツナ: 写真を選ぶ・読む を 荷物 の塊へ。電波や時間切れで置けなかった物は 宿が預かって送り直す（受け口 版12）
   📦 受け渡し箱 版17 2026-12-22 セツナ（ケンジ「できたもの、の代わりに受け渡し箱だけ前の宿をベースに作っちゃって。めっちゃ使い易いんだあれ」）:
   前の宿の 受け渡し箱 版15 をそのまま写した（受け口の上で動く・サーバーの道も同じ4つ）。足したのは4つだけ:
   ・前に見た棚をすぐ出して、裏で新しくする  ・窓へ落とす / Ctrl+V で貼る  ・止まったわけを次にすることが分かる言葉で  ・小窓では保存の代わりに案内
   大きい物は 本館の入口（JSONの口）が 受け渡し箱/置く を2万字までしか通さないため、愛莉が広げるまで置けない（広がればここは直さなくてよい） */
本館.塊を登録(
  {
    名前: "受け渡し箱",
    版: "v21",
    頭: "uw",
    道具: [
      "席",
      "画面",
      "サーバー",
      "時計",
      "知らせ",
      "掲示板",
      "モード",
      "端末の蔵",
      "入力",
      "しまう",
      "小窓",
    ],
    席: "メニュー",
    設定: [],
    聞く: ["モード", "受け渡し", "受け渡し箱を開く"],
    出す: [],
    見た目:
      ".uw-地{min-height:100%;box-sizing:border-box;padding:12px 12px 24px;background:rgba(20,12,6,.5);color:var(--本館-着-字,#3b2a1c);max-width:100%;overflow-x:hidden;word-break:break-word}" +
      ".uw-地[data-上]{box-shadow:inset 0 0 0 4px #f6dc8c}" +
      ".uw-閉じる{position:absolute;top:6px;right:6px;width:40px;height:40px;border-radius:50%;border:1px solid var(--本館-着-枠,#b8955a);background:var(--本館-着-面,#f6ecd4);color:var(--本館-着-字,#3b2a1c);font:inherit;font-size:18px;line-height:1;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.35)}" +
      ".uw-題{margin:14px 0 6px 2px;font-size:18px;font-weight:bold;letter-spacing:.04em}" +
      ".uw-説明{margin:0 0 10px;font-size:11px;line-height:1.55;color:var(--本館-着-薄,#6b5236)}" +
      ".uw-字{display:block;box-sizing:border-box;width:100%;min-height:84px;margin:0 0 6px;padding:8px 10px;border-radius:8px;border:1px solid var(--本館-着-枠,#b8955a);background:var(--本館-着-面,#fffaf0);color:var(--本館-着-字,#3b2a1c);font:inherit;font-size:14px;line-height:1.5;resize:vertical}" +
      ".uw-並び{display:flex;gap:8px}.uw-並び>.uw-ボタン{flex:1;min-width:0}" +
      ".uw-ボタン{min-height:48px;width:100%;margin:0 0 6px;padding:6px 8px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}" +
      ".uw-ボタン:disabled{opacity:.55;cursor:default}" +
      ".uw-ボタン.uw-控え{background:var(--本館-着-面,#efe0bd);color:var(--本館-着-字,#3b2a1c);border-color:var(--本館-着-枠,#b8955a)}" +
      ".uw-見出し{display:flex;align-items:center;gap:8px;margin:10px 0 4px;font-size:13px;font-weight:bold;color:var(--本館-着-字,#4a3420)}.uw-見出し>span{flex:1}" +
      ".uw-小{font:inherit;font-size:13px;min-width:44px;min-height:40px;padding:4px 8px;border-radius:8px;border:1px solid var(--本館-着-枠,#b8955a);background:var(--本館-着-面,#f6ecd4);color:var(--本館-着-字,#3b2a1c);cursor:pointer}" +
      ".uw-行{padding:7px 10px;margin:0 0 6px;border-radius:8px;border:1px solid var(--本館-着-枠,#c9a970);background:rgba(255,250,235,.6);font-size:13px}" +
      ".uw-名{display:block;overflow-wrap:anywhere;margin:0 0 4px}.uw-添え{font-size:11px;color:var(--本館-着-薄,#7a6448)}" +
      ".uw-行 .uw-並び .uw-小{flex:1}" +
      ".uw-出し{margin:6px 0 0;padding:8px;border-radius:8px;background:rgba(80,50,28,.08);border:1px dashed var(--本館-着-枠,#b8955a)}" +
      ".uw-出し img{display:block;max-width:100%;max-height:60vh;margin:0 auto 6px;border-radius:6px}" +
      ".uw-出し img.uw-頁{width:100%;max-width:100%;max-height:none;height:auto;margin:0 0 6px;border-radius:2px}.uw-頁たち{width:100%}" +
      ".uw-出し video,.uw-出し audio{display:block;width:100%;max-width:100%;margin:0 auto 6px}.uw-出し video{max-height:60vh;border-radius:6px}" +
      ".uw-空{margin:0;font-size:13px;color:var(--本館-着-薄,#7a6448)}" +
      ".uw-行.uw-えらんだ{border-color:var(--本館-着-主,#7a5538);background:rgba(255,236,190,.85);box-shadow:inset 0 0 0 1px var(--本館-着-主,#7a5538)}" +
      ".uw-行 .uw-並び .uw-小.uw-選{flex:0 0 auto;min-width:96px;min-height:44px}.uw-選[aria-pressed=true]{background:var(--本館-着-主,#7a5538);color:var(--本館-着-乗,#fff3dc);border-color:var(--本館-着-濃,#2a1a0e);font-weight:bold}" +
      ".uw-まとめ{margin:0 0 8px;padding:8px;border-radius:10px;border:1px solid var(--本館-着-枠,#b8955a);background:rgba(246,236,212,.7)}.uw-まとめ .uw-並び{margin:0}.uw-まとめ .uw-並び>.uw-小{flex:1;min-height:44px}.uw-まとめ .uw-ボタン{margin:6px 0 0}" +
      ".uw-束{display:flex;align-items:center;gap:8px;margin:6px 0 0;font-size:12px;color:var(--本館-着-字,#4a3420)}.uw-束>span{flex:1;min-width:0;overflow-wrap:anywhere}.uw-束 .uw-小{flex:0 0 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box}" +
      ".uw-記録{margin:0 0 8px;padding:6px 8px;border-radius:8px;border:1px dashed var(--本館-紙の枠,var(--本館-着-枠,#b8955a));background:var(--本館-紙の地2,rgba(255,250,235,.5));font-size:11px;line-height:1.5;color:var(--本館-紙の薄い字,var(--本館-着-濃,#5a4128))}.uw-記録>div{overflow-wrap:anywhere}" +
      ".uw-隠す{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}" +
      ".uw-文書{margin:4px 0 8px;padding:10px;border-radius:10px;border:1px solid var(--本館-着-枠,#9a7444);background:rgba(246,236,212,.7)}" +
      ".uw-文書題,.uw-文書本文{display:block;box-sizing:border-box;width:100%;margin:0 0 6px;border-radius:8px;border:1px solid var(--本館-着-枠,#9a7444);background:var(--本館-着-面,#fffaf0);color:var(--本館-着-字,#3b2a1c);font:inherit}" +
      ".uw-文書題{padding:8px 10px;font-size:17px;font-weight:bold;min-height:44px}" +
      ".uw-文書本文{min-height:40vh;padding:10px;font-size:16px;line-height:1.6;resize:vertical}",
  },
  function (道具) {
    var 上限 = 6 * 1024 * 1024 - 1500, // 版17: 本館の入口（JSONの口 json-20）が1通 約8MB の字まで＝元のファイルで約6MB
      字の上限 = 200000; // 本館の 置く は字をここで黙って切るので、切れる前に止める
    var 開く理由 = "",
      開く番 = 0;
    var ページ = null,
      今の = null,
      棚 = null,
      棚のわけ = "",
      置いている = 0,
      出した = null;
    var 字の下書き = "",
      今の欄 = null;
    var 文書 = null,
      文書の欄 = null,
      文書の残り = null;
    var 記録 = [];
    var 選んだ = {},
      束 = {},
      束中 = false,
      束の回 = 0;
    function uw秘() {
      return 道具.モード.止める("隠しごと");
    }
    function uw要素(タグ, 型, 親, 文) {
      var e = document.createElement(タグ);
      if (型) e.className = 型;
      if (文 != null) e.textContent = 文;
      if (親) 親.appendChild(e);
      return e;
    }
    function uw入力欄口() {
      return 道具.入力 && typeof 道具.入力.入力欄 === "function"
        ? 道具.入力.入力欄()
        : null;
    }
    function uw入力欄(欄, 名) {
      var 口 = uw入力欄口();
      return !!(口 && 欄 && 口.作る({ 欄, 名, 下書き: false, 方式: "ボタン" }));
    }
    function uwボタン(親, 文, 型, 名) {
      var b = uw要素("button", 型, 親, 文);
      b.type = "button";
      if (名) b.setAttribute("data-uw", 名);
      return b;
    }
    function uw大きさ(n) {
      n = +n || 0;
      return n >= 1048576
        ? (n / 1048576).toFixed(1) + "MB"
        : n >= 1024
          ? Math.round(n / 1024) + "KB"
          : n + "B";
    }
    function uw時刻(t) {
      return 道具.層.日付(+t || 0, "月日時刻");
    }
    // 止まったわけを、次にすることが分かる言葉に（版16）
    function uwわけ(e) {
      var m = String((e && e.message) || e || "");
      if (/大きすぎる/.test(m))
        return "本館の入口を通らない大きさだったよ。1つ 6MB くらいまでにしてね。それより小さいのに出たら、セツナに教えて";
      if (/まだ通していない|許可の表/.test(m)) return "本館がこの道をまだ通していないよ（愛莉の作業）";
      return m ? m.slice(0, 60) : "わけは分からなかったよ"; // 12-24: 言葉は 土台 の わけの言葉 が決める
    }
    function uw描く() {
      if (今の) 今の.描く();
    }
    function uw読む(f) {
      return 道具.画面.画像.b64(f).then(function (b) {
        if (!b && f.size) throw new Error("ファイルが読めない");
        return b;
      });
    }
    var 縮める線 = 300 * 1024,
      長い辺 = 2560,
      元のまま = false,
      画質 = { webp: 0.82, jpeg: 0.88 };
    function uw縮める(f) {
      if (
        元のまま ||
        !f ||
        f.size <= 縮める線 ||
        !/^image\/(jpeg|png|webp)$/i.test(f.type || "")
      )
        return Promise.resolve(f);
      var 名 = String(f.name || "写真").replace(/\.[^.]*$/, "");
      return 道具.画面.画像添付
        .絵を縮める(f, {
          長辺: 長い辺,
          形: "webp",
          画質: 画質.webp,
          次の形: "jpeg",
          次の画質: 画質.jpeg,
          下地: true,
          出力: "blob",
        })
        .then(
          function (r) {
            var b = r && r.blob;
            if (!b || b.size >= f.size) return f;
            b.名前 = 名 + (b.type === "image/webp" ? ".webp" : ".jpg");
            return b;
          },
          function () {
            return f;
          },
        );
    }
    var uw蔵 = null;
    try {
      uw蔵 =
        道具.端末の蔵 &&
        道具.端末の蔵.開く("uw-file1", { 数: 60, 上限: 1073741824, 割合: 0.1 });
    } catch (e) {
      uw蔵 = null;
    }
    function uw版(x) {
      return x && !x.字 && (+x.更新 || +x.大きさ)
        ? (+x.更新 || 0) + ":" + (+x.大きさ || 0)
        : null;
    }
    function uwサーバーから取り出す(x) {
      return 道具.サーバー.呼ぶ("取り出す", { id: x.id, 名前: x.名前 });
    }
    function uw取り出した(x) {
      var 版 = uw版(x);
      if (!uw蔵 || !版 || !uw蔵.ファイルを出す)
        return uwサーバーから取り出す(x);
      var 最後 = null;
      return uw蔵
        .ファイルを出す(
          "取/" + x.id,
          function () {
            return uwサーバーから取り出す(x).then(function (r) {
              最後 = r;
              return r;
            });
          },
          { 版 },
        )
        .then(function (b) {
          if (b && b.size)
            return {
              名前: x.名前,
              型: b.type || "application/octet-stream",
              blob: b,
            };
          return 最後 || { 無: true, わけ: "中身を開けなかった" };
        });
    }
    function uw中身(r, x) {
      r = r || {};
      if (r.無)
        return { 名前: x.名前, わけ: String(r.わけ || "取り出せなかった") };
      if (r.文 != null) return { 名前: r.名前 || x.名前, 文: String(r.文) };
      if (r.blob)
        return {
          名前: r.名前 || x.名前,
          型: String(r.型 || r.blob.type || "application/octet-stream"),
          url: URL.createObjectURL(r.blob),
          blob: r.blob,
        };
      var bin;
      try {
        bin = atob(String(r.b64 || "").replace(/\s/g, ""));
      } catch (e) {
        return { 名前: x.名前, わけ: "中身を開けなかった" };
      }
      var a = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      var 型 = String(r.型 || "application/octet-stream");
      var blob = new Blob([a], { type: 型 });
      return {
        名前: r.名前 || x.名前,
        型,
        url: URL.createObjectURL(blob),
        blob,
      };
    }
    function uw束を放す() {
      Object.keys(束).forEach(function (k) {
        if (束[k] && 束[k].url) {
          try {
            URL.revokeObjectURL(束[k].url);
          } catch (e) {}
        }
      });
      束 = {};
    }
    // 版19（12-23）: 小窓の中でも保存できる（宿じゅうの 端末に保存 を借りる）
    function uw小窓で保存(ボ, 物) {
      ボ.href = "#";
      ボ.setAttribute("role", "button");
      ボ.onclick = function (ev) {
        ev.preventDefault();
        if (ボ.__中) return;
        ボ.__中 = true;
        var 前 = ボ.textContent;
        道具.小窓
          .端末に保存({ 名: 物.名前, 中: 物.url, 進み: function (p) { ボ.textContent = "💾 " + Math.round(p * 100) + "%"; } })
          .then(function (r) { 道具.知らせ.出す("💾 " + r.字); }, function (e) { 道具.知らせ.出す("保存できなかったよ（" + String((e && e.わけ) || e).slice(0, 60) + "）"); })
          .then(function () { ボ.__中 = false; ボ.textContent = 前; });
      };
    }
    function uw保存する(url, 名前) {
      var a = null;
      if (!ページ || !ページ.中身) return false;
      try {
        a = document.createElement("a");
        a.href = url;
        a.download = 名前;
        a.style.display = "none";
        ページ.中身.appendChild(a);
        a.click();
        return true;
      } catch (e) {
        return false;
      } finally {
        if (a && a.parentNode) a.parentNode.removeChild(a);
      }
    }
    function uwまとめて取り出す() {
      if (束中) return;
      var 並び = ((棚 && 棚.品) || []).filter(function (x) {
        return 選んだ[x.id];
      });
      if (!並び.length) {
        道具.知らせ.出す("⬇ 先に ☐ えらぶ で選んでね");
        return;
      }
      uw束を放す();
      束中 = true;
      var 回 = ++束の回,
        全部 = 並び.length,
        済 = 0;
      並び.forEach(function (x) {
        束[x.id] = { 名前: x.名前, 待ち: true };
      });
      uw描く();
      var 取り = [];
      var 取りに行く = function (j) {
        if (j < 全部 && !取り[j])
          取り[j] = uw取り出した(並び[j]).then(
            function (r) {
              return r;
            },
            function () {
              return { 無: true, わけ: "電波かサーバーを見てね" };
            },
          );
        return 取り[j];
      };
      並び.reduce(function (前, x, i) {
        return 前.then(function () {
          if (!ページ || 回 !== 束の回) return;
          道具.知らせ.出す(
            "⬇ " + (i + 1) + "/" + 全部 + " を取り出しているよ…",
          );
          var 今 = 取りに行く(i);
          取りに行く(i + 1);
          return 今.then(function (r) {
            取り[i] = true;
            if (!ページ || 回 !== 束の回) {
              if (r && r.b64) {
              }
              return;
            }
            var o = uw中身(r, x);
            if (o.文 != null) {
              o.型 = "text/plain";
              o.url = URL.createObjectURL(
                new Blob([o.文], { type: "text/plain;charset=utf-8" }),
              );
              if (!/\.txt$/i.test(o.名前)) o.名前 += ".txt";
              delete o.文;
            }
            delete o.blob;
            束[x.id] = o;
            if (o.url && 道具.小窓.ある())
              return 道具.小窓.端末に保存({ 名: o.名前, 中: o.url }).then(function () { 済++; }, function (e) { o.わけ = "保存できなかった（" + String((e && e.わけ) || e).slice(0, 60) + "）"; }).then(function () { uw描く(); });
            if (o.url && uw保存する(o.url, o.名前)) 済++;
            uw描く();
            if (i + 1 >= 全部) return;
            return new Promise(function (ok) {
              道具.時計.あとで(200, ok);
            });
          });
        });
      }, Promise.resolve()).then(function () {
        if (回 !== 束の回) return;
        束中 = false;
        if (!ページ) return;
        選んだ = {};
        道具.知らせ.出す(
          済 === 全部
            ? "⬇ " +
                全部 +
                "こ この端末に保存したよ（保存されていなかったら、行の 💾 を押してね）"
            : "⬇ " +
                済 +
                "/" +
                全部 +
                "こ 保存したよ。取り出せなかったものは、行に わけ を出したよ",
        );
        uw描く();
      });
    }
    function uw放す() {
      取り出し番++;
      if (出した) {
        (出した.頁urls || []).forEach(function (u) {
          try {
            URL.revokeObjectURL(u);
          } catch (e) {}
        });
        if (出した.描く札) {
          try {
            出した.描く札.cancel();
          } catch (e) {}
        }
        if (出した.読み) {
          try {
            出した.読み.destroy();
          } catch (e) {}
        }
        if (出した.pdf) {
          try {
            出した.pdf.destroy();
          } catch (e) {}
        }
        if (出した.頁の箱) 出した.頁の箱.textContent = "";
        if (出した.url) {
          try {
            URL.revokeObjectURL(出した.url);
          } catch (e) {}
        }
      }
      出した = null;
    }
    var PDF部品 = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",
      PDFの待ち = 15e3,
      頁の一度 = 5,
      頁の上限 = 30;
    var pdf約束 = null,
      取り出し番 = 0;
    function uwPDFか(o) {
      return !!(
        o &&
        o.blob &&
        (o.型 === "application/pdf" || /\.pdf$/i.test(String(o.名前 || "")))
      );
    }
    function uwPDFを読む() {
      if (pdf約束) return pdf約束;
      var 切る = null,
        済 = false,
        台 = null;
      var p = new Promise(function (ok, ng) {
        var 終わり = function (e, v) {
          if (済) return;
          済 = true;
          if (切る) 切る();
          if (台 && 台.parentNode) 台.parentNode.removeChild(台);
          if (e) ng(e);
          else ok(v);
        };
        切る = 道具.時計.あとで(PDFの待ち, function () {
          終わり(new Error("時間切れ"));
        });
        var 整える = function (lib) {
          if (
            lib.GlobalWorkerOptions &&
            /^blob:/.test(String(lib.GlobalWorkerOptions.workerSrc || ""))
          ) {
            終わり(null, lib);
            return;
          }
          try {
            fetch(PDF部品 + "pdf.worker.min.js")
              .then(function (r) {
                if (!r.ok) throw new Error("worker " + r.status);
                return r.arrayBuffer();
              })
              .then(function (b) {
                lib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(
                  new Blob([b], { type: "text/javascript" }),
                );
                終わり(null, lib);
              })
              .catch(function (e) {
                終わり(e || new Error("worker"));
              });
          } catch (e) {
            終わり(e);
          }
        };
        if (window.pdfjsLib && window.pdfjsLib.getDocument) {
          整える(window.pdfjsLib);
          return;
        }
        if (!ページ || !ページ.中身) {
          終わり(new Error("ページがない"));
          return;
        }
        台 = document.createElement("script");
        台.async = true;
        台.src = PDF部品 + "pdf.min.js";
        台.onload = function () {
          if (window.pdfjsLib && window.pdfjsLib.getDocument)
            整える(window.pdfjsLib);
          else 終わり(new Error("部品が空"));
        };
        台.onerror = function () {
          終わり(new Error("読めない"));
        };
        ページ.中身.appendChild(台);
      });
      pdf約束 = p;
      p.catch(function () {
        if (pdf約束 === p) pdf約束 = null;
      });
      return p;
    }
    function uwPDFの今か(o, 番) {
      return !!ページ && 出した === o && 番 === 取り出し番;
    }
    function uwPDFを始める(o, 番) {
      uwPDFを読む().then(
        function (lib) {
          if (!uwPDFの今か(o, 番)) return;
          var 元 = o.blob;
          o.blob = null;
          return 元
            .arrayBuffer()
            .then(function (buf) {
              if (!uwPDFの今か(o, 番)) return;
              o.読み = lib.getDocument({
                data: new Uint8Array(buf),
                cMapUrl: PDF部品 + "cmaps/",
                cMapPacked: true,
                standardFontDataUrl: PDF部品 + "standard_fonts/",
              });
              return o.読み.promise;
            })
            .then(function (doc) {
              if (!doc) return;
              if (!uwPDFの今か(o, 番)) {
                try {
                  doc.destroy();
                } catch (e) {}
                return;
              }
              o.pdf = doc;
              o.全 = doc.numPages || 0;
              if (!o.全) {
                o.頁わけ = "ページがない PDF だったよ";
                uw描く();
                return;
              }
              o.細かさ = Math.min(2, window.devicePixelRatio || 1);
              o.幅 =
                (o.頁の箱 && o.頁の箱.clientWidth) ||
                (ページ.中身 && ページ.中身.clientWidth - 78) ||
                320;
              o.次 = 1;
              uw描く();
              return uwPDFを足す(o, 番);
            })
            .catch(function (e) {
              if (!uwPDFの今か(o, 番)) return;
              o.頁わけ =
                e && e.name === "PasswordException"
                  ? "🔒 パスワード付きの PDF は保存して開いてね"
                  : "この PDF は開けなかったよ（こわれているのかも）。保存して開いてね";
              o.描き中 = false;
              uw描く();
            });
        },
        function () {
          if (!uwPDFの今か(o, 番)) return;
          o.頁わけ =
            "PDF を見る部品が読めなかったよ（電波かも）。保存して開いてね";
          uw描く();
        },
      );
    }
    function uwPDFを足す(o, 番) {
      var 終 = Math.min(o.全, 頁の上限),
        末 = Math.min(o.次 + 頁の一度 - 1, 終);
      if (o.描き中 || o.次 > 終) return Promise.resolve();
      o.描き中 = true;
      uw描く();
      var 一頁 = function (n) {
        if (n > 末 || !uwPDFの今か(o, 番)) return Promise.resolve();
        return o.pdf
          .getPage(n)
          .then(function (page) {
            if (!uwPDFの今か(o, 番)) return;
            var v1 = page.getViewport({ scale: 1 }),
              倍 = (o.幅 * o.細かさ) / (v1.width || 1);
            var 面 = v1.width * v1.height * 倍 * 倍;
            if (面 > 12e6) 倍 *= Math.sqrt(12e6 / 面);
            var vp = page.getViewport({ scale: 倍 });
            var c = document.createElement("canvas");
            c.width = Math.max(1, Math.floor(vp.width));
            c.height = Math.max(1, Math.floor(vp.height));
            var g = c.getContext("2d");
            g.fillStyle = "white";
            g.fillRect(0, 0, c.width, c.height);
            o.描く札 = page.render({ canvasContext: g, viewport: vp });
            return o.描く札.promise
              .then(function () {
                return new Promise(function (ok) {
                  c.toBlob(ok, "image/jpeg", 0.85);
                });
              })
              .then(function (b) {
                c.width = c.height = 0;
                try {
                  page.cleanup();
                } catch (e) {}
                if (!uwPDFの今か(o, 番)) return;
                if (!b) throw new Error("絵にできなかった");
                var url = URL.createObjectURL(b);
                o.頁urls.push(url);
                var 絵 = document.createElement("img");
                絵.className = "uw-頁";
                絵.alt = String(o.名前) + " " + n + "ページ";
                絵.src = url;
                o.頁の箱.appendChild(絵);
                o.次 = n + 1;
                uw描く();
              });
          })
          .then(function () {
            return 一頁(n + 1);
          });
      };
      return 一頁(o.次).then(
        function () {
          if (uwPDFの今か(o, 番)) {
            o.描き中 = false;
            uw描く();
          }
        },
        function () {
          if (!uwPDFの今か(o, 番)) return;
          o.描き中 = false;
          o.頁わけ =
            (o.次 || 1) + "ページ目を絵にできなかったよ。保存して開いてね";
          uw描く();
        },
      );
    }
    function uw字を置く(文, 名前, から) {
      文 = String(文 == null ? "" : 文);
      if (!文.trim()) {
        道具.知らせ.出す("📦 置く字がないよ");
        return Promise.resolve({ 無: true });
      }
      if (文.length > 字の上限) {
        道具.知らせ.出す("📦 字が長すぎるよ（" + 文.length + "字）。20万字までに分けるか、ファイルのまま置いてね");
        return Promise.resolve({ 無: true });
      }
      置いている++;
      uw描く();
      return 道具.サーバー
        .呼ぶ("置く", { 文, 名前: 名前 || "" })
        .catch(function (e) {
          return { 無: true, わけ: uwわけ(e) };
        })
        .then(function (r) {
          置いている--;
          r = r || {};
          道具.知らせ.出す(
            r.預かった
              ? "📦 " + r.わけ
              : r.無
              ? "📦 置けなかったよ…" + String(r.わけ || "")
              : "📦 " +
                  (から ? から + "の字を、" : "") +
                  "受け渡し箱に置いたよ",
          );
          if (!r.無) uw棚を見る();
          else uw描く();
          return r;
        });
    }
    function uw文書の形(題, 本文) {
      題 = String(題 || "")
        .replace(/\s+/g, " ")
        .trim();
      本文 = String(本文 || "")
        .replace(/\r\n?/g, "\n")
        .replace(/\s+$/, "");
      if (!題) {
        var m = /^\s*([^\n]*)\n?/.exec(本文);
        題 = String(m ? m[1] : "")
          .replace(/^#+\s*/, "")
          .trim();
        if (題) 本文 = 本文.slice(m[0].length).replace(/^\n+/, "");
      }
      if (!題 && !本文.trim()) return null;
      if (!題) 題 = "文書";
      本文 = 本文.replace(/^\n+/, "");
      if (
        本文.split("\n")[0].replace(/^#\s+/, "").trim() === 題 &&
        /^#\s/.test(本文)
      )
        本文 = 本文.replace(/^[^\n]*\n*/, "");
      var 名 =
        題
          .replace(/[\/\\:*?"<>|\[\]#^\u0000-\u001f]/g, "_")
          .replace(/^[.\s]+/, "")
          .replace(/[.\s]+$/, "")
          .slice(0, 80) || "文書";
      return {
        名前: 名 + ".md",
        文: "# " + 題 + "\n\n" + (本文 ? 本文 + "\n" : ""),
      };
    }
    function uw秒(ms) {
      return ms == null ? "" : (Math.max(0, ms) / 1e3).toFixed(1) + "秒";
    }
    function uw今() {
      return window.performance && performance.now
        ? performance.now()
        : Date.now();
    }
    function uw記録する(o) {
      記録.unshift(o);
      if (記録.length > 8) 記録.length = 8;
    }
    var 同時に送る = 2;
    function uwファイルを置く(files) {
      var 並び = Array.prototype.slice.call(files || []);
      if (!並び.length) return;
      置いている += 並び.length;
      uw描く();
      var 全部 = 並び.length,
        済 = 0,
        預 = 0,
        始め = uw今();
      var 作る = [],
        送る = [];
      並び.forEach(function (f, i) {
        var 時 = { 名前: String(f.name || "ファイル") },
          小 = false;
        作る[i] = (
          i ? 作る[i - 1].catch(function () {}) : Promise.resolve()
        ).then(function () {
          var t = uw今();
          return uw縮める(f).then(function (g) {
            時.作る = uw今() - t;
            return g;
          });
        });
        var 前の番 = i >= 同時に送る ? 送る[i - 同時に送る] : Promise.resolve();
        送る[i] = Promise.all([作る[i], 前の番])
          .then(function (a) {
            var g = a[0];
            小 = g !== f;
            時.名前 = String(g.名前 || f.name || "ファイル");
            if (g.size > 上限)
              return {
                無: true,
                わけ: "「" + 時.名前 + "」は " + uw大きさ(g.size) + "。ここから置けるのは1つ 6MB くらいまでだよ",
              };
            var t = uw今();
            return uw読む(g)
              .then(function (b64) {
                return 道具.サーバー.呼ぶ("置く", {
                  名前: 時.名前,
                  型: g.type || f.type || "",
                  b64,
                });
              })
              .then(function (r) {
                時.送る = uw今() - t;
                return r;
              });
          })
          .catch(function (e) {
            return { 無: true, わけ: uwわけ(e) };
          })
          .then(function (r) {
            置いている--;
            済++;
            r = r || {};
            if (r.預かった) 預++;
            if (r.名前) 時.名前 = String(r.名前);
            if (r.ms != null) 時.保存 = +r.ms;
            if (r.無) 時.わけ = String(r.わけ || "置けなかった");
            uw記録する(時);
            var 秒 = r.無
              ? ""
              : "（" +
                (時.作る > 50 ? "軽くする " + uw秒(時.作る) + "・" : "") +
                "送る " +
                uw秒(時.送る) +
                "）";
            道具.知らせ.出す(
              r.預かった
                ? "📦 「" + 時.名前 + "」は、" + r.わけ
                : r.無
                ? "📦 置けなかったよ…" + String(r.わけ || "")
                : 全部 > 1
                  ? "📦 " + 済 + "/" + 全部 + " 置いたよ" + 秒
                  : "📦 受け渡し箱に置いたよ" +
                    秒 +
                    (小
                      ? " 軽くして送ったよ。元の写真はこの端末に残っているよ"
                      : ""),
            );
            uw描く();
          });
      });
      Promise.all(送る).then(function () {
        if (全部 > 1)
          道具.知らせ.出す(
            "📦 " +
              (全部 - 預) +
              "こ 送りおえたよ（全部で " +
              uw秒(uw今() - 始め) +
              "）" +
              (預 ? "。残りの " + 預 + "こは宿が預かっているよ" : ""),
          );
        uw棚を見る();
      });
    }
    function uw箱の品だけ(r) {
      if (!r || !r.品) return r;
      var 箱 = r.品.filter(function (x) {
          return !x.棚;
        }),
        除 = r.品.length - 箱.length;
      var 出 = {};
      Object.keys(r).forEach(function (k) {
        出[k] = r[k];
      });
      出.品 = 箱;
      if (typeof r.全部 === "number")
        出.全部 = Math.max(箱.length, r.全部 - 除);
      return 出;
    }
    function uw棚を見る() {
      if (!ページ) return;
      return 道具.サーバー
        .呼ぶ("一覧", {})
        .then(
          function (r) {
            if (!r || !Array.isArray(r.品)) throw new Error((r && r.わけ) || "返事の形がちがう"); // 読めなかった返事を「空」と取り違えない（12-23）
            棚 = uw箱の品だけ(r);
            棚のわけ = "";
            道具.しまう.書く("棚の写し", { 品: (棚.品 || []).slice(0, 50), 全部: 棚.全部 });
            var 有 = {};
            (棚.品 || []).forEach(function (x) {
              有[x.id] = 1;
            });
            Object.keys(選んだ).forEach(function (k) {
              if (!有[k]) delete 選んだ[k];
            });
          },
          function (e) {
            棚のわけ = uwわけ(e);
            if (!棚 || !棚.品) 棚 = { 無: true };
          },
        )
        .then(uw描く);
    }
    function uw取り出す(x) {
      開く理由 = "";
      uw放す();
      var 番 = 取り出し番;
      出した = { id: x.id, 名前: x.名前, 待ち: true };
      uw描く();
      uw取り出した(x)
        .then(
          function (r) {
            if (番 !== 取り出し番 || !ページ) return;
            var o = uw中身(r, x);
            o.id = x.id;
            出した = o;
            if (uwPDFか(o)) {
              o.頁の箱 = uw要素("div", "uw-頁たち", null);
              o.頁urls = [];
            }
          },
          function (e) {
            if (番 === 取り出し番 && 出した)
              出した = {
                id: x.id,
                名前: x.名前,
                わけ: uwわけ(e),
              };
          },
        )
        .then(function () {
          uw描く();
          if (番 === 取り出し番 && 出した && 出した.頁の箱)
            uwPDFを始める(出した, 番);
        });
    }
    function uw片づけ(x) {
      if (x.棚) return;
      道具.サーバー.呼ぶ("片づけ", { id: x.id, 名前: x.名前 }).then(
        function (r) {
          道具.知らせ.出す(
            r && r.ok
              ? "🧺 ゴミ箱へ移したよ（7日は消えないよ）"
              : "片づけられなかったよ…" + String((r && r.わけ) || ""),
          );
          if (出した && 出した.id === x.id) uw放す();
          delete 選んだ[x.id];
          if (束[x.id] && 束[x.id].url) {
            try {
              URL.revokeObjectURL(束[x.id].url);
            } catch (e) {}
          }
          delete 束[x.id];
          uw棚を見る();
        },
        function () {
          道具.知らせ.出す("片づけられなかったよ…電波を見てね");
        },
      );
    }
    function uw写す(欄) {
      var 文 = 欄.value;
      var 済 = function () {
        道具.知らせ.出す("📋 写したよ");
      };
      var 手で = function () {
        try {
          欄.focus();
          欄.select();
          if (document.execCommand("copy")) {
            済();
            return;
          }
        } catch (e) {}
        道具.知らせ.出す("欄を長押しして、全部えらんでコピーしてね");
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(文).then(済, 手で);
          return;
        }
      } catch (e) {}
      手で();
    }
    function uw名前でさがす(名前, 品) {
      var 正 = function (t) {
          return String(t || "")
            .normalize("NFC")
            .toLowerCase();
        },
        詰 = function (t) {
          return 正(t).replace(/\s+/g, "");
        };
      var 段 = [
        function (a, b) {
          return a === b;
        },
        function (a, b) {
          return 正(a) === 正(b);
        },
        function (a, b) {
          return 詰(a) === 詰(b);
        },
      ];
      for (var i = 0; i < 段.length; i++)
        for (var k = 0; k < 品.length; k++)
          if (段[i](品[k].名前, 名前)) return 品[k];
      return null;
    }
    function uw名前で開く(名前) {
      名前 = String(名前 || "").trim();
      if (!名前) return;
      uwページ();
      開く理由 = "";
      var 番 = ++開く番;
      if (uw秘()) {
        開く理由 = "シークレットのあいだは、棚から取り出せないよ";
        uw描く();
        return;
      }
      uw描く();
      uw棚を見る().then(function () {
        if (番 !== 開く番 || !ページ) return;
        if (!棚 || 棚.無) {
          開く理由 = "いまは棚を見られないみたい（電波かサーバーを見てね）";
          uw描く();
          return;
        }
        var x = uw名前でさがす(名前, 棚.品 || []);
        if (x) {
          uw取り出す(x);
          return;
        }
        開く理由 =
          "「" +
          名前 +
          "」は棚にないよ（片づけたかも）" +
          (棚.全部 > 50 ? "。新しい50こより前かも" : "");
        uw描く();
      });
    }
    function uwページ() {
      if (ページ) return;
      棚 = 道具.しまう.読む("棚の写し", null); // 版16: 前に見た棚をすぐ出して、裏で新しくする
      if (棚 && !(棚.品 || []).length) 棚 = null; // 空の写しは信じず、宿の返事を待つ
      棚のわけ = "";
      開く理由 = "";
      ページ = 道具.画面.ページを開く({
        題: "受け渡し箱",
        全画面: true,
        透ける: true,
        閉じた: function () {
          ページ = null;
          今の = null;
          今の欄 = null;
          文書 = null;
          文書の欄 = null;
          文書の残り = null;
          uw放す();
          uw束を放す();
          選んだ = {};
          束中 = false;
          束の回++;
        },
      });
      var 地 = uw要素("div", "uw-地", ページ.中身);
      var 札 = uw要素("div", "uw-札 本館部品-木型の札", 地);
      var 選ぶ = 道具.画面.画像添付.設ける(
        uw要素("input", "uw-隠す", 地),
        { 隠す: true, 複数: true },
        function (fs, 入) {
          uwファイルを置く(fs);
          入.value = "";
        },
      );
      // 版16: パソコンでは、ファイルを窓へ落とす・Ctrl+V で貼るだけで置ける
      地.addEventListener("dragover", function (ev) {
        if (!ev.dataTransfer || Array.prototype.indexOf.call(ev.dataTransfer.types || [], "Files") < 0) return;
        ev.preventDefault();
        地.setAttribute("data-上", "");
      });
      地.addEventListener("dragleave", function (ev) {
        if (!地.contains(ev.relatedTarget)) 地.removeAttribute("data-上");
      });
      地.addEventListener("drop", function (ev) {
        地.removeAttribute("data-上");
        var fs = ev.dataTransfer && ev.dataTransfer.files;
        if (!fs || !fs.length) return;
        ev.preventDefault();
        道具.画面.画像添付.受けとる(fs, uwファイルを置く);
      });
      地.tabIndex = -1;
      地.style.outline = "none";
      try {
        if (window.matchMedia("(pointer:fine)").matches) 地.focus({ preventScroll: true });
      } catch (e) {}
      地.addEventListener("paste", function (ev) {
        var fs = ev.clipboardData && ev.clipboardData.files;
        if (!fs || !fs.length) return;
        ev.preventDefault();
        道具.画面.画像添付.受けとる(fs, uwファイルを置く);
      });
      function uw描く中() {
        if (今の欄) 字の下書き = 今の欄.value;
        if (文書 && 文書の欄) {
          文書.題 = 文書の欄.題.value;
          文書.本文 = 文書の欄.本文.value;
        }
        文書の欄 = null;
        札.textContent = "";
        uw要素("div", "uw-題", 札, "📦 受け渡し箱");
        uw要素(
          "p",
          "uw-説明",
          札,
          "ここに置いた字・写真・ファイルは、宿のドライブの受け渡し箱に入るよ。パソコンの宿からもスマホの宿からも取り出せるよ（写真やファイルは、ここへ落とすか Ctrl+V で貼ってもいいよ）",
        );
        var 欄 = (今の欄 = uw要素("textarea", "uw-字", 札));
        欄.placeholder = "わたしたい字をここに";
        欄.value = 字の下書き;
        欄.setAttribute("data-uw", "字");
        uw入力欄(欄, "受け渡し箱-字");
        var 並 = uw要素("div", "uw-並び", 札);
        var 置 = uwボタン(
          並,
          "📝 字を置く",
          "uw-ボタン 本館部品-型のボタン",
          "字を置く",
        );
        置.onclick = function () {
          var v = 欄.value;
          uw字を置く(v).then(function (r) {
            if (r && (!r.無 || r.預かった)) { // 預かった物は宿が送るので、欄に残さない（もう一度押して二重にならないように）
              字の下書き = "";
              if (今の欄) 今の欄.value = "";
            }
          });
        };
        var 送 = uwボタン(
          並,
          置いている
            ? "📎 置いている…（あと " + 置いている + "）"
            : "📎 写真・ファイル",
          "uw-ボタン uw-控え 本館部品-型のボタン",
          "ファイル",
        );
        送.onclick = function () {
          選ぶ.click();
        };
        if (!文書) {
          var 文開 = uwボタン(
            札,
            "📄 文書でわたす（題と本文）",
            "uw-ボタン uw-控え 本館部品-型のボタン",
            "文書を開く",
          );
          文開.onclick = function () {
            文書 = 文書の残り || { 題: "", 本文: "" };
            文書の残り = null;
            uw描く中();
            if (文書の欄) {
              try {
                文書の欄.題.focus();
              } catch (e) {}
            }
          };
        } else {
          var 文箱 = uw要素("div", "uw-文書", 札);
          文箱.setAttribute("data-uw", "文書");
          uw要素("div", "uw-見出し", 文箱).appendChild(
            uw要素("span", "", null, "📄 文書でわたす"),
          );
          var 題欄 = uw要素("input", "uw-文書題", 文箱);
          題欄.type = "text";
          題欄.placeholder = "題（ファイルの名前になるよ）";
          題欄.value = 文書.題;
          題欄.setAttribute("data-uw", "文書の題");
          題欄.setAttribute("aria-label", "題");
          var 本欄 = uw要素("textarea", "uw-文書本文", 文箱);
          本欄.placeholder =
            "本文。ふつうに書けば大丈夫。[[リンク]] もそのまま残るよ";
          本欄.value = 文書.本文;
          本欄.setAttribute("data-uw", "文書の本文");
          本欄.setAttribute("aria-label", "本文");
          uw入力欄(本欄, "受け渡し箱-本文");
          文書の欄 = { 題: 題欄, 本文: 本欄 };
          uw要素(
            "p",
            "uw-説明",
            文箱,
            "「題.md」にして置くよ。MoHB のナレッジや Obsidian で、そのまま開けるよ",
          );
          var 文並 = uw要素("div", "uw-並び", 文箱);
          var 文置 = uwボタン(
            文並,
            "📄 文書を置く",
            "uw-ボタン 本館部品-型のボタン",
            "文書を置く",
          );
          var 文閉 = uwボタン(
            文並,
            "とじる",
            "uw-ボタン uw-控え 本館部品-型のボタン",
            "文書をとじる",
          );
          文閉.onclick = function () {
            if (
              文書の欄 &&
              (文書の欄.題.value.trim() || 文書の欄.本文.value.trim())
            ) {
              文書.題 = 文書の欄.題.value;
              文書.本文 = 文書の欄.本文.value;
              道具.知らせ.出す(
                "書きかけは、このページを閉じるまで残しておくよ",
              );
            } else 文書 = null;
            文書の欄 = null;
            var 残 = 文書;
            文書 = null;
            文書の残り = 残;
            uw描く中();
          };
          文置.onclick = function () {
            var 形 = uw文書の形(題欄.value, 本欄.value);
            if (!形) {
              道具.知らせ.出す("📦 題か本文を書いてね");
              return;
            }
            文置.disabled = true;
            uw字を置く(形.文, 形.名前).then(function (r) {
              if (r && (!r.無 || r.預かった)) {
                文書 = null;
                文書の残り = null;
                文書の欄 = null;
                if (!r.預かった) 道具.知らせ.出す(
                  "📦 " + String(r.名前 || 形.名前) + " を受け渡し箱に置いたよ",
                );
                uw描く中();
              } else if (文置.isConnected) 文置.disabled = false;
            });
          };
        }
        var 元 = uwボタン(
          札,
          元のまま
            ? "🖼 元のまま送る（押すと 軽くして送る に戻る）"
            : "🪶 写真は軽くして送る（押すと 元のまま）",
          "uw-ボタン uw-控え 本館部品-型のボタン",
          "元のまま",
        );
        元.setAttribute("aria-pressed", 元のまま ? "true" : "false");
        元.onclick = function () {
          元のまま = !元のまま;
          uw描く中();
        };
        if (記録.length) {
          var 記 = uw要素("div", "uw-記録", 札);
          記.setAttribute("data-uw", "記録");
          uw要素("div", "", 記, "⏱ 置いたときの秒（軽くする／送る／保存）");
          記録.forEach(function (o, k) {
            var 名 = uw秘() ? k + 1 + "こめ" : o.名前;
            uw要素(
              "div",
              "",
              記,
              o.わけ
                ? "⚠ " + 名 + " " + o.わけ
                : "・" +
                    名 +
                    " " +
                    (o.作る > 50 ? uw秒(o.作る) : "-") +
                    "／" +
                    uw秒(o.送る) +
                    (o.保存 != null ? "／" + uw秒(o.保存) : ""),
            );
          });
        }
        var 見 = uw要素("div", "uw-見出し", 札);
        uw要素(
          "span",
          "",
          見,
          "🗂 棚の中" +
            (棚 && 棚.全部 > 50
              ? "（新しい50こ／全部で " + 棚.全部 + "こ）"
              : ""),
        );
        var 読 = uwボタン(見, "🔄", "uw-小", "読み直す");
        読.setAttribute("aria-label", "読み直す");
        読.onclick = function () {
          棚 = null;
          uw描く中();
          uw棚を見る();
        };
        if (開く理由) 道具.層.空の文(札, "⚠ " + 開く理由, "uw-空");
        if (uw秘()) {
          道具.層.空の文(
            札,
            "シークレットのあいだは、棚の中は出さないよ（置くことはできるよ）",
            "uw-空",
          );
          return;
        }
        if (!棚) {
          道具.層.空の文(札, "見に行っているよ…", "uw-空");
          return;
        }
        if (棚.無) {
          道具.層.空の文(
            札,
            "いまは見られないみたい: " + (棚のわけ || "電波かサーバーを見てね"),
            "uw-空",
          );
          return;
        }
        if (棚のわけ) 道具.層.空の文(札, "⚠ 前に見た棚を出しているよ: " + 棚のわけ, "uw-空");
        if (!(棚.品 || []).length) {
          道具.層.空の文(札, "まだ何も入っていないよ", "uw-空");
          return;
        }
        var 数 = 棚.品.filter(function (x) {
            return 選んだ[x.id];
          }).length,
          全 = 数 === 棚.品.length;
        var ま = uw要素("div", "uw-まとめ", 札),
          ま並 = uw要素("div", "uw-並び", ま);
        var 全部 = uwボタン(
          ま並,
          全 ? "✕ えらびを全部はずす" : "☑ 全部えらぶ",
          "uw-小",
          全 ? "えらびをやめる" : "全部えらぶ",
        );
        全部.disabled = 束中;
        全部.onclick = function () {
          if (全) 選んだ = {};
          else
            棚.品.forEach(function (x) {
              選んだ[x.id] = x;
            });
          uw描く中();
        };
        if (数 && !全) {
          var や = uwボタン(
            ま並,
            "✕ えらびを全部はずす",
            "uw-小",
            "えらびをやめる",
          );
          や.disabled = 束中;
          や.onclick = function () {
            選んだ = {};
            uw描く中();
          };
        }
        var 束b = uwボタン(
          ま,
          束中
            ? "⬇ 取り出している…"
            : 数
              ? "⬇ まとめて取り出す（" + 数 + "）"
              : "⬇ えらぶと、まとめて取り出せるよ",
          "uw-ボタン 本館部品-型のボタン",
          "まとめて取り出す",
        );
        束b.disabled = 束中 || !数;
        束b.onclick = uwまとめて取り出す;
        棚.品.forEach(function (x) {
          var 行 = uw要素(
            "div",
            "uw-行" + (選んだ[x.id] ? " uw-えらんだ" : ""),
            札,
          );
          行.setAttribute("data-uw-id", x.id);
          var 名 = uw要素(
            "span",
            "uw-名",
            行,
            (x.字 ? "📝 " : /^image\//.test(x.型) ? "🖼 " : "📄 ") +
              x.名前 +
              " ",
          );
          uw要素(
            "span",
            "uw-添え",
            名,
            uw大きさ(x.大きさ) + "・" + uw時刻(x.更新),
          );
          var 並2 = uw要素("div", "uw-並び", 行);
          var 選 = uwボタン(
            並2,
            選んだ[x.id] ? "☑ えらんだ" : "☐ えらぶ",
            "uw-小 uw-選",
            "選ぶ",
          );
          選.setAttribute("aria-pressed", 選んだ[x.id] ? "true" : "false");
          選.disabled = 束中;
          選.onclick = function () {
            if (選んだ[x.id]) delete 選んだ[x.id];
            else 選んだ[x.id] = x;
            uw描く中();
          };
          var 取 = uwボタン(並2, "⬇ 取り出す", "uw-小", "取り出す");
          取.onclick = function () {
            uw取り出す(x);
          };
          var 束x = 束[x.id];
          if (束x) {
            var 束行 = uw要素("div", "uw-束", 行);
            束行.setAttribute("data-uw", "束");
            if (束x.待ち) uw要素("span", "", 束行, "⏳ 順番を待っているよ…");
            else if (束x.わけ) uw要素("span", "", 束行, "⚠ " + 束x.わけ);
            else {
              uw要素("span", "", 束行, "✔ 保存したよ（" + 束x.名前 + "）");
              var 束保 = uw要素("a", "uw-小", 束行, "💾 保存");
              if (道具.小窓.ある()) uw小窓で保存(束保, 束x);
              else {
                束保.href = 束x.url;
                束保.download = 束x.名前;
              }
              束保.setAttribute("data-uw", "束の保存");
            }
          }
          if (!x.棚) {
            var 片 = uwボタン(並2, "🧺 片づけ", "uw-小", "片づけ");
            片.onclick = function () {
              uw片づけ(x);
            };
          }
          if (!出した || 出した.id !== x.id) return;
          var 出 = uw要素("div", "uw-出し", 行);
          if (出した.待ち) {
            道具.層.空の文(出, "取り出しているよ…", "uw-空");
            return;
          }
          if (出した.わけ) {
            道具.層.空の文(出, "⚠ " + 出した.わけ, "uw-空");
            return;
          }
          if (出した.文 != null) {
            var 中 = uw要素("textarea", "uw-字", 出);
            中.readOnly = true;
            中.value = 出した.文;
            中.setAttribute("data-uw", "中身");
            var 写 = uwボタン(
              出,
              "📋 写す",
              "uw-ボタン 本館部品-型のボタン",
              "写す",
            );
            写.onclick = function () {
              uw写す(中);
            };
            return;
          }
          if (/^image\//.test(出した.型)) {
            var 絵 = uw要素("img", "", 出);
            絵.src = 出した.url;
            絵.alt = 出した.名前;
          } else if (/^video\//.test(出した.型)) {
            var 動 = uw要素("video", "", 出);
            動.controls = true;
            動.setAttribute("playsinline", "");
            動.setAttribute("data-uw", "動画");
            動.src = 出した.url;
          } else if (/^audio\//.test(出した.型)) {
            var 音 = uw要素("audio", "", 出);
            音.controls = true;
            音.setAttribute("data-uw", "音");
            音.src = 出した.url;
          } else if (出した.頁の箱) {
            var o = 出した;
            出.appendChild(o.頁の箱);
            if (o.頁わけ) 道具.層.空の文(出, "⚠ " + o.頁わけ, "uw-空");
            else if (!o.全)
              道具.層.空の文(出, "📄 PDF を読みこんでいるよ…", "uw-空");
            else {
              var 終 = Math.min(o.全, 頁の上限);
              道具.層.空の文(
                出,
                "📄 全 " +
                  o.全 +
                  " ページ" +
                  (o.描き中
                    ? "（描いているよ… " + (o.次 - 1) + " / " + 終 + "）"
                    : ""),
                "uw-空",
              );
              if (!o.描き中 && o.次 <= 終) {
                var 末 = Math.min(o.次 + 頁の一度 - 1, 終);
                var 次b = uwボタン(
                  出,
                  "📄 次の" +
                    頁の一度 +
                    "ページ（" +
                    o.次 +
                    (末 > o.次 ? "〜" + 末 : "") +
                    " / " +
                    o.全 +
                    "）",
                  "uw-ボタン uw-控え 本館部品-型のボタン",
                  "次の頁",
                );
                次b.onclick = function () {
                  if (出した === o) uwPDFを足す(o, 取り出し番);
                };
              } else if (!o.描き中 && o.全 > 頁の上限)
                道具.層.空の文(
                  出,
                  "続きは 💾 保存して見てね（" +
                    頁の上限 +
                    "ページまで並べたよ）",
                  "uw-空",
                );
            }
          }
          var 保 = uw要素(
            "a",
            "uw-ボタン 本館部品-型のボタン",
            出,
            "💾 この端末に保存",
          );
          if (道具.小窓.ある()) uw小窓で保存(保, 出した);
          else {
            保.href = 出した.url;
            保.download = 出した.名前;
          }
          保.setAttribute("data-uw", "保存");
        });
      }
      今の = { 描く: uw描く中 };
      uw描く中();
      uw棚を見る();
    }
    道具.席.置く({
      名前: "受け渡し箱",
      絵: "📦",
      分類: "道具",
      押す: function () {
        uwページ();
      },
    });
    道具.掲示板.聞く("受け渡し", function (d) {
      d = d || {};
      uw字を置く(d.文, d.名前, d.から);
    });
    道具.掲示板.聞く("預かりが届いた", uw棚を見る); // 受け口が、預かった物を届けた時に知らせる
    道具.掲示板.聞く("受け渡し箱を開く", function (d) {
      d = d || {};
      uw名前で開く(d.名前);
    });
    道具.掲示板.聞く("モード", function () {
      if (ページ) ページ.閉じる();
    });
  },
);
