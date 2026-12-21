// 本館の殻の見張り役（service worker・殻2 2026-11-08 作業係V。殻1 は作業係T）
// たとえ: 宿の入り口にいる番頭さん。画面は、先に手もとの棚から出し（すぐ開く）、裏で新しい版があるか見に行く。
// - 殻と本館の部品（根幹・塊の .js）: 版つきの棚。棚から先に出す → 裏で取り直す（次に開いたとき新しい版）
// - 絵: 絵だけの棚（殻の版が変わっても捨てない。絵の一覧が変わったときだけ入れ替える。毎回は取りに行かない）
// - 曲・声・動く絵（.mp3 .m4a .ogg .mp4 .webm）: 一度の棚（殻3 頼み16。1回取ったら手もとから。Range も棚から切って返す）
// - データ（GAS）: 番頭さんは触らない（画面が手もとの箱=IndexedDB に写しをしまう）。書庫の本文もここを通らない
// 下の5行は 殻の組み立て.js が書き換える（部品の中身から作った印・部品の一覧・絵の一覧から作った印・ファイルごとの印・絵ごとの印）
// 頼み980 宿の速さ: 版が変わっても、中身が変わっていないものは取り直さない。殻のファイルは 殻の印 が同じなら古い棚から写す。絵は棚の名前を変えず、印が変わった絵だけ捨てる
const 版 = "shell-3-cf914b87";
const 殻 = ["./","index.html","殻.js","手もとの箱.js","根幹.js","根幹.css","帳面.js","manifest.webmanifest","icon.svg","../塊/保存の窓口/保存の窓口.js","../塊/ハンズフリー/ハンズフリー.js","../塊/チャット/チャット.js","../塊/マスコット/マスコット.js","../塊/部屋と階/部屋と階.js","../塊/BGM/BGM.js","../塊/クエストの掲示板/クエストの掲示板.js","../塊/質問の板/質問の板.js","../塊/占い/占い.js","../塊/パーティ編成/パーティ編成.js","../塊/試着室/試着室.js","../塊/ミストの伝説/ミストの伝説.js","../塊/ファミコン/ファミコン.js","../塊/副業の管理画面/副業の管理画面.js","../塊/朝の作戦会議/朝の作戦会議.js","../塊/手紙箱/手紙箱.js","../塊/個室/個室.js","../塊/リラックスルーム/リラックスルーム.js","../塊/郵便箱/郵便箱.js","../塊/知識の書庫/知識の書庫.js","../塊/プロフィール/プロフィール.js","../塊/絵日記/絵日記.js","../塊/予定とやること/予定とやること.js","../塊/家計簿/家計簿.js","../塊/巻物/巻物.js","../塊/カードの塔/カードの塔.js","../塊/ふたりの冒険/ふたりの冒険.js","../塊/お願い事/お願い事.js","../塊/ホワイトボード/ホワイトボード.js","../塊/カレンダー/カレンダー.js","../塊/レシピブック/レシピブック.js","../塊/デザイン帳/デザイン帳.js","../塊/受け渡し箱/受け渡し箱.js","../塊/星降りの陣/星降りの陣.js","../塊/株の見張り/株の見張り.js","../塊/石ころ/石ころ.js","../塊/書庫の枠/書庫の枠.js","../塊/小部品/小部品.js","../塊/吹き出しの中身/吹き出しの中身.js","../塊/色とボタン/色とボタン.js","../塊/チャットの泡/チャットの泡.js","../塊/頼みの番号表/頼みの番号表.js","../塊/目標100/目標100.js","../塊/1階案17/1階案17.js","../塊/家具の配置/家具の配置.js","../塊/ショップ/ショップ.js","../塊/みんなの集まり/みんなの集まり.js","../塊/暮らしの台本/暮らしの台本.js","../塊/みんなの仲/みんなの仲.js","../塊/みんなのご飯/みんなのご飯.js","../塊/ブック/ブック.js","../塊/近道の戻る/近道の戻る.js","../塊/1つ前へ/1つ前へ.js","../塊/メニューの出し方/メニューの出し方.js","../塊/見る窓/見る窓.js","../塊/入力欄/入力欄.js","../塊/新しい設定/新しい設定.js"];
const 絵の版 = "e-13e15d2f";
const 殻の印 = {"./":"28a462a9","index.html":"28a462a9","殻.js":"2009dd9b","手もとの箱.js":"4d69a9b5","根幹.js":"e9e640d3","根幹.css":"4b060bfa","帳面.js":"3da01739","manifest.webmanifest":"a8f20802","icon.svg":"a6e9f968","../塊/保存の窓口/保存の窓口.js":"bd2bc8b0","../塊/ハンズフリー/ハンズフリー.js":"a677c41f","../塊/チャット/チャット.js":"7bdb3378","../塊/マスコット/マスコット.js":"2196e293","../塊/部屋と階/部屋と階.js":"f1f4ab20","../塊/BGM/BGM.js":"097c0cde","../塊/クエストの掲示板/クエストの掲示板.js":"2efe2500","../塊/質問の板/質問の板.js":"992d3e03","../塊/占い/占い.js":"5b69d214","../塊/パーティ編成/パーティ編成.js":"55829eb2","../塊/試着室/試着室.js":"69d66c26","../塊/ミストの伝説/ミストの伝説.js":"781b2606","../塊/ファミコン/ファミコン.js":"38d5dd5a","../塊/副業の管理画面/副業の管理画面.js":"7ad43010","../塊/朝の作戦会議/朝の作戦会議.js":"c18f9800","../塊/手紙箱/手紙箱.js":"94723f12","../塊/個室/個室.js":"dde0a3c8","../塊/リラックスルーム/リラックスルーム.js":"104a1d14","../塊/郵便箱/郵便箱.js":"c1a6030f","../塊/知識の書庫/知識の書庫.js":"9a98c2b0","../塊/プロフィール/プロフィール.js":"25069bee","../塊/絵日記/絵日記.js":"2bf000a3","../塊/予定とやること/予定とやること.js":"cc3b24e1","../塊/家計簿/家計簿.js":"4697ef78","../塊/巻物/巻物.js":"67aa1c1b","../塊/カードの塔/カードの塔.js":"d28f98cc","../塊/ふたりの冒険/ふたりの冒険.js":"7d641146","../塊/お願い事/お願い事.js":"2a3b1e5b","../塊/ホワイトボード/ホワイトボード.js":"0547d827","../塊/カレンダー/カレンダー.js":"284acb32","../塊/レシピブック/レシピブック.js":"f72a115e","../塊/デザイン帳/デザイン帳.js":"c87a1096","../塊/受け渡し箱/受け渡し箱.js":"3563571d","../塊/星降りの陣/星降りの陣.js":"a92b040d","../塊/株の見張り/株の見張り.js":"21eae349","../塊/石ころ/石ころ.js":"2cb6dfce","../塊/書庫の枠/書庫の枠.js":"33d404e7","../塊/小部品/小部品.js":"bebe8fc2","../塊/吹き出しの中身/吹き出しの中身.js":"e8f07682","../塊/色とボタン/色とボタン.js":"9ed95259","../塊/チャットの泡/チャットの泡.js":"18f9e885","../塊/頼みの番号表/頼みの番号表.js":"edc940e9","../塊/目標100/目標100.js":"f530e4f7","../塊/1階案17/1階案17.js":"5960d75e","../塊/家具の配置/家具の配置.js":"96dcc00d","../塊/ショップ/ショップ.js":"b630e71c","../塊/みんなの集まり/みんなの集まり.js":"b3ec90ac","../塊/暮らしの台本/暮らしの台本.js":"5736ae44","../塊/みんなの仲/みんなの仲.js":"91a606ae","../塊/みんなのご飯/みんなのご飯.js":"8f5973f3","../塊/ブック/ブック.js":"b9a161b0","../塊/近道の戻る/近道の戻る.js":"215a85b9","../塊/1つ前へ/1つ前へ.js":"dff45723","../塊/メニューの出し方/メニューの出し方.js":"f043fbd9","../塊/見る窓/見る窓.js":"49e0027e","../塊/入力欄/入力欄.js":"92603ed1","../塊/新しい設定/新しい設定.js":"69bd05b4"};
const 絵の印 = {"ハンズフリー/愛莉_立つ.webp":"4b66ff76","ハンズフリー/背景_relax.webp":"4dd6d5f1","マスコット/C_ヒナタ.webp":"0fd86be6","マスコット/C_ミスト.webp":"9dc876fe","マスコット/C_奈央.webp":"67d272de","マスコット/C_愛莉.webp":"4b66ff76","マスコット/ヒナタ_ちび.webp":"2d26cb19","マスコット/ヒナタ_ちび2.webp":"0fb639ed","マスコット/ミスト_ちび.webp":"4cc33355","マスコット/ミスト_ちび2.webp":"988604fe","マスコット/奈央_ちび.webp":"f7dffe96","マスコット/奈央_ちび2.webp":"b9f89ce7","マスコット/愛莉_ちび.webp":"d29fa6fb","マスコット/愛莉_ちび2.webp":"9bd540e6","部屋と階/h_c_airi.webp":"619e70d5","部屋と階/h_c_hinata.webp":"0aeb7942","部屋と階/h_c_mist.webp":"c75a39fa","部屋と階/h_c_nao.webp":"6b1e681a","部屋と階/h_chibi_airi.webp":"7c88eab6","部屋と階/h_chibi_hinata.webp":"7801723e","部屋と階/h_chibi_mist.webp":"4de16a1d","部屋と階/h_chibi_nao.webp":"3e79de8d","部屋と階/h_famicom.svg":"bc14f0cd","部屋と階/h_fg_leaves.webp":"1a40eccc","部屋と階/h_h3_farm.webp":"3601ac09","部屋と階/h_h3_pond.webp":"7fb1ddbc","部屋と階/h_inn3_bench.webp":"31a54d50","部屋と階/h_inn3_reception.webp":"dfadd433","部屋と階/h_inn_barrel.webp":"92c0c635","部屋と階/h_inn_board.webp":"41a264bd","部屋と階/h_inn_clock.webp":"f9ed5ea1","部屋と階/h_inn_counter.webp":"2dc0c5b8","部屋と階/h_inn_fire.webp":"e730261b","部屋と階/h_inn_lamp.webp":"9e0dc317","部屋と階/h_inn_letterbox.webp":"f3308f15","部屋と階/h_inn_plant.webp":"505a0306","部屋と階/h_inn_sofa.webp":"904f2031","部屋と階/h_inn_table.webp":"fc47d370","部屋と階/h_knight_desk.webp":"66810b4f","部屋と階/h_knight_drink.webp":"64ea5625","部屋と階/h_knight_extra.webp":"2f7f7dbd","部屋と階/h_mage_desk.webp":"3b935b6e","部屋と階/h_mage_drink.webp":"291b6f06","部屋と階/h_mage_extra.webp":"fe266704","部屋と階/h_maid_desk.webp":"d2743d63","部屋と階/h_maid_drink.webp":"894a2bb7","部屋と階/h_maid_extra.webp":"83dbeea2","部屋と階/h_matcha.webp":"c4938d35","部屋と階/h_parfait.webp":"4efa964d","部屋と階/h_pet_cat.webp":"e51d461c","部屋と階/h_ranger_desk.webp":"19d0d2be","部屋と階/h_ranger_extra.webp":"aa1fdae4","部屋と階/h_room_1f.webp":"b7327d29","部屋と階/h_side_garden.webp":"830fa17d","占い/小物_my_herb_witch.webp":"ae3870a7","パーティ編成/C_ヒナタ.webp":"0fd86be6","パーティ編成/C_ミスト.webp":"9dc876fe","パーティ編成/C_奈央.webp":"67d272de","パーティ編成/C_愛莉.webp":"4b66ff76","パーティ編成/写真_ヒナタ.jpg":"d9b08637","パーティ編成/写真_ミスト.jpg":"b26a9e99","パーティ編成/写真_奈央.jpg":"5cef6a65","パーティ編成/写真_愛莉.jpg":"28fbdfbe","試着室/C_ヒナタ.webp":"0fd86be6","試着室/C_ミスト.webp":"9dc876fe","試着室/C_奈央.webp":"67d272de","試着室/C_愛莉.webp":"4b66ff76","試着室/ヒナタ_ちび.webp":"2d26cb19","試着室/ヒナタ_ちび2.webp":"0fb639ed","試着室/ミスト_ちび.webp":"4cc33355","試着室/ミスト_ちび2.webp":"988604fe","試着室/奈央_ちび.webp":"f7dffe96","試着室/奈央_ちび2.webp":"b9f89ce7","試着室/奈央_ちび3.webp":"a5fd468d","試着室/愛莉_ちび.webp":"d29fa6fb","試着室/愛莉_ちび2.webp":"9bd540e6","試着室/扉_試着室_3.webp":"1684ca0e","試着室/試着_ミスト_騎士_立つ.webp":"88d24a68","試着室/試着_愛莉_ドレス_寝る.webp":"0887bd81","試着室/試着_愛莉_ドレス_座る.webp":"8f657b3c","試着室/試着_愛莉_ドレス_歩く.webp":"7c26773f","試着室/試着_愛莉_ドレス_立つ.webp":"89d00b89","ミストの伝説/ミスト_ちび.webp":"4cc33355","朝の作戦会議/愛莉_白いドレス.webp":"9bd540e6","朝の作戦会議/愛莉_立つ.webp":"4b66ff76","朝の作戦会議/背景_relax.webp":"4dd6d5f1","朝の作戦会議/部屋_縦_war.webp":"b81a7c76","朝の作戦会議/顔_愛莉.jpg":"cda101d1","朝の作戦会議/飾り_作戦会議_1.webp":"3a4b0783","朝の作戦会議/飾り_作戦会議_2.webp":"a40f42ce","朝の作戦会議/飾り_作戦会議_枠.webp":"2ab96758","個室/c_airi.webp":"619e70d5","個室/c_hinata.webp":"0aeb7942","個室/c_mist.webp":"c75a39fa","個室/c_nao.webp":"6b1e681a","個室/chibi_airi.webp":"7c88eab6","個室/chibi_hinata.webp":"7801723e","個室/chibi_mist.webp":"4de16a1d","個室/chibi_nao.webp":"3e79de8d","個室/matcha.webp":"e26ee56f","個室/montblanc.webp":"8aca0b64","個室/my_door_fitting.webp":"1684ca0e","個室/my_knight_bed.webp":"aed99c55","個室/my_knight_desk.webp":"0fa9d5fe","個室/my_knight_door.webp":"efade1dd","個室/my_knight_dresser.webp":"ed7a2650","個室/my_knight_dresser_side.webp":"0d72b275","個室/my_knight_drink.webp":"d0620817","個室/my_knight_extra.webp":"c69a85dc","個室/my_knight_extra_side.webp":"c69a85dc","個室/my_knight_shelf.webp":"4c0f0e1d","個室/my_knight_window.webp":"8b271315","個室/my_mage_bed.webp":"f118e5b0","個室/my_mage_desk.webp":"41cb009d","個室/my_mage_door.webp":"2b5a7617","個室/my_mage_dresser.webp":"de4ba149","個室/my_mage_dresser_side.webp":"f2adba49","個室/my_mage_drink.webp":"cd73eaf0","個室/my_mage_drink_side.webp":"30ff9447","個室/my_mage_extra.webp":"ac86a77a","個室/my_mage_extra_side.webp":"3930d73a","個室/my_mage_shelf.webp":"f04ba447","個室/my_mage_window.webp":"511cfdaa","個室/my_maid_bed.webp":"419c1eca","個室/my_maid_desk.webp":"b9153664","個室/my_maid_door.webp":"80f58504","個室/my_maid_dresser.webp":"142310c0","個室/my_maid_dresser_side.webp":"c68b5f66","個室/my_maid_drink.webp":"9d998efd","個室/my_maid_extra.webp":"3efc7308","個室/my_maid_extra_side.webp":"7cb0705a","個室/my_maid_shelf.webp":"b26add1e","個室/my_maid_window.webp":"ec636da6","個室/my_ranger_bed.webp":"62af2545","個室/my_ranger_desk.webp":"310de468","個室/my_ranger_door.webp":"6b976b8d","個室/my_ranger_dresser.webp":"193db9a3","個室/my_ranger_dresser_side.webp":"d8eb7185","個室/my_ranger_drink.webp":"32d5c241","個室/my_ranger_extra.webp":"754a82d6","個室/my_ranger_shelf.webp":"608b381a","個室/my_ranger_window.webp":"fc0cd989","個室/my_secret_bed.webp":"b1b0384b","個室/my_secret_box.webp":"0f0d8a9c","個室/my_secret_chandelier.webp":"47c3905e","個室/my_secret_desk.webp":"e43ccef3","個室/my_secret_roomC.webp":"9d21e28a","個室/my_secret_seat.webp":"cff14f47","個室/my_secret_stage.webp":"36a592d9","個室/my_secret_sweets.webp":"e0f9e4ec","個室/parfait.webp":"2db067e1","個室/table.webp":"f46b282c","個室/キス_愛莉_1.webm":"49b4fbce","個室/ダンス_愛莉_1.webm":"75dffe93","個室/ダンス_愛莉_2.webm":"185b17b2","個室/投げキッス_愛莉_1.webm":"258287f2","個室/投げキッス_愛莉_2.webm":"5c56ba78","個室/投げキッス_愛莉_3.webm":"c06f318b","個室/添い寝_愛莉_1.webm":"14a7fe51","個室/添い寝_愛莉_2.webm":"10719aa8","個室/添い寝_愛莉_3.webm":"faf08ada","個室/添い寝_愛莉_4.webm":"f6ca1b0e","個室/耳かき_愛莉_1.webm":"75e8d7b0","リラックスルーム/chibi_airi.webp":"7c88eab6","リラックスルーム/chibi_hinata.webp":"7801723e","リラックスルーム/chibi_mist.webp":"4de16a1d","リラックスルーム/chibi_nao.webp":"3e79de8d","リラックスルーム/fire.webp":"e730261b","リラックスルーム/h_inn_sofa.webp":"904f2031","リラックスルーム/my_knight_shelf.webp":"4c0f0e1d","リラックスルーム/my_mage_bed.webp":"f118e5b0","リラックスルーム/my_mage_window.webp":"511cfdaa","リラックスルーム/my_maid_dresser.webp":"142310c0","リラックスルーム/plant.webp":"505a0306","リラックスルーム/ヒナタ_ちび_仮.webp":"2d26cb19","リラックスルーム/ミスト_ちび_机.webp":"acf457f3","リラックスルーム/奈央_ちび_机.webp":"21335e54","リラックスルーム/小物_relax_table.webp":"d785c237","リラックスルーム/小物_table.webp":"f46b282c","リラックスルーム/愛莉_ちび_机.webp":"d92a9148","リラックスルーム/部屋_縦_relax.webp":"cee1511f","プロフィール/C_ヒナタ.webp":"0fd86be6","プロフィール/C_ミスト.webp":"9dc876fe","プロフィール/C_奈央.webp":"67d272de","プロフィール/C_愛莉.webp":"4b66ff76","プロフィール/写真_ヒナタ.jpg":"d9b08637","プロフィール/写真_ミスト.jpg":"b26a9e99","プロフィール/写真_奈央.jpg":"5cef6a65","プロフィール/写真_愛莉.jpg":"28fbdfbe","プロフィール/壁.jpg":"db523b1d","プロフィール/木目.jpg":"55349563","プロフィール/紙.jpg":"1f8aec8d","カードの塔/airi.webp":"56c07c86","カードの塔/bg1.webp":"4c113832","カードの塔/bg2.webp":"75f99e76","カードの塔/bg3.webp":"5ebab5c4","カードの塔/donguri.webp":"053b3dc7","カードの塔/hinata.webp":"91835c68","カードの塔/hokori.webp":"10f8cd9a","カードの塔/ido.webp":"98f0a097","カードの塔/karasu.webp":"0fcd55b1","カードの塔/kitsune.webp":"b660d7a5","カードの塔/kyubi.webp":"1091a387","カードの塔/mist.webp":"09aebec1","カードの塔/nao.webp":"a7a52df3","カードの塔/nezumi.webp":"2d4811e6","カードの塔/okama.webp":"fbb9183f","カードの塔/oni.webp":"9ce9e210","カードの塔/oomukade.webp":"a1772ee3","カードの塔/oonabe.webp":"6a02aa7a","カードの塔/raijin.webp":"908458df","カードの塔/shishi.webp":"cc5d8106","カードの塔/susu.webp":"09e5e799","カードの塔/tansu.webp":"82b61a92","カードの塔/tokage.webp":"35f21f31","カードの塔/yamabushi.webp":"b9ada725","カードの塔/yorugumo.webp":"7b9515b5","星降りの陣/airi.webp":"56c07c86","星降りの陣/hinata.webp":"91835c68","星降りの陣/kuroryuu.webp":"2934ac21","星降りの陣/mist.webp":"09aebec1","星降りの陣/nao.webp":"a7a52df3","1階案17/f17_c_airi.webp":"2a337832","1階案17/f17_c_hinata.webp":"b4c77780","1階案17/f17_c_mist.webp":"5a424e09","1階案17/f17_c_nao.webp":"fe36d9c9","1階案17/f17_island.webp":"8a1a032f","1階案17/f17_lamp.webp":"a6cd540e","1階案17/f17_lamp_b.webp":"4bfe49e9","1階案17/f17_lamp_p.webp":"dd014df2","1階案17/f17_pendant.webp":"7ba7959a","1階案17/f17_pillar.webp":"b123f2b2","1階案17/f17_plant.webp":"389e0fbb","1階案17/f17_plant_blur.webp":"8cd42d0b","1階案17/f17_rug.webp":"753136c8","1階案17/f17_shelf.webp":"4449dcf4","1階案17/f17_shelf_b.webp":"68f19b52","1階案17/f17_shelf_g.webp":"f3291499","1階案17/f17_shell_2room.webp":"28261414","1階案17/f17_shell_2room_s.webp":"78451c51","1階案17/f17_sky_scenery.webp":"e58454ee","1階案17/f17_sky_scenery_s.webp":"72562428","1階案17/f17_sofa.webp":"6041adb9","1階案17/f17_sofa_g.webp":"eb7bd31b","1階案17/f17_sofa_p.webp":"2edb6f7d","1階案17/f17_table.webp":"7a2e6fa1","1階案17/f17_table_b.webp":"010b0164","1階案17/f17_table_p.webp":"897ba91b","1階案17/f17_table_w.webp":"00c09a4a","1階案17/f17_tv.webp":"c0edcb7e","ショップ/家具_サイドテーブル.webp":"0ead931f","ショップ/家具_サイドテーブルピンク.webp":"427b4d75","ショップ/家具_ソファピンク.webp":"30e2e5d4","ショップ/家具_ソファ反対.webp":"a4e53b98","ショップ/家具_ソファ緑.webp":"6b1b2e77","ショップ/家具_テレビ.webp":"c61f15f1","ショップ/家具_テーブル白.webp":"7a36cd5f","ショップ/家具_テーブル青.webp":"ffd4a904","ショップ/家具_ラグ1.webp":"e82670a8","ショップ/家具_ラグ2.webp":"5e4bdb79","ショップ/家具_ラグ3.webp":"24477c4c","ショップ/家具_ラグ4.webp":"db405975","ショップ/家具_ラグ5.webp":"159aed44","ショップ/家具_ランプピンク.webp":"9fd3f97a","ショップ/家具_ランプ青.webp":"0358f9ec","ショップ/家具_壁紙1.webp":"2116b4e0","ショップ/家具_壁紙2.webp":"32d95a76","ショップ/家具_壁紙3.webp":"55145ffb","ショップ/家具_壁紙4.webp":"c6b757e2","ショップ/家具_壁紙5.webp":"89da561e","ショップ/家具_床1.webp":"52fa8381","ショップ/家具_床2.webp":"7a779bd6","ショップ/家具_床3.webp":"6c1991a6","ショップ/家具_床4.webp":"5bf065b4","ショップ/家具_床5.webp":"740e8592","ショップ/家具_本棚緑.webp":"9302be3f","ショップ/家具_本棚青.webp":"a89fa33a","ショップ/家具_観葉植物1.webp":"8d8f1690","ショップ/家具_観葉植物2.webp":"b4c7c5c3","ショップ/家具_観葉植物3.webp":"f6a57a83","ショップ/家具_観葉植物4.webp":"eb39aff0","ショップ/家具_観葉植物5.webp":"74030436","ショップ/見くらべ.png":"8c8b4f6a","ショップ/見くらべ2.png":"814fb52d"};
const 殻の棚 = 'honkan-' + 版;
const 絵の棚 = 'honkan-絵-固定1'; // 頼み980: 名前に版を入れない（絵が1枚変わっても全部取り直さない）。中身の入れ替えは 絵を整える
const 印の鍵 = 'https://honkan.invalid/__印'; // 棚の中に、印の一覧（JSON）をしまっておく鍵
// 一度書いたら変わらないもの（曲・声・動く絵の .mp3 .m4a .ogg .mp4 .webm）の棚。殻の版が変わっても捨てない（2026-11-08 けんじの頼み16・作業係W）
// 名前に作った日や版が入っていて、同じ名前の中身は書き直さない決まりなので、1回取ったら手もとから出す。とちゅうから読む頼み（Range）も、棚の中身から切って返す
const 一度の棚 = 'honkan-一度-1';
// 宿の字（Google Fonts の Kaisei Decol。頼み484）の棚。字の中身は名前ごとに変わらないので、1回取ったら手もとから出す。殻の版が変わっても捨てない
const 字の棚 = 'honkan-字-1';
// 頼み1013 写真・動画の共有（スマホの共有 → 本館すぐ開く版）: 共有で POST された品を、この棚に置いて ./?share=1 へ戻す。画面（殻）が読んで絵日記に貼り、棚から消す。殻の版が変わっても捨てない
const 共有の棚 = 'honkan-共有-1';
const 共有の鍵 = 'https://honkan.invalid/__共有/';

