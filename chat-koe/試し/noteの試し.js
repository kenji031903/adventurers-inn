// note の記事（いっしょに作る）の試し（12-24）。使い方:  node chat-koe/試し/noteの試し.js        … 芯だけ
//   画面の動き（写す・貼る・直しを戻す・手紙の字）は 文書の試し.js の「note」の組
// ・本物の宿・note・相手の子には触らない。文は全部ここで作った物
const fs = require('fs'), path = require('path'), 宿 = path.resolve(__dirname, '..'), 塊 = f => path.join(宿, '塊', f);
const 形 = require(塊('noteの形.js')), 書 = require(塊('書き出し.js')), 芯 = require(塊('文書の直し.js'));
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 900))); }
const 記事 = '# はじめての note\n\nこんにちは。**けんじ**です。\n[ここ](https://example.com/a)を見てね。\n\n## きっかけ\n\n![夕方の海]()\n\n- 一つ\n  - 中\n- 二つ\n\n1. 先\n2. 後\n\n### 小さな **話**\n\n> 引いた言葉\n\n| 品 | 数 |\n|---|---|\n| りんご | 2 |\n\n---\n\nおわり。\n';
{
  const p = 形.分ける(記事), r = 形.noteに(p.本, 書, 芯);
  見る('芯: 題は本文と分かれ、本文に大きすぎる見出しが残らない', p.題 === 'はじめての note' && !/<h1/.test(r.html) && !r.平.includes('はじめての note'), [p.題, r.html]);
  見る('芯: 大見出し・小見出し（太字なし）・太字・リンク・入れ子の箇条・番号・引用・線', ['<h2>きっかけ</h2>', '<h3>小さな 話</h3>', '<strong>けんじ</strong>', '<a href="https://example.com/a">ここ</a>', '<ul><li>一つ<ul><li>中</li></ul></li><li>二つ</li></ul>', '<ol><li>先</li><li>後</li></ol>', '<blockquote><p>引いた言葉</p></blockquote>', '<hr>'].every(x => r.html.includes(x)), r.html);
  見る('芯: 画像は場所の目印に、表は箇条に', r.画像.join() === '夕方の海' && r.html.includes('<p>【ここに画像: 夕方の海】</p>') && r.表 === 1 && !/<table/.test(r.html) && r.html.includes('<strong>りんご</strong><br>数: 2'), r);
  見る('芯: 字だけの形に Markdown の印が残らない', !/\*\*|^#|\]\(/m.test(r.平) && /・一つ\n　・中\n・二つ/.test(r.平) && /1\. 先\n2\. 後/.test(r.平), r.平);
  const 毒 = 形.noteに('<img src=x onerror=1> & [x](javascript:1) "a"', 書, 芯).html; 見る('芯: 文の中のタグは ただの字になる', !/<img|href=/.test(毒) && 毒.includes('&lt;img'), 毒);
  let v = 形.変わった所(記事, 記事, 芯); 見る('芯: 同じなら 直した所なし', !v.length, v);
  v = 形.変わった所(記事, 記事.replace('はじめての note', '2回目の note').replace('おわり。', 'おしまい。').replace('- 二つ\n', '- 二つ\n- 三つ\n').replace('> 引いた言葉\n\n', ''), 芯);
  見る('芯: 題・足した・消した・替えた段が 1つずつ出る', v.map(x => x.種).join() === '題,足,消,直' && v[1].手前 === '- 二つ' && v[1].見出し === 'きっかけ' && v[2].前[0] === '> 引いた言葉' && v[3].後[0] === 'おしまい。', v);
  見る('芯: 記事の住所だけを通す', 形.住所('見て https://note.com/abc/n/n0a1b2c3?x=1#z') === 'https://note.com/abc/n/n0a1b2c3' && !形.住所('https://note.com.evil.test/abc/n/n0a1') && !形.住所('https://example.com/n/n0a1') && !形.住所('javascript:alert(1)'), 0);
  見る('芯: 出す前の見直し（メール・電話・空けた所）', 形.気になる所('a@example.com 090-1234-5678 （ここに旅の話）').length === 3 && !形.気になる所('2026-12-24 の話。1000円で買った。').length, 形.気になる所('2026-12-24 の話'));
}
console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); // 画面の動きは 文書の試し.js の「note」の組で（12-26 から 本物のブラウザ）
