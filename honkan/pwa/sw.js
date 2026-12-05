// 本館の殻の見張り役（service worker・殻2 2026-11-08 作業係V。殻1 は作業係T）
// たとえ: 宿の入り口にいる番頭さん。画面は、先に手もとの棚から出し（すぐ開く）、裏で新しい版があるか見に行く。
// - 殻と本館の部品（根幹・塊の .js）: 版つきの棚。棚から先に出す → 裏で取り直す（次に開いたとき新しい版）
// - 絵: 絵だけの棚（殻の版が変わっても捨てない。絵の一覧が変わったときだけ入れ替える。毎回は取りに行かない）
// - 曲・声・動く絵（.mp3 .m4a .ogg .mp4 .webm）: 一度の棚（殻3 頼み16。1回取ったら手もとから。Range も棚から切って返す）
// - データ（GAS）: 番頭さんは触らない（画面が手もとの箱=IndexedDB に写しをしまう）。書庫の本文もここを通らない
// 下の5行は 殻の組み立て.js が書き換える（部品の中身から作った印・部品の一覧・絵の一覧から作った印・ファイルごとの印・絵ごとの印）
// 頼み980 宿の速さ: 版が変わっても、中身が変わっていないものは取り直さない。殻のファイルは 殻の印 が同じなら古い棚から写す。絵は棚の名前を変えず、印が変わった絵だけ捨てる
const 版 = "shell-3-ed82718d";
const 殻 = ["./","index.html","殻.js","手もとの箱.js","根幹.js","根幹.css","帳面.js","manifest.webmanifest","icon.svg","../塊/ハンズフリー/ハンズフリー.js","../塊/チャット/チャット.js","../塊/マスコット/マスコット.js","../塊/部屋と階/部屋と階.js","../塊/BGM/BGM.js","../塊/クエストの掲示板/クエストの掲示板.js","../塊/質問の板/質問の板.js","../塊/占い/占い.js","../塊/パーティ編成/パーティ編成.js","../塊/試着室/試着室.js","../塊/ミストの伝説/ミストの伝説.js","../塊/ファミコン/ファミコン.js","../塊/副業の管理画面/副業の管理画面.js","../塊/朝の作戦会議/朝の作戦会議.js","../塊/手紙箱/手紙箱.js","../塊/個室/個室.js","../塊/リラックスルーム/リラックスルーム.js","../塊/郵便箱/郵便箱.js","../塊/知識の書庫/知識の書庫.js","../塊/プロフィール/プロフィール.js","../塊/絵日記/絵日記.js","../塊/予定とやること/予定とやること.js","../塊/家計簿/家計簿.js","../塊/巻物/巻物.js","../塊/カードの塔/カードの塔.js","../塊/ふたりの冒険/ふたりの冒険.js","../塊/お願い事/お願い事.js","../塊/ホワイトボード/ホワイトボード.js","../塊/カレンダー/カレンダー.js","../塊/レシピブック/レシピブック.js","../塊/デザイン帳/デザイン帳.js","../塊/受け渡し箱/受け渡し箱.js","../塊/星降りの陣/星降りの陣.js","../塊/株の見張り/株の見張り.js","../塊/石ころ/石ころ.js","../塊/頼みの番号表/頼みの番号表.js","../塊/目標100/目標100.js","../塊/1階案17/1階案17.js","../塊/ショップ/ショップ.js","../塊/みんなの集まり/みんなの集まり.js","../塊/暮らしの台本/暮らしの台本.js","../塊/みんなの仲/みんなの仲.js","../塊/みんなのご飯/みんなのご飯.js"];
const 絵の版 = "e-7f49531c";
const 殻の印 = {"./":"cf8c76bb","index.html":"cf8c76bb","殻.js":"80c39efd","手もとの箱.js":"4d69a9b5","根幹.js":"547e01d9","根幹.css":"24203e97","帳面.js":"c1e885af","manifest.webmanifest":"a8f20802","icon.svg":"a6e9f968","../塊/ハンズフリー/ハンズフリー.js":"a466a324","../塊/チャット/チャット.js":"72b74256","../塊/マスコット/マスコット.js":"4026846d","../塊/部屋と階/部屋と階.js":"3f4a00d5","../塊/BGM/BGM.js":"5541cf3a","../塊/クエストの掲示板/クエストの掲示板.js":"9c8362ec","../塊/質問の板/質問の板.js":"a9ef8bd0","../塊/占い/占い.js":"45d19dba","../塊/パーティ編成/パーティ編成.js":"6e5168c2","../塊/試着室/試着室.js":"95cf31f0","../塊/ミストの伝説/ミストの伝説.js":"781b2606","../塊/ファミコン/ファミコン.js":"38d5dd5a","../塊/副業の管理画面/副業の管理画面.js":"a519fab1","../塊/朝の作戦会議/朝の作戦会議.js":"0e3d2d99","../塊/手紙箱/手紙箱.js":"021e41d0","../塊/個室/個室.js":"2c3d0ada","../塊/リラックスルーム/リラックスルーム.js":"104a1d14","../塊/郵便箱/郵便箱.js":"a9ca0874","../塊/知識の書庫/知識の書庫.js":"dcfad513","../塊/プロフィール/プロフィール.js":"8b9b113a","../塊/絵日記/絵日記.js":"e5b9c8b8","../塊/予定とやること/予定とやること.js":"8b691d18","../塊/家計簿/家計簿.js":"c4186fdb","../塊/巻物/巻物.js":"a9f4f777","../塊/カードの塔/カードの塔.js":"1a665a62","../塊/ふたりの冒険/ふたりの冒険.js":"475f83e5","../塊/お願い事/お願い事.js":"accc3b6e","../塊/ホワイトボード/ホワイトボード.js":"e106d785","../塊/カレンダー/カレンダー.js":"e76f1ec7","../塊/レシピブック/レシピブック.js":"a4f1f53f","../塊/デザイン帳/デザイン帳.js":"9d98f44c","../塊/受け渡し箱/受け渡し箱.js":"4644357e","../塊/星降りの陣/星降りの陣.js":"58bf2b95","../塊/株の見張り/株の見張り.js":"32fb6b34","../塊/石ころ/石ころ.js":"07cf7f6c","../塊/頼みの番号表/頼みの番号表.js":"83690b68","../塊/目標100/目標100.js":"78137ea9","../塊/1階案17/1階案17.js":"f375b51d","../塊/ショップ/ショップ.js":"54a665cd","../塊/みんなの集まり/みんなの集まり.js":"b3ec90ac","../塊/暮らしの台本/暮らしの台本.js":"5736ae44","../塊/みんなの仲/みんなの仲.js":"91a606ae","../塊/みんなのご飯/みんなのご飯.js":"8f5973f3"};
const 絵の印 = {"ハンズフリー/愛莉_立つ.webp":"4b66ff76","ハンズフリー/背景_relax.webp":"4dd6d5f1","マスコット/C_ヒナタ.webp":"0fd86be6","マスコット/C_ミスト.webp":"9dc876fe","マスコット/C_奈央.webp":"67d272de","マスコット/C_愛莉.webp":"4b66ff76","マスコット/ヒナタ_ちび.webp":"2d26cb19","マスコット/ヒナタ_ちび2.webp":"0fb639ed","マスコット/ミスト_ちび.webp":"4cc33355","マスコット/ミスト_ちび2.webp":"988604fe","マスコット/奈央_ちび.webp":"f7dffe96","マスコット/奈央_ちび2.webp":"b9f89ce7","マスコット/愛莉_ちび.webp":"d29fa6fb","マスコット/愛莉_ちび2.webp":"9bd540e6","部屋と階/h_c_airi.webp":"619e70d5","部屋と階/h_c_hinata.webp":"0aeb7942","部屋と階/h_c_mist.webp":"c75a39fa","部屋と階/h_c_nao.webp":"6b1e681a","部屋と階/h_chibi_airi.webp":"7c88eab6","部屋と階/h_chibi_hinata.webp":"7801723e","部屋と階/h_chibi_mist.webp":"4de16a1d","部屋と階/h_chibi_nao.webp":"3e79de8d","部屋と階/h_door_exit.webp":"82cc3d3f","部屋と階/h_door_knight.webp":"a5ad2283","部屋と階/h_door_mage.webp":"079c5441","部屋と階/h_door_maid.webp":"6e0f1413","部屋と階/h_door_ranger.webp":"91e32e81","部屋と階/h_famicom.svg":"bc14f0cd","部屋と階/h_fg_leaves.webp":"1a40eccc","部屋と階/h_h3_farm.webp":"3601ac09","部屋と階/h_h3_planter.webp":"359d7b47","部屋と階/h_h3_planter2.webp":"ca7f0577","部屋と階/h_h3_pond.webp":"7fb1ddbc","部屋と階/h_h3f_2f_flowerdesk.webp":"74fda46c","部屋と階/h_h3f_2f_painting.webp":"55087c29","部屋と階/h_h3f_2f_pot.webp":"231ccda0","部屋と階/h_h3f_2f_shelf.webp":"74489b46","部屋と階/h_h3f_2f_sofa.webp":"e1c36d09","部屋と階/h_h3f_2f_table.webp":"acfd38f3","部屋と階/h_h3f_2f_trunk.webp":"c8fbcc64","部屋と階/h_h3f_b1_barrels.webp":"50154e8f","部屋と階/h_h3f_b1_bookpile.webp":"6793575d","部屋と階/h_h3f_b1_cheese.webp":"a1cb6690","部屋と階/h_h3f_b1_crates.webp":"a843dc7e","部屋と階/h_h3f_b1_lamp.webp":"45e74f19","部屋と階/h_h3f_b1_tasting.webp":"86437bdf","部屋と階/h_h3f_b1_wine.webp":"f8189b50","部屋と階/h_inn3_bench.webp":"31a54d50","部屋と階/h_inn3_books.webp":"b1a3ed38","部屋と階/h_inn3_reception.webp":"dfadd433","部屋と階/h_inn3_trophy.webp":"1c247d01","部屋と階/h_inn_barrel.webp":"92c0c635","部屋と階/h_inn_board.webp":"41a264bd","部屋と階/h_inn_clock.webp":"f9ed5ea1","部屋と階/h_inn_counter.webp":"2dc0c5b8","部屋と階/h_inn_fire.webp":"e730261b","部屋と階/h_inn_lamp.webp":"9e0dc317","部屋と階/h_inn_letterbox.webp":"f3308f15","部屋と階/h_inn_plant.webp":"505a0306","部屋と階/h_inn_sofa.webp":"904f2031","部屋と階/h_inn_table.webp":"fc47d370","部屋と階/h_knight_desk.webp":"66810b4f","部屋と階/h_knight_drink.webp":"64ea5625","部屋と階/h_knight_extra.webp":"2f7f7dbd","部屋と階/h_mage_desk.webp":"3b935b6e","部屋と階/h_mage_drink.webp":"291b6f06","部屋と階/h_mage_extra.webp":"fe266704","部屋と階/h_maid_desk.webp":"d2743d63","部屋と階/h_maid_drink.webp":"894a2bb7","部屋と階/h_maid_extra.webp":"83dbeea2","部屋と階/h_matcha.webp":"c4938d35","部屋と階/h_parfait.webp":"4efa964d","部屋と階/h_pet_cat.webp":"e51d461c","部屋と階/h_ranger_desk.webp":"19d0d2be","部屋と階/h_ranger_extra.webp":"aa1fdae4","部屋と階/h_room_1f.webp":"b7327d29","部屋と階/h_room_2f.webp":"59d45669","部屋と階/h_room_b1.webp":"2a642b5d","部屋と階/h_side_garden.webp":"830fa17d","部屋と階/h_side_library.webp":"ff005b20","部屋と階/h_side_veranda.webp":"abc0b802","部屋と階/h_stair_1to2.webp":"7540de88","部屋と階/h_stair_1tob1.webp":"ff13fbe8","部屋と階/h_stair_2to1.webp":"bd9af32a","部屋と階/h_stair_b1to1.webp":"285aabb6","部屋と階/out_fairy.webp":"afe5a639","部屋と階/out_herb.webp":"d2c7420c","部屋と階/out_star.webp":"f8474fc5","部屋と階/p_door_exit.webp":"460484e9","部屋と階/p_fairy_flowers.webp":"5875e939","部屋と階/p_fairy_lamp.webp":"41bf6f75","部屋と階/p_fairy_sign.webp":"efd8f01b","部屋と階/p_herb_books.webp":"03a7a80d","部屋と階/p_herb_counter.webp":"613942ce","部屋と階/p_herb_crystal.webp":"4c31d0d7","部屋と階/p_herb_witch.webp":"ae3870a7","部屋と階/p_star_flower.webp":"6f0e1e1d","部屋と階/p_star_lantern.webp":"63c7189b","占い/小物_my_herb_witch.webp":"ae3870a7","パーティ編成/C_ヒナタ.webp":"0fd86be6","パーティ編成/C_ミスト.webp":"9dc876fe","パーティ編成/C_奈央.webp":"67d272de","パーティ編成/C_愛莉.webp":"4b66ff76","パーティ編成/写真_ヒナタ.jpg":"d9b08637","パーティ編成/写真_ミスト.jpg":"b26a9e99","パーティ編成/写真_奈央.jpg":"5cef6a65","パーティ編成/写真_愛莉.jpg":"28fbdfbe","試着室/C_ヒナタ.webp":"0fd86be6","試着室/C_ミスト.webp":"9dc876fe","試着室/C_奈央.webp":"67d272de","試着室/C_愛莉.webp":"4b66ff76","試着室/ヒナタ_ちび.webp":"2d26cb19","試着室/ヒナタ_ちび2.webp":"0fb639ed","試着室/ミスト_ちび.webp":"4cc33355","試着室/ミスト_ちび2.webp":"988604fe","試着室/奈央_ちび.webp":"f7dffe96","試着室/奈央_ちび2.webp":"b9f89ce7","試着室/奈央_ちび3.webp":"a5fd468d","試着室/愛莉_ちび.webp":"d29fa6fb","試着室/愛莉_ちび2.webp":"9bd540e6","試着室/扉_試着室_3.webp":"1684ca0e","試着室/試着_ミスト_騎士_立つ.webp":"88d24a68","試着室/試着_愛莉_ドレス_寝る.webp":"0887bd81","試着室/試着_愛莉_ドレス_座る.webp":"8f657b3c","試着室/試着_愛莉_ドレス_歩く.webp":"7c26773f","試着室/試着_愛莉_ドレス_立つ.webp":"89d00b89","ミストの伝説/ミスト_ちび.webp":"4cc33355","朝の作戦会議/愛莉_白いドレス.webp":"9bd540e6","朝の作戦会議/愛莉_立つ.webp":"4b66ff76","朝の作戦会議/背景_relax.webp":"4dd6d5f1","朝の作戦会議/部屋_縦_war.webp":"b81a7c76","朝の作戦会議/顔_愛莉.jpg":"cda101d1","朝の作戦会議/飾り_作戦会議_1.webp":"3a4b0783","朝の作戦会議/飾り_作戦会議_2.webp":"a40f42ce","朝の作戦会議/飾り_作戦会議_枠.webp":"2ab96758","個室/c_airi.webp":"619e70d5","個室/c_hinata.webp":"0aeb7942","個室/c_mist.webp":"c75a39fa","個室/c_nao.webp":"6b1e681a","個室/chibi_airi.webp":"7c88eab6","個室/chibi_hinata.webp":"7801723e","個室/chibi_mist.webp":"4de16a1d","個室/chibi_nao.webp":"3e79de8d","個室/matcha.webp":"e26ee56f","個室/montblanc.webp":"8aca0b64","個室/my_door_fitting.webp":"1684ca0e","個室/my_knight_bed.webp":"aed99c55","個室/my_knight_desk.webp":"0fa9d5fe","個室/my_knight_door.webp":"efade1dd","個室/my_knight_dresser.webp":"ed7a2650","個室/my_knight_dresser_side.webp":"0d72b275","個室/my_knight_drink.webp":"d0620817","個室/my_knight_extra.webp":"c69a85dc","個室/my_knight_extra_side.webp":"c69a85dc","個室/my_knight_shelf.webp":"4c0f0e1d","個室/my_knight_window.webp":"8b271315","個室/my_mage_bed.webp":"f118e5b0","個室/my_mage_desk.webp":"41cb009d","個室/my_mage_door.webp":"2b5a7617","個室/my_mage_dresser.webp":"de4ba149","個室/my_mage_dresser_side.webp":"f2adba49","個室/my_mage_drink.webp":"cd73eaf0","個室/my_mage_drink_side.webp":"30ff9447","個室/my_mage_extra.webp":"ac86a77a","個室/my_mage_extra_side.webp":"3930d73a","個室/my_mage_shelf.webp":"f04ba447","個室/my_mage_window.webp":"511cfdaa","個室/my_maid_bed.webp":"419c1eca","個室/my_maid_desk.webp":"b9153664","個室/my_maid_door.webp":"80f58504","個室/my_maid_dresser.webp":"142310c0","個室/my_maid_dresser_side.webp":"c68b5f66","個室/my_maid_drink.webp":"9d998efd","個室/my_maid_extra.webp":"3efc7308","個室/my_maid_extra_side.webp":"7cb0705a","個室/my_maid_shelf.webp":"b26add1e","個室/my_maid_window.webp":"ec636da6","個室/my_ranger_bed.webp":"62af2545","個室/my_ranger_desk.webp":"310de468","個室/my_ranger_door.webp":"6b976b8d","個室/my_ranger_dresser.webp":"193db9a3","個室/my_ranger_dresser_side.webp":"d8eb7185","個室/my_ranger_drink.webp":"32d5c241","個室/my_ranger_extra.webp":"754a82d6","個室/my_ranger_shelf.webp":"608b381a","個室/my_ranger_window.webp":"fc0cd989","個室/my_secret_bed.webp":"b1b0384b","個室/my_secret_box.webp":"0f0d8a9c","個室/my_secret_chandelier.webp":"47c3905e","個室/my_secret_desk.webp":"e43ccef3","個室/my_secret_seat.webp":"cff14f47","個室/my_secret_stage.webp":"36a592d9","個室/my_secret_sweets.webp":"e0f9e4ec","個室/parfait.webp":"2db067e1","個室/table.webp":"f46b282c","個室/キス_愛莉_1.webm":"49b4fbce","個室/ダンス_愛莉_1.webm":"75dffe93","個室/ダンス_愛莉_2.webm":"185b17b2","個室/投げキッス_愛莉_1.webm":"258287f2","個室/投げキッス_愛莉_2.webm":"5c56ba78","個室/投げキッス_愛莉_3.webm":"c06f318b","個室/添い寝_愛莉_1.webm":"14a7fe51","個室/添い寝_愛莉_2.webm":"10719aa8","個室/添い寝_愛莉_3.webm":"faf08ada","個室/添い寝_愛莉_4.webm":"f6ca1b0e","個室/耳かき_愛莉_1.webm":"75e8d7b0","リラックスルーム/chibi_airi.webp":"7c88eab6","リラックスルーム/chibi_hinata.webp":"7801723e","リラックスルーム/chibi_mist.webp":"4de16a1d","リラックスルーム/chibi_nao.webp":"3e79de8d","リラックスルーム/fire.webp":"e730261b","リラックスルーム/h_inn_sofa.webp":"904f2031","リラックスルーム/my_knight_shelf.webp":"4c0f0e1d","リラックスルーム/my_mage_bed.webp":"f118e5b0","リラックスルーム/my_mage_window.webp":"511cfdaa","リラックスルーム/my_maid_dresser.webp":"142310c0","リラックスルーム/plant.webp":"505a0306","リラックスルーム/ヒナタ_ちび_仮.webp":"2d26cb19","リラックスルーム/ミスト_ちび_机.webp":"acf457f3","リラックスルーム/奈央_ちび_机.webp":"21335e54","リラックスルーム/小物_relax_table.webp":"d785c237","リラックスルーム/小物_table.webp":"f46b282c","リラックスルーム/愛莉_ちび_机.webp":"d92a9148","リラックスルーム/部屋_縦_relax.webp":"cee1511f","プロフィール/C_ヒナタ.webp":"0fd86be6","プロフィール/C_ミスト.webp":"9dc876fe","プロフィール/C_奈央.webp":"67d272de","プロフィール/C_愛莉.webp":"4b66ff76","プロフィール/写真_ヒナタ.jpg":"d9b08637","プロフィール/写真_ミスト.jpg":"b26a9e99","プロフィール/写真_奈央.jpg":"5cef6a65","プロフィール/写真_愛莉.jpg":"28fbdfbe","プロフィール/壁.jpg":"db523b1d","プロフィール/木目.jpg":"55349563","プロフィール/紙.jpg":"1f8aec8d","カードの塔/airi.webp":"56c07c86","カードの塔/bg1.webp":"4c113832","カードの塔/bg2.webp":"75f99e76","カードの塔/bg3.webp":"5ebab5c4","カードの塔/donguri.webp":"053b3dc7","カードの塔/hinata.webp":"91835c68","カードの塔/hokori.webp":"10f8cd9a","カードの塔/ido.webp":"98f0a097","カードの塔/karasu.webp":"0fcd55b1","カードの塔/kitsune.webp":"b660d7a5","カードの塔/kyubi.webp":"1091a387","カードの塔/mist.webp":"09aebec1","カードの塔/nao.webp":"a7a52df3","カードの塔/nezumi.webp":"2d4811e6","カードの塔/okama.webp":"fbb9183f","カードの塔/oni.webp":"9ce9e210","カードの塔/oomukade.webp":"a1772ee3","カードの塔/oonabe.webp":"6a02aa7a","カードの塔/raijin.webp":"908458df","カードの塔/shishi.webp":"cc5d8106","カードの塔/susu.webp":"09e5e799","カードの塔/tansu.webp":"82b61a92","カードの塔/tokage.webp":"35f21f31","カードの塔/yamabushi.webp":"b9ada725","カードの塔/yorugumo.webp":"7b9515b5","星降りの陣/airi.webp":"56c07c86","星降りの陣/hinata.webp":"91835c68","星降りの陣/kuroryuu.webp":"2934ac21","星降りの陣/mist.webp":"09aebec1","星降りの陣/nao.webp":"a7a52df3","1階案17/f17_c_airi.webp":"c94d1865","1階案17/f17_c_hinata.webp":"b23e3ddd","1階案17/f17_c_mist.webp":"48614a47","1階案17/f17_c_nao.webp":"256359e0","1階案17/f17_island.webp":"8237ad87","1階案17/f17_lamp.webp":"af9f0ed8","1階案17/f17_pendant.webp":"417cf003","1階案17/f17_pillar.webp":"4cfd81f0","1階案17/f17_plant.webp":"5af329e7","1階案17/f17_rug.webp":"2087cc83","1階案17/f17_shelf.webp":"194a03e6","1階案17/f17_shell.webp":"b5f8f7be","1階案17/f17_sky_day.webp":"95c9d021","1階案17/f17_sky_day2.webp":"214466d2","1階案17/f17_sky_dusk.webp":"39ae340a","1階案17/f17_sky_night.webp":"ed822f35","1階案17/f17_sofa.webp":"5a22fff6","1階案17/f17_table.webp":"35da5415","ショップ/家具_ラグ1.webp":"d7267203","ショップ/家具_ラグ2.webp":"c68a2196","ショップ/家具_ラグ3.webp":"38005f00","ショップ/家具_ラグ4.webp":"4a765e3e","ショップ/家具_ラグ5.webp":"6bd02c60","ショップ/家具_観葉植物1.webp":"f0dece31","ショップ/家具_観葉植物2.webp":"5e935789","ショップ/家具_観葉植物3.webp":"c42d0746","ショップ/家具_観葉植物4.webp":"33098089","ショップ/家具_観葉植物5.webp":"9951c519","ショップ/見くらべ.png":"8c8b4f6a","ショップ/見くらべ2.png":"814fb52d"};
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