const 絶対 = (u) => new URL(u, self.location.href).href;
function 印を読む(c) { return c.match(印の鍵).then((r) => (r ? r.json() : null)).catch(() => null); }
function 印を書く(c, 表) { return c.put(印の鍵, new Response(JSON.stringify(表), { headers: { 'Content-Type': 'application/json' } })); }
// 殻のファイルを用意する: 殻の印が同じものは、古い殻の棚から写す（取りに行かない）。ちがう・ない分だけ配り元から取る
function 殻を用意する() {
  return Promise.all([caches.open(殻の棚), caches.keys()]).then(([c, ks]) => {
    const 古い = ks.filter((k) => k.startsWith('honkan-shell-') && k !== 殻の棚);
    return Promise.all(古い.map((k) => caches.open(k).then((o) => 印を読む(o).then((表) => (表 ? { 棚: o, 表 } : null))).catch(() => null))).then((l) => {
      const 元 = l.filter(Boolean), 表 = {};
      return Promise.all(殻.map((u, i) => {
        const 印 = 殻の印[u];
        const 取る = () => c.add(new Request(u, { cache: 'reload' })).then(() => { if (印) 表[u] = 印; }).catch((er) => { if (i < 9) throw er; });
        const 持ち = 印 ? 元.find((x) => x.表[u] === 印) : null;
        if (!持ち) return 取る();
        return 持ち.棚.match(絶対(u)).then((hit) => (hit ? c.put(絶対(u), hit).then(() => { 表[u] = 印; }) : 取る())).catch(取る);
      })).then(() => 印を書く(c, 表));
    });
  });
}
// 殻の棚の1つが、取り直して変わっていたら、その印を外す（印と中身がずれたまま、次の版に写さないため）
function 印を外す(c, 鍵) {
  const url = typeof 鍵 === 'string' ? 絶対(鍵) : 鍵.url;
  return 印を読む(c).then((表) => {
    if (!表) return;
    let 変 = false;
    殻.forEach((u) => { if (表[u] && (絶対(u) === url || (u === './' && url === 絶対('index.html')))) { delete 表[u]; 変 = true; } });
    if (変) return 印を書く(c, 表);
  });
}
// 絵: 棚の名前は変えない。前の絵の印と同じ絵だけ残し、変わった・消えた・印のない絵を捨てる
function 絵の鍵(url) {
  const p = decodeURIComponent(new URL(url).pathname), i = p.indexOf('/honkan/塊/');
  if (i < 0) return null;
  const m = /^([^/]+)\/絵\/(.+)$/.exec(p.slice(i + '/honkan/塊/'.length));
  return m ? m[1] + '/' + m[2] : null;
}
function 絵を整える() {
  return caches.open(絵の棚).then((c) => 印を読む(c).then((古) => c.keys().then((rs) => Promise.all(rs.map((r) => {
    if (r.url === 印の鍵) return;
    const k = 絵の鍵(r.url);
    if (古 && k && 絵の印[k] && 古[k] === 絵の印[k]) return;
    return c.delete(r, { ignoreSearch: true });
  }))).then(() => 印を書く(c, 絵の印))));
}

