// 朝の一枚の「直したよ」に1行足す（12-24）。直しを commit する前に: node mimawari/naoshita.mjs "チャットの控えが、また残るようにした"
// ・30時間 出る。60字まで。名前・話の中身・鍵・住所・仕事の事は書かない（この倉庫は公開。非公開にした後も同じ）。画面の版は上げなくてよい
import fs from 'node:fs'; const f = 'chat-koe/見まわり/直した帳.json', 文 = String(process.argv[2] || '').replace(/\s+/g, ' ').trim();
if (!文 || 文.length > 60 || /https?:|@|＠|\d{7,}/.test(文)) { console.error('❌ 60字までの ふつうの文を1つ（住所・メール・長い番号は入れない）'); process.exit(1); }
let j = { 列: [] }; try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { } j.列 = [{ 時: Date.now(), 文 }].concat(j.列 || []).slice(0, 20); fs.writeFileSync(f, JSON.stringify(j, null, 1) + '\n'); console.log('✅ ' + 文);
