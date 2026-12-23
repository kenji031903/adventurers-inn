#!/usr/bin/env bash
P=jp.kenji.komado2
case $1 in
 line) node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; adb install -r -g out/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; bash .github/line-test.sh ;;
 uwagaki) bash .github/uwagaki34.sh ;;
 *) bash .github/$1-test.sh ;;
esac; true
