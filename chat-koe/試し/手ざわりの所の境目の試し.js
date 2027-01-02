// 手ざわりの所.js の付け所さがし試し（nodeのみ）
const path = require('path');
global.window = { 手ざわり: {}, addEventListener() {} };
global.document = { addEventListener() {} };
require(path.resolve(__dirname, '../塊/手ざわりの所.js'));

const { 探す } = window.手ざわりの所;
let ng = 0;
const ok = (名, 通) => { console.log(`${通 ? '✅' : '❌'} ${名}`); if (!通) ng++; };
const 偽 = (一覧) => {
  const 集合 = new Set(一覧);
  return {
    matches: (s) => s.split(',').some((x) => 集合.has(x.trim())),
    closest(s) { return this.matches(s) ? this : null; }
  };
};

// 1: 空・closestなし
ok('1 空やclosestなしはnull', 探す(null) === null && 探す({}) === null);

// 2: [data-ふくらむ] は ふくらむ・向き横
const r2 = 探す(偽(['[data-ふくらむ]']));
ok('2 data-ふくらむはふくらむ向き横', r2 && r2.名 === 'ふくらむ' && r2.選.向き === '横');

// 3: 表0でも除くに当たればnull
ok('3 d2-上でも手ざわりなしはnull', 探す(偽(['.d2-上', '[data-手ざわりなし]'])) === null);

// 4: aria-disabled="true" は除くでnull
ok('4 aria-disabled="true"はnull', 探す(偽(['button', '[aria-disabled="true"]'])) === null);

// 5: button[data-主] は へこむ より ぷくっと 優先
const r5 = 探す(偽(['button', 'button[data-主]']));
ok('5 data-主はぷくっと優先', r5 && r5.名 === 'ぷくっと');

// 6: 同じ要素を2回探しても同じ結果
const e7 = 偽(['[data-傾く]']);
const a7 = 探す(e7), b7 = 探す(e7);
ok('6 同じ要素を2回探しても一致', a7 && b7 && a7.要 === e7 && b7.要 === e7 && a7.名 === '傾く' && b7.名 === '傾く');

process.exitCode = ng ? 1 : 0;
