// けずる: JS と CSS から 覚え書き（コメント）だけを落とす。字・正規表現・テンプレートの中は さわらない。道具は node だけ（組み立ての箱には ほかに何も無い）
//  覚え書きには 話の中身が書いてある事があるので、外に出す物からは 必ず落とす
const 前が値 = /[\w$)\]}'"`\u0080-\uffff]$/, 前が言葉 = /(?:^|[^\w$.\u0080-\uffff])(return|typeof|case|in|of|delete|void|throw|new|else|do|instanceof|yield|await)$/;
function JS(文) {
  const 出 = []; let i = 0, 末 = ''; const n = 文.length, 足 = s => { 出.push(s); const t = s.trimEnd(); if (t) 末 = (末 + t).slice(-24); };
  function 字(q) { const 始 = i++; while (i < n && 文[i] !== q) { if (文[i] === '\\') i++; i++; } i++; 足(文.slice(始, i)); }
  function 正規() { const 始 = i++; let 組 = false; while (i < n) { const c = 文[i]; if (c === '\\') { i += 2; continue; } if (c === '\n') throw new Error('正規表現が閉じていない'); if (c === '[') 組 = true; else if (c === ']') 組 = false; else if (c === '/' && !組) { i++; break; } i++; } while (/[a-z]/i.test(文[i] || '')) i++; 足(文.slice(始, i)); }
  function 型() { 足('`'); i++; let 始 = i; while (i < n) { if (文[i] === '\\') { i += 2; continue; } if (文[i] === '`') { i++; 足(文.slice(始, i)); return; } if (文[i] === '$' && 文[i + 1] === '{') { i += 2; 足(文.slice(始, i)); 歩く(true); 始 = i; continue; } i++; } }
  const 括 = [];
  function 歩く(型の中) {
    let 深 = 0;
    while (i < n) {
      const c = 文[i], d = 文[i + 1];
      if (c === '/' && d === '/') { while (i < n && 文[i] !== '\n') i++; continue; }
      if (c === '/' && d === '*') { const e = 文.indexOf('*/', i + 2), 中 = 文.slice(i, e + 2); i = e + 2; 出.push(/\n/.test(中) ? '\n' : ' '); continue; }
      if (c === '"' || c === "'") { 字(c); continue; }
      if (c === '`') { 型(); continue; }
      if (c === '/') { const 値 = 前が値.test(末) && !前が言葉.test(末) && !(/\)$/.test(末) && 括.条) ; if (値) { 足('/'); i++; } else 正規(); continue; }
      if (c === '(') { 括.push(/(?:^|[^\w$.\u0080-\uffff])(if|while|for|with)$/.test(末)); 括.条 = false; }
      else if (c === ')') { 括.条 = 括.pop(); }
      else if (型の中 && c === '{') 深++;
      else if (型の中 && c === '}') { if (!深) { 足('}'); i++; return; } 深--; }
      if (/\s/.test(c)) { let j = i, 行 = false; while (j < n && /\s/.test(文[j])) { if (文[j] === '\n') 行 = true; j++; } 出.push(行 ? '\n' : ' '); i = j; 空の後 = true; continue; }
      if (空の後 && /[\w$\u0080-\uffff]/.test(c) && /[\w$\u0080-\uffff]$/.test(末)) 末 += ' '; 空の後 = false;
      足(c); i++;
    }
  }
  let 空の後 = false; 歩く(false);
  return 出.join('').replace(/\n[\s]*\n+/g, '\n').trim() + '\n';
}
function CSS(文) { // 字の中の /* は無い前提（あれば 数が合わずに止まる）
  const t = 文.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|url\([^)]*\))|\/\*[\s\S]*?\*\//g, (m, s) => s || ''); if (/\/\*|\*\//.test(t.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, ''))) throw new Error('CSS の覚え書きが閉じていない');
  return t.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim() + '\n';
}
// CSS を いちばん外の決まりごとに切る → [{頭, 体, 全}]
function 決まりに切る(文) { const 出 = []; let 始 = 0, 深 = 0, 頭 = '', 引 = ''; for (let i = 0; i < 文.length; i++) { const c = 文[i]; if (引) { if (c === '\\') i++; else if (c === 引) 引 = ''; continue; } if (c === '"' || c === "'") { 引 = c; continue; } if (c === '{') { if (!深++) 頭 = 文.slice(始, i); } else if (c === '}') { if (!--深) { 出.push({ 頭: 頭.trim(), 体: 文.slice(始 + 頭.length + 1, i), 全: 文.slice(始, i + 1).trim() }); 始 = i + 1; } } else if (c === ';' && !深) { 出.push({ 頭: 文.slice(始, i).trim(), 体: null, 全: 文.slice(始, i + 1).trim() }); 始 = i + 1; } } return 出; }
module.exports = { JS, CSS, 決まりに切る };
