#!/usr/bin/env bash
# 聞きとりのつなぎ目の試し（12-24 v3.5）。文字起こしは にせもの（FakeListen）。使い方: tsunagi-test.sh <名> <apk>。結果は out/つなぎ目.txt に足す
O=out; P=jp.kenji.komado2; T=$O/つなぎ目.txt; mkdir -p $O; say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
pgrep -f inn-server.mjs >/dev/null || { node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & }; adb reverse tcp:8788 tcp:8788; sleep 1
adb uninstall $P >/dev/null 2>&1; adb install -r -g $2; adb shell appops set $P SYSTEM_ALERT_WINDOW allow
adb shell settings put secure voice_recognition_service $P/$P.FakeListen; adb shell settings put global komado_kiki hanasu; adb logcat -c
adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 4
W="(window.__聞=[],window.__終='',window.__ykHeard=function(t,k){if(k)__聞.push(t)},window.__ykListenEnd=function(w){__終=w},String(YadoKomado.listenStart('ja-JP')))"
say "== $1"
for k in hanasu damaru nido hayai_busy hayai_muon bakari honmono; do
  adb shell am force-stop $P; adb shell settings put global komado_kiki $k; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 4
  [ $k = honmono ] || adb shell settings put secure voice_recognition_service $P/$P.FakeListen; sleep 1 # 強く止めると、Android が聞き手の設定を元へ戻すので、開いた後に入れ直す
  adb logcat -c; J "$W" >/dev/null; sleep 20; R=$(J "JSON.stringify([__聞.length,__終])"); J "String(YadoKomado.listenStop())" >/dev/null; sleep 1; adb logcat -d > /tmp/l.txt
  G=$(grep -aE 'KOMADO_FAKE.* start ' /tmp/l.txt | sed 's/.*nuke=//' | tr -d '\r' | awk '$1<20000' | sort -n | awk '{a[NR]=$1} END{if(NR)printf "数 %d 短い %d まん中 %d 長い %d ミリ秒",NR,a[1],a[int((NR+1)/2)],a[NR]}')
  adb logcat -c; sleep 3; say "$k: [字の数, 終わりのわけ] $R ／ つなぎ目 $G ／ 作り直し $(grep -c 'LISTEN redo' /tmp/l.txt) ／ 止めたあとの始まり $(adb logcat -d | grep -c 'KOMADO_FAKE.* start') ／ 落ちた $(grep -c 'FATAL EXCEPTION' /tmp/l.txt)"
  [ $k = honmono ] && { say "  聞き手 $(adb shell settings get secure voice_recognition_service | tr -d '\r')"; grep -a 'KOMADO_LISTEN' /tmp/l.txt | awk '{print $2,$6,$7,$8,$9}' | cut -c1-70 | head -14 | tee -a $T; }
done
