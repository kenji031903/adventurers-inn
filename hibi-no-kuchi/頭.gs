/**
 * 宿の日々の口（2026-12-22 セツナ・ケンジ「昔の宿から離れる」）
 * 毎日使う道具（絵日記・書庫・受け渡し箱・カレンダー・ホワイトボード・進捗…）の読み書きを、門（Cloudflare）から直に受ける 小さな GAS。
 *   前: 門 → JSONの口 → 本館（UrlFetch で2段。1日2万回の枠を食う）　今: 門 → ここ（1段。枠を食わない）
 * ・この下の本体は hibi-no-kuchi/組む.js が、本館の源から 要る関数だけを写して作る（手で直さない。直すのは 本館の源 か、この 頭.gs）
 * ・データの置き場は 本館と同じドライブの同じ場所。引っ越しも写しも要らない（どちらの口から読み書きしても 同じ1つの物）
 * ・鍵は本館と同じ印（マイドライブ直下の 本館_スマホの鍵の印.json の SHA-256）で確かめる。鍵そのものはどこにも書かない
 * ・表（HIBI_道）に無いことは、何もせずに断る。チャットの手紙・AI は ここを通さない
 */
var HIBI_VERSION = 'hibi-17'; // 17: 暦（予定を ほかのカレンダーへ移す＝ジャンルをあとから変える・12-28） 16: 書庫の小絵 が 動画の小さな絵も返す（12-28） 15: 発信の箱（係が置いた発信の束を 宿が切って読む・片づける。受け渡し箱はけんじの受け渡しだけに戻す・12-27） 14: やること/直す（入れたあとのやることの 題と期日を その場で書き直す・12-26） 13: 間柄（宿の愛莉に 二人の間柄を渡す。保管庫の 間柄の記録 と 口調の目安の表 を読むだけ・12-26） 12: 外の株の値に 足し（けんじが画面から足したアメリカの会社。門が渡す・読むだけ・12-26） 11: 書庫の小絵（書庫の一覧の小さな枠に、ドライブが作る小さな絵を まとめて返す。読むだけ・12-26） 10: 返事の絵（パソコンの話す係が返事に付けた絵を、宿のチャットに出す。読むだけ・12-26） 9: 絵日記に写真の名前を足す時、前の文を読みそこねたら書かない（12-25） 8: 石ころ（中身は暗号のまま。前の道は1回2万字までなので、項目が増えるとしまえなくなるため・12-23） 7: 進捗の行の仕分け（本番には出さずにやめた） 6: 書庫の動画（資料室と作品箱の動画を 宿の中で流す。読むだけ・12-23） 5: 書庫に書く（保管庫の本を宿から直す・作る・戻す）と、表・スライド（12-23） 4: 株の見張りに日本の4社（足す物.js が組む時に足す） 3: 外の株の値（アメリカの株のドルの値・12-23） 2: いっしょに書く → Google ドキュメント（12-23）
var HIBI_BODY_MAX = 8 * 1024 * 1024 + 2000; // JSONの口と同じ（画面の上限もこれに合わせてある）
// 書: 1 = 書く道（門は、届いたかどうか分からない時に 前の道で送り直さない）
var HIBI_道 = {
  '絵日記': { '目録': 0, '1日': 0, '写真': 0, 'サムネ': 0, '探す': 0, 'ひな形': 0, '写真を日記へ': 1, 'しまう': 1, '日を動かす': 1, '一度に置く': 1, '写真を消す': 1, '目録づくり': 1, '近くを見る': 1 },
  '知識の書庫': { '一覧': 0, '読む': 0, '木の中': 0, '木を読む': 0, '木の絵': 0 },
  '受け渡し箱': { '一覧': 0, '取り出す': 0, '置く': 1, '片づけ': 1 },
  'カレンダー': { '始め': 0, '月の予定': 0, 'やることの一覧': 0, 'やることを済ませる': 1, 'やることを足す': 1, '予定を入れる': 1, '予定を直す': 1, '予定を消す': 1 },
  '予定とやること': { '暦の一覧': 0 },
  'ホワイトボード': { '読む': 0, '印を見る': 0, '書く': 1, '足す': 1 },
  'デザイン帳': { '目録': 0, '小さい絵': 0, '絵': 0, '足す': 1, '組にする': 1, '直す': 1, '還す': 1, '切り抜く': 1 },
  '占い': { '帳を読む': 0, '帳をしまう': 1 },
  '朝の作戦会議': { '今日': 0 },
  '株の見張り': { '様子': 1, '注文': 1, '取消': 1, '入金': 1, '出金': 1, '設定を書く': 1, 'はじめから': 1, '用語を見た': 1 },
  '試着室': { '動く服の一覧': 0, '動く服の中身': 0 },
  '個室': { '宝箱': 0, '愛莉の気持ち': 0, '動画の一覧': 0, '動画を読む': 0, '動画の題': 1, '動画の並び': 1 },
  '石ころ': { 'ふくろを読む': 0, 'ふくろを作る': 1, 'ふくろを書く': 1, '指を預ける': 1, '指を外す': 1 },
  'セツナの頼み': { '読む': 0, '印': 1 },
  'いっしょに書く': { 'ドキュメントにする': 1, '表かスライドにする': 1 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiDocument_・hibiHyouSlide_）
  '書庫に書く': { '直す': 1, '作る': 1, '戻す': 1, '前の形': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiShoko…）
  '書庫の動画': { '読む': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiShokoDouga_）
  '外の株': { '値': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiSotoNoKabu_）
  '返事の絵': { '読む': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiHenjiNoE_）
  '書庫の小絵': { '読む': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiShokoKoE_）
  '間柄': { '読む': 0 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiAidagara_）
  '暦': { '移し先': 0, '移す': 1 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiKoyomi_）
  'やること': { '直す': 1 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiYarukotoNaosu_）
  '発信の箱': { '一覧': 0, '取り出す': 0, '片づけ': 1 }, // 本館には無い、この口だけの道（差しかえ.gs の hibiHasshin_）
  '根幹': { '進捗の行': 0, '引き出しの質問': 0, '引き出しの知らせ': 0, '引き出しの写し': 0, '引き出しの履歴': 0, '荷の上げ口': 1 }
};
// 塊の窓口を通さない道（本館の innCall と同じ割り当て）
function hibiChoku_(塊, すること) {
  if (塊 === 'いっしょに書く') return すること === 'ドキュメントにする' ? hibiDocument_ : hibiHyouSlide_;
  if (塊 === '外の株') return hibiSotoNoKabu_;
  if (塊 === '書庫に書く') return hibiShoko_(すること);
  if (塊 === '書庫の動画') return hibiShokoDouga_;
  if (塊 === '返事の絵') return hibiHenjiNoE_;
  if (塊 === '書庫の小絵') return hibiShokoKoE_;
  if (塊 === '間柄') return hibiAidagara_;
  if (塊 === '暦') return hibiKoyomi_(すること);
  if (塊 === 'やること') return hibiYarukotoNaosu_;
  if (塊 === '発信の箱') return hibiHasshin_(すること);
  if (塊 === 'セツナの頼み') return すること === '印' ? honkanSetsunaTaskMark_ : function () { return honkanSetsunaTasksRead_(); };
  if (塊 === '根幹') return { '進捗の行': honkanProgressRows_, '引き出しの質問': honkanDrawerQuestions_, '引き出しの知らせ': honkanDrawerNotice_, '引き出しの写し': honkanDrawerCopy_, '引き出しの履歴': honkanDrawerHistory_, '荷の上げ口': honkanDrawerUpload_ }[すること];
  return null;
}
function hibiMado_(塊) {
  return { '絵日記': 塊_絵日記_窓口, '知識の書庫': 塊_知識の書庫_窓口, '受け渡し箱': 塊_受け渡し箱_窓口, 'カレンダー': 塊_カレンダー_窓口, '予定とやること': 塊_予定とやること_窓口, 'ホワイトボード': 塊_ホワイトボード_窓口,
    'デザイン帳': 塊_デザイン帳_窓口, '占い': 塊_占い_窓口, '朝の作戦会議': 塊_朝の作戦会議_窓口, '株の見張り': 塊_株の見張り_窓口, '試着室': 塊_試着室_窓口, '個室': 塊_個室_窓口, '石ころ': 塊_石ころ_窓口 }[塊];
}
function hibiAru_(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function hibiHandle_(本体) {
  if (本体.length > HIBI_BODY_MAX) return { まちがい: '大きすぎる' };
  var m = null; try { m = JSON.parse(本体); } catch (e) { m = null; }
  if (!m || typeof m !== 'object' || typeof m.鍵 !== 'string' || !honkanPhoneKeyOk_(m.鍵)) return { まちがい: '鍵がちがう' };
  var 塊 = String(m.塊 || ''), すること = String(m.すること || ''), d = m.データ == null ? null : m.データ;
  if (塊 === '根幹' && すること === '様子') return { 口: '宿の日々の口', 版: HIBI_VERSION, 元: typeof HIBI_元 === 'undefined' ? '' : HIBI_元 };
  if (!hibiAru_(HIBI_道, 塊) || !hibiAru_(HIBI_道[塊], すること) || !honkanPassNarrow_(塊, すること, d)) return { 道がない: true, まちがい: 'この口にはない道' }; // 門は 前の道へ回す
  try {
    var 口 = hibiChoku_(塊, すること) || hibiMado_(塊)()[すること];
    if (typeof 口 !== 'function') return { 道がない: true, まちがい: 'この口にはない道' };
    var r = 口(d); return r == null ? null : r;
  } catch (x) { return { まちがい: '中で止まった: ' + String(x && x.message || x).slice(0, 80) }; }
}
function doPost(e) {
  var r; try { r = hibiHandle_(String((e && e.postData && e.postData.contents) || '')); } catch (x) { r = { まちがい: '口で止まった' }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput(JSON.stringify({ 口: '宿の日々の口', 版: HIBI_VERSION })).setMimeType(ContentService.MimeType.JSON); }

/** ケンジがエディタで1回だけ動かす: ドライブ・ドキュメント・カレンダー・ToDo・外への接続 の許可を出す。読むだけで、何も書かない・中身はログに出さない */
function yurusu() {
  var 結 = [], 見る = function (名, f) { try { f(); 結.push('○ ' + 名); } catch (e) { 結.push('× ' + 名 + ': ' + String(e && e.message || e).slice(0, 100)); } };
  見る('保管庫', function () { honkanVault_().getName(); });
  見る('本館の箱', function () { honkanBox_().getName(); });
  見る('絵日記', function () { if (!honkanDiaryRoot_()) throw new Error('絵日記の棚が見つからない'); });
  見る('鍵の印', function () { if (!DriveApp.getRootFolder().getFilesByName(HONKAN_PHONE_MARKS).hasNext()) throw new Error('本館_スマホの鍵の印.json が見つからない'); });
  見る('ホワイトボード', function () { DocumentApp.openById(HONKAN_WB_PIN).getName(); });
  見る('カレンダー', function () { CalendarApp.getAllCalendars().length; });
  見る('カレンダーを移す道', function () { Calendar.CalendarList.list({ maxResults: 1 }); });
  見る('ToDo', function () { Tasks.Tasklists.list({ maxResults: 1 }); });
  Logger.log(結.join('\n'));
  return 結;
}