function 棚から出す(e, 棚, 鍵) {
  return caches.open(棚).then((c) => c.match(鍵, { ignoreSearch: true }).then((hit) => {
    // 頼み980: 配り元の ETag が棚のものと同じなら（変わっていない）書き直さない
    let 書き = null;
    const 取り直す = fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok && r.status === 200) {
        const a = hit && hit.headers.get('etag'), b = r.headers.get('etag');
        if (!(a && b && a === b)) 書き = c.put(鍵, r.clone()).then(() => (hit && 棚 === 殻の棚 ? 印を外す(c, 鍵) : null)).catch(() => {});
      }
      return r;
    });
    if (hit) { e.waitUntil(取り直す.then(() => 書き).catch(() => {})); return hit; }
    return 取り直す;
  }));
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
    e.respondWith(棚から出す(e, 殻の棚, 鍵).catch(() => new Response('<meta charset="utf-8"><p style="font:16px sans-serif;padding:24px">電波がなくて、まだ宿の画面を覚えていないよ。一度つながるところで開いてね</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    return;
  }
  if (!p.includes('/honkan/塊/')) return;            // 玄関・古い宿は通す
  if (/\.js$/.test(p)) { e.respondWith(棚から出す(e, 殻の棚, e.request)); return; }
  if (/\/(絵)\//.test(p) && !/\.(mp3|m4a|ogg|mp4|webm)$/i.test(p)) {
    // 絵: 棚にあれば出すだけ（同じ名前の絵は描き直さない決まり。版が変わったとき、変わった絵だけ 絵を整える で捨てる）
    e.respondWith(caches.open(絵の棚).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok && r.status === 200) c.put(e.request, r.clone()).catch(() => {}); return r; }))));
  }
});
