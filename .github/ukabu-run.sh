#!/usr/bin/env bash
adb logcat -G 16M; mkdir -p out
case $1 in
 yubia) bash .github/yubi3-test.sh a ;;
 yubib) bash .github/yubi3-test.sh b ;;
 uwagaki) bash .github/uwagaki34.sh 34 ;;
 okiagari) bash .github/okiagari-test.sh out/komado2-debug-mihon.apk 今; bash .github/okiagari-test.sh out/mae.apk 前 ;;
 mascot3) rm -f out/mae.apk; node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1; bash .github/mascot3-test.sh ;;
 *) bash .github/$1-test.sh ;;
esac; true
