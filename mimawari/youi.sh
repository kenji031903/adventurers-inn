#!/usr/bin/env bash
# GitHub の機械に ブラウザと日本語の字を用意する（12-24）。だめでも止めない（試しの側が「見られなかった」と言う）
mkdir -p "$RUNNER_TEMP/pw" && cd "$RUNNER_TEMP/pw" && npm init -y >/dev/null 2>&1
for i in 1 2 3; do npm i --no-audit --no-fund playwright@1.63.0 && npx playwright install --with-deps chromium && break; sleep 10; done
[ "$1" = 字 ] && sudo apt-get install -y -q fonts-noto-cjk fonts-noto-color-emoji ffmpeg >/dev/null 2>&1
echo "NODE_PATH=$RUNNER_TEMP/pw/node_modules" >> "$GITHUB_ENV"
echo "CHROMIUM=$(NODE_PATH=$RUNNER_TEMP/pw/node_modules node -p "require('playwright').chromium.executablePath()")" >> "$GITHUB_ENV"
git config --global user.name yado-mimawari; git config --global user.email yado-mimawari@users.noreply.github.com
exit 0
