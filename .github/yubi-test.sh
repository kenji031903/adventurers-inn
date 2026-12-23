set -x
mkdir -p out; sed -i "s/}, function (道具) {/}, function (道具) { window.__画 = 道具.画面;/" chat-koe/塊/裏の掲示板.js; grep -c "__画" chat-koe/塊/裏の掲示板.js
node --no-warnings .github/inn-server.mjs 8788 > out/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
timeout 1200 node .github/yubi-test.mjs > out/走り.txt 2>&1; tail -5 out/走り.txt; true
