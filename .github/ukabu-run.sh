#!/usr/bin/env bash
adb logcat -G 16M; mkdir -p out
case $1 in
 uwagaki) bash .github/uwagaki34.sh 34 ;;
 okiagari) bash .github/okiagari-test.sh out/komado2-debug-mihon.apk 今; bash .github/okiagari-test.sh out/mae.apk 前 ;;
 mascot3) rm -f out/mae.apk; bash .github/mascot3-test.sh ;;
 *) bash .github/$1-test.sh ;;
esac; true
