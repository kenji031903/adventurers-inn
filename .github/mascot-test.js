// マスコットの試しで宿の頁に走らせる式（12-22 セツナ）。node .github/mascot-test.js <名> [子] で式を出す
const 子 = process.argv[3] || '';
const 式 = {
  // ⚙ の 🎀 マスコット で子を押す（ケンジが押すのと同じ札）
  押す: `(function(){var b=[].slice.call(document.querySelectorAll('[data-段="マスコット"] button')).filter(function(e){return e.textContent.trim()==='${子}'})[0];if(!b)return '札がない';b.click();return '${子} を押した: 小窓の子='+YadoKomado.getSetting('mascot')+' 動き='+YadoKomado.getSetting('mascotMotion')})()`,
  // チャットの入力欄に書きかけ・窓を1つ開いて書きかけ・最小化（札）
  支度: `(function(){window.__印='同じ頁';var t=document.querySelector('.土台-話す textarea, [data-話す中] textarea')||[].slice.call(document.querySelectorAll('textarea')).filter(function(e){return !e.closest('[data-窓]')})[0];if(!t)return '入力欄がない';t.setAttribute('data-試し','チャット');t.value='書きかけのことば';t.dispatchEvent(new Event('input',{bubbles:true}));
    __ykOpen('デザイン帳',0.4);return 'チャット欄='+t.value})()`,
  窓に書く: `(function(){var w=[].slice.call(document.querySelectorAll('[data-窓]')).filter(function(e){return !e.hidden&&e.querySelector('[aria-label="最小化"]')})[0];if(!w)return '窓がない';w.setAttribute('data-試し','窓');var t=document.createElement('textarea');var f=w.querySelector('textarea,input[type=text],input:not([type])');if(f)t=f;else{t.setAttribute('data-足した','1');w.appendChild(t)}t.setAttribute('data-試し','窓の字');t.value='窓の書きかけ';w.querySelector('[aria-label="最小化"]').click();return '窓='+w.getAttribute('data-窓')+' 札='+document.querySelectorAll('.wk-左の札').length})()`,
  見る: `(function(){var c=document.querySelector('[data-試し="チャット"]'),f=document.querySelector('[data-試し="窓の字"]'),w=document.querySelector('[data-試し="窓"]');return [window.__印||'頁が読み直された','チャット欄='+(c&&c.value),'窓の字='+(f&&f.value),'窓='+(w?(w.hidden?'しまってある':'開いている'):'ない'),'札='+[].map.call(document.querySelectorAll('.wk-左の札'),function(b){return b.title}).join()].join(' / ')})()`,
  札を押す: `(function(){var b=document.querySelector('.wk-左の札');if(!b)return '札がない';__ykOpen('札:'+b.title);return b.title+' を押した'})()`
};
console.log(式[process.argv[2]].replace(/\n\s*/g, ''));