self.addEventListener('install', (e) => {
  // 殻6（2026-11-09 頼み99）: 古い写し（ブラウザの手もと）を使わず、かならず配り元から取り直す
  // 元なし（頼み203 殻22）: 1つ取れないだけで番頭さんが入れ替われず、古い版のまま止まる（addAll は全部か0）。
  //   画面のもと（最初の9つ: index・殻・根幹・帳面など）は全部そろわないと入れ替えない。塊の .js は取れなかった分だけ、開いたときに配り元から取る
  e.waitUntil(殻を用意する().then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(絵を整える().catch(() => {}).then(() => caches.keys())
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('honkan-') && k !== 殻の棚 && k !== 絵の棚 && k !== 一度の棚 && k !== 字の棚 && k !== 共有の棚).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll()).then((cs) => cs.forEach((c) => c.postMessage({ 番頭: '新しい版', 版 }))));
});

function 書きを待つ(書, r) { return Promise.resolve(書).then(() => r); }
// 頼み1553 段8: 塊の .js の取り直しの間引き。同じ塊を 確認の間 のうちに確かめたなら、棚のものをそのまま出す（取りに行かない）
//   表は棚の中に1つだけしまう（書くのは、ひと続きの読みごとに1回）。殻の版が変わると棚も新しくなるので、表も空から始まる。
//   塊が変わったときは sw.js の版が変わり、入れ替わりのとき 殻を用意する が取り直す。殻のファイル（index・殻.js など）は間引かない
const 確認の鍵 = 'https://honkan.invalid/__確認';
const 確認の間 = 30 * 60 * 1000;
let 確認表 = null, 確認の読み = null, 確認の書き待ち = null;
function 確認を読む(c) {
  if (!確認の読み) 確認の読み = c.match(確認の鍵).then((r) => (r ? r.json() : null)).catch(() => null).then((t) => { 確認表 = t && typeof t === 'object' ? t : {}; return 確認表; });
  return 確認の読み;
}
function 確認を書く(c, e) {
  if (確認の書き待ち) return;
  確認の書き待ち = new Promise((ok) => setTimeout(ok, 500)).then(() => {
    確認の書き待ち = null;
    const n = Date.now();
    Object.keys(確認表).forEach((k) => { if (n - 確認表[k] > 確認の間) delete 確認表[k]; });
    return c.put(確認の鍵, new Response(JSON.stringify(確認表), { headers: { 'Content-Type': 'application/json' } })).catch(() => {});
  });
  e.waitUntil(確認の書き待ち);
}
function 棚から出す(e, 棚, 鍵, 間引く) {
  return caches.open(棚).then((c) => c.match(鍵).then((hit) => {
    if (hit && 間引く) {
      return 確認を読む(c).then((表) => {
        const n = Date.now(), 前 = 表[e.request.url];
        if (前 && n >= 前 && n - 前 < 確認の間) return hit;
        表[e.request.url] = n;
        確認を書く(c, e);
        return 取り直して出す(e, 棚, 鍵, c, hit, 表);
      });
    }
    return 取り直して出す(e, 棚, 鍵, c, hit, null);
  }));
}
function 取り直して出す(e, 棚, 鍵, c, hit, 表) {
  {
    // 頼み980: 配り元の ETag が棚のものと同じなら（変わっていない）書き直さない
    let 書き = null;
    const 取り直す = fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok && r.status === 200) {
        const a = hit && hit.headers.get('etag'), b = r.headers.get('etag');
        if (!(a && b && a === b)) {
          書き = c.put(鍵, r.clone()).then(() => (hit && 棚 === 殻の棚 ? 印を外す(c, 鍵) : null)).catch(() => {});
          if (hit && 棚 === 殻の棚 && !表 && 確認表) 確認表 = {}; // 殻のファイルが変わっていた → 塊もまた確かめる
        }
      } else if (表) delete 表[e.request.url];
      return r;
    }, (er) => { if (表) delete 表[e.request.url]; throw er; });
    // 頼み1302: 網がつながっていれば、新しい版を最大1.5秒だけ待つ（開いた最初の瞬間に古い画面が出ないように）。間に合わなければ棚のものを出し、棚の書き直しは裏で続ける
    if (hit) {
      e.waitUntil(取り直す.then(() => 書き).catch(() => {}));
      return Promise.race([取り直す.then((r) => (r && r.ok && r.status === 200 ? 書きを待つ(書き, r) : hit)).catch(() => hit), new Promise((ok) => setTimeout(() => ok(hit), 1500))]);
    }
    return 取り直す;
  }
}
// 一度の棚: あれば棚から（Range なら切って 206）。なければ、まるごと取って棚にしまってから返す（失敗したら、ふつうに通す）
function 一度の棚から(e) {
  const 鍵 = e.request.url.split('#')[0].split('?')[0], 範囲 = e.request.headers.get('range');
  return caches.open(一度の棚).then((c) => c.match(鍵).then((hit) => {
    const 出す = (r) => (範囲 ? 切って出す(r, 範囲) : r);
    if (hit) return 出す(hit);
    return fetch(鍵).then((r) => {
      if (!(r.ok && r.status === 200)) return 範囲 ? fetch(e.request) : r;
      return c.put(鍵, r.clone()).catch(() => {}).then(() => 出す(r));
    });
  })).catch(() => fetch(e.request));
}
function 切って出す(r, 範囲) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(範囲.trim());
  return r.arrayBuffer().then((b) => {
    const n = b.byteLength;
    let a = m && m[1] !== '' ? +m[1] : (m && m[2] !== '' ? Math.max(0, n - +m[2]) : 0);
    let z = m && m[1] !== '' && m[2] !== '' ? Math.min(+m[2], n - 1) : n - 1;
    if (!m || a >= n || a > z) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Content-Range': 'bytes ' + a + '-' + z + '/' + n, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
  });
}
// ---- バックグラウンド同期（2026-11-10 頼み: 送ってすぐアプリを閉じても届くように）
// 画面が 'honkan-送り待ち' を頼んでおくと、電波が戻ったときにブラウザが番頭さんを起こす。番頭さんは箱の送り待ちを古い順に JSON の口へ送る
// 鍵は画面が箱の '写し' に写したもの（番頭さんは localStorage を読めない）。届かなかったら投げて、ブラウザにもう一度起こしてもらう
try { importScripts('手もとの箱.js'); } catch (e) { /* 箱がないときは同期だけ止まる（画面を開いたときに橋で流れる） */ }
self.addEventListener('sync', (e) => {
  if (e.tag !== 'honkan-送り待ち' || !self.手もとの箱) return;
  const 箱P = self.手もとの箱.箱を開く('honkan-tenomoto');
  e.waitUntil(箱P.then((箱) => 箱.読む('写し', '殻/JSONの口').then((口) => {
    if (!口 || !口.鍵) return; // 鍵がまだない → 次に画面を開いたとき橋で流す
    const 列 = self.手もとの箱.送り待ちの列(箱, (手紙) => self.手もとの箱.口へ送る(口, 手紙, fetch));
    return 列.流す().then((r) => { if (r && r.残り > 0 && !e.lastChance) throw new Error('まだ ' + r.残り + ' 通'); });
  })));
});
// 頼み484: 宿の字。棚にあれば出すだけ。なければ取って、ちゃんと取れた（200・中身が見える）ものだけしまう。取れなければ字なしで出る（ほかの字で描く）
function 字の棚から(e) {
  return caches.open(字の棚).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok && r.status === 200 && r.type !== 'opaque') c.put(e.request, r.clone()).catch(() => {});
    return r;
  }))).catch(() => fetch(e.request));
}

