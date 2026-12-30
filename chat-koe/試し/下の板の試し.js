// 塊/下の板.js（チラシ・サイト・絵の「選ぶ板」）が、開く・押す・切りかえる・閉じる の約束どおりに動くか。 使い方: node 下の板の試し.js
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}); let ok = 0, ng = 0;
  const chk = (m, c) => { c ? ok++ : ng++; console.log((c ? '✅ ' : '❌ ') + m); };
  for (const 幅 of [330, 390, 1280]) {
    const p = await b.newPage({ viewport: { width: 幅, height: 720 } });
    await p.setContent('<meta charset="utf-8"><body style="margin:0"><div class="土台-ページ" style="display:flex;flex-direction:column;height:720px"><div class="d1" style="flex:1"></div><div class="d2" style="height:90px"></div></div>');
    await p.addScriptTag({ content: fs.readFileSync(path.join(__dirname, '../塊/下の板.js'), 'utf8') });
    await p.evaluate(() => {
      const 要 = (t, c, p, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (p) p.appendChild(e); return e; };
      window.板 = window.下の板({ 部品: { 要 } }, document.querySelector('.d1')); window.log = [];
      板.開く({ 鍵: 'k1', 題: 'あ'.repeat(200), 切替: [{ 名: 'A', 値: 'a' }, { 名: 'B', 値: 'b' }], 今: 'a', 替えた: v => log.push('切:' + v), 列: 4, 品: [{ 字: '同', 押す: () => log.push('押1') }, { 字: '同', 押す: () => log.push('押2') }, { 字: 'い'.repeat(200), 押す() { } }], 閉じた: () => log.push('閉') });
    });
    chk(幅 + ': 欄（d2）のすぐ上に開く', await p.evaluate(() => { const s = document.querySelector('.st-板'); return !s.hidden && s.nextElementSibling === document.querySelector('.d2'); }));
    chk(幅 + ': 長い題・長い字でも、横にはみ出さない', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.click('.st-札 >> nth=0'); await p.click('.st-札 >> nth=1');
    chk(幅 + ': 同じ名の札も、押した方が動く', await p.evaluate(() => log.join(',') === '押1,押2'));
    await p.click('.st-切 button >> nth=1'); chk(幅 + ': 切りかえが届く', await p.evaluate(() => log[log.length - 1] === '切:b'));
    await p.evaluate(() => 板.開く({ 鍵: 'k1', 題: '再', 列: 1, 品: [{ 字: '1行', 押す() { } }], 閉じた: () => log.push('閉再') }));
    chk(幅 + ': 同じ鍵なら 描き直すだけ（閉じたと言わない）', await p.evaluate(() => document.querySelector('.st-頭 b').textContent === '再' && document.querySelector('.st-中').getAttribute('data-列') === '1' && !log.includes('閉')));
    await p.evaluate(() => 板.開く({ 鍵: 'k2', 題: '空', 品: [], 空: '何もなし', 消す: { 題: '消', 押す: () => log.push('消') }, 閉じた: () => log.push('閉2') }));
    chk(幅 + ': 空の文が出て、前の板は閉じたと言う', await p.evaluate(() => (document.querySelector('.st-空') || {}).textContent === '何もなし' && log.includes('閉再')));
    await p.click('.st-ボ[title="消"]'); chk(幅 + ': 消すが届く', await p.evaluate(() => log[log.length - 1] === '消'));
    await p.click('.st-ボ[title="板を閉じる"]'); chk(幅 + ': 閉じると消えて、閉じたと言う', await p.evaluate(() => document.querySelector('.st-板').hidden && 板.開か() === '' && log[log.length - 1] === '閉2'));
    await p.close();
  }
  console.log('結果: ✅' + ok + ' ❌' + ng); await b.close(); process.exit(ng ? 1 : 0);
})();
