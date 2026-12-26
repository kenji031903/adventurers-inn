// 株の見張り（📈 株のシミュレーター）版4 2026-12-23 セツナ: 元は古い宿 v243 の塊。ここから新しい宿で直していく（1行に詰めた字を、読める形に戻した）
//   ・👛 買った株（前の「口座」を作り替え。けんじ「買った株の値動きがわかるようにしたい。なるべく分かりやすくね」）:
//     合計の増えた減った → 毎日の線（買った金額の横線つき）→ まだ買えていない注文 → 会社ごとの札（買った所の印と買った値段の線）→ 買った売ったの記録 → お金
//   ・開いた時は控えをすぐ出し、宿から新しい値が届いたらその場で描き直す（前は次に開くまで古いままだった）
//   ・練習だけ。本物のお金・証券会社にはつながない。買い時・売り時のすすめは書かない
//   ・v14（12-26）🎓 お手本: セツナ（AI）が にせのお金で売り買いする見本と理由・日経平均とのくらべ・週の振り返り・1日の売り買いの回数。帳と決まりは 門の yado-tehon.js
//   ・v15（12-26）🎓 お手本を型2に: 1回のチェックで何社でも・何株でも（買う・売る）。元手を画面で（初め100万円）。📖 分析（1件ごとに 理由 → 結果 → 当たり・外れ・学び、勝ち負けの数）・📚 ことば
//   ・v16（12-26）🎓 お手本に アメリカのAIの会社（🇺🇸・ドルと円・夜に決まる）。⏳ 決まるのを待っている注文の札
//   ・v17（12-26）⚙ 設定に 🏢 会社を足す・外す（アメリカの株の記号。一覧は門が持つ。🤖 AI・練習帳・お手本が同じ一覧を見る）
本館.塊を登録(
  {
    名前: "株の見張り",
    版: "v17",
    頭: "kmh",
    道具: ["席", "画面", "サーバー", "知らせ", "掲示板", "モード", "しまう"],
    席: "メニュー",
    設定: [],
    聞く: ["モード"],
    出す: [],
    見た目:
      ".kmh-箱{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:10px 10px 18px;max-width:100%;overflow-x:hidden;color:var(--本館-文字)}" +
      ".kmh-箱 *{box-sizing:border-box}" +
      ".kmh-注{margin:0;font-size:12px;color:var(--本館-薄い文字)}" +
      ".kmh-中{display:flex;flex-direction:column;gap:10px;min-width:0}" +
      ".kmh-札{display:flex;flex-direction:column;gap:6px;min-width:0}" +
      ".kmh-札 p{margin:0}" +
      ".kmh-札の頭{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-weight:700;font-size:16px}" +
      ".kmh-大{font-size:26px;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums}" +
      ".kmh-矢{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;font-size:15px;font-variant-numeric:tabular-nums}" +
      ".kmh-箱 [data-kmh=タブ]>*{flex:1 1 auto;min-width:0;padding-left:3px;padding-right:3px;white-space:nowrap}" +
      "@media (max-width:480px){.kmh-箱 [data-kmh=タブ]>*{font-size:14px;letter-spacing:-.02em}}" +
      "@media (max-width:480px){.kmh-箱 [data-kmh=タブ]{flex-wrap:wrap}.kmh-箱 [data-kmh=タブ]>*{flex:1 1 30%}}" +
      ".kmh-グラフ{position:relative;margin:2px 0 0}" +
      ".kmh-グラフ svg{display:block;width:100%;height:150px}" +
      ".kmh-グラフ.kmh-低 svg{height:110px}" +
      ".kmh-グラフ .kmh-線{fill:none;stroke:var(--本館-紙の見出し);stroke-width:2.5;vector-effect:non-scaling-stroke}" +
      ".kmh-グラフ .kmh-基{fill:none;stroke:var(--本館-紙の見出し);stroke-width:1.5;stroke-dasharray:6 4;vector-effect:non-scaling-stroke}" +
      ".kmh-グラフ .kmh-得{fill:#3f7fc4;opacity:.28}.kmh-グラフ .kmh-損{fill:var(--本館-あぶない);opacity:.24}" +
      ".kmh-グラフの字{position:absolute;font-size:12px;line-height:1.2;padding:1px 5px;border-radius:6px;background:var(--本館-紙の地);color:var(--本館-紙の字);white-space:nowrap;pointer-events:none}" +
      ".kmh-グラフの点{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--本館-紙の見出し);border:2px solid var(--本館-紙の地);pointer-events:none}" +
      ".kmh-棒の行{display:grid;grid-template-columns:minmax(0,1fr) minmax(70px,1.1fr) auto;gap:8px;align-items:center;font-size:14px}" +
      ".kmh-棒の行>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      ".kmh-棒{position:relative;height:14px;border-radius:4px;background:linear-gradient(90deg,transparent calc(50% - 1px),var(--本館-紙の枠) calc(50% - 1px),var(--本館-紙の枠) calc(50% + 1px),transparent calc(50% + 1px))}" +
      ".kmh-棒 i{position:absolute;top:1px;bottom:1px;border-radius:3px}" +
      ".kmh-株の行{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;width:100%;padding:10px 12px;text-align:left;font:inherit;color:var(--本館-紙の字);background:var(--本館-紙の地);border:1px solid var(--本館-紙の枠);border-radius:12px;cursor:pointer}" +
      ".kmh-株の行 b{font-size:16px;overflow-wrap:anywhere}.kmh-株の行 .kmh-右{text-align:right;font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}" +
      ".kmh-記録{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 10px;padding:8px 0;border-top:1px dashed var(--本館-紙の枠);font-size:14px}.kmh-記録:first-of-type{border-top:0}" +
      ".kmh-見出し2{margin:8px 0 0;font-size:15px;font-weight:700;color:var(--本館-文字)}" +
      ".kmh-小{font-size:12px;color:var(--本館-紙の薄い字);font-weight:400}" +
      ".kmh-手本の率{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}.kmh-手本の名{flex:1 1 150px;min-width:0;font-weight:700}.kmh-手本の数{font-size:20px;font-variant-numeric:tabular-nums;min-width:68px;text-align:right}.kmh-手本の率 .kmh-小{flex:1 1 100%}" +
      ".kmh-手本の候補{padding:6px 0;border-top:1px dashed var(--本館-紙の枠);min-width:0;overflow-wrap:anywhere}.kmh-手本の候補 p{margin:2px 0 0}.kmh-手本の問い{font-weight:700;margin-top:4px!important}" +
      ".kmh-手本の件{padding:10px 0 8px;border-top:2px solid var(--本館-紙の枠);min-width:0;overflow-wrap:anywhere}.kmh-手本の件 p{margin:3px 0 0}.kmh-手本の件の頭{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;font-size:16px}" +
      ".kmh-会社の入れ{flex-wrap:wrap;gap:6px}.kmh-会社の入れ .kmh-入れ{width:120px;text-align:left;padding:0 8px;font-weight:400}.kmh-会社の入れ .kmh-会社の名{flex:1 1 150px;min-width:0}" +
      ".kmh-手本の絵 svg{height:130px}.kmh-手本の絵 polyline{fill:none;vector-effect:non-scaling-stroke}.kmh-手本の絵 .kmh-手本A{stroke:var(--本館-紙の見出し);stroke-width:3}.kmh-手本の絵 .kmh-手本B{stroke:#3f7fc4;stroke-width:2;stroke-dasharray:7 4}.kmh-手本の絵 .kmh-手本C{stroke:#2f8f5b;stroke-width:2.5;stroke-dasharray:2 4;stroke-linecap:round}" +
      ".kmh-手本の凡例{display:flex;flex-wrap:wrap;gap:2px 12px}.kmh-手本Aの字{color:var(--本館-紙の見出し);font-weight:700}.kmh-手本Bの字{color:#2a66a8;font-weight:700}.kmh-手本Cの字{color:#23764a;font-weight:700}" +
      ".kmh-並び{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px}" +
      ".kmh-下げ{color:var(--本館-あぶない);font-weight:700}" +
      ".kmh-上げ{color:#1f5f9e;font-weight:700}" +
      ".kmh-印{display:inline-block;padding:1px 8px;border-radius:999px;border:1px solid var(--本館-紙の枠);font-size:12px;font-weight:700}" +
      ".kmh-印.kmh-赤{border-color:var(--本館-あぶない);color:var(--本館-あぶない)}" +
      ".kmh-印.kmh-青{border-color:var(--本館-差し色2);color:var(--本館-差し色2)}" +
      ".kmh-リンク{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px}" +
      ".kmh-リンク a{color:var(--本館-紙の見出し);text-decoration:underline;min-height:32px;display:inline-flex;align-items:center}" +
      ".kmh-操作{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".kmh-操作 .本館部品-木のボタン{flex:1 1 120px}" +
      ".kmh-選び{min-height:var(--本館-小ボタン);max-width:100%;min-width:0;font:inherit;border-radius:8px;border:1px solid var(--本館-紙の枠);background:var(--本館-紙の地);color:var(--本館-紙の字);padding:0 8px}" +
      ".kmh-入れ{width:84px;min-height:var(--本館-小ボタン);font:inherit;font-weight:700;text-align:center;border-radius:8px;border:1px solid var(--本館-紙の枠);background:var(--本館-紙の地);color:var(--本館-紙の字)}" +
      ".kmh-期間{display:flex;gap:4px;flex-wrap:nowrap;margin:4px 0}.kmh-期間 .本館部品-木のボタン{flex:1 1 0;min-width:0;min-height:40px;padding:0 2px;font-size:13px;white-space:nowrap}.kmh-箱 .kmh-期間 .kmh-選んだ::before{content:''}" +
      ".kmh-グラフの印{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:var(--本館-あぶない);pointer-events:none}.kmh-グラフの針{position:absolute;top:0;bottom:0;width:0;border-left:1px solid var(--本館-紙の見出し);pointer-events:none}.kmh-グラフ[data-読める]{touch-action:pan-y;cursor:crosshair}" +
      ".kmh-絵{display:block;width:100%;height:64px}" +
      ".kmh-絵 .kmh-線{fill:none;stroke:var(--本館-紙の見出し);stroke-width:2;vector-effect:non-scaling-stroke}" +
      ".kmh-絵 .kmh-平均{fill:none;stroke:var(--本館-紙の薄い字);stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}" +
      ".kmh-絵 .kmh-零{fill:none;stroke:var(--本館-紙の枠);stroke-width:1;vector-effect:non-scaling-stroke}" +
      ".kmh-絵 .kmh-印の点{stroke:var(--本館-あぶない);stroke-width:7;stroke-linecap:round;vector-effect:non-scaling-stroke}" +
      ".kmh-目盛{position:relative;height:16px;margin-top:-2px;font-size:11px;line-height:16px;color:var(--本館-紙の薄い字);white-space:nowrap}" +
      ".kmh-目盛 span{position:absolute;top:0}" +
      ".kmh-全部の理由 > p{margin:0;overflow-wrap:anywhere}" +
      ".kmh-全部の日{display:flex;flex-direction:column;gap:2px;padding:6px 0;border-top:1px dashed var(--本館-紙の枠)}" +
      ".kmh-全部の日 p{margin:0;overflow-wrap:anywhere}" +
      ".kmh-印の行{display:flex;flex-wrap:wrap;align-items:center;gap:6px}" +
      ".kmh-印の丸{min-height:32px;padding:0 10px;font:inherit;font-size:13px;font-weight:700;border-radius:999px;border:1px solid var(--本館-あぶない);background:var(--本館-紙の地);color:var(--本館-あぶない);cursor:pointer}" +
      ".kmh-印の丸[aria-expanded=true]{outline:3px solid var(--本館-紙の枠);outline-offset:1px}" +
      ".kmh-一覧{display:flex;flex-direction:column;gap:6px}" +
      ".kmh-行{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:6px 10px;text-align:left;font:inherit;color:var(--本館-紙の字);background:var(--本館-紙の地);border:1px solid var(--本館-紙の枠);border-radius:10px;cursor:pointer}" +
      ".kmh-行の名{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}" +
      ".kmh-何屋{display:block;font-size:12px;line-height:1.3;font-weight:400;color:var(--本館-紙の薄い字);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      ".kmh-紹介{margin:4px 0}.kmh-紹介 b{display:block}" +
      ".kmh-箱 .kmh-理由 p{margin:7px 0}.kmh-知らせ{overflow-wrap:anywhere}.kmh-知らせ a,.kmh-紹介 a{color:inherit;text-decoration:underline}.kmh-下の字{display:block}" +
      ".kmh-行の値{flex:0 0 auto;font-size:13px;text-align:right}" +
      ".kmh-見出し{margin:4px 0 0;font-size:13px;font-weight:700;color:var(--本館-薄い文字)}" +
      ".kmh-表{width:100%;border-collapse:collapse;font-size:14px}" +
      ".kmh-表 th,.kmh-表 td{padding:4px 6px;border-bottom:1px solid var(--本館-紙の枠);text-align:right;overflow-wrap:anywhere}" +
      ".kmh-表 th:first-child,.kmh-表 td:first-child{text-align:left}" +
      ".kmh-段{display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".kmh-段の名{flex:1 1 96px;min-width:0}" +
      ".kmh-段 .本館部品-木のボタン{min-width:44px}" +
      // − 数 ＋ は 1つの部品。どんなに狭くても 1行のまま（12-23 けんじの写真: ＋ だけ次の行へ落ちていた）
      ".kmh-刻み{display:inline-flex;flex:0 0 auto;flex-wrap:nowrap;align-items:center;gap:6px;margin-left:auto;max-width:100%}" +
      ".kmh-刻み .本館部品-木のボタン{flex:0 0 44px;width:44px;min-width:44px;padding:0}" +
      ".kmh-刻み.kmh-広い .本館部品-木のボタン{flex:0 0 auto;width:auto;min-width:56px;padding:0 8px}" +
      ".kmh-数{flex:1 1 auto;min-width:64px;text-align:center;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}" +
      ".kmh-項{display:flex;flex-direction:column;gap:4px;padding:6px 0;border-bottom:1px dashed var(--本館-紙の枠)}" +
      ".kmh-項の名{font-size:13px;font-weight:700;color:var(--本館-紙の見出し)}" +
      ".kmh-項 .kmh-操作 .本館部品-木のボタン{flex:0 1 auto}" +
      // 選んでいるほうは ✓ と明るい木、選んでいないほうは薄く
      ".kmh-箱 .kmh-選んだ{background:var(--本館-木の今);border-color:var(--本館-木の今の枠);color:#fff}.kmh-箱 .kmh-選んだ::before{content:'✓ '}" +
      ".kmh-箱 [aria-pressed=false].本館部品-木のボタン:not(:disabled){opacity:.78}" +
      ".kmh-注文の行{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;font-size:14px}.kmh-注文の行 dt{color:var(--本館-紙の薄い字)}.kmh-注文の行 dd{margin:0;text-align:right;overflow-wrap:anywhere}" +
      ".kmh-状{flex:0 0 auto;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;color:#fff;background:#6b5a45}.kmh-状[data-状=注文中]{background:#1f5f9e}.kmh-状[data-状=取消中]{background:#9a5b00}.kmh-状[data-状=約定]{background:#2f6b3a}.kmh-状[data-状=失効]{background:#8a3a34}" +
      ".kmh-だめ{padding:8px 10px;border-radius:8px;border:1px solid var(--本館-あぶない);color:var(--本館-あぶない);font-weight:700}" +
      ".kmh-絞り{display:flex;flex-wrap:wrap;gap:6px}" +
      ".kmh-絞り .本館部品-木のボタン{flex:0 1 auto;min-height:36px;font-size:13px;padding:0 10px}" +
      ".kmh-用語{font:inherit;color:inherit;background:none;border:0;padding:0 1px;min-height:28px;text-decoration:underline dotted;text-underline-offset:3px;cursor:help}" +
      ".kmh-用語の札{font-size:14px;border-left:4px solid var(--本館-紙の見出し)}" +
      ".kmh-写し{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px dashed var(--本館-紙の枠);background:var(--本館-紙の地)}" +
      ".kmh-愛莉{border-left:4px solid var(--本館-差し色2)}" +
      ".kmh-愛莉 p{margin:0}" +
      ".kmh-疑{flex:0 0 auto;width:30px;height:30px;min-height:30px;margin-left:6px;padding:0;border-radius:50%;border:0;font:inherit;font-weight:700;font-size:15px;line-height:30px;text-align:center;color:var(--本館-紙の地);background:var(--本館-紙の見出し);cursor:help;vertical-align:middle}" +
      ".kmh-疑[aria-expanded=true]{outline:3px solid var(--本館-紙の枠);outline-offset:1px}" +
      ".kmh-疑の行{margin:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap}" +
      ".kmh-説明{border-left:4px solid var(--本館-紙の見出し);font-size:14px;display:flex;flex-direction:column;gap:6px}" +
      ".kmh-説明 p{margin:0;overflow-wrap:anywhere}" +
      ".kmh-説明の頭{display:flex;align-items:center;gap:8px;justify-content:space-between;font-weight:700;color:var(--本館-紙の見出し)}" +
      ".kmh-説明の頭 button{flex:0 0 auto;min-width:36px;min-height:36px;border-radius:50%;border:1px solid var(--本館-紙の枠);background:var(--本館-紙の地);color:var(--本館-紙の字);font:inherit;cursor:pointer}",
  },
  function (道具) {
    var ボタン = null,
      ページ = null,
      場 = null,
      箱 = null,
      タブの帯 = null,
      タブの並び = [];
    var 様子 = null,
      取った時 = 0,
      タブ = "今日",
      開いた札 = {},
      二度押し = "",
      忙しい = false,
      下書き = null,
      業種 = "全部",
      額 = 1e4,
      読む回 = 0,
      読めない = "",
      開いた段 = {};
    var 注 = { 段: "入力", 取引: "買", コード: "9432", 持ちid: "", 株: 1, 口座: "特定", 理由: "分からない" },
      完了 = null;
    // 何の会社か（12-23 けんじ「その会社が何の会社っていうのも見れるように」）。[一覧の短い言葉, カードの文, もとにした会社の資料]。良し悪しや買い時は書かない
    var 会社の紹介 = {
      "2269": ["ヨーグルトとチョコの会社", "牛乳、ヨーグルト、チョコレートなどの食品と、病院で使う薬やワクチンを作っている。売上の多くは食品で、「明治ブルガリアヨーグルト」や「きのこの山」が身近な会社。", "https://www.meiji.com/pdf/corporate/data/MeijiHoldingsCoLtd.pdf"],
      "2502": ["ビールと飲みものの会社", "「アサヒスーパードライ」などのビールを中心に、お酒、飲みもの、食品を売ってかせぐ。日本だけでなく、ヨーロッパやオーストラリアの方でも売っていて、「三ツ矢サイダー」もここの会社。", "https://www.asahigroup-holdings.com/ir_library_file/file/securities2025_4q.pdf"],
      "2801": ["しょうゆの会社", "しょうゆや、つゆ、豆乳を作って、日本と海外で売っている。売上がいちばん大きいのは、海外で日本などアジアの食品を仕入れて、お店などに売る「卸売（おろしうり）」の仕事の会社。", "https://www.kikkoman.com/jp/ir/assets/2801_2026yh.pdf"],
      "2914": ["たばこの会社", "「メビウス」などのたばこを作り、世界の多くの国で売ってかせぐ。売上のほとんどはたばこで、ほかに「カトキチさぬきうどん」のような冷凍うどんやパックごはんも作っている会社。", "https://www.jti.co.jp/investors/library/securities_report/pdf/20260323_01.pdf"],
      "1605": ["石油と天然ガスを掘る会社", "海外や日本の地下から石油や天然ガスを掘り出し、それを売ってかせぐ。売上がいちばん大きいのは石油で、家のガスや発電の燃料になる天然ガスも、オーストラリアなどで掘っている。", "https://www.inpex.com/ir/library/upload/result20260212.pdf"],
      "5020": ["ガソリンの会社", "石油からガソリンや灯油などを作って売り、電気を作って売る仕事もしている。売上のほとんどは石油の製品で、街で見かける「ENEOS」のガソリンスタンドの会社。", "https://www.hd.eneos.co.jp/ir/performance_financial/segment/"],
      "5401": ["鉄を作る会社", "車の体や電車のレール、飲みものの缶などの材料になる鉄を作って、いろいろな会社に売ってかせぐ。売上のほとんどは鉄で、アメリカの「USスチール」も子会社にしている。", "https://www.nipponsteel.com/ir/library/securityreport/pdf/nipponsteel_jp_br_2025_all.pdf"],
      "4452": ["洗剤や日用品の会社", "「アタック」などの洗剤や「ビオレ」などの体を洗うもの、化粧品を売ってかせぐ。売上がいちばん大きいのは、洗剤や紙おむつなど清潔に暮らすための品の会社。", "https://www.kao.com/jp/investor-relations/individual/business/"],
      "4063": ["いろいろな材料を作る会社", "ほかの会社が使う材料を作って売っている。売上が大きいのは、スマホなどの頭脳になる部品「半導体」の土台の板と、パイプや窓枠になる「塩ビ」というプラスチックの会社。", "https://www.shinetsu.co.jp/wp-content/uploads/2026/07/%E7%B5%B1%E5%90%88%E5%A0%B1%E5%91%8A%E6%9B%B82026.pdf"],
      "4502": ["病院で使う薬の会社", "お医者さんが出す薬やワクチンを作り、世界の国々で売ってかせぐ。売上がいちばん大きいのはおなかの病気の薬で、腸の炎症をおさえる「エンタイビオ」が代表の会社。", "https://www.takeda.com/investors/events/interim-business-report/"],
      "4568": ["がんの薬などを作る会社", "病院で使う薬を作り、世界で売ってかせぐ。売上がいちばん大きいのはがんの薬「エンハーツ」で、薬局で買える痛み止めの「ロキソニンS」やかぜ薬の「ルル」も出している会社。", "https://www.daiichisankyo.co.jp/investors/individual/about/"],
      "8113": ["紙おむつと生理用品の会社", "紙おむつの「ムーニー」や生理用品の「ソフィ」、大人用おむつの「ライフリー」などを、日本や海外で売ってかせぐ。売上の多くは人が使う品で、ペットのごはんやトイレ用品も売っている。", "https://www.unicharm.co.jp/content/dam/sites/www_unicharm_co_jp/pdf/ir/library/securities/UC%E7%AC%AC66%E6%9C%9F_%E6%9C%89%E4%BE%A1%E8%A8%BC%E5%88%B8%E5%A0%B1%E5%91%8A%E6%9B%B8.pdf"],
      "7203": ["車の会社", "「カローラ」や「アルファード」などの車を作り、世界中で売ってかせぐ。売上のほとんどは車で、車を買う人にお金を貸すローンや、車を長く貸すリースの仕事もしている。", "https://global.toyota/pages/global_toyota/ir/library/securities-report/archives/archives_2026_03.pdf"],
      "6758": ["ゲームと音楽と映画の会社", "売上がいちばん大きいのは「プレイステーション」などのゲーム。ほかに音楽や映画、カメラやヘッドホン、スマホのカメラの目になる部品でもかせぐ会社。", "https://www.sony.com/ja/SonyInfo/IR/library/presen/er/pdf/25q4_sonypre.pdf"],
      "6501": ["電気や鉄道を支える会社", "電気を送る設備、会社や役所のコンピューターの仕組み、工場やビルの設備の三つが、売上の大きな柱。鉄道の車両や信号も作っていて、作ったあとの手入れでもかせぐ。", "https://www.hitachi.com/content/dam/hitachi/global/ja_jp/press/files/2026/04/0427/2025_Anpre.pdf"],
      "6861": ["工場の目になる機械の会社", "工場で、ものがあるかを見つけたり大きさを測ったりする「センサ」などの機械を売ってかせぐ。お店を通さず、社員が車や食品などの工場へ行って、直接売っている。", "https://www.keyence.co.jp/investor/business-model/"],
      "7974": ["ゲームの会社", "「Nintendo Switch 2」などのゲーム機と、「マリオカート」や「どうぶつの森」などのソフトを売ってかせぐ。売上のほとんどはゲームで、映画やキャラクターグッズの仕事もしている。", "https://www.nintendo.co.jp/ir/pdf/2026/security_q2603.pdf"],
      "1925": ["家や建物を建てる会社", "一戸建ての家やアパート、お店、荷物を置く大きな倉庫などを建てて、売ったり貸したりしてかせぐ。「ゼーボ」という家のほか、アパートやお店、倉庫などの建物も売上の大きな柱の会社。", "https://www.daiwahouse.co.jp/ir/events/pdf/260126.pdf"],
      "1801": ["ビルやトンネルを造る会社", "ビルや工場などの建物と、トンネルやダム、道路などを造る工事を引き受けてかせぐ。売上がいちばん大きいのは建物の工事で、東京の国立競技場も、設計の会社と組んで造った会社。", "https://www.taisei.co.jp/ir/pdf/yuho.pdf"],
      "8801": ["街や建物を貸す会社", "売上がいちばん大きいのは、オフィスビルや「ららぽーと」などのお店の建物を貸して、家賃をもらう仕事。マンションを売ったり、ホテルや東京ドームシティを運営したりもしている。", "https://www.mitsuifudosan.co.jp/corporate/ir/finance/segment/"],
      "9020": ["東日本の鉄道の会社", "山手線や東北新幹線などの電車を走らせ、切符や定期のお金でかせぐ。売上がいちばん大きいのは鉄道などの運ぶ仕事で、駅ビルやホテル、駅のお店、「Suica」の仕事もしている。", "https://www.jreast.co.jp/investor/securitiesreport/2026/pdf/securitiesreport.pdf"],
      "9101": ["船で荷物を運ぶ会社", "大きな船で、車や石炭、石油、ガスなどを世界中に運び、その運び賃でかせぐ。売上がいちばん大きいのは、荷物を倉庫であずかり、船や飛行機、トラックの手配もする「物流」の仕事の会社。", "https://www.nyk.com/ir/library/highlights/2025/__icsFiles/afieldfile/2026/05/11/260511_tanshin_jp.pdf"],
      "8058": ["資源から食品まで扱う商社", "世界中でいろいろな商売をする総合商社。銅や鉄の原料、都市ガスのもとになる天然ガスでのもうけが大きく、コンビニのローソンもKDDIと半分ずつ持っている。", "https://www.mitsubishicorp.com/jp/ja/ir/library/meetings/pdf/260501/20260501j.pdf"],
      "8031": ["鉄の原料から食品まで扱う商社", "鉄のもとになる鉄鉱石などの資源や、機械・発電所の仕事、天然ガスで多くをかせぐ総合商社(いろいろな商売をする会社)。コーヒーなど食べもののもとも扱っている。", "https://www.mitsui.com/jp/ja/ir/library/meeting/pdf/ja_263_4q_ta.pdf"],
      "8001": ["ファミマを持つ商社", "服、食べもの、機械、ITなどを幅広く扱う総合商社で、コンビニのファミリーマートもグループの会社。もうけの多くは、鉄鉱石などの資源以外の商売から出ている。", "https://www.itochu.co.jp/ja/files/ITOCHU_investors_guide_J.pdf"],
      "8002": ["食料や金属を扱う商社", "世界中でいろいろな商売をする総合商社。銅などの金属、コーヒーや穀物などの食料と農業、飛行機を貸す仕事などの金融・不動産が、もうけの柱になっている。", "https://www.marubeni.com/jp/news/2026/release/data/202605012-2J.pdf"],
      "8053": ["サミットも手がける商社", "電気やガス、飛行機などを貸す仕事、銅などの資源、不動産で多くをかせぐ総合商社(いろいろな商売をする会社)。スーパーのサミットやケーブルテレビのJ:COMにも関わっている。", "https://www.sumitomocorp.com/-/media/Files/hq/ir/report/summary/2025/2603Presentation.pdf?sc_lang=ja"],
      "9843": ["家具と暮らしの品の店", "家具や寝具、台所用品などを、自分たちで考えて作り、運び、ニトリのお店やネットで売ってかせぐ会社。夏のひんやり寝具「Nクール」やホームセンターの島忠も手がけている。", "https://www.nitorihd.co.jp/pdf/annual.pdf"],
      "3382": ["セブン-イレブンの会社", "コンビニのセブン-イレブンを日本と海外で広げている会社。売上のほとんどはアメリカなど海外のお店からで、もうけは日本のお店と海外のお店が同じくらい出している。", "https://www.7andi.com/ir/financial/segment.html"],
      "9983": ["ユニクロとGUの会社", "ユニクロやジーユー(GU)の服を自分たちで企画し、世界中のお店やネットで売ってかせぐ会社。いちばん売上が大きいのは海外のユニクロで、次が日本のユニクロ。", "https://www.fastretailing.com/jp/about/business/segment.html"],
      "9432": ["ドコモを持つ通信の会社", "スマホのドコモや家の光回線、固定電話などの通信料でかせぐ会社。会社や役所のコンピューターの仕組みを作るNTTデータもグループにあり、これも大きな柱になっている。", "https://group.ntt/jp/business/"],
      "9433": ["スマホのauの会社", "スマホの「au」などの通信料が売上の中心の会社。スマホ払いのau PAYなどお金のサービスや、会社向けの通信・ITの仕事でもかせぎ、ローソンの経営にも関わっている。", "https://www.kddi.com/extlib/files/corporate/ir/individual/index/kddi_overview_j.pdf"],
      "9434": ["スマホの通信の会社", "スマホやネット回線の料金と、スマホ本体の販売が売上の中心の会社で、親会社のソフトバンクグループとは別の会社。LINEやYahoo!の広告、スマホ払いのPayPayでもかせぐ。", "https://www.softbank.jp/corp/ir/financials/analytics/"],
      "4661": ["ディズニーリゾートの会社", "アメリカのディズニー社と契約し、東京ディズニーランドとディズニーシーを動かしている会社。売上の中心はパークのチケット、グッズ、食事で、ディズニーホテルでもかせぐ。", "https://individualinvestor.olc.co.jp/assets/pdf/document.pdf?1.1.0="],
      "9503": ["関西の電気の会社", "原子力や火力、水力などで電気を作り、関西を中心に家や会社へ売ってかせぐ会社。電気を届ける電線の仕事、ネット回線の「eo光」、格安スマホの「mineo」もグループで手がけている。", "https://www.kepco.co.jp/ir/private/strength/index.html"],
      "4704": ["ウイルスバスターの会社", "パソコンやスマホを守るソフト「ウイルスバスター」で知られる会社。売上の多くは、会社などをネットの攻撃から守る、法人向けの製品とサービスから出ている。", "https://www.trendmicro.com/content/dam/trendmicro/global/ja/about/investor-relations/reports-presentation/2026/2026q3/Y2026Q3_CFO_J_final.pdf"],
      "3692": ["国産の防御ソフトの会社", "パソコンをネットの攻撃から守る国産ソフト「FFRI yarai」を作って売る会社。役所や、国の守りに関わる会社からたのまれる、攻撃の調査や分析の仕事でもかせぐ。", "https://www2.jpx.co.jp/disc/36920/140120261020553679.pdf"],
      "4493": ["ホームページを守る会社", "ホームページをネットの攻撃から守るサービス「攻撃遮断くん」などを作っている会社。お客は主に会社で、サービスを使ってもらうあいだの月々の利用料でかせぐ。", "https://www.shadan-kun.com/"],
      "2326": ["有害サイトを防ぐ会社", "見せたくないサイトを止める「i-FILTER」や、あやしいメールを止める「m-FILTER」を作る会社。学校・役所向けと会社向けが売上の二本柱で、ソフトの利用料でかせぐ。", "https://www.daj.jp/ir/data/daj2326_202603_4q_ref.pdf"],
      "8306": ["三菱UFJ銀行の会社", "三菱UFJ銀行を中心に、信託銀行や証券、カードの会社をまとめている会社。預かったお金を人や会社に貸して受け取る利息が大きな柱で、いろいろな手数料でもかせぐ。", "https://www.mufg.jp/dam/ir/presentation/2025/pdf/slides2603_ja.pdf"],
      "8316": ["三井住友銀行の会社", "三井住友銀行を中心に、カードや証券の会社をまとめ、お金を貸して受け取る利息や手数料でかせぐ会社。口座とカードなどを一つにまとめたサービス「Olive」も手がけている。", "https://www.smfg.co.jp/investor/kojin/pdf/material_202509.pdf"],
      "8766": ["車や火災の保険の会社", "車の事故や火事にそなえる保険の会社、東京海上日動などをまとめている会社。みんなから集めた保険料がもとになる商売で、もうけは日本より海外の保険のほうが大きい。", "https://www.tokiomarinehd.com/a16lmp000000fm26-att/onepager.pdf"],
      "8591": ["リースから広がった会社", "機械や車を長く貸す「リース」から始まり、いろいろな商売に広がった会社。生命保険、レンタカー、不動産、空港や水族館の運営、ほかの会社への投資など、多くの仕事でかせぐ。", "https://www.orix.co.jp/grp/pdf/company/ir/library/annual_report/AR2026J.pdf"],
    };
    // 🤖 AI のまとまり（12-23 けんじ「AI 関連の企業も… アンソロピックとか」）。上場していることを公式で確かめた会社だけ。並びは良し悪しではない
    // ・アメリカの会社の値段は 宿のサーバーの「外の値」から（道ができるまでは 準備中）。練習の売り買いは 門の 米の帳（日本の株とは別のお金）
    //   よその埋めこみ（TradingView）は使わない: 開くたびに 宿の住所がよそへ伝わり、伝えない形では断られた（12-23）
    var AIの会社 = [
      { コード: "ANT", 名: "アンソロピック", 国: "米", 紹介: ["会話するAI「クロード」の会社", "人と会話して、文章やプログラム作りを手伝うAI「Claude（クロード）」の会社。毎月の利用料や、使った量に応じた料金でかせぐ。", "https://www.anthropic.com/company"] },
      { コード: "NVDA", 名: "エヌビディア", 国: "米", 紹介: ["AIの計算に使う半導体の会社", "画像やAIの計算をすばやくこなす半導体（機械の頭脳になる部品）を売る会社。ゲーム用の「GeForce」のほか、AIを動かす大きな計算施設向けの部品でかせぐ。", "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"] },
      { コード: "GOOGL", 名: "アルファベット（Google）", 国: "米", 紹介: ["検索のGoogleの会社", "検索の「Google」や「YouTube」の会社で、そこに出る広告が主な収入。会話するAI「Gemini」も作り、ネット越しにコンピューターを貸す料金でもかせぐ。", "https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf"] },
      { コード: "MSFT", 名: "マイクロソフト", 国: "米", 紹介: ["WindowsやWordの会社", "パソコンを動かす「Windows」や「Word」の会社。ソフトの利用料や、ネット越しにコンピューターを貸す料金でかせぎ、手伝い役のAI「Copilot」も出している。", "https://www.microsoft.com/en-us/investor/earnings/fy-2027-q1/press-release-webcast"] },
      { コード: "PLTR", 名: "パランティア", 国: "米", 紹介: ["情報をまとめて見せるソフト", "ばらばらの情報をまとめ、AIも使って判断を助けるソフトの会社。「Foundry（ファウンドリー）」などを、役所や軍、企業に使ってもらう料金でかせぐ。", "https://investors.palantir.com/files/2026%20Q3%20PLTR%2010-Q.pdf"] },
      { コード: "AMD", 名: "AMD", 国: "米", 紹介: ["パソコンやAI用の半導体", "パソコンの頭脳になる部品「Ryzen（ライゼン）」の会社。大きな計算施設向けの部品も作り、AIの計算に使う「Instinct」などを売ってかせいでいる。", "https://www.globenewswire.com/news-release/2026/11/03/3394824/0/en/amd-reports-third-quarter-2026-financial-results.html"] },
      { コード: "CRWV", 名: "コアウィーブ", 国: "米", 紹介: ["AI用の計算機を貸す会社", "AIの計算に使うたくさんのコンピューターを、ネット越しに貸す会社。AIを作る会社や、AIを仕事に使う企業から受けとる利用料でかせぐ。", "https://investors.coreweave.com/overview/default.aspx"] },
      { コード: "9984", 名: "ソフトバンクグループ", 国: "日", 紹介: ["AIなどの会社に投資する会社", "AIに関わる会社などに投資（お金を出して株を持つこと）する会社。携帯の「ソフトバンク」や半導体を設計する「Arm」もグループにあり、投資の利益や携帯料金でかせぐ。", "https://group.softbank/ja-JP/ir/financials/annual_reports/2026/who_we_are"] },
      { コード: "3778", 名: "さくらインターネット", 国: "日", 紹介: ["ネット用の計算機を貸す会社", "国内の施設に置いたコンピューターを、ネット越しに貸す会社。ホームページを置く「さくらのレンタルサーバ」や、AIの計算用の機械の利用料でかせぐ。", "https://www.sakura.ad.jp/corporate/corp/pdf/corporate_profile.pdf"] },
      { コード: "3993", 名: "PKSHA（パークシャ）", 国: "日", 紹介: ["問い合わせに答えるAIの会社", "社内や客からの問い合わせに答えるAIなどを作る会社。「PKSHA AIヘルプデスク」などの利用料と、会社ごとに合わせたAI作りの代金でかせぐ。", "https://hrmos.co/pages/pkshatech/jobs/001biz_014"] },
      { コード: "5574", 名: "ABEJA（アベジャ）", 国: "日", 紹介: ["企業の仕事にAIを入れる会社", "企業の仕事にAIを組みこみ、動かす手伝いをする会社。土台になるソフト「ABEJA Platform」を使い、保険や製造などの会社から受けとる代金でかせぐ。", "https://www2.jpx.co.jp/disc/55740/140120251015573985.pdf"] },
    ];
    AIの会社.forEach(function (x) { 会社の紹介[x.コード] = x.紹介; });
    var 外 = { 状: "まだ", 日々: {}, 今: null, 取った: 0 };
    // アメリカの株の練習の帳（日本の株とは お金も記録も別。中身は門の yado-beikabu.js）。注 = いま開いている 買う・売る の中身
    var 米 = { 状: "まだ", 帳: null, 余力: 0, 回: null, 窓: [], 日の控え: [], 取った: 0, 文: "", 忙: false, 写し: 0, だめ: "" }; // 写し = 端末の写しを見せている時、それをいつ読めたか。だめ = 読めなかったわけ（やさしい字）
    var 米注 = { 取引: "買", コード: "ANT", 持ちid: "", 株: 1, 口座: "NISA" };
    var 為替 = null; // {率, 日} 1ドル＝何円か（1日1回・ヨーロッパの中央銀行のめやす）
    // アメリカの取引の休みと、早く終わる日（ニューヨーク証券取引所とナスダックの公式の表）
    var 米の休み = ["2026-12-25", "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31", "2027-06-18", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24"],
      米の早じまい = ["2026-12-24", "2027-11-26"];
    // 動いた理由（12-23）。宿の門が拾った知らせ。答え・待ち の鍵は「日|コード」
    var 知らせ帳 = { 状: "まだ", わけ: "", 答え: {}, 待ち: {}, 探し中: {}, 回: 0 };
    var 理由の並び = ["相場全体", "サイバー", "決算", "事故", "不祥事", "規則", "会計の不正", "分からない"];
    var 時の字 = { 寄付: "9:00（寄付き）", 後場: "12:30（後場の寄付き。終値で近づける）", 引け: "15:30（引け）", 今: "すぐ（取引の時間中）" };
    var 用語の辞書 = {
      成行: "値段を決めずに「いくらでもいいから買う・売る」注文。この練習は成行だけ",
      指値: "「この値段なら買う・売る」と値段を決める注文。フェーズ2で入れる（いまは灰色）",
      単元株: "ふつうの売り買いの単位。日本の株はたいてい100株でひと組",
      S株: "SBI の、1株から買える仕組み（単元未満株）。決まった時刻にまとめて約定する",
      約定: "注文が成り立って、売り買いが決まること",
      受け渡し: "お金と株が本当に動く日。約定から2営業日あと",
      買付余力: "いま株を買うのに使えるお金。売ったお金は受け渡し前でもすぐ使える（引き出せるのは受け渡しのあと）。成行の買いは、値動きにそなえて少し多め（+5%）を取っておく",
      特定口座: "税金の計算を証券会社がしてくれる口座。いちばんよく使う",
      NISA: "利益に税金がかからない口座。1年に使える枠がある（練習では枠はまだ数えない）",
      評価損益: "いまの値で売ったら、いくら得か損か。売るまでは決まっていない",
    };
    var 説明の辞書 = {
      "今日:タブ": ["上のタブ", "今日＝今日の値段と雨の知らせ。注文＝練習の売り買い。買った株＝買った株の値動きと記録、練習のお金。成績＝売ったあとの勝ち負けと、下げの理由ごとの振り返り。設定＝元手や売りの線の%を変える。"],
      "今日:天気": [
        "晴れと雨の知らせ",
        "雨＝株が大きく下がった日の知らせ。日経が1日で -3% 以下（相場全体の雨）か、その会社が25日平均より -10% 以下に下がると雨になる。雨の日は、安く買えるかもしれない合図。晴れ＝今日は知らせなし。12/08 の値＝いつの値段か。",
      ],
      "今日:日経": ["日経（日経平均）", "日本の代表的な225社の値段から出す、日本の株全体のものさし。-0.4% は、前の日より全体が少し下がったということ。"],
      "今日:余力": ["買付余力", "いま株を買うのに使えるお金。この練習では 200,000円（本物のお金ではない）。買うと減って、売ると戻る。"],
      "今日:一覧": ["見張りの一覧と業種のボタン", "宿が毎日値段を見ている43社。上のボタンで業種（会社の仕事の種類）ごとに絞れる。全部＝43社ぜんぶ。"],
      "今日:行": ["会社の行", "1行が1社。右の数字は今の1株の値段と、前の日から何%動いたか。−円− はまだ値段が取れていないとき。押すと、その会社のくわしいカードが開く。"],
      "一覧:ない行": ["・の行（値段なし）", "・ と −円− の行は、まだ今日の値段が取れていない会社。値段が取れると 緑のチェックや金のコインの印に変わる。"],
      "一覧:印": ["チェックとコインの印", "緑のチェック＝100株ひと組（単元株）で、今の買付余力で買える会社。金のコイン＝100株は無理でも、1株から（S株）なら買える会社。印なし＝どちらも余力では買えない。"],
      "一覧:見出し": ["業種の見出し", "会社を仕事の種類で分けた見出し（通信・遊び・電気、運ぶ・商社・お店 など）。同じ業種の会社は、ニュースで一緒に上がり下がりしやすい。"],
      "一覧:数字": ["右の数字", "左が今の1株の値段、右が前の日の終わりの値段から何%動いたか。＋は上がった、−は下がった。"],
      "札:社名": ["社名・番号・業種", "FFRI が社名、3692 が銘柄コード（会社ごとの4けたの番号。証券会社で探すときはこれを入れる）、うしろが業種。"],
      "札:今": [
        "今・前の日から・平均",
        "今＝今の1株の値段。前の日から＝昨日の終わりの値段とくらべて何%動いたか。平均＝25日平均（最近25日の値段の平均）。今が平均より何%高い・安いかが出る。値段が5日ぶんたまるまでは、平均だけ出ない（今の値段・売りの線・金額は出る）。",
      ],
      "札:線": ["値動きの線", "値段の動きのグラフ。右に行くほど新しい日。上のボタンで、1日・1週・1か月・3か月・1年 を切りかえる。線を指でなぞると、その日の値段が出る。赤い点は大きく動いた日。"],
      "札:印": [
        "大きく動いた日の印",
        "線の上の点と、下の日付の丸は、値段が大きく動いた日の印。前の日から ±2% 以上、または 25日平均から ±10% 以上動いた日。押すと、その日の前後に会社が出した公式の知らせ（東証の適時開示）と、ニュースが出る。日経平均や同じ仲間の会社がその日どう動いたかも並ぶ。出ていた事実を並べるだけで、「これが理由」とは決めつけない。",
      ],
      "札:売り": ["売りの線", "ここまで上がったら売る、と先に決めておく値段。今の値段＋8%（セキュリティの会社は8%、ほかは5%。設定で変えられる）。欲ばらず、決めた所で売る練習のための線。"],
      "札:単元": ["単元株", "ふつうの買い方。日本の株はたいてい100株でひと組。100株買うといくらか、余力で買えるか（緑のチェック）が出る。"],
      "札:S株": ["S株", "SBI証券の、1株から買える仕組み（単元未満株）。1株の値段と、余力で何株まで買えるかが出る。バツは1株も買えないとき。"],
      "札:リンク": ["3つのリンク", "チャート＝くわしい値動きのグラフ（Google）。ニュース＝この会社のニュース。Security NEXT＝セキュリティの会社だけに出る、サイバー事件のニュースのサイト。"],
      "札:注文へ": ["注文へ", "この会社を入れた状態で、注文の画面へ進む。ここではまだ買わない。"],
      "注文:練習": ["練習のしるし", "これは練習だけ。本物のお金も証券会社もつながっていない。本物の注文は SBI でけんじが自分で入れる。"],
      "注文:照会": ["注文する・注文照会", "注文する＝新しく注文を入れる。注文照会＝出した注文の一覧。まだ成り立っていない（約定待ちの）注文もここで見える。（0）は今の数。"],
      "注文:入力": ["注文の入力", "ここから下が注文の入力。上から順に選んでいく（証券会社のアプリと同じ流れ）。右は今の買付余力。"],
      "注文:取引": ["取引", "現物買＝自分のお金で株を買う。現物売＝持っている株を売る（持っていないときは灰色で押せない）。"],
      "注文:銘柄": ["銘柄", "どの会社の株か。3692 は銘柄コード、FFRI は社名。押すと一覧から選べる。"],
      "注文:株数": ["数量", "何株買うか。－ ＋ で1つずつ、下のボタンで1株・10株・100株。100株の倍数なら単元株（取引の時間中ならすぐ約定）、それより少ないと S株（決まった時刻にまとめて約定）。"],
      "注文:価格": ["価格", "成行＝値段を決めず、今の値段で買う。指値＝この値段になったら買う、と値段を決める（フェーズ2で使えるようになる。いまは灰色）。"],
      "注文:期間": ["期間", "注文がいつまで生きているか。当日＝今日だけ。今日のうちに成り立たなければ消える。"],
      "注文:口座": [
        "預り区分（口座）",
        "特定＝税金の計算を証券会社がしてくれる口座（ふつうはこれ）。一般＝自分で計算して確定申告する。NISA＝もうけに税金がかからない口座（1年に使える枠がある）。ふつう、もうけには約20%の税金がかかる。",
      ],
      "注文:ポイント": ["ポイント", "SBI証券では、たまったポイントを買うお金に使える。この練習では使わない（並びを本物とそろえるために置いてある）。"],
      "注文:理由": [
        "下げの理由",
        "なぜ下がったと思って買うのかを選ぶ。相場全体（日経が -3% 以下。戻りやすい）・サイバー・決算・事故・不祥事・規則・会計の不正・分からない。成績の画面で理由ごとの勝ち負けを数えて、どの理由の下げなら戻りやすいかを学ぶ。",
      ],
      "注文:予定": ["約定の予定", "注文が成り立つ見込みの時間。取引の時間（平日 9:00〜11:30・12:30〜15:30）の中ならすぐ。S株は決まった時刻にまとめて成り立つ。"],
      "注文:概算": ["概算", "だいたいの代金（株数 × 今の値段）。成行は値段が動くので、ぴったりではない。"],
      "注文:確認": ["注文確認へ", "出す前の確認の画面へ進む。ここではまだ注文は出ない。"],
    };
    function kmh要素(タグ, 型, 親, 文) {
      var e = document.createElement(タグ);
      if (型) e.className = 型;
      if (文 != null) e.textContent = 文;
      if (親) 親.appendChild(e);
      return e;
    }
    function kmhボタン(文, 親, 押す, 印) {
      var b = kmh要素("button", "本館部品-木のボタン", 親, 文);
      b.type = "button";
      if (印) b.setAttribute("data-kmh", 印);
      b.onclick = 押す;
      return b;
    }
    function kmh円(n) {
      return n == null || !isFinite(n) ? "—" : Math.round(n).toLocaleString("ja-JP") + "円";
    }
    function kmh値(n) {
      return n == null || !isFinite(n) ? "—" : (Math.round(n * 10) / 10).toLocaleString("ja-JP");
    }
    function kmh率(n) {
      return n == null || !isFinite(n) ? "—" : (n > 0 ? "+" : "") + Math.round(n * 10) / 10 + "%";
    }
    function kmh色(e, n) {
      if (n < 0) e.classList.add("kmh-下げ");
      else if (n > 0) e.classList.add("kmh-上げ");
      return e;
    }
    function kmh帳() {
      return (様子 && 様子.帳) || { 手元: 0, 持ち: [], 済み: [], 注文: [], 約定: [], 待ち受け: [], 出入り: [], 見た用語: [], 設定: {} };
    }
    function kmh単元() {
      return (kmh帳().設定 || {}).単元 || 100;
    }
    function kmh疑(親, 鍵) {
      var b = kmh要素("button", "kmh-疑", 親, "?");
      b.type = "button";
      b.setAttribute("data-kmh", "？:" + 鍵);
      var 説 = 説明の辞書[鍵] || ["", ""];
      b.setAttribute("aria-label", 説[0] + " の説明");
      b.setAttribute("aria-expanded", "false");
      b.onclick = function () {
        var 次 = 親.nextSibling;
        if (次 && 次.getAttribute && 次.getAttribute("data-kmh") === "？の札:" + 鍵) {
          親.parentNode.removeChild(次);
          b.setAttribute("aria-expanded", "false");
          return;
        }
        var c = document.createElement("div");
        c.className = "本館部品-紙のカード kmh-説明";
        c.setAttribute("data-kmh", "？の札:" + 鍵);
        var 頭 = kmh要素("div", "kmh-説明の頭", c);
        kmh要素("span", "", 頭, 説[0]);
        var x = kmh要素("button", "", 頭, "×");
        x.type = "button";
        x.setAttribute("data-kmh", "？とじる");
        x.setAttribute("aria-label", "説明を閉じる");
        x.onclick = function () {
          if (c.parentNode) c.parentNode.removeChild(c);
          b.setAttribute("aria-expanded", "false");
        };
        kmh要素("p", "", c, 説[1]);
        親.parentNode.insertBefore(c, 次);
        b.setAttribute("aria-expanded", "true");
      };
      return b;
    }
    function kmh疑の行(親, 鍵, 文) {
      var p = kmh要素("p", "kmh-注 kmh-疑の行", 親, 文);
      kmh疑(p, 鍵);
      return p;
    }
    function kmh用語(親, 語, 見せる) {
      var 見た = (kmh帳().見た用語 || []).indexOf(語) >= 0;
      var b = kmh要素("button", "kmh-用語", 親, (見せる || 語) + (見た ? "" : "✨"));
      b.type = "button";
      b.setAttribute("data-kmh", "用語:" + 語);
      b.setAttribute("aria-label", 語 + " の説明");
      b.onclick = function () {
        var 塊 = b.parentNode,
          次 = 塊 && 塊.nextSibling;
        if (次 && 次.getAttribute && 次.getAttribute("data-kmh") === "用語の札:" + 語) {
          塊.parentNode.removeChild(次);
          return;
        }
        var c = document.createElement("div");
        c.className = "本館部品-紙のカード kmh-用語の札";
        c.setAttribute("data-kmh", "用語の札:" + 語);
        kmh要素("p", "", c, "📖 " + 語 + " … " + (用語の辞書[語] || ""));
        塊.parentNode.insertBefore(c, 次);
        b.textContent = 見せる || 語;
        var 帳 = kmh帳();
        帳.見た用語 = 帳.見た用語 || [];
        if (帳.見た用語.indexOf(語) < 0) {
          帳.見た用語.push(語);
          道具.サーバー.呼ぶ("用語を見た", { 語 }).then(
            function () {},
            function () {},
          );
        }
      };
      return b;
    }
    function kmh文(親, 型, 部品) {
      var p = kmh要素("p", 型 || "", 親);
      部品.forEach(function (x) {
        if (typeof x === "string") p.appendChild(document.createTextNode(x));
        else kmh用語(p, x[1], x[2]);
      });
      return p;
    }
    function kmh日の並び() {
      return Object.keys((様子 && 様子.日々) || {}).sort();
    }
    function kmh値の列(コード) {
      var 日々 = 様子.日々 || {};
      return kmh日の並び()
        .map(function (d) {
          var v = 日々[d] && 日々[d][コード];
          return v && v.値 > 0 ? { 日: d, 値: v.値, 率: v.率, 始: v.始, 時: v.時, 前: v.前 } : null;
        })
        .filter(Boolean);
    }
    function kmh株の様子(m) {
      var 列 = kmh値の列(m.コード),
        今 = 列[列.length - 1] || null,
        後 = 列.slice(-25);
      var 平均 =
        後.length >= 5
          ? 後.reduce(function (a, x) {
              return a + x.値;
            }, 0) / 後.length
          : null;
      return { m, 列, 今: 今 ? 今.値 : null, 日: 今 ? 今.日 : "", 率: 今 ? 今.率 : null, 平均, 差: 平均 && 今 ? (今.値 / 平均 - 1) * 100 : null, 日数: 列.length };
    }
    /** その会社の、いちばん新しい知らせ1つ（札の1行に出す） */
    function kmh最新の理由(コード) {
      var 最 = null;
      Object.keys(知らせ帳.答え).forEach(function (k) {
        if (k.split("|")[1] !== コード) return;
        var a = 知らせ帳.答え[k],
          x = (a.公 && a.公[0]) || (a.探 && a.探.行[0]);
        if (x && (!最 || k.slice(0, 10) > 最.日)) 最 = { 日: k.slice(0, 10), 理由: "のころの知らせ: " + x.題 };
      });
      return 最;
    }
    function kmh会社(コード) {
      return (
        ((様子 && 様子.見張る) || []).filter(function (m) {
          return m.コード === コード && m.種 !== "指数";
        })[0] || null
      );
    }
    function kmh目標(種) {
      var s = kmh帳().設定 || {};
      return Number(s[種]) || (種 === "サイバー" ? 8 : 5);
    }
    function kmh営業日か(日) {
      var w = new Date(日 + "T00:00:00Z").getUTCDay();
      return w !== 0 && w !== 6 && ((様子 && 様子.休み) || []).indexOf(日) < 0;
    }
    function kmh営業日を進める(日, n) {
      var d = new Date(日 + "T00:00:00Z"),
        k = 0,
        回 = 0;
      while (k < n && 回++ < 400) {
        d = new Date(d.getTime() + 864e5);
        if (kmh営業日か(d.toISOString().slice(0, 10))) k++;
      }
      return d.toISOString().slice(0, 10);
    }
    function kmh営業日(から, まで) {
      if (!から || !まで) return 0;
      var n = 0,
        d = から;
      while (d < まで && n < 2e3) {
        d = kmh営業日を進める(d, 1);
        if (d <= まで) n++;
      }
      return n;
    }
    function kmh時刻() {
      // 端末の時計から日本の時刻を出す（控えを先に出すので、控えの中の時刻は使わない）
      var s = new Date(Date.now() + 9 * 36e5).toISOString();
      return { 日: s.slice(0, 10), 分: Number(s.slice(11, 13)) * 60 + Number(s.slice(14, 16)) };
    }
    /** 見えているのが前に取った控えの時だけ、いつの分かを言う */
    function kmh控えの知らせ() {
      var 字 = (様子 && 様子.今 && 様子.今.字) || "";
      if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(字)) return;
      if (Date.now() + 9 * 36e5 - Date.parse(字.replace(" ", "T") + ":00Z") < 5 * 60e3) return;
      kmh要素("p", "kmh-注", 場, "🕘 今見えているのは " + kmh日の字(字.slice(0, 10)) + " " + 字.slice(11) + " に取った分。新しい値が届くと、ここが自動で変わる").setAttribute("data-kmh", "控え");
    }
    function kmh予定(種類) {
      var 時 = kmh時刻(),
        日 = 時.日,
        分 = 時.分,
        次 = kmh営業日を進める(日, 1);
      if (!kmh営業日か(日)) return { 日: 次, 時: "寄付" };
      if (種類 === "S株") return 分 < 420 ? { 日, 時: "寄付" } : 分 < 630 ? { 日, 時: "後場" } : 分 < 840 ? { 日, 時: "引け" } : { 日: 次, 時: "寄付" };
      if ((分 >= 540 && 分 < 690) || (分 >= 750 && 分 < 930)) return { 日, 時: "今" };
      return 分 < 540 ? { 日, 時: "寄付" } : 分 < 750 ? { 日, 時: "後場" } : { 日: 次, 時: "寄付" };
    }
    function kmh予定の字(予) {
      return 予.時 === "今" ? 時の字.今 : 予.日.slice(5).replace("-", "/") + " " + 時の字[予.時];
    }
    function kmhお金() {
      var 帳 = kmh帳();
      var 拘束 = (帳.注文 || []).reduce(function (a, o) {
        return a + (o.取引 === "買" ? o.拘束 || 0 : 0);
      }, 0);
      var 待ち = (帳.待ち受け || []).reduce(function (a, w) {
        return a + w.額;
      }, 0);
      return { 余力: Math.max(0, (帳.手元 || 0) - 拘束), 出金できる: Math.max(0, (帳.手元 || 0) - 拘束 - 待ち), 拘束, 待ち };
    }
    function kmh持ちの評価() {
      var 帳 = kmh帳(),
        評価 = 0;
      (帳.持ち || []).forEach(function (p) {
        var m = kmh会社(p.コード),
          今 = m ? kmh株の様子(m).今 : null;
        評価 += (今 != null ? 今 : p.買値) * p.株;
      });
      return 評価;
    }
    function kmh入れたお金() {
      var 帳 = kmh帳(),
        n = (帳.設定 && 帳.設定.元手) || 0;
      (帳.出入り || []).forEach(function (x) {
        n += x.種 === "入金" ? x.額 : -x.額;
      });
      return n;
    }
    function kmh見張りの様子() {
      var 全 = ((様子 && 様子.見張る) || []).map(kmh株の様子);
      var 指数 =
        全.filter(function (x) {
          return x.m.種 === "指数";
        })[0] || null;
      var 株 = 全.filter(function (x) {
        return x.m.種 !== "指数";
      });
      var 相場の雨 = !!(指数 && 指数.率 != null && 指数.率 <= -3);
      var 雨 = 株.filter(function (x) {
        return (x.差 != null && x.差 <= -10) || (相場の雨 && x.率 != null && x.率 < 0);
      });
      雨.forEach(function (x) {
        x.理由 = 相場の雨 ? "相場全体" : x.m.種 === "サイバー" ? "サイバー" : "分からない";
      });
      return { 指数, 株, 雨, 相場の雨 };
    }
    function kmh大きな動き(列, i) {
      var v = 列[i],
        印 = [];
      if (!v) return 印;
      if (v.率 != null && Math.abs(v.率) >= 2) 印.push("前の日から " + kmh率(v.率));
      var 並 = 列.slice(Math.max(0, i - 24), i + 1);
      if (並.length >= 5) {
        var 平 =
            並.reduce(function (a, x) {
              return a + x.値;
            }, 0) / 並.length,
          差 = (v.値 / 平 - 1) * 100;
        if (Math.abs(差) >= 10) 印.push("25日平均から " + kmh率(差));
      }
      return 印;
    }
    /** 前の取引の日（値の帳にある、ひとつ前の日） */
    function kmh前の日(日) {
      return kmh日の並び()
        .filter(function (d) {
          return d < 日;
        })
        .pop() || "";
    }
    function kmh動いた率(コード, 日) {
      var v = ((様子.日々 || {})[日] || {})[コード];
      return v && v.率 != null ? v.率 : null;
    }
    /** 動いた理由の箱。中身は 知らせが届いたら その場で書き直す（ページは描き直さない） */
    function kmh理由の箱(親, コード, 日) {
      var c = kmh要素("div", "kmh-理由", 親);
      c.setAttribute("data-kmh", "理由:" + 日 + "|" + コード);
      kmh理由を書く(c, コード, 日);
    }
    function kmh理由の書き直し(鍵) {
      if (!場) return;
      Array.prototype.forEach.call(場.querySelectorAll('[data-kmh^="理由:"]'), function (c) {
        var k = c.getAttribute("data-kmh").slice(3);
        if (鍵 && k !== 鍵) return;
        kmh理由を書く(c, k.split("|")[1], k.split("|")[0]);
      });
    }
    function kmh知らせの行(親, x, 出どころ) {
      var p = kmh要素("p", "kmh-知らせ", 親);
      kmh要素("span", "kmh-小", p, (x.時 ? kmh日の字(x.時.slice(0, 10)) + " " + x.時.slice(11, 16) : kmh日の字(x.日)) + "　");
      var 題;
      if (x.url && /^https:\/\//.test(x.url)) {
        題 = kmh要素("a", "", p, x.題);
        題.href = x.url;
        題.target = "_blank";
        題.rel = "noopener noreferrer";
      } else 題 = kmh要素("span", "", p, x.題);
      題.setAttribute("data-kmh", "知らせの題");
      var 下 = [x.や || x.要 || "", 出どころ].filter(Boolean).join("・");
      if (下) kmh要素("span", "kmh-小 kmh-下の字", p, 下);
    }
    function kmh理由を書く(c, コード, 日) {
      c.textContent = "";
      var 鍵 = 日 + "|" + コード,
        a = 知らせ帳.答え[鍵] || {},
        率 = kmh動いた率(コード, 日),
        指数か = コード === "NI225",
        公 = a.公 || [],
        網 = (a.探 && a.探.行) || [];
      // 1) その日の市場と、同じ仲間の会社（値の帳から数えるだけ。いつでも出る）
      var 文々 = [],
        日経 = 指数か ? null : kmh動いた率("NI225", 日),
        自 = ((様子 && 様子.見張る) || []).filter(function (m) { return m.コード === コード; })[0],
        仲 = 自 && !指数か
          ? 様子.見張る.filter(function (m) { return m.業 === 自.業 && m.コード !== コード && m.種 !== "指数" && kmh動いた率(m.コード, 日) != null; })
          : [];
      if (率 != null && Math.abs(率) < 2) 文々.push("この日だけの動きではなく、何日もかけて 25日平均から離れた。");
      if (日経 != null) 文々.push("この日、日本の株ぜんたい（日経平均）は " + kmh率(日経) + "。");
      if (仲.length >= 2) {
        var 平 = 仲.reduce(function (x, m) { return x + kmh動いた率(m.コード, 日); }, 0) / 仲.length;
        文々.push("同じ「" + 自.業 + "」のほかの" + 仲.length + "社は、ならすと " + kmh率(Math.round(平 * 10) / 10) + "。");
      }
      if (文々.length) kmh要素("p", "", c, 文々.join(""));
      // 2) 会社が出した公式の知らせ
      if (公.length) {
        kmh要素("p", "kmh-小", c, "この日の前後に、会社が出した知らせ");
        公.forEach(function (x) { kmh知らせの行(c, x, ""); });
      } else if (a.公 && !網.length) kmh要素("p", "", c, "会社の公式の知らせは、この日の前後には出ていなかった。");
      else if (!a.公 && !指数か && !網.length) {
        if (知らせ帳.状 === "取っている") kmh要素("p", "kmh-小", c, "会社の公式の知らせを見に行っている…");
        else if (知らせ帳.状 === "だめ") kmh要素("p", "", c, "会社の公式の知らせを、今は見に行けなかった（" + kmhやさしいわけ(知らせ帳.わけ) + "）。次にこのページを開いた時に、もう一度見に行く。").setAttribute("data-kmh", "知らせがだめ");
        else if (a.遠) kmh要素("p", "", c, "会社の公式の知らせは、この日の分までさかのぼれなかった。");
      }
      // 3) ネットのニュース
      if (網.length) {
        kmh要素("p", "kmh-小", c, "このころのニュース");
        網.forEach(function (x) { kmh知らせの行(c, x, x.所); });
      } else if (a.探) kmh要素("p", "", c, "ネットも探したけれど、はっきりした知らせは見つからなかった。");
      if (公.length || 網.length) kmh要素("p", "kmh-小", c, "出ていた知らせを並べただけ。これで動いたとは言い切れない。");
      if (網.length || 知らせ帳.状 !== "来た" || !知らせ帳.探せる) return;
      var 探 = 知らせ帳.探し中[鍵],
        待 = 知らせ帳.待ち[鍵];
      if (探 === true) {
        kmh要素("p", "kmh-小", c, "🔎 ニュースを探している…（1分くらいかかることがある）").setAttribute("data-kmh", "探し中");
        return;
      }
      if (探) kmh要素("p", "kmh-小", c, "探せなかった（" + kmhやさしいわけ(探) + "）");
      else if (!a.探 && 待) kmh要素("p", "kmh-小", c, "ニュースは " + kmh時の字(待) + " ごろに自分で探す。").setAttribute("data-kmh", "次に探す時");
      kmhボタン(a.探 ? "🔎 もう一度探す" : "🔎 今すぐニュースを探す", kmh要素("div", "kmh-操作", c), function () { kmhニュースを探す(コード, 日); }, "探す:" + 鍵);
    }
    /** つながらなかったわけを、やさしい字で。生の英語や番号は画面に出さない */
    function kmhやさしいわけ(e) {
      var s = String((e && e.message) || e || "");
      if (/Exceeded|free tier|無料の分|お休み|使い切/i.test(s)) return "宿のしまい場所が、今日の無料の分を使い切ってお休み中。朝9時に戻る";
      if (/本人確認/.test(s)) return "本人確認が切れた。宿を開き直すと直る";
      if (/時間|timeout|aborted/i.test(s)) return "返事に時間がかかりすぎた";
      if (/たくさん探した|混/.test(s)) return "今日はもうたくさん探したので、続きは明日";
      return "宿につながらなかった";
    }
    function kmh時の字(ms) {
      var d = new Date(ms + 9 * 36e5).toISOString(),
        日 = d.slice(0, 10);
      return (日 === kmh時刻().日 ? "今日" : kmh日の字(日)) + " " + d.slice(11, 16).replace(/^0/, "");
    }
    /** 大きく動いた日（出る30日ぶん・全部の会社）の知らせを、宿の門へ聞く。買った株かどうかは送らない（いつも全部の会社を聞く） */
    function kmh知らせを読む() {
      if (!様子 || !様子.帳 || !道具.サーバー.知らせ) { 知らせ帳.状 = "だめ"; 知らせ帳.わけ = "この宿にはまだ口がない"; return; }
      var 見る = [],
        名 = {},
        回 = 0;
      様子.見張る.forEach(function (m) {
        if (m.種 === "指数") return;
        var 列 = kmh値の列(m.コード),
          先 = Math.max(0, 列.length - 30);
        名[m.コード] = m.名;
        列.slice(先).forEach(function (v, i) {
          if (kmh大きな動き(列, 先 + i).length) 見る.push([v.日, i + 先 > 0 ? 列[i + 先 - 1].日 : "", m.コード, v.率 || 0]);
        });
      });
      kmh米の写しを出す();
      var 束 = !米.取った && 米.状 !== "取っている", 今 = Date.now(), 前 = null, 並 = JSON.stringify(見る);
      if (!知らせ帳.出した) { 知らせ帳.出した = true; 前 = 道具.しまう.読む("株の理由の写し", null); if (前 && 前.答え) { Object.keys(前.答え).forEach(function (k) { 知らせ帳.答え[k] = 前.答え[k]; }); 知らせ帳.写し = 前; } }
      前 = 知らせ帳.写し;
      // 同じ物を30分のうちに聞いたばかりなら、理由は聞き直さない（門と倉へ行く回数をおさえる）
      if (!見る.length || (前 && 前.済 && 前.並 === 並 && 今 - 前.時 < 30 * 60e3)) {
        if (見る.length) { 知らせ帳.状 = "来た"; 知らせ帳.待ち = 前.待ち || {}; 知らせ帳.探せる = !!前.探せる; }
        if (束) kmh外を読む(true);
        return;
      }
      if (知らせ帳.聞き中 === 並) return; // 控えを出したあと新しい値が届いた時に、同じ物を2回聞かない
      知らせ帳.聞き中 = 並; 回 = ++知らせ帳.回;
      if (知らせ帳.状 !== "来た") 知らせ帳.状 = "取っている";
      function 一度(n) {
        var 問 = { 見る: 見る, 名: 名 }, 一緒 = !n && 束;
        if (一緒) 米.状 = "取っている";
        return 道具.サーバー.知らせ(一緒 ? { まとめて: [問, { 米: "様子", 軽く: true }] } : 問).then(function (r) {
          if (一緒) { var 二 = (r && r.まとめて) || []; 米.状 = "来た"; if (二[1] && 二[1].帳) kmh米を受ける(二[1]); else kmh米がだめ((二[1] || r || {}).わけ); r = 二[0] || r; }
          return r;
        }, function (e) { if (一緒) { 米.状 = "まだ"; kmh米がだめ(e); } throw e; }).then(function (r) {
          if (回 !== 知らせ帳.回) return;
          if (!r || !r.答え) throw new Error((r && r.わけ) || "返事が空");
          Object.keys(r.答え).forEach(function (k) { 知らせ帳.答え[k] = r.答え[k]; });
          知らせ帳.待ち = r.待ち || {};
          知らせ帳.探せる = !!r.探せる;
          知らせ帳.わけ = r.つながらない || "";
          知らせ帳.状 = r.続き ? "取っている" : r.つながらない ? "だめ" : "来た";
          if (知らせ帳.状 === "来た") { 知らせ帳.写し = { 時: Date.now(), 済: true, 並: 並, 答え: {}, 待ち: 知らせ帳.待ち, 探せる: 知らせ帳.探せる }; 見る.forEach(function (x) { var k = x[0] + "|" + x[2]; if (知らせ帳.答え[k]) 知らせ帳.写し.答え[k] = 知らせ帳.答え[k]; }); 道具.しまう.書く("株の理由の写し", 知らせ帳.写し); }
          kmh理由の書き直し();
          if (r.続き && n < 8) return 一度(n + 1);
          if (r.続き) { 知らせ帳.状 = "来た"; kmh理由の書き直し(); }
        });
      }
      一度(0).then(function () { if (回 === 知らせ帳.回) 知らせ帳.聞き中 = ""; }, function (e) {
        if (回 !== 知らせ帳.回) return;
        知らせ帳.聞き中 = "";
        知らせ帳.状 = "だめ";
        知らせ帳.わけ = String((e && e.message) || e).slice(0, 160);
        kmh理由の書き直し();
      });
    }
    function kmhニュースを探す(コード, 日) {
      var 鍵 = 日 + "|" + コード,
        名 = {};
      if (知らせ帳.探し中[鍵] === true) return;
      様子.見張る.forEach(function (m) { if (m.コード === コード) 名[コード] = m.名; });
      知らせ帳.探し中[鍵] = true;
      kmh理由の書き直し(鍵);
      道具.サーバー.知らせ({ 探す: [日, kmh前の日(日), コード, kmh動いた率(コード, 日) || 0], 名: 名 }).then(
        function (r) {
          if (r && r.探した) {
            知らせ帳.答え[鍵] = Object.assign({}, 知らせ帳.答え[鍵], { 探: r.探した });
            delete 知らせ帳.探し中[鍵];
          } else 知らせ帳.探し中[鍵] = String((r && r.わけ) || "返事が空").slice(0, 60);
          kmh理由の書き直し(鍵);
        },
        function (e) {
          知らせ帳.探し中[鍵] = String((e && e.message) || e).slice(0, 60);
          kmh理由の書き直し(鍵);
        },
      );
    }
    function kmh紹介(c, コード) {
      var x = 会社の紹介[コード];
      if (!x) return;
      var p = kmh要素("p", "kmh-紹介", c);
      p.setAttribute("data-kmh", "何の会社:" + コード);
      kmh要素("b", "", p, "🏢 " + x[0]);
      kmh要素("span", "", p, x[1] + " ");
      var e = kmh要素("a", "kmh-小", p, "会社の資料");
      e.href = x[2];
      e.target = "_blank";
      e.rel = "noopener noreferrer";
    }
    function kmh目盛(親, コード, 日々) {
      var n = 日々.length;
      if (!n) return null;
      function kmh位(i) {
        return n < 2 ? 50 : (i / (n - 1)) * 100;
      }
      var 並 = [{ i: 0, 字: 日々[0].replace(/-/g, "/"), 寄: "左" }],
        中 = [];
      for (var i = 1; i < n; i++) if (日々[i].slice(0, 7) !== 日々[i - 1].slice(0, 7)) 中.push({ i, 字: 日々[i].slice(0, 7).replace("-", "/"), 寄: "中" });
      var 最後 = n > 1 ? { i: n - 1, 字: 日々[n - 1].slice(5).replace("-", "/"), 寄: "右" } : null;
      中.forEach(function (x) {
        var 前 = 並[並.length - 1];
        if (kmh位(x.i) - kmh位(前.i) >= 28 && (!最後 || kmh位(最後.i) - kmh位(x.i) >= 20)) 並.push(x);
      });
      if (最後) 並.push(最後);
      var 箱 = kmh要素("div", "kmh-目盛", 親);
      箱.setAttribute("data-kmh", "目盛:" + コード);
      箱.setAttribute("aria-label", "日付の目盛り（" + 日々[0] + " から " + 日々[n - 1] + "）");
      並.forEach(function (x) {
        var e = kmh要素("span", "", 箱, x.字);
        e.setAttribute("data-kmh", "目盛の字");
        if (x.寄 === "左") e.style.left = "0";
        else if (x.寄 === "右") e.style.right = "0";
        else {
          e.style.left = kmh位(x.i).toFixed(2) + "%";
          e.style.transform = "translateX(-50%)";
        }
      });
      return 箱;
    }
    function kmh印の行(親, コード, 列) {
      var 窓 = 列.slice(-30),
        先 = 列.length - 窓.length,
        出 = [];
      窓.forEach(function (v, i) {
        var わけ = kmh大きな動き(列, 先 + i);
        if (わけ.length) 出.push({ 日: v.日, わけ });
      });
      if (!出.length) return;
      var 行 = kmh要素("div", "kmh-印の行", 親);
      kmh要素("span", "kmh-小", 行, "大きく動いた日");
      出.forEach(function (e) {
        var b = kmh要素("button", "kmh-印の丸", 行, e.日.slice(5).replace("-", "/"));
        b.type = "button";
        b.setAttribute("data-kmh", "印:" + コード + ":" + e.日);
        b.setAttribute("aria-expanded", "false");
        b.setAttribute("aria-label", e.日 + " に動いた理由");
        b.onclick = function () {
          var 次 = 行.nextSibling,
            鍵 = "印の札:" + コード + ":" + e.日;
          if (次 && 次.getAttribute && 次.getAttribute("data-kmh") === 鍵) {
            行.parentNode.removeChild(次);
            b.setAttribute("aria-expanded", "false");
            return;
          }
          var 古 = 行.parentNode.querySelectorAll('[data-kmh^="印の札:' + コード + ':"]');
          for (var k = 0; k < 古.length; k++) 古[k].parentNode.removeChild(古[k]);
          Array.prototype.forEach.call(行.querySelectorAll("button"), function (x) {
            x.setAttribute("aria-expanded", "false");
          });
          var c = document.createElement("div");
          c.className = "本館部品-紙のカード kmh-説明";
          c.setAttribute("data-kmh", 鍵);
          kmh要素("div", "kmh-説明の頭", c).textContent = e.日.slice(5).replace("-", "/") + "（" + e.わけ.join("・") + "）";
          kmh理由の箱(c, コード, e.日);
          行.parentNode.insertBefore(c, 行.nextSibling);
          b.setAttribute("aria-expanded", "true");
        };
      });
      kmh疑(行, "札:印");
      var 操 = kmh要素("div", "kmh-操作", 親),
        全 = kmhボタン("📋 動いた日の理由を全部見る（" + 出.length + "日）", 操, null, "理由の一覧:" + コード);
      全.setAttribute("aria-expanded", "false");
      全.onclick = function () {
        var 今 = 操.nextSibling,
          鍵 = "理由の一覧の札:" + コード;
        if (今 && 今.getAttribute && 今.getAttribute("data-kmh") === 鍵) {
          操.parentNode.removeChild(今);
          全.setAttribute("aria-expanded", "false");
          return;
        }
        var c = document.createElement("div");
        c.className = "本館部品-紙のカード kmh-説明 kmh-全部の理由";
        c.setAttribute("data-kmh", 鍵);
        var 頭 = kmh要素("div", "kmh-説明の頭", c);
        kmh要素("span", "", 頭, "動いた日の理由（" + 出.length + "日・新しい日から）");
        var x = kmh要素("button", "", 頭, "×");
        x.type = "button";
        x.setAttribute("data-kmh", "？とじる");
        x.setAttribute("aria-label", "理由の一覧を閉じる");
        x.onclick = function () {
          if (c.parentNode) c.parentNode.removeChild(c);
          全.setAttribute("aria-expanded", "false");
        };
        出.slice()
          .reverse()
          .forEach(function (e) {
            var 日 = kmh要素("div", "kmh-全部の日", c);
            kmh要素("p", "kmh-札の頭", 日, e.日.replace(/-/g, "/") + "（" + e.わけ.join("・") + "）");
            kmh理由の箱(日, コード, e.日);
          });
        操.parentNode.insertBefore(c, 操.nextSibling);
        全.setAttribute("aria-expanded", "true");
      };
    }
    function kmh絵(親, 値々, 平均, 印の位置) {
      var NS = "http://www.w3.org/2000/svg",
        s = document.createElementNS(NS, "svg");
      s.setAttribute("class", "kmh-絵");
      s.setAttribute("viewBox", "0 0 100 40");
      s.setAttribute("preserveAspectRatio", "none");
      s.setAttribute("role", "img");
      s.setAttribute("aria-label", "値の線（" + 値々.length + "日）");
      var 全 = 値々.concat(平均 != null ? [平均] : []),
        下 = Math.min.apply(null, 全),
        上 = Math.max.apply(null, 全);
      if (上 === 下) {
        上 += 1;
        下 -= 1;
      }
      function kmhY(v) {
        return (38 - ((v - 下) / (上 - 下)) * 36).toFixed(2);
      }
      function kmhX(i) {
        return (値々.length < 2 ? 50 : (i / (値々.length - 1)) * 100).toFixed(2);
      }
      if (平均 != null) {
        var l = document.createElementNS(NS, "line");
        l.setAttribute("class", "kmh-平均");
        l.setAttribute("x1", "0");
        l.setAttribute("x2", "100");
        l.setAttribute("y1", kmhY(平均));
        l.setAttribute("y2", kmhY(平均));
        s.appendChild(l);
      }
      if (下 < 0 && 上 > 0) {
        var z = document.createElementNS(NS, "line");
        z.setAttribute("class", "kmh-零");
        z.setAttribute("x1", "0");
        z.setAttribute("x2", "100");
        z.setAttribute("y1", kmhY(0));
        z.setAttribute("y2", kmhY(0));
        s.appendChild(z);
      }
      var p = document.createElementNS(NS, "polyline");
      p.setAttribute("class", "kmh-線");
      p.setAttribute(
        "points",
        値々
          .map(function (v, i) {
            return kmhX(i) + "," + kmhY(v);
          })
          .join(" ") + (値々.length === 1 ? " 100," + kmhY(値々[0]) : ""),
      );
      s.appendChild(p);
      (印の位置 || []).forEach(function (i) {
        var d = document.createElementNS(NS, "line");
        d.setAttribute("class", "kmh-印の点");
        d.setAttribute("x1", kmhX(i));
        d.setAttribute("x2", kmhX(i));
        d.setAttribute("y1", kmhY(値々[i]));
        d.setAttribute("y2", (Number(kmhY(値々[i])) + 0.01).toFixed(2));
        s.appendChild(d);
      });
      親.appendChild(s);
      return s;
    }
    function kmhリンク(親, m) {
      var 列 = kmh要素("div", "kmh-リンク", 親);
      kmh疑(列, "札:リンク");
      function kmh外(文, url, 印) {
        var e = kmh要素("a", "", 列, 文);
        e.href = url;
        e.target = "_blank";
        e.rel = "noopener";
        e.setAttribute("data-kmh", 印);
      }
      kmh外("📈 チャート", "https://www.google.com/finance/quote/" + encodeURIComponent(m.コード) + ":TYO", "チャート");
      kmh外("📰 ニュース", "https://news.google.com/search?q=" + encodeURIComponent((m.言葉 || m.名) + " 株") + "&hl=ja&gl=JP&ceid=JP:ja", "ニュース");
      if (m.種 === "サイバー") kmh外("🛡 Security NEXT", "https://www.security-next.com/", "セキュリティ");
    }
    function kmhタブを選ぶ(名) {
      タブ = 名;
      二度押し = "";
      if (タブの帯) タブの帯.選ぶ(タブ, false);
      kmh描く();
    }
    function kmh描く() {
      if (!ページ || !場) return;
      場.textContent = "";
      if (!様子) {
        var c = kmh要素("div", "本館部品-紙のカード", 場);
        kmh要素("p", "kmh-小", c, "値を取っています…（はじめは少し時間がかかります）");
        return;
      }
      if (読めない) {
        // 読めなかった時は、0円や からっぽ に見せない
        var だ = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
        だ.setAttribute("data-kmh", "読めない");
        kmh要素("p", "", だ, "今は宿から読めなかった（" + kmhやさしいわけ(読めない) + "）。買った株の記録は消えていないよ。");
        kmhボタン("🔁 もう一度", kmh要素("div", "kmh-操作", だ), function () { kmh読む(false); }, "もう一度").disabled = 忙しい;
        if (!様子.帳) return;
      }
      kmh控えの知らせ();
      if (タブ === "今日") kmh今日();
      else if (タブ === "注文") kmh注文();
      else if (タブ === "口座") kmh買った株();
      else if (タブ === "成績") kmh成績();
      else if (タブ === "手本") kmhお手本();
      else { kmh設定(); kmh会社の札(); }
    }
    function kmh帯の文(見) {
      var 取り = 様子.取り || {},
        日 = kmh日の並び().slice(-1)[0] || "";
      if (!日) return "⏳ まだ値がない" + (取り.わけ ? "（" + 取り.わけ + "）" : "");
      var 文 = (見.雨.length ? "☔ 雨の日 " + 見.雨.length + "件" : "☀ 晴れ — 雨の知らせなし") + "・" + 日.slice(5).replace("-", "/") + " の値";
      if (見.指数 && 見.指数.率 != null) 文 += "・日経 " + kmh率(見.指数.率);
      return 文;
    }
    function kmh札(親, x, 雨) {
      var m = x.m,
        お = kmhお金(),
        単元 = kmh単元(),
        額100 = x.今 > 0 ? x.今 * 単元 : null,
        単元で = 額100 != null && 額100 <= お.余力;
      var S株で = x.今 != null && x.今 > 0 ? Math.min(単元 - 1, Math.floor(お.余力 / (x.今 * 1.05))) : 0;
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 親);
      c.setAttribute("data-kmh", (雨 ? "雨の札" : "札") + ":" + m.コード);
      var 頭 = kmh要素("div", "kmh-札の頭", c);
      kmh要素("span", "", 頭, (雨 ? "☔ " : "") + m.名);
      kmh要素("span", "kmh-小", 頭, m.コード + "・" + (m.業 || m.種));
      kmh疑(頭, "札:社名");
      var 末 = x.列[x.列.length - 1] || null, 前値 = 末 ? 末.前 || (末.率 != null ? 末.値 / (1 + 末.率 / 100) : null) : null, 差額 = 前値 ? Math.round((末.値 - 前値) * 10) / 10 : null;
      kmh疑(kmh値の頭(c, { 値: kmh値(x.今) + "円", 率: x.率, 差: 差額 == null ? null : (差額 > 0 ? "＋" : 差額 < 0 ? "−" : "") + kmh値(Math.abs(差額)) + "円", 時: 末 ? kmhいつの値(末) : "" }), "札:今");
      var 持 = 雨 ? null : (kmh帳().持ち || []).filter(function (p) { return p.コード === m.コード && p.株 - (p.売り中 || 0) > 0; })[0], 操 = kmh要素("div", "kmh-操作", c);
      kmhボタン("🛒 現物買（練習）", 操, function () { kmh注文へ(m, x.理由 || "分からない", 単元で ? 単元 : Math.max(1, S株で)); }, "注文へ").disabled = !(x.今 > 0);
      if (持) kmhボタン("💴 現物売（練習）", 操, function () { kmh売りへ(持); }, "札の売る").disabled = !(x.今 > 0);
      kmh疑(操, "札:注文へ");
      if (x.列.length) { kmh線の箱(c, m.コード, x.列, { 名: m.名, 印: true, 値の字: function (v) { return kmh値(Math.round(v * 10) / 10) + "円"; } }); kmh印の行(c, m.コード, x.列); kmh疑の行(c, "札:線", "値動きの線"); }
      if (雨) kmh要素("p", "", c, "理由のめやす: " + x.理由 + (x.理由 === "相場全体" ? "（日経が −3% 以下）" : "（ニュースで確かめる）"));
      var 最 = kmh最新の理由(m.コード);
      if (最) kmh要素("p", "kmh-小", c, 最.日.slice(5).replace("-", "/") + " " + 最.理由).setAttribute("data-kmh", "札の理由");
      kmh紹介(c, m.コード);
      kmh注文の行(c, [["前の日の終わり", 前値 ? kmh値(Math.round(前値 * 10) / 10) + "円" : ""], ["始まりの値段", 末 && 末.始 > 0 ? kmh値(末.始) + "円" : ""], ["25日平均から", x.平均 != null ? kmh率(x.差) : "平均はまだ（" + x.日数 + "日ぶん）"]]);
      var 目標 = kmh目標(m.種);
      kmh疑(kmh要素("p", "", c, "売りの線: " + kmh値(x.今 > 0 ? x.今 * (1 + 目標 / 100) : null) + (x.今 > 0 ? "円（+" + 目標 + "%）" : "（値がまだない）")), "札:売り");
      var 買い = kmh文(c, "", [["用語", "単元株"], "（" + 単元 + "株）で " + kmh円(額100) + " — " + (額100 == null ? "値がまだない" : 単元で ? "✅ 余力で買える" : "✖ 余力では買えない")]);
      if (!単元で) 買い.classList.add("kmh-下げ");
      kmh疑(買い, "札:単元");
      var S = kmh文(c, "", [["用語", "S株"], "なら 1株 " + kmh円(x.今) + " — " + (!(x.今 > 0) ? "値がまだない" : S株で >= 1 ? "🪙 " + S株で + "株まで買える" : "✖ 1株も買えない")]);
      S.setAttribute("data-kmh", "S株で");
      kmh疑(S, "札:S株");
      kmhリンク(c, m);
      return c;
    }
    // ---------------- 🤖 AI のまとまり
    /** ニューヨークの時計が世界時から何時間おくれか（夏時間 4・冬 5）。3月の第2日曜〜11月の第1日曜が夏 */
    function kmh米の差(日) {
      var 年 = 日.slice(0, 4);
      function 日曜(月, n) {
        var d = new Date(年 + "-" + 月 + "-01T00:00:00Z"),
          一 = ((7 - d.getUTCDay()) % 7) + 1;
        return 年 + "-" + 月 + "-" + ("0" + (一 + 7 * (n - 1))).slice(-2);
      }
      return 日 >= 日曜("03", 2) && 日 < 日曜("11", 1) ? 4 : 5;
    }
    /** その日（ニューヨークの日付）の取引の始めと終わり（ms）。休みなら null */
    function kmh米の時間(日) {
      var 零 = Date.parse(日 + "T00:00:00Z"),
        曜 = new Date(零).getUTCDay();
      if (!曜 || 曜 === 6 || 米の休み.indexOf(日) >= 0) return null;
      var 差 = kmh米の差(日) * 36e5;
      return { 始: 零 + 差 + 9.5 * 36e5, 終: 零 + 差 + (米の早じまい.indexOf(日) >= 0 ? 13 : 16) * 36e5 };
    }
    function kmh米の様子(今) {
      for (var i = -1; i < 9; i++) {
        var 日 = new Date(今 + i * 864e5).toISOString().slice(0, 10),
          t = kmh米の時間(日);
        if (!t || t.終 <= 今) continue;
        return t.始 <= 今 ? "アメリカの株は、いま取引の時間中（日本の " + kmh時の字(t.終) + " まで）。" : "アメリカの株は、いま閉まっている。次は日本の " + kmh時の字(t.始) + " から、翌朝の " + kmh時の字(t.終).replace(/^\S+ /, "") + " まで。";
      }
      return "";
    }
    /** アメリカの会社の値（ドル）と 練習の帳。門の /_kabu {米}。値段の道がまだ無い間は 準備中 と出す。軽く = 買った物が無ければ 値段は聞かない */
    function kmh外を読む(軽く) {
      if (米.状 === "取っている" || !道具.サーバー.知らせ || (外.取った && Date.now() - 外.取った < 20 * 60e3) || (軽く && 米.取った && Date.now() - 米.取った < 20 * 60e3)) return;
      米.状 = "取っている";
      道具.サーバー.知らせ({ 米: "様子", 軽く: !!軽く }).then(function (r) { if (!r || !r.帳) throw new Error((r && r.わけ) || "返事が空"); 米.状 = "来た"; if (!軽く) 外.取った = Date.now(); kmh米を受ける(r); }).catch(function (e) { 米.状 = "まだ"; if (!軽く) 外.取った = Date.now() - 17 * 60e3; kmh米がだめ(e); });
    }
    function kmh米を見ているか() { return !!場 && ((タブ === "今日" && 業種 === "🤖 AI") || タブ === "口座" || タブ === "注文") && !kmh字を打っている(); }
    /** 帳が読めなかった時: 「無い」とは見せず、前に読めた写しと、わけを出す。3分たったら また聞きに行ける */
    function kmh米がだめ(e) {
      米.だめ = kmhやさしいわけ(e); 米.取った = Date.now() - 17 * 60e3; kmh米の写しを出す();
      if (kmh米を見ているか()) kmh描く();
    }
    /** 端末に覚えた 前の写し（帳・値段・円のめやす）を先に出す */
    function kmh米の写しを出す() {
      if (米.帳) return;
      var v = 道具.しまう.読む("米の写し", null); if (!v || !v.帳 || !v.帳.持ち) return;
      米.帳 = v.帳; 米.余力 = v.余力; 米.回 = v.回; 米.窓 = v.窓 || []; 米.写し = v.時; if (v.日の控え) 米.日の控え = v.日の控え;
      if (!為替 && v.為替) 為替 = v.為替;
      if (Array.isArray(v.会社) && !足した会社.length) kmh足した会社を映す(v.会社);
      if (外.状 !== "来た" && v.日々 && Object.keys(v.日々).length) 外 = { 状: "来た", 日々: v.日々, 今: null, 取った: 0 };
    }
    /** 帳が今のものでない時の一言。出したら true */
    function kmh米の断り(親) {
      if (!米.だめ && !(米.帳 && 米.写し)) return false;
      if (!米.だめ) kmh要素("p", "kmh-注", 親, "🕘 アメリカの株は、" + kmh時の字(米.写し) + " に読めた分。いま新しい分を読んでいる…").setAttribute("data-kmh", "米の写し");
      else {
        var c = kmh要素("div", "本館部品-紙のカード kmh-札", 親); c.setAttribute("data-kmh", "米が読めない");
        kmh要素("b", "", c, "アメリカの株の記録は、今は読めない"); kmh要素("p", "", c, "買った分と注文は消えていないよ。" + (米.帳 ? "下は " + kmh時の字(米.写し || 米.読めた || Date.now()) + " に読めた分。" : "読めるようになったら、ここに出る。")); kmh要素("p", "kmh-小", c, "わけ: " + 米.だめ);
        kmhボタン("🔁 もう一度", kmh要素("div", "kmh-操作", c), function () { 米.取った = 0; 外.取った = 0; kmh外を読む(true); kmh描く(); }, "米をもう一度").disabled = 米.状 === "取っている";
      }
      return true;
    }
    function kmh米を受ける(r) {
      if (!r || !r.帳) return;
      var 変 = (r.帳.持ち.length || r.帳.注文.length) && (!米.帳 || 米.帳.版 !== r.帳.版);
      米.帳 = r.帳; 米.余力 = r.余力; 米.回 = r.回; 米.窓 = r.窓 || []; if (r.日の控え) 米.日の控え = r.日の控え; 米.取った = 米.読めた = Date.now(); 米.写し = 0; 米.だめ = "";
      if (r.為替 && r.為替.率 > 0) 為替 = { 率: r.為替.率, 日: r.為替.日 };
      if (Array.isArray(r.会社)) kmh足した会社を映す(r.会社);
      if (r.日々 && Object.keys(r.日々).length) 外 = { 状: "来た", 日々: r.日々, 今: r.今 || null, 取った: Date.now() };
      道具.しまう.書く("米の写し", { 時: Date.now(), 帳: 米.帳, 余力: 米.余力, 回: 米.回, 窓: 米.窓, 日の控え: 米.日の控え, 為替: 為替, 日々: 外.日々, 会社: 足した会社 });
      if (kmh米を見ているか() || (変 && 場 && タブ === "今日" && !kmh字を打っている())) kmh描く();
    }
    function kmh米を呼ぶ(d, 済んだら) {
      if (米.忙) return;
      米.忙 = true; 米.文 = ""; kmh描く();
      道具.サーバー.知らせ(d).then(
        function (r) {
          米.忙 = false;
          var だめ = !r || !r.帳 ? (r && (r.できない || r.わけ)) || "返事が読めなかった。📋 注文照会 で確かめてね" : r.できない;
          if (だめ) 米.文 = だめ; else 済んだら(r);
          kmh米を受ける(r); if (場) kmh描く();
        },
        function (e) { 米.忙 = false; 米.取った = 0; 外.取った = 0; 米.文 = kmhやさしいわけ(e) + "。決まったか分からないので、📋 注文照会 で確かめてね"; if (場) kmh描く(); },
      );
    }
    function kmh米の名(コード) { var x = AIの会社.filter(function (y) { return y.コード === コード; })[0]; return x ? x.名 : コード; }
    /** 注文がいつ・いくらで決まるか */
    function kmh米のいつ() {
      var 回 = 米.回; if (!回) return "";
      return Date.now() >= 回.始 + 20 * 60e3 ? "いま取引の時間中。上の値段ですぐ決まる" : "日本の " + kmh時の字(回.始) + " の始まりの値段で決まる（寝ていても大丈夫）";
    }
    /** いま アメリカの株の注文を受け付けないわけ（門と同じ決まり。無ければ空） */
    function kmh米の止まり() {
      var 今 = Date.now(), w = 米.窓.filter(function (x) { return 今 >= x.始 && 今 < x.終; })[0], 回 = 米.回;
      if (w) return "いまは受け付けない時間（" + kmh時の字(w.終) + " ごろまで。SBI証券と同じ決まり）";
      if (回 && 今 >= 回.始 && 今 < 回.始 + 20 * 60e3) return "始まってすぐは値段が遅れて届くので、" + kmh時の字(回.始 + 20 * 60e3) + " から注文できるよ";
      return "";
    }
    function kmh米注文へ(取引, コード, 持) {
      米注 = { 取引: 取引, コード: コード, 持ちid: 持 ? 持.id : "", 株: 持 ? Math.max(1, 持.株 - (持.売り中 || 0)) : 1, 口座: 持 ? 持.口座 : 米注.口座 };
      注.段 = "入力"; 注.市場 = "米"; 完了 = null; 米.文 = ""; kmhタブを選ぶ("注文");
    }
    /** 会社の画面の下に並べる 現物買・現物売 */
    function kmh米のボタン(c, コード, 値) {
      var 操 = kmh要素("div", "kmh-操作", c), 持 = 米.帳.持ち.filter(function (p) { return p.コード === コード && p.株 - (p.売り中 || 0) > 0; })[0];
      kmhボタン("🛒 現物買（練習）", 操, function () { kmh米注文へ("買", コード, null); }, "米の買:" + コード).disabled = !(値 > 0) || !為替;
      if (持) kmhボタン("💴 現物売（練習）", 操, function () { kmh米注文へ("売", コード, 持); }, "米の売:" + コード).disabled = !(値 > 0) || !為替;
      if (!為替) kmh要素("p", "kmh-小", c, "円のめやすが届いたら、注文できるようになるよ。");
    }
    function kmh米の見立て() {
      var 売 = 米注.取引 === "売", 持 = 売 ? ((米.帳 || {}).持ち || []).filter(function (p) { return p.id === 米注.持ちid; })[0] : null, コード = 持 ? 持.コード : 米注.コード, 列 = kmh外の列(コード), 末 = 列[列.length - 1] || null;
      var 株 = Math.max(0, Math.round(Number(米注.株)) || 0), 率 = 為替 ? 為替.率 : 0, ドル = 末 ? 末.値 * 株 : 0, 口座 = 持 ? 持.口座 : 米注.口座, 額 = Math.round(ドル * 率), 手 = 口座 === "NISA" ? 0 : Math.round(Math.min(ドル * 0.00495, 22) * 率);
      var すぐ = !!米.回 && Date.now() >= 米.回.始 + 20 * 60e3, 要 = 売 ? 0 : (すぐ ? 額 : Math.ceil(額 * 1.05)) + 手, 問 = 米.だめ ? "今は記録が読めないので、注文はあとでね（" + 米.だめ + "）" : !米.帳 || 米.写し ? "まだ練習の帳が届いていない" : !末 || !率 ? "まだ値段が届いていない" : kmh米の止まり();
      if (!問 && !(株 >= 1)) 問 = "株数を入れてね";
      if (!問 && 売 && !持) 問 = "売る株を選んでね";
      if (!問 && 持 && 株 > 持.株 - (持.売り中 || 0)) 問 = "売れるのは " + (持.株 - (持.売り中 || 0)) + "株まで";
      if (!問 && !売 && 要 > 米.余力) 問 = "使えるお金が " + kmh円(要 - 米.余力) + " 足りない" + (すぐ ? "" : "（値動きにそなえて5%多めに取っておくため）");
      return { 売: 売, 持: 持, コード: コード, 末: 末, 株: 株, ドル: ドル, 口座: 口座, 額: 額, 手: 手, 要: 要, すぐ: すぐ, 問題: 問 };
    }
    /** 数を直して、そのまま選びを押した時: ここで描き直すと、開いた一覧が消える。選び終わるか、選びを離れるまで待つ */
    function kmh選びのあとで(f) {
      setTimeout(function () {
        var a = 場 && 場.getRootNode().activeElement;
        if (!a || a.tagName !== "SELECT" || !場.contains(a)) return f();
        var 済 = false, 渡す = function () { if (済) return; 済 = true; a.removeEventListener("change", 渡す, true); a.removeEventListener("blur", 渡す); f(); };
        a.addEventListener("change", 渡す, true); a.addEventListener("blur", 渡す);
      }, 0);
    }
    /** − 数 ＋。数は字か、打ちこめる箱（入 = 変えた時に呼ぶ） */
    function kmh刻み(親, o) {
      var r = kmh要素("div", "kmh-刻み" + (o.広い ? " kmh-広い" : ""), 親);
      kmhボタン(o.減字 || "−", r, o.減, o.印 + "を減らす").disabled = !!o.減だめ;
      if (o.入) {
        var 入 = kmh要素("input", "kmh-入れ", r); 入.type = "number"; 入.min = "1"; 入.step = "1"; 入.inputMode = "numeric"; 入.value = String(o.数 || ""); 入.setAttribute("data-kmh", o.数の印); 入.setAttribute("aria-label", o.数の印);
        入.onchange = function () { kmh選びのあとで(function () { o.入(Math.max(0, Math.round(Number(入.value)) || 0)); }); };
      } else kmh要素("span", "kmh-数", r, o.数).setAttribute("data-kmh", o.数の印);
      if (o.単位) kmh要素("span", "", r, o.単位);
      kmhボタン(o.増字 || "＋", r, o.増, o.印 + "を増やす").disabled = !!o.増だめ;
      return r;
    }
    function kmh市場の切りかえ(親) {
      if (!米.帳) { if (米.だめ) kmh米の断り(親); return; }
      var 切 = kmh要素("div", "kmh-絞り", 親);
      kmh選ぶボタン(切, "日本の株", 注.市場 !== "米", function () { 注.市場 = "日"; 注.段 = "入力"; 二度押し = ""; kmh描く(); }, "市場:日");
      kmh選ぶボタン(切, "アメリカの株", 注.市場 === "米", function () { 注.市場 = "米"; 注.段 = "入力"; 米.文 = ""; kmh描く(); }, "市場:米");
    }
    function kmh米入力() {
      kmh外を読む();
      var 見 = kmh米の見立て(), 持ち = ((米.帳 || {}).持ち || []);
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場, "🛒 アメリカの株の注文（練習）・使えるお金 " + kmh円(米.余力)); 帯.setAttribute("data-kmh", "米の帯");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場); c.setAttribute("data-kmh", "米の注文");
      var 項 = kmh項(c, "銘柄"), 選 = kmh要素("select", "kmh-選び", 項); 選.setAttribute("aria-label", "銘柄"); 選.setAttribute("data-kmh", "米:銘柄");
      if (見.売) 持ち.forEach(function (p) { kmh要素("option", "", 選, p.コード + " " + kmh米の名(p.コード) + "・" + p.株 + "株（" + kmh日の字(p.買った日) + "）").value = p.id; });
      else AIの会社.forEach(function (x) { if (x.国 === "米") kmh要素("option", "", 選, x.コード + " " + x.名).value = x.コード; });
      選.value = 見.売 ? 米注.持ちid : 米注.コード;
      選.onchange = function () { if (見.売) { 米注.持ちid = 選.value; var p = 持ち.filter(function (q) { return q.id === 選.value; })[0]; if (p) 米注.株 = p.株 - (p.売り中 || 0); } else 米注.コード = 選.value; 米.文 = ""; kmh描く(); };
      if (見.末) { var 並 = kmh要素("div", "kmh-並び", 項); kmh要素("b", "", 並, kmhドル(見.末.値)); kmh色(kmh要素("span", "", 並, "前の日から " + kmh率(見.末.率)), 見.末.率); kmh要素("span", "kmh-小", 並, 見.末.時 ? 見.末.時 + " ごろ（20分ほど遅れる）" : kmh日の字(見.末.日) + " の終わり"); }
      var 取 = kmh要素("div", "kmh-操作", kmh項(c, "取引"));
      kmh選ぶボタン(取, "現物買", !見.売, function () { 米注.取引 = "買"; 米注.コード = 見.コード; 米注.株 = 1; kmh描く(); }, "米:取引:買");
      kmh選ぶボタン(取, "現物売", 見.売, function () { var p = 持ち.filter(function (q) { return q.コード === 米注.コード; })[0] || 持ち[0]; 米注.取引 = "売"; 米注.持ちid = p.id; 米注.株 = p.株 - (p.売り中 || 0); kmh描く(); }, "米:取引:売", !持ち.length);
      var 預 = kmh要素("div", "kmh-操作", kmh項(c, "預り区分"));
      ["特定", "NISA"].forEach(function (k) { kmh選ぶボタン(預, k, 見.口座 === k, function () { 米注.口座 = k; kmh描く(); }, "米:口座:" + k, 見.売); });
      var 数 = kmh項(c, "数量"), 変 = function (n) { return function () { 米注.株 = Math.max(1, Math.min(10000, 見.株 + n)); 米.文 = ""; kmh描く(); }; };
      kmh刻み(数, { 印: "米:株", 数の印: "米:株", 数: 見.株, 入: function (n) { 米注.株 = Math.min(10000, n); kmh描く(); }, 単位: "株", 減: 変(-1), 増: 変(1), 減だめ: 見.株 <= 1 });
      kmh選ぶボタン(kmh要素("div", "kmh-操作", kmh項(c, "価格")), "成行", true, function () {}, "米:価格");
      kmh選ぶボタン(kmh要素("div", "kmh-操作", kmh項(c, "期間")), "当日中", true, function () {}, "米:期間");
      kmh要素("p", "kmh-矢", c, (見.売 ? "だいたい受け取るお金 " : "だいたい払うお金 ") + kmh円(見.売 ? 見.額 - 見.手 : 見.額 + 見.手) + "（" + kmhドル(見.ドル) + "）").setAttribute("data-kmh", "米:概算");
      kmh要素("p", "kmh-小", c, "手数料 " + kmh円(見.手) + (見.口座 === "NISA" ? "（NISA は0円）" : "（0.495%）"));
      kmh要素("p", "kmh-小", c, kmh米のいつ()).setAttribute("data-kmh", "米:いつ");
      if (見.問題 || 米.文) kmh要素("p", "kmh-だめ", c, 見.問題 || 米.文).setAttribute("data-kmh", "米:問題");
      kmhボタン("注文確認へ ›", kmh要素("div", "kmh-操作", c), function () { 注.段 = "確認"; 米.文 = ""; kmh描く(); }, "米:確認へ").disabled = !!見.問題 || 米.忙;
    }
    /** 注文の中身を 左に名前・右に中身 で並べる */
    function kmh注文の行(親, 行々) {
      var d = kmh要素("dl", "kmh-注文の行", 親); d.style.margin = "0";
      行々.forEach(function (r) { if (r[1]) { kmh要素("dt", "", d, r[0]); kmh要素("dd", "", d, r[1]); } });
      return d;
    }
    function kmh米確認() {
      var 見 = kmh米の見立て(); if (見.問題 && !米.忙) { 注.段 = "入力"; return kmh米入力(); }
      kmh要素("div", "本館部品-紙の帯", 場, "🔎 注文確認（練習）— まだ出していない").setAttribute("data-kmh", "米の確認");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      kmh注文の行(c, [["銘柄", kmh米の名(見.コード) + "（" + 見.コード + "）"], ["取引", 見.売 ? "現物売" : "現物買"], ["預り区分", 見.口座], ["数量", 見.株 + "株"], ["価格", "成行"], ["期間", "当日中"], ["決まる時", kmh米のいつ()], [見.売 ? "だいたい受け取るお金" : "だいたい払うお金", kmh円(見.売 ? 見.額 - 見.手 : 見.額 + 見.手) + "（手数料 " + kmh円(見.手) + "）"], ["取っておくお金", 見.売 || 見.すぐ ? "" : kmh円(見.要) + "（5%多め。決まったら残りは戻る）"], ["取り消し", 見.すぐ ? "すぐ決まるので、できない" : "日本の " + kmh時の字(米.回.始 - 5 * 60e3) + " までできる"]]).setAttribute("data-kmh", "米の確認の表");
      if (米.文) kmh要素("p", "kmh-だめ", c, 米.文).setAttribute("data-kmh", "米:問題");
      var 操 = kmh要素("div", "kmh-操作", 場);
      kmhボタン("‹ 直す", 操, function () { 注.段 = "入力"; kmh描く(); }, "米:戻る").disabled = 米.忙;
      kmhボタン(米.忙 ? "出しているよ…" : "注文発注（練習）", 操, function () {
        var 前 = ((米.帳 || {}).注文 || []).map(function (o) { return o.id; });
        kmh米を呼ぶ({ 米: "注文", 取引: 見.売 ? "売" : "買", コード: 見.コード, 株: 見.株, 口座: 見.口座, 持ちid: 見.持 ? 見.持.id : "" }, function (r) {
          var 新 = r.帳.注文.filter(function (o) { return 前.indexOf(o.id) < 0; })[0]; 完了 = { 米: true, 注文: 新 || null, 名: kmh米の名(見.コード), 株: 見.株, 売: 見.売 }; 注.段 = "完了";
        });
      }, "米:発注").disabled = 米.忙;
    }
    function kmh米完了() {
      var o = 完了; kmh要素("div", "本館部品-紙の帯", 場, "✅ 注文を受け付けたよ（練習）").setAttribute("data-kmh", "米の完了");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場); kmh要素("b", "", c, o.名 + " " + o.株 + "株・" + (o.売 ? "現物売" : "現物買"));
      kmh要素("p", "", c, o.注文 ? kmh米の決まる時(o.注文) : o.売 ? "もう売れたよ。記録に残したよ" : "もう買えたよ。👛 買った株 に入ったよ").setAttribute("data-kmh", "米の完了の文");
      if (o.注文) kmh要素("p", "kmh-小", c, "取り消しは 日本の " + kmh時の字(kmh米の期限(o.注文)) + " まで、📋 注文照会 でできる");
      var 操 = kmh要素("div", "kmh-操作", 場);
      kmhボタン("📋 注文照会へ", 操, function () { 注.段 = "照会"; 完了 = null; kmh描く(); }, "米:照会へ");
      kmhボタン("👛 買った株へ", 操, function () { 注.段 = "入力"; 完了 = null; kmhタブを選ぶ("口座"); }, "米:買った株へ");
    }
    function kmh米の期限(o) { var t = kmh米の時間(o.予定日); return t ? t.始 - 5 * 60e3 : 0; }
    function kmh米の決まる時(o) {
      var t = kmh米の時間(o.予定日); if (!t) return "";
      return Date.now() >= t.始 + 25 * 60e3 ? "始まりの時間は過ぎた。値段が届いたら決まる" : "日本の " + kmh時の字(t.始) + " の始まりの値段で決まる";
    }
    // ---------- 📋 注文照会（日本とアメリカをまとめて）。取り消せる時間は SBI証券の公式の説明に合わせる（12-23 に見た）:
    //   S株 … 注文受付時間のうち（その値段の締め切り 7:00・10:30・14:00 まで）。訂正はできない
    //   単元株 … 決まる前まで。6:30〜8:00 と 11:30〜12:05 は「取消中」になり、開いた時に反映。15:30〜16:00 は受け付けない
    function kmh日本の取消(o) {
      var 今 = kmh時刻(), 締 = { 寄付: 420, 後場: 630, 引け: 840 }[o.予定] || 0, 決 = { 寄付: 540, 後場: 750, 引け: 930 }[o.予定] || 0, 字 = function (分) { return Math.floor(分 / 60) + ":" + ("0" + (分 % 60)).slice(-2); }, 日 = kmh日の字(o.予定日);
      if (o.種類 === "S株") return 今.日 < o.予定日 || (今.日 === o.予定日 && 今.分 < 締) ? { できる: true, まで: 日 + " " + 字(締) } : { わけ: "締め切りの " + 字(締) + " を過ぎたので、もう取り消せない" };
      if (今.日 > o.予定日 || (今.日 === o.予定日 && 今.分 >= 決)) return { わけ: "決まる時間を過ぎたので、もう取り消せない" };
      if (kmh営業日か(今.日)) {
        if (今.分 >= 930 && 今.分 < 960) return { わけ: "15:30〜16:00 ごろは、取り消しを受け付けない時間" };
        if (今.分 >= 390 && 今.分 < 480) return { できる: true, 中: "8:00", まで: 日 + " " + 字(決) };
        if (今.分 >= 690 && 今.分 < 725) return { できる: true, 中: "12:05", まで: 日 + " " + 字(決) };
      }
      return { できる: true, まで: 日 + " " + 字(決) };
    }
    function kmh米の取消できるか(o) {
      if (米.だめ || 米.写し) return { わけ: "今は記録が読めないので、取り消しもあとで" };
      var 今 = Date.now(), 期 = kmh米の期限(o), w = 米.窓.filter(function (x) { return 今 >= x.始 && 今 < x.終; })[0];
      if (今 >= 期) return { わけ: "始まる5分前（" + kmh時の字(期) + "）を過ぎたので、もう取り消せない" };
      if (w) return { わけ: "いまは受け付けない時間。" + kmh時の字(w.終) + " ごろから取り消せる" };
      return { できる: true, まで: "日本の " + kmh時の字(期) };
    }
    function kmh注文の札(q) {
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場); c.setAttribute("data-kmh", q.印);
      var 頭 = kmh要素("div", "kmh-札の頭", c), 状 = kmh要素("span", "kmh-状", 頭, q.状の字 || q.状); 状.setAttribute("data-状", q.状); kmh要素("span", "", 頭, q.名); kmh要素("span", "kmh-小", 頭, q.コード + (q.米 ? "・アメリカ" : ""));
      kmh注文の行(c, q.行);
      if (q.文) kmh要素("p", "kmh-小", c, q.文);
      if (!q.取消) return;
      var 可 = q.取消;
      if (!可.できる) return void kmh要素("p", "kmh-小", c, 可.わけ).setAttribute("data-kmh", "取り消せないわけ");
      kmh要素("p", "kmh-小", c, "取り消せるのは " + 可.まで + " まで" + (可.中 ? "。いま押すと「取消中」になって、" + 可.中 + " に取り消される" : "")).setAttribute("data-kmh", "取り消しの期限");
      var 鍵 = "取消:" + q.鍵;
      kmhボタン(二度押し === 鍵 ? "⚠ 本当に取り消す（もう一度）" : "✖ 注文取消", kmh要素("div", "kmh-操作", c), function () { if (二度押し !== 鍵) { 二度押し = 鍵; return void kmh描く(); } 二度押し = ""; q.取り消す(可); }, q.米 ? "米の取消" : "取消").disabled = 忙しい || 米.忙;
    }
    function kmh照会() {
      kmh外を読む(true);
      var 帳 = kmh帳(), 米帳 = 米.帳 || { 注文: [], 約定: [], 済み: [], 取り消し: [] }, 控 = {}, 中 = [], 済 = [];
      (米.日の控え || []).forEach(function (o) { 控[o.番号] = o; });
      (帳.注文 || []).forEach(function (o) {
        var k = 控[o.番号], 待 = k && k.状 === "取消中"; if (k && k.状 === "取消") return; // 時計が取り消した物が、前の控えの帳にまだ残っている時
        中.push({ 印: "注文:" + o.番号, 鍵: o.番号, 状: 待 ? "取消中" : "注文中", 状の字: 待 ? "取消中" : kmh時が過ぎた(o) ? "約定待ち" : "注文中", 名: o.名, コード: o.コード, 行: [["取引", o.取引 === "買" ? "現物買" : "現物売"], ["数量", o.株 + "株（" + o.種類 + "）"], ["価格", "成行"], ["期間", "当日中"], ["預り区分", o.口座], ["決まる時", kmh時が過ぎた(o) ? kmh時の見込み(o) + "。値段が届いたら決まる" : kmh時の見込み(o)], ["取ってあるお金", o.拘束 ? kmh円(o.拘束) : ""], ["出した時", String(o.出した || "").slice(5).replace("-", "/")]],
          文: k && k.状 === "取り消せなかった" ? "取り消しは間に合わなかった" + (k.わけ ? "（" + k.わけ + "）" : "") : 待 ? kmh時の字(k.いつ) + " に取り消される。取ってあるお金は、その時に戻る" : "", 取消: 待 ? null : kmh日本の取消(o),
          取り消す: function (可) {
            if (可.中) return kmh日を呼ぶ({ 日: "取消中", 注文: o }, 可.中 + " に取り消すよ");
            kmh呼ぶ("取消", { 番号: o.番号 }, "注文を取り消したよ。取ってあったお金は戻ったよ", function () { if (道具.サーバー.知らせ) 道具.サーバー.知らせ({ 日: "控える", 注文: o }).then(function (r) { if (r && r.日の控え) { 米.日の控え = r.日の控え; if (場 && タブ === "注文") kmh描く(); } }).catch(function () {}); });
          } });
      });
      米帳.注文.forEach(function (o) {
        中.push({ 米: true, 印: "米の注文中", 鍵: o.id, 状: "注文中", 状の字: Date.now() >= (kmh米の時間(o.予定日) || {}).始 ? "約定待ち" : "注文中", 名: kmh米の名(o.コード), コード: o.コード, 行: [["取引", o.取引 === "買" ? "現物買" : "現物売"], ["数量", o.株 + "株"], ["価格", "成行"], ["期間", "当日中"], ["預り区分", o.口座], ["決まる時", kmh米の決まる時(o)], ["取ってあるお金", o.拘束 ? kmh円(o.拘束) : ""]], 取消: kmh米の取消できるか(o),
          取り消す: function () { kmh米を呼ぶ({ 米: "取消", id: o.id }, function () { 道具.知らせ.出す("注文を取り消したよ。取ってあったお金は戻ったよ"); }); } });
      });
      (帳.約定 || []).forEach(function (q, i) { 済.push({ 日: q.日, 順: i, 印: "済んだ注文", 状: "約定", 状の字: q.取引 === "買" ? "約定・買えた" : "約定・売れた", 名: q.名, コード: q.コード || "", 行: [["約定日", kmh日の字(q.日)], ["数量", q.株 + "株"], ["約定単価", kmh値(q.値) + "円"], ["約定代金", kmh円(q.額)]], 文: q.注 ? "※ " + q.注 : "" }); });
      (米.日の控え || []).forEach(function (o, i) { if (o.状 === "取消") 済.push({ 日: new Date(o.時 + 9 * 36e5).toISOString().slice(0, 10), 順: 1e3 + i, 印: "済んだ注文", 状: "取消完了", 名: o.名, コード: o.コード, 行: [["取引", o.取引 === "買" ? "現物買" : "現物売"], ["数量", o.株 + "株"], ["取り消した時", kmh時の字(o.時)]] }); });
      米帳.約定.forEach(function (q, i) { 済.push({ 米: true, 日: q.日, 順: 2e3 + i, 印: "済んだ注文", 状: "約定", 状の字: "約定・買えた", 名: kmh米の名(q.コード), コード: q.コード, 行: [["約定日", kmh日の字(q.日)], ["数量", q.株 + "株"], ["約定単価", kmhドル(q.値)], ["約定代金", kmh円(q.額 + q.手数)]], 文: q.注 ? "※ " + q.注 : "" }); });
      米帳.済み.forEach(function (q, i) { 済.push({ 米: true, 日: q.売った日, 順: 3e3 + i, 印: "済んだ注文", 状: "約定", 状の字: "約定・売れた", 名: kmh米の名(q.コード), コード: q.コード, 行: [["約定日", kmh日の字(q.売った日)], ["数量", q.株 + "株"], ["約定単価", kmhドル(q.売値)], ["約定代金", kmh円(q.額)]], 文: q.注 ? "※ " + q.注 : "" }); });
      米帳.取り消し.forEach(function (o, i) { var 自 = o.状 === "取消"; 済.push({ 米: true, 日: o.時 ? new Date(o.時 + 9 * 36e5).toISOString().slice(0, 10) : o.日, 順: 4e3 + i, 印: "済んだ注文", 状: 自 ? "取消完了" : "失効", 状の字: 自 ? "取消完了" : "失効・買えなかった", 名: kmh米の名(o.コード), コード: o.コード, 行: [["数量", o.株 + "株"], [自 ? "取り消した時" : "", 自 && o.時 ? kmh時の字(o.時) : ""]], 文: o.わけ || "" }); });
      kmh要素("div", "本館部品-紙の帯", 場, "📋 注文照会・注文中 " + 中.length + "件").setAttribute("data-kmh", "照会の帯");
      kmh米の断り(場);
      if (米.文) kmh要素("p", "kmh-だめ", 場, 米.文).setAttribute("data-kmh", "米:問題");
      if (!中.length) kmh要素("p", "kmh-注", 場, "いま待っている注文はない");
      中.forEach(kmh注文の札);
      if (中.some(function (q) { return q.状の字 === "約定待ち" && !q.米; })) kmhボタン("🔁 値段を見に行く", kmh要素("div", "kmh-操作", 場), function () { kmh読む(true); }, "値段を見に行く").disabled = 忙しい;
      kmh要素("p", "kmh-見出し2", 場, "終わった注文（新しい順）");
      if (!済.length) kmh要素("p", "kmh-注", 場, "まだない。買えた・売れた・取り消した注文が、ここに残る");
      済.sort(function (a, b) { return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : b.順 - a.順; });
      var 全 = !!開いた段.照会全部; 済.slice(0, 全 ? 60 : 5).forEach(kmh注文の札);
      if (済.length > 5) kmhボタン(全 ? "新しい5件だけにする" : "もっと見る（" + 済.length + "件）", kmh要素("div", "kmh-操作", 場), function () { 開いた段.照会全部 = !全; kmh描く(); }, "照会の全部");
    }
    /** 日本の株の「取消中」を門にあずける */
    function kmh日を呼ぶ(d, 文) {
      米.忙 = true; kmh描く();
      道具.サーバー.知らせ(d).then(function (r) { 米.忙 = false; if (r && r.日の控え) { 米.日の控え = r.日の控え; 米.文 = ""; 道具.知らせ.出す(文); } else 米.文 = (r && r.わけ) || "取り消せなかった"; if (場) kmh描く(); }, function (e) { 米.忙 = false; 米.文 = "まだ取り消していない（" + kmhやさしいわけ(e) + "）"; if (場) kmh描く(); });
    }
    function kmh米の評価(p) {
      var 列 = kmh外の列(p.コード), 末 = 列[列.length - 1] || null, 率 = 為替 ? 為替.率 : null, 元 = p.買値 * p.株 * p.率 + (p.手数 || 0), 今額 = 末 && 率 ? 末.値 * p.株 * 率 : null;
      return { p: p, 列: 列, 末: 末, 元: 元, 今額: 今額, 損: 今額 == null ? null : 今額 - 元, 株分: 今額 == null ? null : (末.値 - p.買値) * p.株 * p.率, 円分: 今額 == null ? null : 末.値 * p.株 * (率 - p.率) };
    }
    /** 👛 買った株 の中の アメリカの株。買ったことが無ければ 何も出さない */
    function kmh米の株() {
      kmh外を読む(true);
      kmh米の断り(場);
      var 帳 = 米.帳; if (!帳 || !(帳.持ち.length || 帳.注文.length || 帳.済み.length || 帳.取り消し.length)) return;
      kmh要素("p", "kmh-見出し", 場, "アメリカの株（日本の株とは別の練習のお金）").setAttribute("data-kmh", "米の頭");
      var 評 = 帳.持ち.map(kmh米の評価), 元 = 0, 今 = 0, 株分 = 0, 円分 = 0, 抜 = 0;
      評.forEach(function (x) { 元 += x.元; 今 += x.今額 == null ? x.元 : x.今額; 株分 += x.株分 || 0; 円分 += x.円分 || 0; if (x.今額 == null) 抜++; });
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場); c.setAttribute("data-kmh", "米のまとめ");
      if (評.length) {
        kmh要素("p", "kmh-矢", c, "買った合計 " + kmh円(元) + " → 今 " + kmh円(今));
        kmh色(kmh要素("p", "kmh-大", c, kmh損得の字(今 - 元, 元 > 0 ? (今 / 元 - 1) * 100 : null)), 今 - 元).setAttribute("data-kmh", "米の損得");
        if (!抜) kmh要素("p", "", c, "株の動きで " + kmh印の数(Math.round(株分), kmh円) + "、円の動きで " + kmh印の数(Math.round(円分), kmh円)).setAttribute("data-kmh", "米の内わけ");
        else kmh要素("p", "kmh-小", c, 抜 + "社は値段がまだ届いていない");
        kmh円のめやす(c);
      }
      kmh要素("p", "kmh-小", c, "現金 " + kmh円(帳.手元) + "・使えるお金 " + kmh円(米.余力)).setAttribute("data-kmh", "米の現金");
      if (帳.注文.length) kmhボタン("📋 注文中 " + 帳.注文.length + "件を見る・取り消す", kmh要素("div", "kmh-操作", c), function () { 注.段 = "照会"; 完了 = null; kmhタブを選ぶ("注文"); }, "米の照会へ");
      評.forEach(function (x) {
        var p = x.p, 鍵 = "米持ち:" + p.id, 開 = !!開いた札[鍵], 行 = kmh要素("button", "kmh-株の行", 場);
        行.type = "button"; 行.setAttribute("data-kmh", "米持ち:" + p.コード); 行.setAttribute("aria-expanded", 開 ? "true" : "false");
        kmh要素("b", "", 行, kmh米の名(p.コード) + "　" + p.株 + "株");
        kmh色(kmh要素("span", "kmh-右", 行, x.損 == null ? "値段がまだ" : kmh印の数(Math.round(x.損), kmh円)), x.損);
        kmh要素("span", "kmh-小", 行, "1株 " + kmhドル(p.買値) + "で買った（" + kmh日の字(p.買った日) + "）→ 今 " + (x.末 ? kmhドル(x.末.値) : "—"));
        kmh色(kmh要素("span", "kmh-右 kmh-小", 行, (x.末 ? kmh率((x.末.値 / p.買値 - 1) * 100) : "") + (開 ? " ▾" : " ▸")), x.末 ? x.末.値 - p.買値 : 0);
        行.onclick = function () { 開いた札[鍵] = !開いた札[鍵]; kmh描く(); };
        if (!開) return;
        var d = kmh要素("div", "本館部品-紙のカード kmh-札", 場); d.setAttribute("data-kmh", "米持ちの札:" + p.コード);
        kmh注文の行(d, [["保有株数", p.株 + "株" + (p.売り中 ? "（うち売り注文中 " + p.売り中 + "株）" : "")], ["取得単価", kmhドル(p.買値)], ["現在値", x.末 ? kmhドル(x.末.値) + "（前の日から " + kmh率(x.末.率) + "）" : "—"], ["買った金額", kmh円(x.元)], ["評価額", kmh円(x.今額)], ["評価損益", x.損 == null ? "—" : kmh印の数(Math.round(x.損), kmh円)], ["買った日", kmh日の字(p.買った日) + "・1ドル " + Math.round(p.率 * 100) / 100 + "円"], ["手数料", p.手数 ? kmh円(p.手数) : ""], ["預り区分", p.口座]]);
        kmh線の箱(d, p.コード, x.列, { 名: kmh米の名(p.コード), 値の字: kmhドル, 買: { 日: p.買った日, 値: p.買値 } });
        if (x.末) kmhボタン("💴 現物売（練習）", kmh要素("div", "kmh-操作", d), function () { kmh米注文へ("売", p.コード, p); }, "米の売:" + p.id).disabled = !為替 || p.株 - (p.売り中 || 0) <= 0;
      });
      var 記 = 帳.約定.filter(function (q) { return q.取引 === "買"; }).map(function (q) { return { 日: q.日, 字: "🟢 買った　" + kmh米の名(q.コード), 中: q.株 + "株 × " + kmhドル(q.値) + " ＝ " + kmh円(q.額 + q.手数), 注: q.注 }; })
        .concat(帳.済み.map(function (q) { return { 日: q.売った日, 字: "🔴 売った　" + kmh米の名(q.コード), 中: q.株 + "株 × " + kmhドル(q.売値) + " ＝ " + kmh円(q.額), 損: q.損益, 注: q.注 }; }));
      if (記.length) {
        var d2 = kmh段を作る("📒 アメリカの株の記録", "米の記録", 記.length + "件");
        記.sort(function (a, b) { return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : 0; }).slice(0, 60).forEach(function (q) {
          var r = kmh要素("div", "kmh-記録", d2); r.setAttribute("data-kmh", "米の記録"); kmh要素("span", "", r, kmh日の字(q.日)); var 右 = kmh要素("div", "", r); kmh要素("b", "", 右, q.字); kmh要素("p", "", 右, q.中);
          if (q.損 != null) kmh色(kmh要素("p", "", 右, kmh印の数(Math.round(q.損), kmh円) + (q.損 > 0 ? " の得" : q.損 < 0 ? " の損" : "")), q.損); if (q.注) kmh要素("p", "kmh-小", 右, "※ " + q.注);
        });
      }
      kmh要素("p", "kmh-注", 場, "税金・NISA の枠・為替の手数料は数えていない。円は1日1回のめやすで直している。");
    }
    /** その会社のドルの値の列 [{日（ニューヨークの日付）, 値, 率, 時（日本の時刻の字。その日の途中なら）}] */
    function kmh外の列(コード) {
      return Object.keys(外.日々 || {}).sort().map(function (d) { var v = 外.日々[d][コード]; return v && v.値 > 0 ? { 日: d, 値: v.値, 率: v.率, 始: v.始, 時: v.時 } : null; }).filter(Boolean);
    }
    function kmhドル(n) { return "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function kmh円のめやす(親) {
      var p = kmh要素("p", "kmh-小", 親);
      p.setAttribute("data-kmh", "円のめやす");
      p.textContent = 為替 ? "100ドル ＝ だいたい " + kmh円(為替.率 * 100) + "（1ドル " + (Math.round(為替.率 * 100) / 100) + "円。" + kmh日の字(為替.日) + " のめやす）" : "円のめやすは、まだ届いていない。";
    }
    function kmh為替を読む() {
      if (為替 || kmh為替を読む.中 || !道具.サーバー.知らせ) return;
      kmh為替を読む.中 = true;
      道具.サーバー.知らせ({ 為替: true }).then(
        function (r) {
          kmh為替を読む.中 = false;
          if (!r || !(r.率 > 0)) return;
          為替 = { 率: r.率, 日: r.日 };
          if (!場) return;
          Array.prototype.forEach.call(場.querySelectorAll('[data-kmh="円のめやす"]'), function (p) { var 新 = document.createElement("div"); kmh円のめやす(新); p.textContent = 新.textContent; });
        },
        function () { kmh為替を読む.中 = false; },
      );
    }
    function kmhAI(一) {
      kmh外を読む(); // 円のめやすも この1回でいっしょに届く
      if (米.状 !== "取っている" && 外.取った) kmh為替を読む();
      var 頭 = kmh要素("div", "本館部品-紙のカード kmh-札", 一);
      頭.setAttribute("data-kmh", "AIの頭");
      kmh要素("p", "", 頭, kmh米の様子(Date.now())).setAttribute("data-kmh", "アメリカの時間");
      kmh円のめやす(頭);
      kmh要素("p", "kmh-小", 頭, 外.状 !== "来た" ? "いまは、どんな会社かを見るだけ。値段と練習の売り買いは準備中。" : "値段は20分ほど遅れることがある。" + (米.帳 ? "アメリカの会社を押すと、練習で買えるよ。使えるお金 " + kmh円(米.余力) + "（日本の株とは別の練習のお金）" : ""));
      kmh要素("p", "kmh-見出し", 一, "アメリカ（値段はドル）");
      var 米社 = AIの会社.filter(function (x) { return x.国 === "米"; });
      米社.forEach(function (x) { kmhAIの行(一, x); });
      kmh要素("p", "kmh-見出し", 一, "日本（値段は円）");
      AIの会社.filter(function (x) { return x.国 === "日"; }).forEach(function (x) { kmhAIの行(一, x); });
      kmh要素("p", "kmh-注", 一, "OpenAI（ChatGPT の会社）は、まだ株を売り出していない（2026/12/20 の時点）。並びは良し悪しではなく、AI が仕事のまん中にある会社を選んだだけ。");
    }
    function kmhAIの行(一, x) {
      var m = kmh会社(x.コード),
        様 = m ? kmh株の様子(m) : null,
        鍵 = "AI:" + x.コード,
        開 = !!開いた札[鍵],
        行 = kmh要素("button", "kmh-行", 一);
      行.type = "button";
      行.setAttribute("data-kmh", "行:" + x.コード);
      行.setAttribute("aria-expanded", 開 ? "true" : "false");
      var 名箱 = kmh要素("span", "kmh-行の名", 行, x.名);
      kmh要素("span", "kmh-何屋", 名箱, x.紹介[0]);
      var ド = x.国 === "米" ? kmh外の列(x.コード) : [],
        ド今 = ド[ド.length - 1];
      if (ド今) kmh色(kmh要素("span", "kmh-行の値", 行, kmhドル(ド今.値) + " " + kmh率(ド今.率)), ド今.率);
      else if (様 && 様.今 != null) kmh色(kmh要素("span", "kmh-行の値", 行, kmh値(様.今) + "円 " + kmh率(様.率)), 様.率);
      else kmh要素("span", "kmh-行の値", 行, 開 ? "▾" : "▸");
      行.onclick = function () {
        Object.keys(開いた札).forEach(function (k) { if (k.indexOf("AI:") === 0 && k !== 鍵) 開いた札[k] = false; });
        開いた札[鍵] = !開;
        kmh描く();
      };
      if (!開) return;
      if (様) return void kmh札(一, 様, false);
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 一);
      c.setAttribute("data-kmh", "AIの札:" + x.コード);
      var 頭 = kmh要素("div", "kmh-札の頭", c);
      kmh要素("span", "", 頭, x.名);
      kmh要素("span", "kmh-小", 頭, x.コード + "・" + (x.国 === "米" ? "アメリカ（ナスダック）" : "日本（東証）"));
      if (!ド今) kmh紹介(c, x.コード);
      if (ド今) {
        var ド前 = ド今.率 != null ? ド今.値 / (1 + ド今.率 / 100) : null, ド差 = ド前 ? ド今.値 - ド前 : null;
        var 値頭 = kmh値の頭(c, { 値: kmhドル(ド今.値), 率: ド今.率, 差: ド差 == null ? null : (ド差 > 0 ? "＋" : ド差 < 0 ? "−" : "") + kmhドル(Math.abs(ド差)), 時: ド今.時 ? "日本の " + ド今.時 + " ごろの値段（20分ほど遅れることがある）" : "アメリカの " + kmh日の字(ド今.日, true) + " の終わりの値段" });
        値頭.setAttribute("data-kmh", "ドルの値:" + x.コード); if (為替) kmh要素("span", "", 値頭, "だいたい " + kmh円(ド今.値 * 為替.率));
        if (米.帳) kmh米のボタン(c, x.コード, ド今.値);
        kmh線の箱(c, x.コード, ド, { 名: x.名, 値の字: kmhドル });
        kmh注文の行(c, [["前の日の終わり", ド前 ? kmhドル(ド前) : ""], ["始まりの値段", ド今.始 > 0 ? kmhドル(ド今.始) : ""]]);
        kmh円のめやす(c);
        kmh紹介(c, x.コード);
      } else {
        kmh要素("p", "", c, "値段をここに出すのは、いま準備中。今の値段は、下の「チャート」で見られるよ。").setAttribute("data-kmh", "値段は準備中");
        if (x.国 === "米") kmh円のめやす(c);
      }
      var 列 = kmh要素("div", "kmh-リンク", c),
        e = kmh要素("a", "", 列, "📈 チャート");
      e.href = "https://www.google.com/finance/quote/" + x.コード + (x.国 === "米" ? ":NASDAQ" : ":TYO");
      e.target = "_blank";
      e.rel = "noopener noreferrer";
      e = kmh要素("a", "", 列, "📰 ニュース");
      e.href = "https://news.google.com/search?q=" + encodeURIComponent(x.名.replace(/（.*/, "") + " 株") + "&hl=ja&gl=JP&ceid=JP:ja";
      e.target = "_blank";
      e.rel = "noopener noreferrer";
    }
    function kmh今日() {
      var 見 = kmh見張りの様子(),
        お = kmhお金(),
        単元 = kmh単元();
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場, kmh帯の文(見));
      帯.setAttribute("data-kmh", "天気");
      kmh疑(帯, "今日:天気");
      kmh疑の行(場, "今日:日経", "日経 " + (見.指数 && 見.指数.率 != null ? kmh率(見.指数.率) : "—"));
      var 余p = kmh文(場, "kmh-注", ["", ["用語", "買付余力"], " " + kmh円(お.余力) + "（練習のお金）"]);
      余p.setAttribute("data-kmh", "今日の余力");
      kmh疑(余p, "今日:余力");
      kmh手本の一行(場);
      kmh買った株の一行(場);
      見.雨.forEach(function (x) {
        kmh札(場, x, true);
      });
      kmh疑(kmh要素("p", "kmh-注", 場, "見張りの一覧（" + 見.株.length + "社。押すとカード）"), "今日:一覧");
      var 業の並び = ["全部", "🤖 AI"];
      見.株.forEach(function (x) {
        if (業の並び.indexOf(x.m.業) < 0) 業の並び.push(x.m.業);
      });
      var 絞 = kmh要素("div", "kmh-絞り", 場);
      絞.setAttribute("data-kmh", "絞り");
      業の並び.forEach(function (g) {
        var b = kmhボタン(
          g,
          絞,
          function () {
            業種 = g;
            kmh描く();
          },
          "業種:" + g,
        );
        b.setAttribute("aria-pressed", 業種 === g ? "true" : "false");
        if (業種 === g) b.classList.add("kmh-選んだ");
      });
      var 一 = kmh要素("div", "kmh-一覧", 場),
        前の業 = "",
        見出し済 = false;
      if (業種 === "🤖 AI") kmhAI(一);
      if (業種 === "全部") {
        var 入口 = kmh要素("button", "kmh-行", 一);
        入口.type = "button";
        入口.setAttribute("data-kmh", "AIへ");
        kmh要素("span", "kmh-何屋", kmh要素("span", "kmh-行の名", 入口, "🤖 AI の会社"), "アンソロピックなど、アメリカと日本の" + AIの会社.length + "社");
        kmh要素("span", "kmh-行の値", 入口, "見る ›");
        入口.onclick = function () { 業種 = "🤖 AI"; kmh描く(); };
      }
      見.株
        .filter(function (x) {
          return 業種 === "全部" || x.m.業 === 業種;
        })
        .forEach(function (x) {
          if (x.m.業 !== 前の業) {
            前の業 = x.m.業;
            var h = kmh要素("p", "kmh-見出し", 一, x.m.業);
            if (!見出し済) {
              見出し済 = true;
              kmh疑(h, "一覧:見出し");
            }
          }
          var 行 = kmh要素("button", "kmh-行", 一);
          行.type = "button";
          行.setAttribute("data-kmh", "行:" + x.m.コード);
          行.setAttribute("aria-expanded", 開いた札[x.m.コード] ? "true" : "false");
          var 額100 = x.今 > 0 ? x.今 * 単元 : null;
          var 名箱 = kmh要素("span", "kmh-行の名", 行, (額100 != null && 額100 <= お.余力 ? "✅ " : x.今 > 0 && x.今 * 1.05 <= お.余力 ? "🪙 " : "・ ") + x.m.名);
          if (会社の紹介[x.m.コード]) kmh要素("span", "kmh-何屋", 名箱, 会社の紹介[x.m.コード][0]);
          kmh色(kmh要素("span", "kmh-行の値", 行, kmh値(x.今) + "円 " + kmh率(x.率)), x.率);
          行.onclick = function () {
            開いた札[x.m.コード] = !開いた札[x.m.コード];
            kmh描く();
          };
          if (開いた札[x.m.コード]) kmh札(一, x, false);
        });
      kmh疑の行(場, "今日:タブ", "上の タブ の見かた");
      kmh疑の行(場, "今日:行", "一覧の 行 の見かた");
      kmh疑の行(場, "一覧:ない行", "値が — の行");
      kmh疑の行(場, "一覧:数字", "行の右の数字");
      kmh疑(kmh要素("p", "kmh-注", 場, "✅ は " + 単元 + "株ひと組が余力に収まる株・🪙 は S株（1株から）なら買える株。値は Google Finance（少し遅れることがある）"), "一覧:印");
    }
    function kmh注文へ(m, 理由, 株) {
      注 = { 段: "入力", 市場: "日", 取引: "買", コード: m.コード, 持ちid: "", 株: 株 || 1, 口座: 注.口座 || "特定", 理由: 理由 || "分からない" };
      完了 = null;
      kmhタブを選ぶ("注文");
    }
    function kmh売りへ(p) {
      注 = { 段: "入力", 市場: "日", 取引: "売", コード: p.コード, 持ちid: p.id, 株: p.株 - (p.売り中 || 0), 口座: p.口座 || "特定", 理由: p.理由 || "" };
      完了 = null;
      kmhタブを選ぶ("注文");
    }
    function kmh持ち(id) {
      return (
        (kmh帳().持ち || []).filter(function (p) {
          return p.id === id;
        })[0] || null
      );
    }
    function kmh見立て() {
      var 単元 = kmh単元(),
        株 = Math.round(Number(注.株)) || 0,
        種類 = 株 < 単元 ? "S株" : "単元株",
        お = kmhお金();
      var p = 注.取引 === "売" ? kmh持ち(注.持ちid) : null,
        m = kmh会社(p ? p.コード : 注.コード),
        x = m ? kmh株の様子(m) : null;
      var 予 = kmh予定(種類),
        概算 = x && x.今 != null ? x.今 * 株 : null,
        問題 = "";
      if (!(株 >= 1)) 問題 = "株数を入れてね";
      else if (株 >= 単元 && 株 % 単元 !== 0) 問題 = "株数は 1〜" + (単元 - 1) + "株（S株）か " + 単元 + "株ずつ（単元株）";
      else if (!m || !x || !(x.今 > 0)) 問題 = "まだ値がない";
      else if (注.取引 === "買" && 注.理由 === "会計の不正") 問題 = "⚠ 会計の不正の下げは買わない決まり";
      else if (注.取引 === "買" && (予.時 === "今" ? 概算 : Math.ceil(概算 * 1.05)) > お.余力) 問題 = "買付余力が足りない（" + kmh円(お.余力) + "）";
      else if (種類 === "単元株" && kmh営業日か(kmh時刻().日) && kmh時刻().分 >= 930 && kmh時刻().分 < 945) 問題 = "15:30〜15:45 ごろは、注文を受け付けない時間（SBI証券と同じ決まり）";
      else if (種類 === "S株" && (kmh帳().注文 || []).some(function (o) { return o.種類 === "S株" && o.コード === m.コード && o.口座 === 注.口座 && o.取引 === 注.取引 && o.予定日 === 予.日; })) 問題 = "同じ日・同じ口座の、同じ会社のS株の注文は1つだけ。株数を変えたい時は、📋 注文照会 で取り消してから出し直してね";
      else if (注.取引 === "売" && !p) 問題 = "売る株を選んでね";
      else if (注.取引 === "売" && 株 > p.株 - (p.売り中 || 0)) 問題 = "売れるのは " + (p.株 - (p.売り中 || 0)) + "株まで";
      return { 株, 種類, 予, m, x, p, 概算, 問題, お, 単元 };
    }
    function kmh項(親, 名, 語, 疑) {
      var r = kmh要素("div", "kmh-項", 親),
        n = kmh要素("div", "kmh-項の名", r);
      n.appendChild(document.createTextNode(名 + " "));
      if (語) kmh用語(n, 語);
      if (疑) kmh疑(n, 疑);
      return r;
    }
    function kmh選ぶボタン(親, 文, 選んだ, 押す, 印, 押せない) {
      var b = kmhボタン(文, 親, 押す, 印);
      b.setAttribute("aria-pressed", 選んだ ? "true" : "false");
      if (選んだ) b.classList.add("kmh-選んだ");
      if (押せない) b.disabled = true;
      return b;
    }
    function kmh注文() {
      var 帳 = kmh帳();
      var 切 = kmh要素("div", "kmh-絞り", 場);
      kmh選ぶボタン(
        切,
        "🛒 注文する",
        注.段 !== "照会",
        function () {
          注.段 = 完了 ? "入力" : 注.段 === "照会" ? "入力" : 注.段;
          完了 = null;
          二度押し = "";
          kmh描く();
        },
        "段:入力",
      );
      kmh選ぶボタン(
        切,
        "📋 注文照会（" + ((帳.注文 || []).length + ((米.帳 || {}).注文 || []).length) + "）",
        注.段 === "照会",
        function () {
          注.段 = "照会";
          二度押し = "";
          kmh描く();
        },
        "段:照会",
      );
      kmh疑(切, "注文:照会");
      if (注.段 === "照会") return kmh照会();
      kmh外を読む(true);
      if (注.段 === "入力") kmh市場の切りかえ(場);
      if (注.市場 === "米") return 注.段 === "完了" && 完了 ? kmh米完了() : 注.段 === "確認" ? kmh米確認() : kmh米入力();
      if (注.段 === "完了" && 完了) return kmh完了();
      if (注.段 === "確認") return kmh確認();
      kmh入力();
    }
    function kmh入力() {
      var 見 = kmh見立て(),
        帳 = kmh帳(),
        単元 = 見.単元;
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場);
      帯.setAttribute("data-kmh", "注文の帯");
      kmh文(帯, "", ["🛒 注文の入力（練習）・", ["用語", "買付余力"], " " + kmh円(見.お.余力)]);
      kmh疑(帯, "注文:入力");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "注文の入力");
      var 項2 = kmh項(c, "銘柄", null, "注文:銘柄"),
        選 = kmh要素("select", "kmh-選び", 項2);
      選.setAttribute("data-kmh", "銘柄");
      選.setAttribute("aria-label", "銘柄");
      if (注.取引 === "買") {
        var 組 = {};
        (様子.見張る || []).forEach(function (m) {
          if (m.種 === "指数") return;
          var g = (組[m.業] = 組[m.業] || kmh要素("optgroup", "", 選));
          g.label = m.業;
          var o = kmh要素("option", "", g, m.コード + " " + m.名);
          o.value = m.コード;
        });
        選.value = 注.コード;
        選.onchange = function () {
          注.コード = 選.value;
          kmh描く();
        };
      } else {
        (帳.持ち || []).forEach(function (p) {
          var o = kmh要素(
            "option",
            "",
            選,
            p.コード +
              " " +
              p.名 +
              "・" +
              p.株 +
              "株（" +
              String(p.買った日 || "")
                .slice(5)
                .replace("-", "/") +
              "）",
          );
          o.value = p.id;
        });
        選.value = 注.持ちid;
        選.onchange = function () {
          注.持ちid = 選.value;
          var p = kmh持ち(選.value);
          if (p) 注.株 = p.株 - (p.売り中 || 0);
          kmh描く();
        };
      }
      if (見.x) {
        var 並 = kmh要素("div", "kmh-並び", 項2);
        kmh要素("span", "", 並, "今 " + kmh値(見.x.今) + "円");
        kmh色(kmh要素("span", "", 並, "前の日から " + kmh率(見.x.率)), 見.x.率);
        if (見.x.平均 != null) kmh色(kmh要素("span", "", 並, "25日平均から " + kmh率(見.x.差)), 見.x.差);
      }
      var 操 = kmh要素("div", "kmh-操作", kmh項(c, "取引", null, "注文:取引"));
      kmh選ぶボタン(
        操,
        "現物買",
        注.取引 === "買",
        function () {
          注.取引 = "買";
          kmh描く();
        },
        "取引:買",
      );
      kmh選ぶボタン(
        操,
        "現物売",
        注.取引 === "売",
        function () {
          注.取引 = "売";
          var p =
            kmh持ち(注.持ちid) ||
            (帳.持ち || []).filter(function (q) {
              return q.株 - (q.売り中 || 0) > 0;
            })[0];
          注.持ちid = p ? p.id : "";
          if (p) 注.株 = p.株 - (p.売り中 || 0);
          kmh描く();
        },
        "取引:売",
        !(帳.持ち || []).length,
      );
      var 項3 = kmh項(c, "数量", null, "注文:株数"),
        段 = kmh刻み(項3, {
          印: "株", 数の印: "株数", 数: 見.株, 単位: "株",
          入: function (n) { 注.株 = n; kmh描く(); },
          減: function () { var n = 見.株; 注.株 = n > 単元 ? n - 単元 : n === 単元 ? 単元 - 1 : Math.max(1, n - 1); kmh描く(); },
          増: function () { var n = 見.株; 注.株 = n >= 単元 ? n + 単元 : n === 単元 - 1 ? 単元 : n + 1; kmh描く(); },
        });
      var 早 = kmh要素("div", "kmh-操作", 項3);
      [1, 10, 単元].forEach(function (n) {
        kmhボタン(
          n + "株",
          早,
          function () {
            注.株 = n;
            kmh描く();
          },
          "株:" + n,
        );
      });
      kmh文(項3, "kmh-小", [見.種類 === "S株" ? "→ " : "→ ", ["用語", 見.種類], 見.種類 === "S株" ? "（1株から・決まった時刻にまとめて約定）" : "（" + 単元 + "株ずつ・取引の時間中ならすぐ約定）"]).setAttribute(
        "data-kmh",
        "種類",
      );
      var 操4 = kmh要素("div", "kmh-操作", kmh項(c, "価格", null, "注文:価格"));
      kmh選ぶボタン(操4, "成行", true, function () {}, "価格:成行");
      kmh選ぶボタン(操4, "指値（フェーズ2）", false, function () {}, "価格:指値", true);
      kmh文(操4, "kmh-小", ["", ["用語", "成行"], "・", ["用語", "指値"]]);
      kmh選ぶボタン(kmh要素("div", "kmh-操作", kmh項(c, "期間", null, "注文:期間")), "当日", true, function () {}, "期間:当日");
      var 操6 = kmh要素("div", "kmh-操作", kmh項(c, "預り区分（口座）", null, "注文:口座"));
      ["特定", "一般", "NISA"].forEach(function (k) {
        kmh選ぶボタン(
          操6,
          k,
          注.口座 === k,
          function () {
            注.口座 = k;
            kmh描く();
          },
          "口座:" + k,
          注.取引 === "売",
        );
      });
      kmh文(操6, "kmh-小", ["", ["用語", "特定口座"], "・", ["用語", "NISA"]]);
      kmh選ぶボタン(kmh要素("div", "kmh-操作", kmh項(c, "ポイント", null, "注文:ポイント")), "使わない", true, function () {}, "ポイント:使わない");
      if (注.取引 === "買") {
        var 項R = kmh項(c, "下げの理由（成績で数える）", null, "注文:理由"),
          選R = kmh要素("select", "kmh-選び", 項R);
        選R.setAttribute("aria-label", "下げの理由");
        選R.setAttribute("data-kmh", "理由");
        理由の並び.forEach(function (r) {
          var o = kmh要素("option", "", 選R, r === "会計の不正" ? "⚠ 会計の不正（買わない）" : r);
          o.value = r;
        });
        選R.value = 注.理由;
        選R.onchange = function () {
          注.理由 = 選R.value;
          kmh描く();
        };
      }
      var c2 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c2.setAttribute("data-kmh", "見立て");
      var 予p = kmh文(c2, "", ["", ["用語", "約定"], "の予定: " + kmh予定の字(見.予)]);
      予p.setAttribute("data-kmh", "予定");
      kmh疑(予p, "注文:予定");
      var 概p = kmh要素("p", "", c2, "概算 " + kmh円(見.概算) + (注.取引 === "買" && 見.予.時 !== "今" && 見.概算 != null ? "（余力から +5% の " + kmh円(Math.ceil(見.概算 * 1.05)) + " を取っておく）" : ""));
      概p.setAttribute("data-kmh", "概算");
      kmh疑(概p, "注文:概算");
      if (見.問題) kmh要素("p", "kmh-だめ", c2, 見.問題).setAttribute("data-kmh", "問題");
      var 操7 = kmh要素("div", "kmh-操作", c2);
      kmh疑(操7, "注文:確認");
      kmhボタン(
        "注文確認へ ›",
        操7,
        function () {
          注.株 = 見.株;
          注.段 = "確認";
          二度押し = "";
          kmh描く();
        },
        "確認へ",
      ).disabled = !!見.問題 || 忙しい;
    }
    function kmh写しの文(o) {
      var S = o.種類 === "S株";
      return (
        "SBI証券で（けんじが自分で入れる）\n" +
        (S ? "画面: 国内株式 → S株（単元未満株）\n" : "画面: 国内株式 → 現物取引\n") +
        "取引: " +
        (o.取引 === "買" ? "現物買" : "現物売") +
        "\n銘柄: " +
        o.コード +
        " " +
        o.名 +
        "\n株数: " +
        o.株 +
        "株\n価格: 成行\n期間: 当日\n預り区分: " +
        (o.口座 === "NISA" ? "NISA（成長投資枠）" : o.口座 + "預り") +
        "\nポイント: 使わない"
      );
    }
    function kmh写し(親, o) {
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 親);
      c.setAttribute("data-kmh", "写し");
      kmh要素("p", "kmh-小", c, "📝 SBI へ写す下書き（本物のアプリで、この順に入れる）");
      var 文 = kmh写しの文(o),
        pre = kmh要素("pre", "kmh-写し", c, 文);
      var 操 = kmh要素("div", "kmh-操作", c);
      kmhボタン(
        "📋 写す",
        操,
        function () {
          var 済 = function () {
            道具.知らせ.出す("下書きを写したよ");
          };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(文).then(済, function () {
                道具.知らせ.出す("写せなかった（長押しで選んでね）");
              });
              return;
            }
          } catch (e) {}
          道具.知らせ.出す("写せなかった（長押しで選んでね）");
        },
        "コピー",
      );
      return pre;
    }
    function kmh愛莉の文(見) {
      var 文 = [],
        帳 = kmh帳();
      if (注.取引 === "買") {
        if (見.概算 != null && 見.お.余力 > 0 && 見.概算 / 見.お.余力 > 0.5) 文.push("ひとつに余力の半分より多く使うね。何回かに分けて買うのもありだよ");
        if (見.x && 見.x.差 != null && 見.x.差 <= -10) 文.push("25日平均からだいぶ下がってる雨の日だね。下げの理由、ニュースで確かめた？");
        else if (見.x && 見.x.差 != null && 見.x.差 >= 5) 文.push("今は平均より高めだよ。あせらなくても大丈夫");
        if (
          (帳.持ち || []).some(function (p) {
            return p.コード === 見.m.コード;
          })
        )
          文.push("同じ会社の買い増しだね。かたよりすぎてないかだけ見とこ");
        if (注.口座 === "NISA") 文.push("NISA は1年の枠があるよ（練習ではまだ数えないけど、本物では気をつけてね）");
      } else if (見.p && 見.x && 見.x.今 != null) {
        var 率 = (見.x.今 / 見.p.買値 - 1) * 100;
        if (率 < 0) 文.push("赤のまま売るね。買った理由がくずれたなら、それも大事な判断だよ");
        else if (率 >= kmh目標(見.p.種)) 文.push("売りの線（+" + kmh目標(見.p.種) + "%）に届いてる！ 決めたとおりに売れるの、えらいよ ♡");
      }
      if (見.種類 === "S株" && 見.予.時 !== "今") 文.push("S株は " + kmh予定の字(見.予) + " にまとめて約定するよ。それまでに値が動くこともあるからね");
      if (!文.length) 文.push("いいと思う！ 落ち着いていこ〜♪");
      return 文.slice(0, 3);
    }
    function kmh確認() {
      var 見 = kmh見立て();
      if (見.問題) {
        注.段 = "入力";
        return kmh入力();
      }
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場, "🔎 注文確認（練習）— まだ出していない");
      帯.setAttribute("data-kmh", "確認の帯");
      var c = kmh要素("div", "本館部品-紙のカード", 場),
        t = kmh要素("table", "kmh-表", c);
      t.setAttribute("data-kmh", "確認の表");
      var tb = kmh要素("tbody", "", t);
      [
        ["取引", 注.取引 === "買" ? "現物買" : "現物売"],
        ["銘柄", 見.m.コード + " " + 見.m.名],
        ["株数", 見.株 + "株（" + 見.種類 + "）"],
        ["価格", "成行"],
        ["期間", "当日"],
        ["口座", 注.口座],
        ["ポイント", "使わない"],
        ["約定の予定", kmh予定の字(見.予)],
        ["概算", kmh円(見.概算)],
      ].forEach(function (r) {
        var tr = kmh要素("tr", "", tb);
        kmh要素("th", "", tr, r[0]);
        kmh要素("td", "", tr, r[1]);
      });
      var a = kmh要素("div", "本館部品-紙のカード kmh-札 kmh-愛莉", 場);
      a.setAttribute("data-kmh", "愛莉");
      kmh要素("p", "kmh-小", a, "🌸 愛莉のひとこと（決まりで見ているだけ。すすめではないよ）");
      kmh愛莉の文(見).forEach(function (s) {
        kmh要素("p", "", a, s);
      });
      kmh写し(場, { 取引: 注.取引, コード: 見.m.コード, 名: 見.m.名, 株: 見.株, 種類: 見.種類, 口座: 注.口座 });
      var 操 = kmh要素("div", "kmh-操作", 場);
      kmhボタン(
        "‹ 直す",
        操,
        function () {
          注.段 = "入力";
          二度押し = "";
          kmh描く();
        },
        "戻る",
      );
      var 鍵 = "発注";
      kmhボタン(
        二度押し === 鍵 ? "⚠ 本当に出す（もう一度）" : "注文発注（練習）",
        操,
        function () {
          if (二度押し !== 鍵) {
            二度押し = 鍵;
            kmh描く();
            return;
          }
          二度押し = "";
          kmh発注();
        },
        "発注",
      ).disabled = 忙しい;
    }
    function kmh完了() {
      var o = 完了,
        済 = o.予定 === "今";
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場, "✅ 注文を受け付けたよ（練習）");
      帯.setAttribute("data-kmh", "完了の帯");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "完了");
      kmh要素("p", "", c, "練習の注文番号: " + o.番号).setAttribute("data-kmh", "注文番号");
      kmh要素("p", "", c, (o.取引 === "買" ? "現物買" : "現物売") + "・" + o.コード + " " + o.名 + "・" + o.株 + "株（" + o.種類 + "）・成行・当日・" + o.口座);
      kmh文(c, "", [済 ? "" : "", ["用語", "約定"], 済 ? ": もう買えた・売れたよ（👛 買った株 に入った）" : "の予定: " + kmh予定の字({ 日: o.予定日, 時: o.予定 }) + "（それまでは注文照会で取り消せる）"]).setAttribute(
        "data-kmh",
        "完了の予定",
      );
      kmh写し(場, o);
      var 操 = kmh要素("div", "kmh-操作", 場);
      kmhボタン(
        "📋 注文照会へ",
        操,
        function () {
          注.段 = "照会";
          完了 = null;
          kmh描く();
        },
        "照会へ",
      );
      kmhボタン(
        "🛒 続けて注文",
        操,
        function () {
          注.段 = "入力";
          完了 = null;
          kmh描く();
        },
        "続けて",
      );
    }
    // ---------------- 👛 買った株（版4）
    function kmh印の数(n, 単) {
      return n > 0 ? "▲ ＋" + 単(n) : n < 0 ? "▼ −" + 単(-n) : "± " + 単(0);
    }
    function kmh百分(n) {
      return (Math.round(Math.abs(n) * 10) / 10).toLocaleString("ja-JP") + "%";
    }
    /** 「▲ ＋1,234円（＋0.6%）」。0円は ± */
    function kmh損得の字(円, 率) {
      if (円 == null || !isFinite(円)) return "—";
      円 = Math.round(円);
      return kmh印の数(円, kmh円) + (率 == null || !isFinite(率) ? "" : "（" + (円 > 0 ? "＋" : 円 < 0 ? "−" : "") + kmh百分(率) + "）");
    }
    function kmh日の字(日, 曜) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(日 || ""))) return "";
      return Number(日.slice(5, 7)) + "/" + Number(日.slice(8, 10)) + (曜 ? "（" + "日月火水木金土".charAt(new Date(日 + "T00:00:00Z").getUTCDay()) + "）" : "");
    }
    /** いつの値段か。今日の取引の途中なら時刻、終わっていれば「終わりの値段」 */
    function kmhいつの値(v) {
      if (!v || !v.日) return "";
      if (v.日 === kmh時刻().日 && v.時 != null && v.時 < 930) return kmh日の字(v.日, true) + " " + Math.floor(v.時 / 60) + ":" + ("0" + (v.時 % 60)).slice(-2) + "ごろの値段（20分ほど遅れることがある）";
      return kmh日の字(v.日, true) + "の終わりの値段";
    }
    function kmh持ちたち() {
      return (kmh帳().持ち || []).map(function (p) {
        var 列 = kmh値の列(p.コード),
          末 = 列[列.length - 1] || null,
          前 = 列[列.length - 2] || null,
          今 = 末 ? 末.値 : null;
        // 今日の動きのもと: 今日買った分は買った値段から、前から持っている分は前の日の終わりから
        var 元 = !末 ? null : p.買った日 >= 末.日 ? p.買値 : 末.前 > 0 ? 末.前 : 前 ? 前.値 : null;
        return { p: p, 列: 列, 末: 末, 今: 今, 買額: p.買値 * p.株, 今額: 今 == null ? null : 今 * p.株, 損: 今 == null ? null : (今 - p.買値) * p.株, 率: 今 == null ? null : (今 / p.買値 - 1) * 100, 動: 今 == null || 元 == null ? null : (今 - 元) * p.株, 動率: 今 == null || !元 ? null : (今 / 元 - 1) * 100 };
      });
    }
    function kmh合わせる(持) {
      var a = { 買額: 0, 今額: 0, 動: 0, 末: null, 抜け: 0 };
      持.forEach(function (x) {
        a.買額 += x.買額;
        a.今額 += x.今額 == null ? x.買額 : x.今額; // 値段がまだ無い株は、買った値段のまま数える
        if (x.今額 == null) a.抜け++;
        a.動 += x.動 || 0;
        if (x.末 && (!a.末 || x.末.日 > a.末.日)) a.末 = x.末;
      });
      a.損 = a.今額 - a.買額;
      a.率 = a.買額 > 0 ? (a.今額 / a.買額 - 1) * 100 : null;
      return a;
    }
    /** 毎日の合計。買った時から始まり、日ごとに「今持っている株」の値段を足す。基 = その日までに買った金額 */
    function kmh毎日の合計(持) {
      if (!持.length) return [];
      var 始 = 持.reduce(function (a, x) {
        return !a || x.p.買った日 < a ? x.p.買った日 : a;
      }, "");
      var 初 = 持.filter(function (x) {
        return x.p.買った日 === 始;
      }).reduce(function (a, x) {
        return a + x.買額;
      }, 0);
      var 出 = [{ 日: 始, 値: 初, 基: 初, 字: "買った時" }];
      kmh日の並び().forEach(function (d) {
        if (d < 始) return;
        var 値 = 0,
          基 = 0,
          ある = false;
        持.forEach(function (x) {
          if (x.p.買った日 > d) return;
          var v = null;
          x.列.forEach(function (y) {
            if (y.日 <= d) v = y;
          });
          if (v && v.日 === d) ある = true;
          値 += (v && v.日 >= x.p.買った日 ? v.値 : x.p.買値) * x.p.株;
          基 += x.買額;
        });
        if (ある) 出.push({ 日: d, 値: 値, 基: 基 });
      });
      return 出;
    }
    /** 線の絵。列 = [{日, 値, 基}]。基（買った金額・買った値段）の点線より上は青、下は赤で塗る。色だけに頼らず、端に字も出す */
    function kmhグラフ(親, 列, o) {
      var NS = "http://www.w3.org/2000/svg",
        箱 = kmh要素("div", "kmh-グラフ" + (o.低 ? " kmh-低" : ""), 親),
        s = document.createElementNS(NS, "svg"),
        n = 列.length,
        全 = [];
      列.forEach(function (x) {
        全.push(x.値);
        if (x.基 != null) 全.push(x.基);
      });
      var 下 = Math.min.apply(null, 全),
        上 = Math.max.apply(null, 全),
        余 = (上 - 下) * 0.14 || Math.abs(上) * 0.01 || 1;
      下 -= 余;
      上 += 余;
      function X(i) {
        return n < 2 ? 50 : (i / (n - 1)) * 100;
      }
      function Y(v) {
        return 100 - ((v - 下) / (上 - 下)) * 100;
      }
      function 足す(タグ, 型, 属) {
        var e = document.createElementNS(NS, タグ);
        e.setAttribute("class", 型);
        Object.keys(属).forEach(function (k) {
          e.setAttribute(k, 属[k]);
        });
        s.appendChild(e);
      }
      s.setAttribute("viewBox", "0 0 100 100");
      s.setAttribute("preserveAspectRatio", "none");
      s.setAttribute("role", "img");
      s.setAttribute("aria-label", o.説明 || "値段の線");
      function 面(x1, a1, b1, x2, a2, b2) {
        足す("polygon", a1 + a2 > b1 + b2 ? "kmh-得" : "kmh-損", { points: [x1 + "," + Y(a1), x2 + "," + Y(a2), x2 + "," + Y(b2), x1 + "," + Y(b1)].join(" ") });
      }
      for (var i = 1; i < n; i++) {
        var p = 列[i - 1],
          q = 列[i];
        if (p.基 == null || q.基 == null) continue;
        var d1 = p.値 - p.基,
          d2 = q.値 - q.基;
        if (d1 * d2 < 0) {
          var t = d1 / (d1 - d2),
            xm = X(i - 1) + (X(i) - X(i - 1)) * t,
            m = p.値 + (q.値 - p.値) * t;
          面(X(i - 1), p.値, p.基, xm, m, m);
          面(xm, m, m, X(i), q.値, q.基);
        } else if (d1 || d2) 面(X(i - 1), p.値, p.基, X(i), q.値, q.基);
      }
      var 基点 = [];
      列.forEach(function (x, i) {
        if (x.基 != null) 基点.push(X(i).toFixed(2) + "," + Y(x.基).toFixed(2));
      });
      if (o.基を全幅 && 列.length) 基点 = ["0," + Y(o.基を全幅).toFixed(2), "100," + Y(o.基を全幅).toFixed(2)];
      if (基点.length > 1) 足す("polyline", "kmh-基", { points: 基点.join(" ") });
      足す("polyline", "kmh-線", {
        points: 列
          .map(function (x, i) {
            return X(i).toFixed(2) + "," + Y(x.値).toFixed(2);
          })
          .join(" "),
      });
      箱.appendChild(s);
      箱.縦 = Y;
      function 字(文, x, y, 印, 寄) {
        var e = kmh要素("span", "kmh-グラフの字", 箱, 文);
        if (印) e.setAttribute("data-kmh", 印);
        if (寄 === "右") e.style.right = "0";
        else if (x > 60) e.style.right = (100 - x).toFixed(1) + "%";
        else e.style.left = x.toFixed(1) + "%";
        e.style.top = "calc(" + Math.max(8, Math.min(92, y)).toFixed(1) + "% - 9px)";
        return e;
      }
      if (o.基の字) 字(o.基の字, 0, Y(列[0].基) + (列[1] && 列[1].値 < 列[1].基 ? -9 : 9), "点線の字"); // 線と重ならない側へ
      if (o.点 != null && 列[o.点]) {
        var 点 = kmh要素("span", "kmh-グラフの点", 箱);
        点.style.left = X(o.点) + "%";
        点.style.top = Y(o.点の値) + "%";
        var 上か = Y(o.点の値) > 34;
        字("ここで買った", X(o.点), Y(o.点の値) + (上か ? -17 : 17), "ここで買った");
      }
      return 箱;
    }
    // 値動きの線の期間。持っている日だけを描く。足りない分は「いつからの分か」を字で出し、線は引かない
    var 期間 = [["1日", 0], ["1週", 7], ["1か月", 31], ["3か月", 92], ["1年", 366]], 選んだ期間 = "1か月";
    /** o = { 値の字(v), 名, 買: {日, 値}, 平均, 印: 大きく動いた日も出す } 。列 = [{日, 値, 率, 始, 時}]（古い順） */
    function kmh線の箱(親, コード, 列, o) {
      if (!列.length) return null;
      var 外箱 = kmh要素("div", "", 親), 帯 = kmh要素("div", "kmh-期間", 外箱), 中 = kmh要素("div", "", 外箱), 末 = 列[列.length - 1], 鈕 = [];
      外箱.setAttribute("data-kmh", "線の箱:" + コード); 帯.setAttribute("role", "group"); 帯.setAttribute("aria-label", "線の期間");
      function 描く() {
        中.textContent = ""; 鈕.forEach(function (b) { var 今 = b.getAttribute("data-期間") === 選んだ期間; b.classList.toggle("kmh-選んだ", 今); b.setAttribute("aria-pressed", 今 ? "true" : "false"); });
        var 幅 = 期間.filter(function (x) { return x[0] === 選んだ期間; })[0][1], 読 = kmh要素("p", "kmh-小", 中), 窓, 始日 = new Date(Date.parse(末.日 + "T00:00:00Z") - 幅 * 864e5).toISOString().slice(0, 10), 足 = "";
        読.setAttribute("data-kmh", "線の字:" + コード);
        if (!幅) {
          var 前 = 列[列.length - 2], 前値 = 末.前 || (末.率 != null ? 末.値 / (1 + 末.率 / 100) : 前 ? 前.値 : null); 窓 = [];
          if (前値 > 0) 窓.push({ 日: 末.日, 字: "前の日の終わり", 値: 前値 });
          if (末.始 > 0) 窓.push({ 日: 末.日, 字: "始まり", 値: 末.始 });
          窓.push({ 日: 末.日, 字: "いちばん新しい", 値: 末.値 });
          足 = kmh日の字(末.日) + " の分。前の日の終わり・始まり・いちばん新しい値段の点だけをつないだ線（途中の細かい動きは取れない）";
        } else {
          窓 = 列.filter(function (v) { return v.日 >= 始日; });
          if (Date.parse(列[0].日 + "T00:00:00Z") - Date.parse(始日 + "T00:00:00Z") > 5 * 864e5) 足 = "持っている値段は " + 列[0].日.replace(/-/g, "/") + " から。それより前は、まだ無い（1日ごとに増えていく）";
        }
        if (窓.length < 2) { 読.textContent = "線にするには、まだ日数が足りない。"; kmh要素("p", "kmh-小", 中, 足).setAttribute("data-kmh", "線のいつから:" + コード); return; }
        var 高 = 窓[0], 低 = 窓[0], 点 = null, 買 = 幅 && o.買 ? o.買 : null, 差 = (窓[窓.length - 1].値 / 窓[0].値 - 1) * 100;
        窓.forEach(function (v, i) { if (v.値 > 高.値) 高 = v; if (v.値 < 低.値) 低 = v; if (買 && 点 == null && v.日 >= 買.日 && (i || v.日 === 買.日)) 点 = i; });
        var まとめ = (幅 ? "この期間で " : "この日 ") + kmh率(差) + "　高い " + o.値の字(高.値) + "　低い " + o.値の字(低.値);
        読.textContent = まとめ;
        var g = kmhグラフ(中, 窓.map(function (v, i) { return { 日: v.日, 値: v.値, 基: 買 ? (窓[0].日 > 買.日 || (点 != null && i >= 点) ? 買.値 : null) : null }; }), { 低: true, 点: 点, 点の値: 買 ? 買.値 : null, 基を全幅: 買 ? 買.値 : null, 説明: o.名 + " の値動きの線（" + 選んだ期間 + "）" + (買 ? "。点線は買った値段" : "") });
        g.setAttribute("data-kmh", (買 ? "持ちの線:" : "線:") + コード); g.setAttribute("data-読める", ""); g.setAttribute("data-点の数", String(窓.length));
        if (幅 && o.印) 窓.forEach(function (v, i) { var k = 列.indexOf(v); if (k < 列.length - 30 || !kmh大きな動き(列, k).length) return; var e = kmh要素("span", "kmh-グラフの印", g); e.style.left = (i / (窓.length - 1)) * 100 + "%"; e.style.top = g.縦(v.値) + "%"; });
        var 針 = kmh要素("span", "kmh-グラフの針", g); 針.hidden = true;
        function 指す(ev) { var r = g.getBoundingClientRect(), i = Math.max(0, Math.min(窓.length - 1, Math.round(((ev.clientX - r.left) / r.width) * (窓.length - 1)))), v = 窓[i]; 針.hidden = false; 針.style.left = (i / (窓.length - 1)) * 100 + "%"; 読.textContent = "👉 " + (v.字 || kmh日の字(v.日, true)) + "　" + o.値の字(v.値) + (幅 && v.率 != null ? "（前の日から " + kmh率(v.率) + "）" : ""); }
        g.addEventListener("pointerdown", 指す); g.addEventListener("pointermove", 指す); g.addEventListener("pointerleave", function () { 針.hidden = true; 読.textContent = まとめ; });
        if (幅) kmh目盛(中, コード, 窓.map(function (v) { return v.日; })); else kmh目盛り2(中, [窓[0].字, 窓[窓.length - 1].字]);
        if (買) kmh要素("p", "kmh-小", 中, "── 1株の値段　┄┄ 買った値段（" + o.値の字(買.値) + "）");
        if (足) kmh要素("p", "kmh-小", 中, 足).setAttribute("data-kmh", "線のいつから:" + コード);
      }
      期間.forEach(function (x) { var b = kmhボタン(x[0], 帯, function () { 選んだ期間 = x[0]; 描く(); }, "期間:" + x[0]); b.setAttribute("data-期間", x[0]); 鈕.push(b); });
      描く();
      return 外箱;
    }
    /** 会社の画面の頭: 名前・コード → 大きな今の値段 → 前の日から（証券会社のアプリと同じ並び） */
    function kmh値の頭(c, o) {
      var 並 = kmh要素("div", "kmh-並び", c); 並.style.alignItems = "baseline";
      kmh要素("span", "kmh-大", 並, o.値).setAttribute("data-kmh", "今の値");
      if (o.率 != null) kmh色(kmh要素("b", "", 並, (o.差 != null ? o.差 + "（" : "") + kmh率(o.率) + (o.差 != null ? "）" : "")), o.率);
      if (o.時) kmh要素("p", "kmh-小", c, o.時);
      return 並;
    }
    function kmh目盛り2(親, 日々) {
      var 箱 = kmh要素("div", "kmh-目盛", 親),
        左 = kmh要素("span", "", 箱, 日々[0]);
      左.style.left = "0";
      if (日々.length > 1) kmh要素("span", "", 箱, 日々[日々.length - 1]).style.right = "0";
    }
    function kmh時の見込み(o) {
      return kmh日の字(o.予定日, true) + " " + ({ 寄付: "9:00 の始まりの値段", 後場: "12:30 ごろ（その日の終わりの値段で数える）", 引け: "15:30 の終わりの値段" }[o.予定] || "");
    }
    function kmh時が過ぎた(o) {
      var 今 = kmh時刻(),
        分 = o.予定 === "寄付" ? 540 : 930;
      return 今.日 > o.予定日 || (今.日 === o.予定日 && 今.分 >= 分);
    }
    /** 今日のタブの頭に出す1行（押すと 買った株 へ） */
    function kmh買った株の一行(親) {
      var 持 = kmh持ちたち(),
        待 = kmh帳().注文 || [];
      kmh米の一行(親);
      if (!持.length && !待.length) return;
      var 計 = kmh合わせる(持),
        b = kmh要素("button", "kmh-行", 親);
      b.type = "button";
      b.setAttribute("data-kmh", "買った株の一行");
      kmh要素("span", "kmh-行の名", b, "👛 買った株");
      if (持.length) kmh色(kmh要素("span", "kmh-行の値", b, kmh損得の字(計.損, 計.率) + " ›"), 計.損);
      else kmh要素("span", "kmh-行の値", b, "注文中 " + 待.length + "件（まだ買えていない） ›");
      b.onclick = function () {
        kmhタブを選ぶ("口座");
      };
    }
    /** 今日のタブの頭に、買ったアメリカの株も1行（12-24 けんじ「外国株を買った分って反映されてないっぽい？」） */
    function kmh米の一行(親) {
      var 帳 = 米.帳; if (!帳 || !(帳.持ち.length || 帳.注文.length)) return;
      var b = kmh要素("button", "kmh-行", 親), 元 = 0, 今 = 0; b.type = "button"; b.setAttribute("data-kmh", "米の一行");
      帳.持ち.map(kmh米の評価).forEach(function (x) { 元 += x.元; 今 += x.今額 == null ? x.元 : x.今額; });
      kmh要素("span", "kmh-行の名", b, "👛 買ったアメリカの株");
      if (帳.持ち.length) kmh色(kmh要素("span", "kmh-行の値", b, kmh損得の字(今 - 元, 元 > 0 ? (今 / 元 - 1) * 100 : null) + " ›"), 今 - 元); else kmh要素("span", "kmh-行の値", b, "注文中 " + 帳.注文.length + "件（まだ買えていない） ›");
      b.onclick = function () { kmhタブを選ぶ("口座"); var 頭 = 場.querySelector('[data-kmh="米の頭"]'); if (頭 && 頭.scrollIntoView) 頭.scrollIntoView({ block: "start" }); };
    }
    function kmh段を作る(題, 鍵, 今) {
      var d = kmh要素("details", "本館部品-たたみ", 場),
        sm = kmh要素("summary", "", d);
      d.setAttribute("data-kmh", "段の箱:" + 鍵);
      kmh要素("span", "本館部品-たたみの題", sm, 題);
      if (今) kmh要素("span", "本館部品-薄い字", sm, 今);
      d.open = !!開いた段[鍵];
      d.ontoggle = function () {
        開いた段[鍵] = d.open;
      };
      return kmh要素("div", "本館部品-たたみの中", d);
    }
    function kmh買った株() {
      var 帳 = kmh帳(),
        持 = kmh持ちたち(),
        待 = 帳.注文 || [],
        計 = kmh合わせる(持);
      // 1) いちばん大きく: 買った合計 → 今の合計
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "買った株のまとめ");
      if (持.length) {
        kmh要素("p", "kmh-矢", c, "買った合計 " + kmh円(計.買額) + " → 今 " + kmh円(計.今額)).setAttribute("data-kmh", "買った合計");
        kmh色(kmh要素("p", "kmh-大", c, kmh損得の字(計.損, 計.率)), 計.損).setAttribute("data-kmh", "合計の損得");
        kmh要素("p", "", c, 計.損 > 0 ? "今売ったら、買った時より増えている" : 計.損 < 0 ? "今売ったら、買った時より減っている" : "買った時と同じ");
        kmh文(c, "kmh-小", [["用語", "評価損益"], "・" + (kmhいつの値(計.末) || "値段がまだない") + (計.抜け ? "・" + 計.抜け + "社は値段がまだ" : "")]).setAttribute("data-kmh", "いつの値段");
        // 2) 毎日の線。3日ぶんたまるまでは、今日の動きを棒で
        var 毎日 = kmh毎日の合計(持);
        if (毎日.length > 3) {
          // 高さは「買った金額との差」。日をずらして買い足しても、買った金額はいつも真ん中の横線1本
          var 絵 = kmhグラフ(c, 毎日.map(function (x) { return { 日: x.日, 値: x.値 - x.基, 基: 0 }; }), { 基の字: "買った金額", 説明: "買った日からの合計の線。点線は買った金額" });
          絵.setAttribute("data-kmh", "合計の線");
          kmh目盛り2(c, ["買った " + kmh日の字(毎日[0].日), kmh日の字(毎日[毎日.length - 1].日)]);
          kmh要素("p", "kmh-小", c, "── 今の合計　┄┄ 買った金額。点線より上なら増えている、下なら減っている");
        } else kmh今日の動き(c, 持, 計);
      } else if (待.length) {
        kmh要素("p", "kmh-札の頭", c, "まだ買えていない（注文中 " + 待.length + "件）");
        kmh要素("p", "", c, "買えたら、ここに 増えた・減った と毎日の線が出るよ。");
      } else {
        kmh要素("p", "kmh-札の頭", c, 米.だめ || (米.帳 && (米.帳.持ち.length || 米.帳.注文.length)) ? "日本の株は、まだ買っていない（アメリカの株は下）" : "まだ買った株はない");
        kmh要素("p", "", c, "☔ 今日 で会社を押して「🛒 注文へ」から、練習で買えるよ。");
      }
      // 3) まだ買えていない注文は分けて
      if (待.length) {
        kmh要素("p", "kmh-見出し2", 場, "🕘 注文中（まだ決まっていない）");
        var w = kmh要素("div", "本館部品-紙のカード kmh-札", 場),
          過 = 待.some(kmh時が過ぎた);
        w.setAttribute("data-kmh", "注文中");
        待.forEach(function (o) {
          var m = kmh会社(o.コード),
            今 = m ? kmh株の様子(m).今 : null,
            r = kmh要素("div", "kmh-記録", w);
          r.setAttribute("data-kmh", "注文中:" + o.番号);
          kmh要素("span", "", r, o.取引 === "買" ? "買う" : "売る");
          var 右 = kmh要素("div", "", r);
          kmh要素("b", "", 右, o.名 + " " + o.株 + "株");
          kmh要素("p", "", 右, "だいたい " + kmh円(今 != null ? 今 * o.株 : o.拘束 / 1.05));
          kmh要素("p", "kmh-小", 右, kmh時が過ぎた(o) ? kmh時の見込み(o) + " の時間は過ぎた。値段が届いたら決まる" : kmh時の見込み(o) + " で" + (o.取引 === "買" ? "買える" : "売れる") + "見込み");
        });
        var 操 = kmh要素("div", "kmh-操作", w);
        if (過) kmhボタン("🔁 値段を見に行く", 操, function () { kmh読む(true); }, "値段を見に行く").disabled = 忙しい;
        kmhボタン("📋 注文を見る・取り消す", 操, function () { 注.段 = "照会"; 完了 = null; kmhタブを選ぶ("注文"); }, "注文を見る");
      }
      // 4) 会社ごと
      if (持.length) {
        kmh要素("p", "kmh-見出し2", 場, "会社ごと（押すと値動きの線）");
        持.forEach(kmh買った札);
      }
      // 5) アメリカの株（べつの帳）。前は いちばん下で気づきにくかったので、日本の持ち株のすぐ下へ
      kmh米の株();
      // 6) 日本の株の 買った・売った記録
      kmh買った記録(帳);
      // 7) 練習のお金
      kmh練習のお金(帳, 計);
    }
    function kmh今日の動き(c, 持, 計) {
      var 大 = 持.reduce(function (a, x) {
        return Math.max(a, Math.abs(x.動 || 0));
      }, 0);
      var 箱 = kmh要素("div", "kmh-札", c);
      箱.setAttribute("data-kmh", "今日の動き");
      kmh要素("p", "kmh-見出し2", 箱, (計.末 ? kmh日の字(計.末.日) + "の" : "") + "動き");
      持.forEach(function (x) {
        var r = kmh要素("div", "kmh-棒の行", 箱);
        kmh要素("span", "", r, x.p.名);
        var 棒 = kmh要素("span", "kmh-棒", r),
          幅 = 大 > 0 ? (Math.abs(x.動 || 0) / 大) * 48 : 0;
        if (幅 > 0) {
          var i = kmh要素("i", "", 棒);
          i.style.width = Math.max(1.5, 幅) + "%";
          i.style[x.動 > 0 ? "left" : "right"] = "50%";
          i.style.background = x.動 > 0 ? "#3f7fc4" : "var(--本館-あぶない)";
        }
        kmh色(kmh要素("span", "", r, x.動 == null ? "—" : kmh印の数(Math.round(x.動), kmh円)), x.動);
      });
      kmh要素("p", "kmh-小", 箱, "棒が右なら増えた、左なら減った。買った日から3日たつと、ここが毎日の線に変わる");
    }
    function kmh買った札(x) {
      var p = x.p,
        m = kmh会社(p.コード),
        鍵 = "持ち:" + p.id,
        開 = !!開いた札[鍵],
        行 = kmh要素("button", "kmh-株の行", 場);
      行.type = "button";
      行.setAttribute("data-kmh", "持ち:" + p.コード);
      行.setAttribute("aria-expanded", 開 ? "true" : "false");
      kmh要素("b", "", 行, p.名 + "　" + p.株 + "株");
      kmh色(kmh要素("span", "kmh-右", 行, x.損 == null ? "値段がまだ" : kmh印の数(Math.round(x.損), kmh円)), x.損);
      kmh要素("span", "kmh-小", 行, "1株 " + kmh値(p.買値) + "円で買った（" + kmh日の字(p.買った日) + "）→ 今 " + kmh値(x.今) + "円");
      kmh色(kmh要素("span", "kmh-右 kmh-小", 行, x.率 == null ? "" : (x.率 > 0 ? "＋" : x.率 < 0 ? "−" : "") + kmh百分(x.率) + (開 ? " ▾" : " ▸")), x.率);
      行.onclick = function () {
        開いた札[鍵] = !開いた札[鍵];
        kmh描く();
      };
      if (!開) return;
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "持ちの札:" + p.コード);
      kmh注文の行(c, [["保有株数", p.株 + "株" + (p.売り中 ? "（うち売り注文中 " + p.売り中 + "株）" : "")], ["取得単価", kmh値(p.買値) + "円"], ["現在値", kmh値(x.今) + "円" + (x.末 && x.末.率 != null ? "（前の日から " + kmh率(x.末.率) + "）" : "")], ["買った金額", kmh円(x.買額)], ["評価額", kmh円(x.今額)], ["評価損益", x.損 == null ? "—" : kmh印の数(Math.round(x.損), kmh円)], ["買った日", kmh日の字(p.買った日)], ["預り区分", p.口座 || "特定"]]);
      if (x.列.length) { kmh線の箱(c, p.コード, x.列, { 名: p.名, 印: true, 値の字: function (v) { return kmh値(Math.round(v * 10) / 10) + "円"; }, 買: { 日: p.買った日, 値: p.買値 } }); kmh印の行(c, p.コード, x.列); }
      if (x.末) kmh要素("p", "kmh-小", c, kmhいつの値(x.末));
      var 目標 = kmh目標(p.種),
        線 = p.買値 * (1 + 目標 / 100),
        日 = kmh営業日(p.買った日, (様子 && 様子.今日) || ""),
        見直し = (kmh帳().設定 && kmh帳().設定.見直し) || 20,
        印 = kmh要素("div", "kmh-並び", c);
      if (x.今 != null && x.今 >= 線) kmh要素("span", "kmh-印 kmh-青", 印, "🎯 自分で決めた売りの線（+" + 目標 + "%）に届いた");
      if (日 >= 見直し) kmh要素("span", "kmh-印 kmh-赤", 印, "🔍 買ってから " + 日 + "日。自分で決めた見直しの日");
      kmh要素("p", "kmh-小", c, "売りの線 " + kmh値(線) + "円（⚙ 設定で自分が決めた +" + 目標 + "%）・持って " + 日 + "日（休みの日は数えない）・" + (p.口座 || "特定"));
      kmh紹介(c, p.コード);
      if (m) kmhリンク(c, m);
      kmhボタン("💴 売る注文へ", kmh要素("div", "kmh-操作", c), function () { kmh売りへ(p); }, "売る").disabled = 忙しい || x.今 == null || p.株 - (p.売り中 || 0) <= 0;
    }
    function kmh買った記録(帳) {
      var 列 = [];
      (帳.約定 || []).forEach(function (q, i) {
        if (q.取引 === "買") 列.push({ 日: q.日, 順: i, 買: true, 名: q.名, 株: q.株, 値: q.値, 額: q.額, 注: q.注 });
      });
      (帳.済み || []).forEach(function (q, i) {
        列.push({ 日: q.売った日, 順: 1e4 + i, 買: false, 名: q.名, 株: q.株, 値: q.売値, 額: Math.round(q.売値 * q.株), 損: q.損益, 元: q.買値, 元日: q.買った日 });
      });
      // 100件より古くて約定の記録から消えた買いは、今も持っている分だけ 持ち から出す
      (帳.持ち || []).forEach(function (p) {
        if (!列.some(function (x) { return x.買 && x.日 === p.買った日 && x.名 === p.名; })) 列.push({ 日: p.買った日, 順: -1, 買: true, 名: p.名, 株: p.株, 値: p.買値, 額: Math.round(p.買値 * p.株) });
      });
      kmh要素("p", "kmh-見出し2", 場, "📒 買った・売った記録（新しい順）");
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "買った売った記録");
      if (!列.length) {
        kmh要素("p", "kmh-小", c, "まだない。買えたり売れたりすると、ここに残っていく（売っても消えない）");
        return;
      }
      列.sort(function (a, b) {
        return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : b.順 - a.順;
      });
      var 全 = !!開いた段.記録全部;
      列.slice(0, 全 ? 列.length : 10).forEach(function (x) {
        var r = kmh要素("div", "kmh-記録", c);
        r.setAttribute("data-kmh", x.買 ? "記録:買" : "記録:売");
        kmh要素("span", "", r, kmh日の字(x.日));
        var 右 = kmh要素("div", "", r);
        kmh要素("b", "", 右, (x.買 ? "🟢 買った　" : "🔴 売った　") + x.名);
        kmh要素("p", "", 右, x.株 + "株 × " + kmh値(x.値) + "円 ＝ " + kmh円(x.額));
        if (!x.買) kmh色(kmh要素("p", "", 右, kmh損得の字(x.損, x.元 > 0 ? (x.値 / x.元 - 1) * 100 : null) + (x.損 > 0 ? " の得" : x.損 < 0 ? " の損" : "") + "（" + kmh値(x.元) + "円で買った）"), x.損);
        if (x.注) kmh要素("p", "kmh-小", 右, "※ " + x.注);
      });
      if (列.length > 10)
        kmhボタン(全 ? "新しい10件だけにする" : "全部見る（" + 列.length + "件）", kmh要素("div", "kmh-操作", c), function () { 開いた段.記録全部 = !全; kmh描く(); }, "記録の全部");
    }
    function kmh練習のお金(帳, 計) {
      var お = kmhお金(),
        c = kmh段を作る("💰 練習のお金", "お金", "使えるお金 " + kmh円(お.余力));
      var 帯 = kmh要素("p", "", c, "現金 " + kmh円(帳.手元) + " ＋ 株 " + kmh円(計.今額) + " ＝ " + kmh円((帳.手元 || 0) + 計.今額));
      帯.setAttribute("data-kmh", "口座の帯");
      kmh文(c, "", ["使えるお金 " + kmh円(お.余力) + " ", ["用語", "買付余力"]]).setAttribute("data-kmh", "余力");
      if (お.拘束) kmh要素("p", "kmh-小", c, "注文中の分として取ってあるお金 " + kmh円(お.拘束) + "（値動きにそなえて5%多め）");
      kmh要素("p", "", c, "引き出せるお金 " + kmh円(お.出金できる)).setAttribute("data-kmh", "出金できる");
      (帳.待ち受け || []).forEach(function (w) {
        kmh文(c, "kmh-小", ["⏳ ", ["用語", "受け渡し"], "待ち " + kmh円(w.額) + "（" + (w.名 || "") + "・" + kmh日の字(w.日) + " に引き出せる）"]).setAttribute("data-kmh", "受け渡し待ち");
      });
      kmh要素("p", "kmh-小", c, "足す・引く（練習のお金。1万円から）");
      var 段 = kmh要素("div", "kmh-段", c);
      kmh刻み(段, { 広い: true, 印: "額", 数の印: "額", 数: kmh円(額), 減字: "−1万", 増字: "＋1万", 減: function () { 額 = Math.max(1e4, 額 - 1e4); kmh描く(); }, 増: function () { 額 = Math.min(1e8, 額 + 1e4); kmh描く(); } });
      kmhボタン("＋10万", 段, function () { 額 = Math.min(1e8, 額 + 1e5); kmh描く(); }, "額を10万増やす");
      var 操 = kmh要素("div", "kmh-操作", c);
      kmhボタン("💰 入金", 操, function () { kmh呼ぶ("入金", { 額 }, kmh円(額) + " 入金したよ"); }, "入金").disabled = 忙しい;
      kmhボタン("🏧 出金", 操, function () { kmh呼ぶ("出金", { 額 }, kmh円(額) + " 出金したよ"); }, "出金").disabled = 忙しい || 額 > お.出金できる;
      if (額 > お.出金できる) kmh要素("p", "kmh-小", c, "出金は " + kmh円(お.出金できる) + " まで（売ったお金は、受け渡しの日まで引き出せない）").setAttribute("data-kmh", "出金の注");
      var 出 = (帳.出入り || []).slice(-10).reverse();
      出.forEach(function (x) {
        kmh要素("p", "kmh-小", c, kmh日の字(x.日) + " " + x.種 + " " + kmh円(x.額)).setAttribute("data-kmh", "出入り");
      });
    }
    // ---------- 🎓 お手本（12-26 けんじ「AIちゃんがお手本を見せてくれる」「売り買いの回数は何回までって指定できる感じ」）
    //   帳は門の「お手本の係」（yado-tehon.js）が持つ。ここは見せるのと、回数の設定だけ。にせのお金の練習で、本物の注文の道は無い
    var 手本 = { 状: "まだ", 帳: null, くらべ: null, 勝ち負け: null, 取った: 0, だめ: "", 忙: false, 文: "", 絞り: "ぜんぶ", 件の数: 0, 元手: 0, 確かめ: 0 };
    var 手本のわけ = { 損切り: "損切りの線に来た（仕組みが売った）", 利確: "利確の線に来た（仕組みが売った）", 期限: "決めた日数がたったので入れかえ（仕組みが売った）", 選び: "セツナがチェックで決めた" };
    var 手本の言葉 = [
      ["チェック", "セツナが 候補と持ち株を見て「買う・売る・何もしない」を決める1回のこと。"],
      ["損切り（そんぎり）", "買った値段より下がった株を、傷が浅いうちに売ること。ここでは -8% で仕組みが売る。"],
      ["利確（りかく）", "上がった株を売って、もうけを本当に受け取ること。ここでは +15% で仕組みが売る。"],
      ["順張り（じゅんばり）", "上がっている株の流れに乗って買う買い方。お手本の候補は この買い方でしぼっている。"],
      ["25日の平均", "この25日ぶんの終わりの値段をならした数。今の値段がこれより上なら「上向き」と見る。"],
      ["日経平均を持ったまま", "何も選ばず、日本の大きな会社をまとめて持ち続けた時。これに勝てているかが 選び方の通信ぼ。"],
      ["ポイント", "% どうしの差。+3% と +1% の差は 2ポイント。"],
      ["為替（かわせ）", "ドルと円を取りかえる時の値段（1ドル＝何円）。アメリカの株は、株の値段と為替の両方で 円の額が動く。"],
    ];
    function kmh手本を受ける(r) {
      手本.状 = "来た"; 手本.取った = Date.now(); 手本.だめ = "";
      手本.帳 = (r && r.帳) || null; 手本.くらべ = (r && r.くらべ) || null; 手本.勝ち負け = (r && r.勝ち負け) || null;
      if (手本.帳) 道具.しまう.書く("手本の写し", { 時: Date.now(), 帳: 手本.帳, くらべ: 手本.くらべ, 勝ち負け: 手本.勝ち負け });
    }
    function kmh手本を読む(今すぐ) {
      if (手本.状 === "取っている" || !道具.サーバー.知らせ || (!今すぐ && 手本.取った && Date.now() - 手本.取った < 3 * 60e3)) return;
      if (!手本.帳) { var v = 道具.しまう.読む("手本の写し", null); if (v && v.帳 && v.帳.型 === 2) { 手本.帳 = v.帳; 手本.くらべ = v.くらべ || null; 手本.勝ち負け = v.勝ち負け || null; 手本.写し = v.時; } }
      手本.状 = "取っている";
      道具.サーバー.知らせ({ 手本: "様子", 軽く: !!手本.追い }).then(function (r) { if (!r || r.わけ) throw new Error((r && r.わけ) || "返事が空"); 手本.写し = 0; kmh手本を受ける(r);
        if (r.裏 && !手本.追い) kmh手本をあとで読む(); // 門が裏で値を読み直している。少しして もう1回だけ見る
        if (場 && (タブ === "手本" || タブ === "今日") && !kmh字を打っている()) kmh描く(); })
        .catch(function (e) { 手本.状 = "まだ"; 手本.取った = Date.now() - 2 * 60e3; 手本.だめ = kmhやさしいわけ(e); if (場 && タブ === "手本") kmh描く(); });
    }
    function kmh手本をあとで読む() { 手本.追い = 1; setTimeout(function () { if (ページ) kmh手本を読む(true); }, 25000); setTimeout(function () { 手本.追い = 0; }, 4 * 60e3); }
    /** 設定を門へ（チェックの回数・元手）。d = { 回数 } ｜ { 元手, やり直す } */
    function kmh手本の設定(d, できた) {
      if (手本.忙) return;
      手本.忙 = true; 手本.文 = ""; kmh描く();
      d.手本 = "設定";
      道具.サーバー.知らせ(d).then(function (r) {
        手本.忙 = false;
        if (r && r.帳 && r.確かめ === "やり直す") { kmh手本を受ける(r); 手本.確かめ = d.元手; }
        else if (!r || r.わけ || r.できない || !r.帳) 手本.文 = (r && (r.できない || r.わけ)) || "変えられなかった";
        else { kmh手本を受ける(r); 手本.確かめ = 0; 手本.元手 = 0; 道具.知らせ.出す(できた); if (d.元手) kmh手本をあとで読む(); }
        if (場) kmh描く();
      }, function (e) { 手本.忙 = false; 手本.文 = kmhやさしいわけ(e) + "。変わっていないかもしれないので、少しあとでもう一度"; if (場) kmh描く(); });
    }
    function kmh手本の回数(n) { kmh手本の設定({ 回数: n }, n ? "お手本のチェックを 1日 " + n + "回にしたよ" : "お手本をお休みにしたよ（0回）"); }
    function kmh手本の約定(日, 取引, コード) {
      return ((手本.帳 && 手本.帳.約定) || []).filter(function (q) { return (!日 || q.日 === 日) && q.取引 === 取引 && (!コード || q.コード === コード); });
    }
    function kmh手本のチェック(紙) { return ((紙 && 紙.決め々) || []); }
    function kmh万(n) { return n >= 1e8 ? Math.round(n / 1e6) / 100 + "億円" : Math.round(n / 1e4).toLocaleString("ja-JP") + "万円"; }
    /** きょう（か次の営業日）を、短い字に。今日のタブの1行と、お手本の頭で使う */
    function kmh手本のひとこと() {
      var h = 手本.帳, 紙 = h && h.紙;
      if (!紙) return null;
      var 決 = kmh手本のチェック(紙), いつ = 紙.日 === kmh時刻().日 ? "きょう" : kmh日の字(紙.日, true), 買 = [], 売 = (紙.売る || []).map(function (x) { return x.名; });
      決.forEach(function (k) { (k.買う || []).forEach(function (b) { 買.push(b.名); }); (k.売る || []).forEach(function (b) { 売.push(b.名); }); });
      if (買.length || 売.length) return { いつ: いつ, 字: (買.length ? 買[0] + (買.length > 1 ? " など" + 買.length + "社" : "") + " を買う" : "") + (買.length && 売.length ? "・" : "") + (売.length ? 売[0] + (売.length > 1 ? " など" + 売.length + "社" : "") + " を売る" : ""), 買: !!買.length };
      if (決.length) return { いつ: いつ, 字: 決[0].届かない ? "チェックが届かなかった" : "見送り" };
      if (h.設定.回数 <= 0) return { いつ: いつ, 字: "お休み" };
      return { いつ: いつ, 字: 紙.候補.length ? "候補" + 紙.候補.length + "社・朝にチェック" : h.持ち.length ? "持ち株を朝にチェック" : "買わない日" };
    }
    function kmh手本の一行(親) {
      if (!道具.サーバー.知らせ) return;
      kmh手本を読む(false);
      var x = kmh手本のひとこと();
      var b = kmh要素("button", "kmh-行", 親);
      b.type = "button";
      b.setAttribute("data-kmh", "手本の一行");
      kmh要素("span", "kmh-行の名", b, "🎓 お手本");
      kmh要素("span", "kmh-行の値", b, (x ? x.いつ + ": " + x.字 : "セツナの見本を見る") + " ›");
      b.onclick = function () { kmhタブを選ぶ("手本"); };
    }
    /** 3本の線（始めた日を0%として）。色だけに頼らず、線の形と端の字でも分かるように */
    function kmh三本の線(親, h) {
      var 線 = h.線 || [], 基 = h.基準;
      if (!基 || 線.length < 2) { kmh要素("p", "kmh-小", 親, "線は、2日ぶんの終わりの値段がそろうと出る").setAttribute("data-kmh", "手本:線まだ"); return; }
      var 列々 = [
        { 名: "お手本", 型: "kmh-手本A", 点: 線.map(function (p) { return (p.手本 / h.設定.元手 - 1) * 100; }) },
        { 名: "日経平均", 型: "kmh-手本B", 点: 線.map(function (p) { return 基.日経 > 0 && p.日経 > 0 ? (p.日経 / 基.日経 - 1) * 100 : null; }) },
        { 名: "あなた", 型: "kmh-手本C", 点: 線.map(function (p) { return 基.私 && p.私 != null ? (((p.私 - p.入) - (基.私.資 - 基.私.入)) / 基.私.入) * 100 : null; }) },
      ];
      var 全 = [0];
      列々.forEach(function (L) { L.点.forEach(function (v) { if (v != null && isFinite(v)) 全.push(v); }); });
      var 下 = Math.min.apply(null, 全), 上 = Math.max.apply(null, 全), 余 = (上 - 下) * 0.16 || 0.5;
      下 -= 余; 上 += 余;
      var NS = "http://www.w3.org/2000/svg", 箱2 = kmh要素("div", "kmh-グラフ kmh-手本の絵", 親), s = document.createElementNS(NS, "svg"), n = 線.length;
      function X(i) { return (i / (n - 1)) * 100; }
      function Y(v) { return 100 - ((v - 下) / (上 - 下)) * 100; }
      s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("role", "img");
      s.setAttribute("aria-label", "お手本・日経平均・あなた の、始めた日からの増えた率の線");
      var 零 = document.createElementNS(NS, "polyline"); 零.setAttribute("class", "kmh-基"); 零.setAttribute("points", "0," + Y(0).toFixed(2) + " 100," + Y(0).toFixed(2)); s.appendChild(零);
      列々.forEach(function (L) {
        var 点 = []; L.点.forEach(function (v, i) { if (v != null && isFinite(v)) 点.push(X(i).toFixed(2) + "," + Y(v).toFixed(2)); });
        if (点.length < 2) return;
        var e = document.createElementNS(NS, "polyline"); e.setAttribute("class", L.型); e.setAttribute("points", 点.join(" ")); s.appendChild(e);
      });
      箱2.appendChild(s);
      箱2.setAttribute("data-kmh", "手本:線");
      var 凡 = kmh要素("p", "kmh-小 kmh-手本の凡例", 親);
      [["kmh-手本A", "━ お手本"], ["kmh-手本B", "┅ 日経平均"], ["kmh-手本C", "･･ あなた"]].forEach(function (a) { kmh要素("span", a[0] + "の字", 凡, a[1]); });
      kmh要素("span", "", 凡, kmh日の字(線[0].日) + " 〜 " + kmh日の字(線[n - 1].日) + "（点線 = 始めた時）");
    }
    function kmh手本の率(親, 名, 率, 補, 印) {
      var r = kmh要素("div", "kmh-手本の率", 親);
      r.setAttribute("data-kmh", 印);
      kmh要素("span", "kmh-手本の名", r, 名);
      kmh色(kmh要素("span", "kmh-手本の数", r, 率 == null ? "—" : kmh率(率)), 率 || 0);
      if (補) kmh要素("span", "kmh-小", r, 補);
    }
    /** 分析の1件（売り終わった件か、まだ持っている株）。理由 → 結果 → 当たり・外れ・学び */
    function kmh手本の件(親, q, 持, s) {
      var r = kmh要素("div", "kmh-手本の件", 親), 今 = null, 率, 円;
      r.setAttribute("data-kmh", "手本:件");
      var 米 = q.市 === "米", 旗 = 米 ? "🇺🇸 " : "";
      if (持) { var 門の値 = ((手本.帳 && 手本.帳.今値) || {})[q.コード], 列 = 門の値 ? [] : kmh値の列(q.コード), 末 = 列[列.length - 1] || null; 今 = 門の値 || (末 ? 末.値 : null); 率 = 今 == null ? null : (今 / q.買値 - 1) * 100; 円 = 今 == null ? null : (今 - q.買値) * q.株; }
      else { 率 = q.率; 円 = q.損益; }
      var 頭 = kmh要素("p", "kmh-手本の件の頭", r);
      kmh要素("b", "", 頭, (持 ? "💼 持っている" : 円 > 0 ? "⭕ 勝ち" : 円 < 0 ? "❌ 負け" : "➖ 同じ") + "  " + 旗 + q.名 + " " + q.株 + "株");
      kmh色(kmh要素("span", "", 頭, 円 == null ? " 値がまだない" : " " + kmh損得の字(円, 率)), 円 || 0);
      kmh要素("p", "kmh-小", r, kmh日の字(q.買った日) + " に " + kmh円(q.買値) + (米 && q.ドル ? "（" + kmhドル(q.ドル) + "・1ドル" + Math.round(q.買率 * 10) / 10 + "円）" : "") + " で買う → " + (持 ? (今 == null ? "いま —" : "いま " + kmh円(今)) + "（まだ持っている）" : kmh日の字(q.売った日) + " に " + kmh円(q.売値) + " で売る（" + (q.日数 || 0) + "営業日）") + (!持 && q.日経率 != null ? "。同じ間の日経平均は " + kmh率(q.日経率) : "") + (米 ? (持 ? "。円の額は 為替でも動く" : "。手数料 " + kmh円(q.手数 || 0) + " を引いた額") : ""));
      if (q.理由) kmh要素("p", "", r, "💬 買った理由: " + q.理由);
      if (q.見方) kmh要素("p", "kmh-小", r, "🔍 どういう買い方か: " + q.見方);
      if (q.見る所) kmh要素("p", "kmh-小", r, "👀 見る所: " + q.見る所);
      if (持) kmh要素("p", "kmh-小", r, "🏁 売る線: 損切り " + kmh円(q.買値 * (1 - s.損切り / 100)) + "（-" + s.損切り + "%）・利確 " + kmh円(q.買値 * (1 + s.利確 / 100)) + "（+" + s.利確 + "%）・" + s.持つ日数 + "営業日たったら入れかえ");
      else {
        kmh要素("p", "kmh-小", r, "🏁 終わり方: " + (手本のわけ[q.わけ] || q.わけ) + (q.売った理由 ? " — " + q.売った理由 : ""));
        if (q.振) {
          if (q.振.当たり) kmh要素("p", "", r, "⭕ 当たった所: " + q.振.当たり);
          if (q.振.外れ) kmh要素("p", "", r, "❌ 外れた所: " + q.振.外れ);
          if (q.振.学び) kmh要素("p", "", r, "📝 学び: " + q.振.学び);
        } else kmh要素("p", "kmh-小", r, "答え合わせ（当たった所・外れた所）は、次のチェックの時にセツナが書く。");
      }
    }
    function kmhお手本() {
      kmh手本を読む(false);
      var h = 手本.帳, 今日 = kmh時刻().日;
      kmh要素("p", "kmh-注", 場, "🎓 セツナ（AI）が にせのお金で売り買いする「お手本」。練習の見本で、本物の売り買いのすすめではないよ。本物は、あなたの考えと責任で。").setAttribute("data-kmh", "手本:断り");
      if (手本.だめ) {
        var だ = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
        だ.setAttribute("data-kmh", "手本:読めない");
        kmh要素("p", "", だ, "お手本の帳は、今は読めない（" + 手本.だめ + "）。記録は消えていないよ。" + (h ? "下は 前に読めた分。" : ""));
        kmhボタン("🔁 もう一度", kmh要素("div", "kmh-操作", だ), function () { 手本.だめ = ""; kmh手本を読む(true); kmh描く(); }, "手本:もう一度");
      }
      if (!h) {
        var c0 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
        c0.setAttribute("data-kmh", "手本:まだ");
        kmh要素("p", "", c0, 手本.状 === "取っている" ? "お手本の帳を読んでいる…" : "お手本は、次に値段がそろった時から始まるよ。始まると、ここに「きょうのチェック」と理由が出る。");
        return;
      }
      var 紙 = h.紙, s = h.設定, 決々 = kmh手本のチェック(紙);
      // ---- きょうのチェック
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "手本:きょう");
      if (紙) {
        var 買った社 = [], 夜に決まる = "次にアメリカの市場が開いた時（日本の夜）の 始まりの値段で決まる。円には その時のめやすの為替で直す";
        kmh要素("p", "kmh-札の頭", c, "🎓 " + (紙.日 === 今日 ? "きょう" : 紙.日 > 今日 ? "つぎ" : "") + "（" + kmh日の字(紙.日, true) + "）のお手本");
        (紙.売る || []).forEach(function (x) {
          var q = kmh手本の約定(x.市 === "米" ? "" : 紙.日, "売", x.コード).filter(function (y) { return y.わけ === x.わけ && y.日 >= 紙.末; })[0];
          kmh要素("p", "", c, "🔴 仕組みが売る: " + x.名 + (x.株 ? " " + x.株 + "株" : "") + " — " + (手本のわけ[x.わけ] || x.わけ).replace(/（.*$/, "") + "（買値から " + kmh率(x.率) + "）" + (q ? (q.失効 ? "。" + q.注 : "。" + (x.市 === "米" ? "夜の" : "朝の") + "始まりの値段 " + kmh円(q.値) + " で売れた（" + kmh損得の字(q.損益) + "）") : x.市 === "米" ? "。次にアメリカの市場が開いた時（日本の夜）の始まりの値段で売る" : "。" + kmh日の字(紙.日) + " の朝の始まりの値段で売る")).setAttribute("data-kmh", "手本:売る");
        });
        決々.forEach(function (k, i) {
          if (k.届かない) { kmh要素("p", "kmh-大", c, "🌙 きょうは何もしていない").setAttribute("data-kmh", "手本:選んだ"); kmh要素("p", "kmh-小", c, "チェックが届かなかった日。売り買いは無し。"); return; }
          if (決々.length > 1) kmh要素("p", "kmh-手本の問い", c, "✅ チェック " + (i + 1) + "回目");
          if (k.見送り) kmh要素("p", "kmh-大", c, "🌙 何もしない（見送り）").setAttribute("data-kmh", "手本:選んだ");
          (k.売る || []).forEach(function (b) {
            var 米b = b.市 === "米", q = kmh手本の約定(米b ? "" : 紙.日, "売", b.コード).filter(function (y) { return y.わけ === "選び" && y.日 >= 紙.日; }), 円 = q.reduce(function (a, y) { return a + (y.損益 || 0); }, 0);
            kmh要素("p", "kmh-大", c, "🔴 " + (米b ? "🇺🇸 " : "") + b.名 + " を " + b.株 + "株 売る").setAttribute("data-kmh", "手本:選んだ");
            kmh要素("p", "", c, q.length ? (q[0].失効 ? q[0].注 : kmh円(q[0].値) + " で売れた（" + kmh損得の字(円) + "）") : 米b ? 夜に決まる : "決めたあと、最初に取れた値段で決まる").setAttribute("data-kmh", "手本:様子");
            if (b.理由) kmh要素("p", "", c, "💬 理由: " + b.理由).setAttribute("data-kmh", "手本:理由");
          });
          (k.買う || []).forEach(function (b) {
            var 米b = b.市 === "米", q = kmh手本の約定(米b ? "" : 紙.日, "買", b.コード).filter(function (y) { return y.日 >= 紙.日; })[0];
            買った社.push(b);
            kmh要素("p", "kmh-大", c, "🟢 " + (米b ? "🇺🇸 " : "") + b.名 + " を " + b.株 + "株 買う").setAttribute("data-kmh", "手本:選んだ");
            kmh要素("p", "", c, q ? (q.失効 ? q.注 : kmh円(q.値) + (q.ドル ? "（" + kmhドル(q.ドル) + "）" : "") + " で " + q.株 + "株 買えた（合計 " + kmh円(q.額) + (q.手数 ? "・手数料 " + kmh円(q.手数) : "") + "）" + (q.注 ? "・" + q.注 : "")) : 米b ? 夜に決まる : "決めたあと、最初に取れた値段で決まる（10〜20分ほどあと）").setAttribute("data-kmh", "手本:様子");
            if (b.理由) kmh要素("p", "", c, "💬 理由: " + b.理由).setAttribute("data-kmh", "手本:理由");
            if (b.見方) kmh要素("p", "kmh-小", c, "🔍 どういう買い方か: " + b.見方).setAttribute("data-kmh", "手本:見方");
            if (b.見る所) kmh要素("p", "kmh-小", c, "👀 見る所: " + b.見る所).setAttribute("data-kmh", "手本:見る所");
          });
          if (k.考え) kmh要素("p", "", c, "🧭 きょうの考え: " + k.考え).setAttribute("data-kmh", "手本:考え");
        });
        if (!決々.length) {
          if (s.回数 <= 0) kmh要素("p", "", c, "お休み中（チェック 0回）。下の ⚙ で 1回にすると、次の用意から また動く。").setAttribute("data-kmh", "手本:待ち");
          else if (紙.候補.length || h.持ち.length) kmh要素("p", "", c, "朝 9時すぎに、セツナが 下の候補と持ち株を見てチェックする。1回のチェックで、買う・売る・何もしない を決める（何社でも・何株でも）。値段は、決めたあと 最初に取れた値段。").setAttribute("data-kmh", "手本:待ち");
          else kmh要素("p", "", c, "この日は買わない: " + (紙.無いわけ || "候補が無かった")).setAttribute("data-kmh", "手本:待ち");
        } else {
          kmh要素("p", "kmh-手本の問い", c, "🙋 あなたならどうする？");
          var 操 = kmh要素("div", "kmh-操作", c);
          買った社.slice(0, 3).forEach(function (b) {
            if (b.市 === "米") { kmhボタン("🛒 🇺🇸 " + b.名 + " を 自分の練習帳で買う", 操, function () { kmh米注文へ("買", b.コード); }, "手本:同じ").disabled = !AIの会社.some(function (y) { return y.コード === b.コード; }); return; }
            var 社 = kmh会社(b.コード); if (!社) return;
            var 列s = kmh値の列(b.コード), 末s = 列s[列s.length - 1], 株s = 末s ? Math.floor((kmhお金().余力 * 0.2) / (末s.値 * 1.05)) : 0; // めやす: 自分の練習帳で使えるお金の2割（注文の画面で変えられる）
            株s = 株s >= kmh単元() ? Math.floor(株s / kmh単元()) * kmh単元() : 株s;
            kmhボタン("🛒 " + b.名 + " を 自分の練習帳で買う", 操, function () { kmh注文へ(社, "分からない", Math.max(1, 株s)); }, "手本:同じ").disabled = !(株s >= 1);
          });
          kmhボタン("☔ 自分で選ぶ", 操, function () { kmhタブを選ぶ("今日"); }, "手本:自分で");
          kmh要素("p", "kmh-小", c, "どちらも練習帳の中の話。買う前に、もう一度 確認の画面が出るよ。");
        }
      } else kmh要素("p", "", c, "次の営業日の用意は、取引が終わったあと（16時すぎ）にできる。");
      // ---- 決まるのを待っている注文（アメリカの株は 夜まで待つので、ここに残る）
      if ((h.注文 || []).length) {
        var c7 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
        c7.setAttribute("data-kmh", "手本:注文中");
        kmh要素("p", "kmh-札の頭", c7, "⏳ 決まるのを待っている注文（" + h.注文.length + "件）");
        h.注文.forEach(function (o) {
          kmh要素("p", "", c7, (o.取引 === "買" ? "🟢 " : "🔴 ") + (o.市 === "米" ? "🇺🇸 " : "") + o.名 + " " + o.株 + "株 " + (o.取引 === "買" ? "買う" : "売る") + (o.わけ !== "選び" ? "（" + (手本のわけ[o.わけ] || o.わけ).replace(/（.*$/, "") + "）" : "") + " — " + (o.市 === "米" ? "次にアメリカの市場が開いた時（日本の夜）の始まりの値段で" : o.受けた ? "次に取れた値段で" : kmh日の字(o.予定日) + " の朝の始まりの値段で"));
        });
      }
      // ---- くらべる
      var k = 手本.くらべ, c2 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c2.setAttribute("data-kmh", "手本:くらべ");
      kmh要素("p", "kmh-札の頭", c2, "📏 くらべる" + (h.基準 ? "（" + kmh日の字(h.基準.日) + " から）" : ""));
      if (k) {
        var 点 = h.線[h.線.length - 1];
        kmh手本の率(c2, "🎓 お手本", k.手本, "いま " + kmh円(点.手本) + "（元手 " + kmh円(s.元手) + "）", "手本:率A");
        kmh手本の率(c2, "📊 日経平均を持ったまま", k.日経, "何もしなかった時", "手本:率B");
        kmh手本の率(c2, "🙋 あなたの練習帳", k.私, k.私 == null ? "まだ数えられない" : "日本とアメリカの合計", "手本:率C");
        if (k.手本 != null && k.日経 != null) {
          var 差 = Math.round((k.手本 - k.日経) * 10) / 10;
          kmh色(kmh要素("p", "", c2, "お手本 − 日経平均 ＝ " + (差 > 0 ? "+" : "") + 差 + " ポイント" + (差 > 0 ? "（日経平均より上）" : 差 < 0 ? "（日経平均より下）" : "（同じ）")), 差).setAttribute("data-kmh", "手本:差");
        }
        kmh三本の線(c2, h);
        kmh要素("p", "kmh-小", c2, kmh日の字(k.日, true) + " の終わりの値段まで。元手の大きさがちがっても くらべられるように、増えた率（%）で並べている。数日のちがいは運のことも多いので、長く見てね。");
      } else kmh要素("p", "kmh-小", c2, "はじめの終わりの値段がそろうと、ここに3つが並ぶ。");
      // ---- 分析（1件ごとの 理由 → 結果 → 当たり・外れ）
      var c6 = kmh要素("div", "本館部品-紙のカード kmh-札", 場), 済 = (h.済み || []).slice().reverse(), 勝 = 手本.勝ち負け || { 売った: 済.length, 勝ち: 0, 負け: 0, わけ: {} };
      c6.setAttribute("data-kmh", "手本:分析");
      kmh要素("p", "kmh-札の頭", c6, "📖 分析（買った理由と 勝ち負けの答え合わせ）");
      var まとめ = kmh要素("p", "", c6, 勝.売った ? "売り終わった " + 勝.売った + "件: 勝ち " + 勝.勝ち + "・負け " + 勝.負け + (勝.同じ ? "・同じ " + 勝.同じ : "") + "（勝った割合 " + Math.round((勝.勝ち / 勝.売った) * 100) + "%）" : "まだ売り終わった件が無い。買った株は「持っている」に、理由つきで並ぶ。");
      まとめ.setAttribute("data-kmh", "手本:勝ち負け");
      kmh要素("p", "kmh-小", c6, "いま持っている " + h.持ち.length + "社・にせのお金の残り " + kmh円(h.手元) + "（元手 " + kmh円(s.元手) + "）").setAttribute("data-kmh", "手本:残り");
      if (勝.売った) {
        kmh要素("p", "kmh-小", c6, "勝ちの平均 " + (勝.勝ちの平均 == null ? "—" : kmh率(勝.勝ちの平均)) + "・負けの平均 " + (勝.負けの平均 == null ? "—" : kmh率(勝.負けの平均)) + "・売った損益の合計 " + kmh損得の字(勝.損益) + "。終わり方: 損切り " + ((勝.わけ || {}).損切り || 0) + "・利確 " + ((勝.わけ || {}).利確 || 0) + "・入れかえ " + ((勝.わけ || {}).期限 || 0) + "・チェックで売った " + ((勝.わけ || {}).選び || 0)).setAttribute("data-kmh", "手本:平均");
        kmh要素("p", "kmh-小", c6, "見るコツ: 勝った回数より「勝ちの平均」と「負けの平均」の大きさ。負けを小さく止めて、勝ちを伸ばせているか。");
      }
      var 絞り = 手本.絞り || "ぜんぶ", 絞 = kmh要素("div", "kmh-絞り", c6);
      ["ぜんぶ", "勝ち", "負け", "持っている"].forEach(function (g) { kmh選ぶボタン(絞, g + "（" + (g === "ぜんぶ" ? 済.length + h.持ち.length : g === "勝ち" ? 済.filter(function (q) { return q.損益 > 0; }).length : g === "負け" ? 済.filter(function (q) { return q.損益 < 0; }).length : h.持ち.length) + "）", 絞り === g, function () { 手本.絞り = g; 手本.件の数 = 0; kmh描く(); }, "手本:絞り:" + g); });
      var 件 = [];
      if (絞り === "ぜんぶ" || 絞り === "持っている") h.持ち.slice().reverse().forEach(function (p) { 件.push([p, true]); });
      if (絞り !== "持っている") 済.forEach(function (q) { if (絞り === "ぜんぶ" || (絞り === "勝ち" ? q.損益 > 0 : q.損益 < 0)) 件.push([q, false]); });
      var 見せる数 = 手本.件の数 || 6;
      if (!件.length) kmh要素("p", "kmh-小", c6, 絞り === "ぜんぶ" ? "はじめの売り買いのあと、ここに1件ずつ並ぶ。" : "この中には まだ無い。");
      件.slice(0, 見せる数).forEach(function (x) { kmh手本の件(c6, x[0], x[1], s); });
      if (件.length > 見せる数) kmhボタン("▼ もっと見る（あと " + (件.length - 見せる数) + "件）", kmh要素("div", "kmh-操作", c6), function () { 手本.件の数 = 見せる数 + 12; kmh描く(); }, "手本:もっと");
      // ---- 週の振り返り（分析のつづき）
      var c4 = kmh要素("div", "本館部品-紙のカード kmh-札", 場), 振々 = h.振り返り || [], 振 = 振々[振々.length - 1] || null;
      c4.setAttribute("data-kmh", "手本:振り返り");
      kmh要素("p", "kmh-札の頭", c4, "🪞 週の振り返り" + (振 && 振.週 ? "（" + 振.週.replace(/20\d\d-/g, "").replace(/-/g, "/") + "）" : ""));
      if (!振) kmh要素("p", "kmh-小", c4, "週の終わり（土曜の朝）に、セツナが その週の当たった理由と外れた理由を書いて、選び方を直す。");
      else {
        if (振.文) kmh要素("p", "", c4, 振.文);
        if (振.当たり) kmh要素("p", "kmh-小", c4, "⭕ 当たった所: " + 振.当たり);
        if (振.外れ) kmh要素("p", "kmh-小", c4, "❌ 外れた所: " + 振.外れ);
        if (振.あなたへ) kmh要素("p", "", c4, "🙋 あなたへ: " + 振.あなたへ);
      }
      if ((h.選び方 || []).length) {
        kmh要素("p", "kmh-小", c4, "いまの選び方（振り返りで直していく）:");
        h.選び方.forEach(function (t) { kmh要素("p", "kmh-小", c4, "・" + t); });
      }
      if (振々.length > 1) {
        var 中4 = kmh段を作る("🗂 前の週の振り返り（" + (振々.length - 1) + "週）", "手本の前の週", "");
        振々.slice(0, -1).reverse().slice(0, 12).forEach(function (v) {
          var r = kmh要素("div", "kmh-手本の候補", 中4);
          kmh要素("b", "", r, (v.週 || v.日 || "").replace(/20\d\d-/g, "").replace(/-/g, "/"));
          if (v.文) kmh要素("p", "kmh-小", r, v.文);
          if (v.当たり) kmh要素("p", "kmh-小", r, "⭕ " + v.当たり);
          if (v.外れ) kmh要素("p", "kmh-小", r, "❌ " + v.外れ);
        });
      }
      // ---- 候補
      if (紙 && (紙.候補.length || 紙.落)) {
        if (開いた段["手本の候補"] == null) 開いた段["手本の候補"] = true; // 候補と しぼり方は お手本の見どころなので、はじめは開いておく
        var 落 = 紙.落 || {}, 買う番 = {}, 米の数 = 紙.候補.filter(function (x) { return x.市 === "米"; }).length, 中 = kmh段を作る("🔎 候補（日本 " + (紙.候補.length - 米の数) + "社" + (落.見た ? " / " + 落.見た + "社から" : "") + (米の数 ? "・アメリカのAI " + 米の数 + "社" : "") + "）", "手本の候補", "");
        決々.forEach(function (k2) { (k2.買う || []).forEach(function (b) { 買う番[b.コード] = 1; }); });
        中.parentNode.setAttribute("data-kmh", "手本:候補");
        紙.候補.forEach(function (x) {
          var r = kmh要素("div", "kmh-手本の候補", 中);
          kmh要素("b", "", r, (買う番[x.コード] ? "★ " : "") + x.番 + ". " + (x.市 === "米" ? "🇺🇸 " : "") + x.名);
          if (x.市 === "米") kmh要素("span", "", r, " " + kmhドル(x.ドル) + "（" + kmh円(x.終値) + "）" + (x.二十日 != null ? "・20日で " + kmh率(x.二十日) : "") + (x.五日 != null ? "・5日で " + kmh率(x.五日) : "") + (x.前日比 != null ? "・前の日から " + kmh率(x.前日比) : "") + "・めやす " + x.株 + "株で " + kmh円(x.額));
          else kmh要素("span", "", r, " " + kmh円(x.終値) + "・20日で " + kmh率(x.二十日) + "・5日で " + kmh率(x.五日) + "・めやす " + x.株 + "株で " + kmh円(x.額));
          if (x.下読み) kmh要素("p", "kmh-小", r, "📰 ひなたの下読み: " + x.下読み);
          else if ((x.知らせ || []).length) kmh要素("p", "kmh-小", r, "📰 会社の知らせ: " + x.知らせ.map(function (y) { return kmh日の字(y.日) + " " + (y.や || y.題); }).join(" ／ "));
        });
        kmh要素("p", "kmh-小", 中, "しぼり方（AI なし・決まりだけ）: 25日の平均より上（上向き）／5日で +8% より上がっていない／前の日に急に動いていない／手元のお金で1株は買える。20日の上がりが大きい順に8社まで（同じ業種は2社まで）。めやす = 元手の " + (s.めやす || 20) + "% ぶん（1社に入れすぎないための めやすで、上限ではない）。");
        if (紙.候補.some(function (x) { return x.市 === "米"; })) kmh要素("p", "kmh-小", 中, "🇺🇸 アメリカのAIの会社: 🤖 AI に並んでいる会社を そのまま候補にしている（値の記録がまだ短いので、しぼりこみ無し）。決まるのは 次にアメリカの市場が開いた時（日本の夜）。円には めやすの為替" + (紙.為替 ? "（1ドル " + 紙.為替 + "円）" : "") + "で直す。手数料は 代金の 0.495%（上限22ドル。アメリカの株の練習帳と同じ）。");
        if (落.見た) kmh要素("p", "kmh-小", 中, "外した数: 上向きでない " + (落.上向きでない || 0) + "・上がりすぎ " + (落.上がりすぎ || 0) + "・急に動いた " + (落.急に動いた || 0) + "・高くて買えない " + (落.高くて買えない || 0) + "・もう持っている " + (落.持っている || 0) + "（どれも日本の会社の数）");
      }
      // ---- 記録（売り買いと チェックの並び）
      var 記 = (h.約定 || []).map(function (q) { return { 日: q.日, 順: q.取引 === "売" ? 0 : 1, 字: (q.失効 ? "⚪ 取りやめ " : q.取引 === "買" ? "🟢 買った " : "🔴 売った ") + (q.市 === "米" ? "🇺🇸 " : "") + q.名 + " " + q.株 + "株" + (q.値 ? " × " + kmh円(q.値) + (q.ドル ? "（" + kmhドル(q.ドル) + "）" : "") : ""), 補: q.失効 ? q.注 : q.取引 === "売" ? (手本のわけ[q.わけ] || q.わけ) + "・" + kmh損得の字(q.損益) : q.理由 || "" }; });
      (h.記録 || []).forEach(function (r) { if (!(r.買う || []).length && !(r.売る || []).length) 記.push({ 日: r.日, 順: 2, 字: r.届かない ? "🌙 チェックが届かなかった" : "🌙 見送り", 補: r.届かない ? "" : r.考え || "" }); });
      記.sort(function (a, b) { return a.日 === b.日 ? a.順 - b.順 : a.日 < b.日 ? 1 : -1; });
      var 中2 = kmh段を作る("📒 売り買いの記録（" + 記.length + "件）", "手本の記録", "");
      中2.parentNode.setAttribute("data-kmh", "手本:記録");
      if (!記.length) kmh要素("p", "kmh-小", 中2, "まだ記録が無い。");
      記.slice(0, 40).forEach(function (x) {
        var r = kmh要素("div", "kmh-手本の候補", 中2);
        kmh要素("span", "kmh-小", r, kmh日の字(x.日, true) + " ");
        kmh要素("b", "", r, x.字);
        if (x.補) kmh要素("p", "kmh-小", r, x.補);
      });
      kmh要素("p", "kmh-小", 中2, "にせのお金の残り " + kmh円(h.手元) + "・手数料は数えない（今の練習帳と同じ）");
      // ---- ことば
      var 中3 = kmh段を作る("📚 ことば（ここで出てくる言葉）", "手本の言葉", "");
      中3.parentNode.setAttribute("data-kmh", "手本:言葉");
      手本の言葉.forEach(function (w) { var r = kmh要素("div", "kmh-手本の候補", 中3); kmh要素("b", "", r, w[0]); kmh要素("p", "kmh-小", r, w[1]); });
      // ---- 決まり（チェックの回数・元手）
      var c5 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c5.setAttribute("data-kmh", "手本:設定");
      kmh要素("p", "kmh-札の頭", c5, "⚙ お手本の決まり");
      var 段 = kmh要素("div", "kmh-段", c5);
      kmh要素("span", "kmh-段の名", 段, "1日のチェックは");
      kmh刻み(段, { 数: s.回数 + "回", 数の印: "手本:回数", 印: "手本:回数", 減: function () { kmh手本の回数(s.回数 - 1); }, 増: function () { kmh手本の回数(s.回数 + 1); }, 減だめ: 手本.忙 || s.回数 <= 0, 増だめ: 手本.忙 || s.回数 >= 5 });
      kmh要素("p", "kmh-小", c5, s.回数 > 0 ? "1回のチェックで、何社でも・何株でも 買ったり売ったりできる（手元のお金と 持っている株まで）。売り買いが多いほど勝てるわけではないので、はじめは1回。0回にすると お休み。2回より多くする時は、チェックする番もその数だけ要るので セツナに言ってね。" : "いまは 0回 = お休み。＋ を押すと、次に用意する日から また動く。");
      var 下 = 手本.元手 || s.元手, 動いた = !!((h.約定 || []).length || h.持ち.length || (h.注文 || []).length), 段2 = kmh要素("div", "kmh-段", c5);
      kmh要素("span", "kmh-段の名", 段2, "元手（にせのお金）");
      function 歩(n, 向き) { return 向き > 0 ? (n < 1e6 ? 1e5 : n < 1e7 ? 5e5 : 1e6) : n <= 1e6 ? 1e5 : n <= 1e7 ? 5e5 : 1e6; }
      kmh刻み(段2, { 数: kmh万(下), 数の印: "手本:元手", 印: "手本:元手", 広い: true, 減: function () { 手本.元手 = Math.max(1e5, 下 - 歩(下, -1)); 手本.確かめ = 0; kmh描く(); }, 増: function () { 手本.元手 = Math.min(1e8, 下 + 歩(下, 1)); 手本.確かめ = 0; kmh描く(); }, 減だめ: 手本.忙 || 下 <= 1e5, 増だめ: 手本.忙 || 下 >= 1e8 });
      if (下 !== s.元手) {
        var 操5 = kmh要素("div", "kmh-操作", c5), 確か = 手本.確かめ === 下;
        if (動いた) kmh要素("p", "kmh-下げ", c5, "もう売り買いがあるので、元手を変えると お手本は はじめからやり直しになる（今までの記録と線は消える。選び方は残す）。").setAttribute("data-kmh", "手本:やり直しの注意");
        kmhボタン(動いた ? (確か ? "⚠ 本当に " + kmh万(下) + " で はじめから（もう一度）" : "🔄 " + kmh万(下) + " で はじめから") : "✅ 元手を " + kmh万(下) + " にする", 操5, function () {
          if (動いた && !確か) { 手本.確かめ = 下; kmh描く(); return; }
          kmh手本の設定(動いた ? { 元手: 下, やり直す: true } : { 元手: 下 }, "お手本の元手を " + kmh万(下) + " にしたよ" + (動いた ? "（はじめから）" : ""));
        }, "手本:元手を変える").disabled = 手本.忙;
        kmhボタン("やめる", 操5, function () { 手本.元手 = 0; 手本.確かめ = 0; kmh描く(); }, "手本:元手をやめる").disabled = 手本.忙;
      }
      if (手本.文) kmh要素("p", "kmh-下げ", c5, 手本.文);
      kmh要素("p", "kmh-小", c5, "仕組みの守り（チェックとは別に、決まりだけで動く）: 買値から -" + s.損切り + "% で損切り・+" + s.利確 + "% で利確・" + s.持つ日数 + "営業日たったら入れかえ。どれも 次の日の朝の始まりの値段で売る（アメリカの株は 次に市場が開いた時）。変えたい時は セツナに言ってね。");
      kmh要素("p", "kmh-小", c5, "だれが何をする: 値段・しぼりこみ・線・記録・勝ち負けの数 = 決まりだけ（AI なし）／会社の知らせの下読み = ひなた／チェック・答え合わせ・振り返り = セツナ。");
    }
    function kmh成績() {
      var 帳 = kmh帳(),
        済 = 帳.済み || [],
        組 = {},
        合計 = (帳.手元 || 0) + kmh持ちの評価(),
        入れた = kmh入れたお金(),
        全損益 = 合計 - 入れた;
      var 帯0 = kmh要素("div", "本館部品-紙の帯", 場, "入れたお金 " + kmh円(入れた) + "・いまの合計 " + kmh円(合計) + "・損益 " + (全損益 > 0 ? "+" : "") + kmh円(全損益));
      帯0.setAttribute("data-kmh", "全体の帯");
      if (!済.length) {
        var c0 = kmh要素("div", "本館部品-紙のカード", 場);
        c0.setAttribute("data-kmh", "成績なし");
        kmh要素("p", "kmh-小", c0, "まだ売った記録がない。練習で買って売ると、下げの理由ごとの勝ち負けがここに出る");
        return;
      }
      済.forEach(function (q) {
        var g = (組[q.理由] = 組[q.理由] || { 回: 0, 勝ち: 0, 負け: 0, 損益: 0 });
        g.回++;
        if (q.損益 > 0) g.勝ち++;
        else if (q.損益 < 0) g.負け++;
        g.損益 += q.損益;
      });
      var 合 = 済.reduce(function (a, q) {
          return a + q.損益;
        }, 0),
        勝 = 済.filter(function (q) {
          return q.損益 > 0;
        }).length;
      var 帯 = kmh要素("div", "本館部品-紙の帯", 場, "売った " + 済.length + "回・勝ち " + 勝 + "回（" + Math.round((勝 / 済.length) * 100) + "%）・売った損益 " + (合 > 0 ? "+" : "") + kmh円(合));
      帯.setAttribute("data-kmh", "成績の帯");
      var c = kmh要素("div", "本館部品-紙のカード", 場),
        t = kmh要素("table", "kmh-表", c);
      t.setAttribute("data-kmh", "理由ごと");
      var h = kmh要素("tr", "", kmh要素("thead", "", t));
      ["下げの理由", "回", "勝", "負", "損益"].forEach(function (s) {
        kmh要素("th", "", h, s);
      });
      var tb = kmh要素("tbody", "", t);
      Object.keys(組).forEach(function (k) {
        var g = 組[k],
          r = kmh要素("tr", "", tb);
        kmh要素("td", "", r, k);
        kmh要素("td", "", r, g.回);
        kmh要素("td", "", r, g.勝ち);
        kmh要素("td", "", r, g.負け);
        kmh色(kmh要素("td", "", r, kmh円(g.損益)), g.損益);
      });
      var c2 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c2.setAttribute("data-kmh", "損益の線");
      kmh要素("p", "kmh-小", c2, "売った損益の積み上げ（左が古い）");
      var 積 = 0,
        列 = [0].concat(
          済.map(function (q) {
            積 += q.損益;
            return 積;
          }),
        );
      kmh絵(c2, 列, null);
    }
    // ---------- 🏢 会社を足す・外す（12-26 けんじ「俺が理解できる…企業たちも追加できるといいのかな」）。アメリカの株の記号だけ。一覧は門が持ち、練習の帳も お手本も 同じ一覧を見る
    var 足した会社 = [], 会社下書き = { コード: "", 名: "" }, 会社文 = "", 会社忙 = false;
    function kmh足した会社を映す(列) {
      AIの会社 = AIの会社.filter(function (x) { return !x.足した; });
      足した会社 = (列 || []).filter(function (x) { return x && /^[A-Z]{1,5}$/.test(x.コード) && !AIの会社.some(function (y) { return y.コード === x.コード; }); });
      足した会社.forEach(function (x) { var 紹 = ["あなたが足した会社", "あなたが足した会社（" + x.コード + "）。説明はまだ無いので、自分で分かっている事を手がかりに見てね。"]; AIの会社.push({ コード: x.コード, 名: String(x.名 || x.コード), 国: "米", 足した: true, 紹介: 紹 }); 会社の紹介[x.コード] = 紹; });
    }
    function kmh会社を呼ぶ(d, できた) {
      if (会社忙 || !道具.サーバー.知らせ) return;
      会社忙 = true; 会社文 = ""; 二度押し = ""; kmh描く();
      道具.サーバー.知らせ(d).then(function (r) {
        会社忙 = false;
        if (!r || r.わけ) 会社文 = (r && r.わけ) || "返事が空だった。少しあとでもう一度";
        else { if (Array.isArray(r.会社)) kmh足した会社を映す(r.会社); if (r.できない) 会社文 = r.できない; else { if (d.会社 === "足す") 会社下書き = { コード: "", 名: "" }; 道具.知らせ.出す(できた); kmh外を読む(false); } }
        if (場) kmh描く();
      }, function (e) { 会社忙 = false; 会社文 = kmhやさしいわけ(e) + "。変わっていないかもしれないので、少しあとでもう一度"; if (場) kmh描く(); });
    }
    function kmh会社の札() {
      if (!道具.サーバー.知らせ) return;
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "会社");
      kmh要素("p", "kmh-札の頭", c, "🏢 会社を足す・外す（アメリカの株）");
      kmh要素("p", "kmh-小", c, "自分で分かる会社を、アメリカの株の記号（ティッカー）で足せる。足した会社は 🤖 AI に並んで、あなたの練習帳で買えて、🎓 お手本の候補にも入る。練習の一覧だけの話で、本物の注文にはつながらない。");
      var 段 = kmh要素("div", "kmh-段 kmh-会社の入れ", c);
      var コ = kmh要素("input", "kmh-入れ", 段); コ.type = "text"; コ.maxLength = 5; コ.placeholder = "記号 例: TSLA"; コ.autocapitalize = "characters"; コ.value = 会社下書き.コード; コ.setAttribute("data-kmh", "会社:記号"); コ.setAttribute("aria-label", "アメリカの株の記号");
      コ.oninput = function () { 会社下書き.コード = コ.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5); };
      var 名 = kmh要素("input", "kmh-入れ kmh-会社の名", 段); 名.type = "text"; 名.maxLength = 30; 名.placeholder = "会社の名前 例: テスラ"; 名.value = 会社下書き.名; 名.setAttribute("data-kmh", "会社:名"); 名.setAttribute("aria-label", "会社の名前");
      名.oninput = function () { 会社下書き.名 = 名.value; };
      kmhボタン("➕ 足す", 段, function () { 会社下書き.コード = コ.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5); 会社下書き.名 = 名.value.trim(); if (!会社下書き.コード || !会社下書き.名) { 会社文 = "記号と名前の両方を入れてね"; kmh描く(); return; } kmh会社を呼ぶ({ 会社: "足す", コード: 会社下書き.コード, 名: 会社下書き.名 }, 会社下書き.名 + " を足したよ"); }, "会社:足す").disabled = 会社忙;
      if (会社忙) kmh要素("p", "kmh-小", c, "値段が取れる記号か、確かめている…（少しかかる）");
      if (会社文) kmh要素("p", "kmh-下げ", c, 会社文).setAttribute("data-kmh", "会社:わけ");
      if (!足した会社.length) kmh要素("p", "kmh-小", c, "まだ足した会社は無い。はじめからある7社（アンソロピックなど）は 🤖 AI に並んでいる。");
      足した会社.forEach(function (x) {
        var r = kmh要素("div", "kmh-段", c), 鍵 = "会社を外す:" + x.コード;
        kmh要素("span", "kmh-段の名", r, x.名 + "（" + x.コード + "）");
        kmhボタン(二度押し === 鍵 ? "⚠ 本当に外す（もう一度）" : "✖ 外す", r, function () { if (二度押し !== 鍵) { 二度押し = 鍵; kmh描く(); return; } kmh会社を呼ぶ({ 会社: "外す", コード: x.コード }, x.名 + " を外したよ"); }, "会社:外す:" + x.コード).disabled = 会社忙;
      });
      kmh要素("p", "kmh-小", c, "足せるのは15社まで。値段が取れない記号は足せない。持っている間・注文している間は外せない。日本の会社を足したい時は、セツナに言ってね（日本の株は 宿のサーバーの一覧に足すので、画面からは まだ足せない）。");
    }
    function kmh設定() {
      var 帳 = kmh帳(),
        s = 帳.設定 || {};
      if (!下書き) 下書き = { 安定: s.安定 || 5, 商社: s.商社 || 5, サイバー: s.サイバー || 8, 見直し: s.見直し || 20, 元手: s.元手 || 2e5 };
      var c = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c.setAttribute("data-kmh", "設定");
      function kmh段(名, 鍵, 刻み, 下, 上, 見せ, 親) {
        var r = kmh要素("div", "kmh-段", 親 || c);
        kmh要素("span", "kmh-段の名", r, 名);
        var 刻 =
          typeof 刻み === "function"
            ? 刻み
            : function () {
                return 刻み;
              };
        kmh刻み(r, {
          印: 鍵, 数の印: 鍵, 数: 見せ(下書き[鍵]),
          減: function () { 下書き[鍵] = Math.max(下, 下書き[鍵] - 刻(下書き[鍵], -1)); kmh描く(); },
          増: function () { 下書き[鍵] = Math.min(上, 下書き[鍵] + 刻(下書き[鍵], 1)); kmh描く(); },
        });
      }
      function kmh割(n) {
        return "+" + n + "%";
      }
      kmh段("売りの線（安定）", "安定", 1, 1, 50, kmh割);
      kmh段("売りの線（商社）", "商社", 1, 1, 50, kmh割);
      kmh段("売りの線（サイバー）", "サイバー", 1, 1, 50, kmh割);
      kmh段("見直しの日数", "見直し", 5, 5, 250, function (n) {
        return n + "日";
      });
      var 操 = kmh要素("div", "kmh-操作", c);
      kmhボタン(
        "💾 残す",
        操,
        function () {
          kmh呼ぶ("設定を書く", { 設定: 下書き }, "残したよ");
        },
        "設定を残す",
      ).disabled = 忙しい;
      var c2 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      c2.setAttribute("data-kmh", "元手");
      kmh要素("p", "kmh-小", c2, "はじめからにすると、現金が元手に戻る（前の帳は引き出しに残す）。お金を足すだけなら 👛 買った株 のいちばん下の 入金 でよい");
      kmh段(
        "元手",
        "元手",
        function (n, 向き) {
          return 向き > 0 ? (n < 1e5 ? 1e4 : n < 1e6 ? 1e5 : 1e6) : n <= 1e5 ? 1e4 : n <= 1e6 ? 1e5 : 1e6;
        },
        1e4,
        1e8,
        kmh円,
        c2,
      );
      var 操2 = kmh要素("div", "kmh-操作", c2);
      var 鍵 = "はじめから";
      kmhボタン(
        二度押し === 鍵 ? "⚠ 本当にはじめから（もう一度）" : "🔄 はじめから",
        操2,
        function () {
          if (二度押し !== 鍵) {
            二度押し = 鍵;
            kmh描く();
            return;
          }
          二度押し = "";
          kmh呼ぶ("はじめから", { 元手: 下書き.元手 }, "はじめからにしたよ");
        },
        "はじめから",
      ).disabled = 忙しい;
      var c3 = kmh要素("div", "本館部品-紙のカード kmh-札", 場);
      kmh要素("p", "kmh-小", c3, "値は開いたときに取って貯める（20分に1回まで）。過去の値は取れないので、開いた日の分だけ増えていく。約定も開いたときに進む。東証の休みは .gs の表（年が変わったら足す）");
      kmhボタン(
        "🔁 値を取り直す",
        kmh要素("div", "kmh-操作", c3),
        function () {
          kmh読む(true);
        },
        "取り直す",
      ).disabled = 忙しい;
    }
    function kmh字を打っている() {
      try {
        var e = 場 && 場.getRootNode().activeElement;
        return !!(e && /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName));
      } catch (e) {
        return false;
      }
    }
    function kmh様子を受ける(r) {
      様子 = r || {};
      取った時 = Date.now();
      読めない = "";
      if (様子.取り && 様子.取り.わけ) 道具.知らせ.出す("株のシミュレーター: 値を取れなかった（前の値で見せるね）");
      kmh知らせを読む();
    }
    function kmh読む(取り直す) {
      忙しい = true;
      if (様子 && !様子.帳) 様子 = null; // 前に読めなかった形だけの物
      読めない = "";
      if (様子) kmh描く();
      var 回 = ++読む回;
      // 控えがあれば先にそれを出し、宿から新しい値が届いたら（後で）その場で入れ替える
      return 道具.サーバー.呼ぶ("様子", { 取り直す: !!取り直す }, {
        後で: function (r) {
          if (回 !== 読む回 || 忙しい || !r || !r.帳) return;
          kmh様子を受ける(r);
          if (!kmh字を打っている()) kmh描く();
        },
      }).then(
        function (r) {
          if (!r || r.無 || !r.帳) throw new Error((r && r.わけ) || "返事が空");
          忙しい = false;
          kmh様子を受ける(r);
          下書き = null;
          kmh描く();
        },
      ).catch(
        function (e) {
          忙しい = false;
          読めない = String((e && e.message) || e || "つながらなかった").slice(0, 100);
          if (!様子) {
            様子 = { 見張る: [], 日々: {}, 帳: null, 取り: { わけ: "つながらなかった" } };
            取った時 = Date.now();
          }
          道具.知らせ.出す("株のシミュレーター: 宿から読めなかった");
          kmh描く();
        },
      );
    }
    function kmh呼ぶ(すること, データ, 済んだ文, 次) {
      if (忙しい) return;
      忙しい = true;
      読む回++; // 書いている間に届いた古い答えで、帳を戻さない
      kmh描く();
      道具.サーバー.呼ぶ(すること, データ).then(
        function (r) {
          忙しい = false;
          if (r && (r.できない || r.買えない)) 道具.知らせ.出す(r.わけ || "できなかった");
          else {
            if (r && r.帳) 様子.帳 = r.帳;
            下書き = null;
            道具.知らせ.出す(済んだ文);
            if (次) 次(r || {});
          }
          kmh描く();
        },
        function (e) {
          忙しい = false;
          道具.知らせ.出す("できなかった: " + ((e && e.message) || ""));
          kmh描く();
        },
      );
    }
    function kmh発注() {
      var 見 = kmh見立て();
      kmh呼ぶ("注文", { 取引: 注.取引, コード: 見.m.コード, 持ちid: 注.持ちid, 株: 見.株, 口座: 注.口座, 理由: 注.理由 }, "注文を受け付けたよ（練習）", function (r) {
        if (r.注文) {
          完了 = r.注文;
          注.段 = "完了";
        }
      });
    }
    var kmh窓の名 = "株の見張り",
      kmh小窓から = false;
    function kmh橋() {
      try {
        return window.YadoKomado || null;
      } catch (e) {
        return null;
      }
    }
    function kmh別窓へ() {
      return false;
      try {
        var Y = kmh橋();
        return !!(Y && typeof Y.openPageWindow === "function" && Y.openPageWindow(kmh窓の名) === true);
      } catch (e) {
        return false;
      }
    }
    function kmh小窓へ知らせる() {
      try {
        var Y = kmh橋();
        if (!Y) return;
        if (kmh小窓から && typeof Y.halfPage === "function") Y.halfPage(true, kmh窓の名);
      } catch (e) {}
    }
    (function kmh入口に印() {
      try {
        var 元 = window.__ykOpenPage;
        if (typeof 元 !== "function" || 元.__kmh) return;
        var 新 = function (名) {
          var 前 = kmh小窓から;
          kmh小窓から = String(名 == null ? "" : 名) === kmh窓の名;
          try {
            return 元.apply(this, arguments);
          } finally {
            kmh小窓から = 前;
          }
        };
        新.__kmh = 1;
        window.__ykOpenPage = 新;
      } catch (e) {}
    })();
    function kmh開く() {
      if (道具.モード.止める("隠しごと")) return;
      if (ページ) return;
      if (kmh別窓へ()) return;
      ページ = 道具.画面.ページを開く({
        題: "株のシミュレーター",
        閉じた: function () {
          ページ = null;
          場 = null;
          箱 = null;
          二度押し = "";
        },
      });
      kmh小窓へ知らせる();
      箱 = kmh要素("div", "kmh-箱", ページ.中身);
      kmh疑(kmh要素("p", "kmh-注", 箱, "🔰 これは練習（シミュレーション）・投資のすすめではない。本物のお金・証券会社にはつながない（本物の注文は SBI でけんじが入れる）"), "注文:練習");
      タブの並び = [
        ["今日", "☔ 今日"],
        ["手本", "🎓 お手本"],
        ["口座", "👛 買った株"],
        ["注文", "🛒 注文"],
        ["成績", "📊 成績"],
        ["設定", "⚙ 設定"],
      ];
      タブの帯 = 道具.画面.タブ(
        箱,
        タブの並び.map(function (a) {
          return { 鍵: a[0], 題: a[1], 属: { "data-kmh": "タブ:" + a[0] } };
        }),
        {
          名: "株のシミュレーター",
          属: { "data-kmh": "タブ" },
          今: タブ,
          選んだ: function (鍵) {
            kmhタブを選ぶ(鍵);
          },
        },
      );
      場 = kmh要素("div", "kmh-中", 箱);
      場.setAttribute("role", "tabpanel");
      kmh描く();
      kmh読む(false);
    }
    ボタン = 道具.席.置く({ 名前: "株のシミュレーター", 絵: "📈", 押す: kmh開く });
    if (ボタン.隠す) ボタン.隠す(道具.モード.止める("隠しごと"));
    道具.掲示板.聞く("モード", function (m) {
      var 隠す = 道具.モード.止める("隠しごと", m.今);
      if (ボタン.隠す) ボタン.隠す(隠す);
      if (隠す && ページ) ページ.閉じる();
    });
  },
);
