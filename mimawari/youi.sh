#!/usr/bin/env bash
# GitHub の機械に ブラウザを用意する（12-24）。だめでも止めない（試しの側が「見られなかった」と言う）
#   速い方（出した直後の見張り）: 機械に初めから入っている Chrome を使う。入れるのは playwright の部品だけ（1分もかからない）
#   「全部」（日曜）: playwright の Chromium と 日本語の字と ffmpeg と pandoc も入れる。入れられなければ Chrome で
mkdir -p "$RUNNER_TEMP/pw" && cd "$RUNNER_TEMP/pw" && npm init -y >/dev/null 2>&1
export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1; for i in 1 2 3; do timeout 90 npm i --no-audit --no-fund playwright@1.63.0 && break; sleep 5; done; unset PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD
BRW=$(command -v google-chrome || command -v chromium || command -v chromium-browser)
if [ "$1" = 全部 ] || [ -z "$BRW" ]; then
  for i in 1 2 3; do timeout 240 npx playwright install --with-deps chromium && OUT=$(NODE_PATH=$PWD/node_modules node -p "require('playwright').chromium.executablePath()") && [ -x "$OUT" ] && BRW=$OUT && break; sleep 10; done
  timeout 240 sudo apt-get install -y -q fonts-noto-cjk fonts-noto-color-emoji ffmpeg pandoc >/dev/null 2>&1
fi
echo "NODE_PATH=$RUNNER_TEMP/pw/node_modules" >> "$GITHUB_ENV"; echo "CHROMIUM=$BRW" >> "$GITHUB_ENV"; echo "ブラウザ: $BRW"
git config --global user.name yado-mimawari; git config --global user.email yado-mimawari@users.noreply.github.com
exit 0