// 共有の受け口: 前の分は消してから、今回の品を 0,1,2… で置く（名前・型は頭に）。取れなくても画面へは戻す（?share=0）
function 共有を受ける(e) {
  return e.request.formData().then((fd) => caches.open(共有の棚).then((c) => c.keys().then((ks) => Promise.all(ks.map((k) => c.delete(k)))).then(() => {
    const 品 = fd.getAll('media').filter((f) => f && typeof f === 'object' && f.size > 0);
    return Promise.all(品.map((f, i) => c.put(共有の鍵 + i, new Response(f, { headers: { 'Content-Type': f.type || 'application/octet-stream', 'X-Honkan-Name': encodeURIComponent(f.name || ('共有' + i)) } })))).then(() => 品.length);
  }))).catch(() => 0).then((n) => Response.redirect('./?share=' + n, 303));
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method === 'POST' && u.origin === location.origin && /\/share-target$/.test(u.pathname)) { e.respondWith(共有を受ける(e)); return; } // 頼み1013
  if (e.request.method === 'GET' && (u.origin === 'https://fonts.googleapis.com' || u.origin === 'https://fonts.gstatic.com')) { e.respondWith(字の棚から(e)); return; } // 頼み484: 宿の字
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // GAS・外 は通す
  const p = decodeURIComponent(u.pathname);
  if (p.includes('/honkan/塊/') && /\.(mp3|m4a|ogg|mp4|webm)$/i.test(p)) { e.respondWith(一度の棚から(e)); return; } // 頼み16: 一度書いたら変わらないもの
  if (e.request.headers.has('range')) return; // ほかの とちゅうから は通す
  if (p.includes('/honkan/pwa/')) {
    const 鍵 = e.request.mode === 'navigate' ? 'index.html' : e.request;
    // 頼み1553 段8: icon.svg は棚にあれば出すだけ（1回の起動で十数回も取り直していた）。変わったときは版の入れ替わりで届く。棚になければ ふつうに取る
    const 出す = /\/icon\.svg$/.test(p) && e.request.mode !== 'navigate'
      ? caches.open(殻の棚).then((c) => c.match(e.request)).then((hit) => hit || 棚から出す(e, 殻の棚, 鍵))
      : 棚から出す(e, 殻の棚, 鍵);
    e.respondWith(出す.catch(() => new Response('<meta charset="utf-8"><p style="font:16px sans-serif;padding:24px">電波がなくて、まだ宿の画面を覚えていないよ。一度つながるところで開いてね</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    return;
  }
  if (!p.includes('/honkan/塊/')) return;            // 玄関・古い宿は通す
  if (/\.js$/.test(p)) { e.respondWith(棚から出す(e, 殻の棚, e.request, true)); return; }
  if (/\/(絵)\//.test(p) && !/\.(mp3|m4a|ogg|mp4|webm)$/i.test(p)) {
    // 絵: 棚にあれば出すだけ（同じ名前の絵は描き直さない決まり。版が変わったとき、変わった絵だけ 絵を整える で捨てる）
    // 頼み1302: URL の ?v= も見比べる（前は ignoreSearch で、絵の版を上げても古い絵が出続けた）
    e.respondWith(caches.open(絵の棚).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok && r.status === 200) c.put(e.request, r.clone()).catch(() => {}); return r; }))));
  }
});
