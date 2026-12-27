// これは機械が写した物。ここを手で直さない（直しても次の写しで消え、出す前の確かめでも止まる）。本物は骨組みの置き場の shin/鍵らしい字.js。本物を直して node dasu.js 写す。印 a7bf997fee2d
// 鍵らしい字（芯・版1）。鍵・合言葉・長い番号が まざっていないかを見る形は ここ1か所。出す前の見張り・外の係へ渡す前・記録を見せる時が 同じ物を使う
//   ある(文)       … 鍵の形そのもの（出すのを止める時に。ふつうの字には当たらない）
//   らしい(文)     … 上に足して、まぜこぜの長い字（32字〜）も（外へ渡す・見せる前に。広めに見る）
//   伏せる(文, 代) … らしい物を 代（書かなければ「〔鍵らしい字〕」）に替えた文。ほかは1字も変えない
//   どこ(文)       … 見つけた行の番号と種の名だけ（中身は返さない。画面や記録に鍵を出さないため）
// ・新しい鍵の形を知ったら ここに1行足す → node dasu.js 写す（宿へも配る）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
(function (場, 作る) { var 物 = 作る(); if (typeof module === 'object' && module.exports) module.exports = 物; else 場.鍵らしい字 = 物; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var 形々 = [
    ['秘密鍵', '-----BEGIN [A-Z ]*PRIVATE KEY-----(?:[\\s\\S]*?-----END [A-Z ]*PRIVATE KEY-----)?'],
    ['AIの鍵', '\\bsk-[A-Za-z0-9_-]{20,}'], ['Groqの鍵', '\\bgsk_[A-Za-z0-9]{20,}'], ['Googleの鍵', '\\bAIza[0-9A-Za-z_-]{30,}'], ['Googleの合言葉', '\\bGOCSPX-[A-Za-z0-9_-]{20,}'],
    ['GitHubの鍵', '\\bgh[pousr]_[A-Za-z0-9]{20,}'], ['GitHubの鍵', '\\bgithub_pat_[A-Za-z0-9_]{20,}'], ['AWSの鍵', '\\b(?:AKIA|ASIA)[0-9A-Z]{16}\\b'],
    ['Slackの鍵', '\\bxox[abeprs]-[A-Za-z0-9-]{12,}'], ['Slackの入口', 'hooks\\.slack\\.com/services/[A-Za-z0-9/]{20,}'], ['お金の鍵', '\\b[sr]k_(?:live|test)_[A-Za-z0-9]{16,}'], ['お金の合言葉', '\\bwhsec_[A-Za-z0-9]{20,}'],
    ['npmの鍵', '\\bnpm_[A-Za-z0-9]{36}\\b'], ['HuggingFaceの鍵', '\\bhf_[A-Za-z0-9]{30,}'], ['入館証', '\\beyJ[A-Za-z0-9_-]{16,}\\.[A-Za-z0-9_-]{16,}\\.[A-Za-z0-9_-]{16,}'],
    ['入館証', '\\bBearer\\s+[A-Za-z0-9._~+/-]{40,}'], ['Cloudflareの合言葉', 'CF-Access-Client-Secret[\'"]?\\s*[:=]\\s*[\'"]?[a-f0-9]{32,}']
  ];
  function 確か() { return 形々.map(function (x) { return new RegExp(x[1], x[0] === 'Cloudflareの合言葉' ? 'gi' : 'g'); }); }
  // まぜこぜの長い字: 小文字・大文字・数字が全部ある 32字〜。道や住所の途中（/ や . のとなり）は ファイルの名のことが多いので 40字〜
  function 長いか(s) { return /[a-z]/.test(s) && /[A-Z]/.test(s) && /\d/.test(s); }
  function 長い(文, する) { return 文.replace(/[A-Za-z0-9_-]{32,}/g, function (s, i) { var 道 = /[\/.]/.test(文.charAt(i - 1)); return 長いか(s) && (!道 || s.length >= 40) ? する(s) : s; }); }
  function ある(文) { 文 = String(文 == null ? '' : 文); return 確か().some(function (r) { return r.test(文); }); }
  function らしい(文) { 文 = String(文 == null ? '' : 文); var 有 = ある(文); if (!有) 長い(文, function (s) { 有 = true; return s; }); return 有; }
  function 伏せる(文, 代) { 文 = String(文 == null ? '' : 文); 代 = 代 || '〔鍵らしい字〕'; 確か().forEach(function (r) { 文 = 文.replace(r, function () { return 代; }); }); return 長い(文, function () { return 代; }); }
  function どこ(文) { 文 = String(文 == null ? '' : 文); var 出 = []; 確か().forEach(function (r, i) { var m; while ((m = r.exec(文))) { 出.push({ 行: 文.slice(0, m.index).split('\n').length, 種: 形々[i][0] }); if (!m[0]) r.lastIndex++; } }); return 出.sort(function (a, b) { return a.行 - b.行; }); }
  return { ある: ある, らしい: らしい, 伏せる: 伏せる, どこ: どこ, 種: 形々.map(function (x) { return x[0]; }) };
});
