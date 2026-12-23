#!/usr/bin/env bash
# 小窓のマイクの試し（12-23 v3.4・エミュレータ）。文字起こしは にせもの（debug の版の FakeListen）。結果は out/マイクの試し.txt
O=out; P=jp.kenji.komado2; T=$O/マイクの試し.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
kiki() { adb shell settings put global komado_kiki $1; }
hajime() { adb logcat -d | grep -c 'KOMADO_FAKE.*start'; }
node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.RECORD_AUDIO
adb shell settings put secure voice_recognition_service $P/$P.FakeListen; kiki hanasu; adb logcat -c
adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3
W="(window.__聞=[],window.__終='',window.__目=0,window.__ykHeard=function(t,k){__聞.push(t+(k?'。':'…'))},window.__ykListenEnd=function(w){__終=w},window.__ykLevel=function(){__目++},String(YadoKomado.listenStart('ja-JP')))"
S="(typeof YadoKomado.micState==='function'?YadoKomado.micState():'様子なし')"
say "1 話す: $(J "$W")"; sleep 5; say "  $(J "JSON.stringify([__聞.slice(0,4),__目,__終,$S])")"
say "  音の順番（聞いている間）: $(adb shell dumpsys audio | grep -A3 'Audio Focus stack' | grep -c $P)"
J "String(YadoKomado.listenStop())" >/dev/null; sleep 1; adb logcat -c; sleep 4; say "2 止めたあとに始まり直した数（0のはず）: $(hajime) $(J "$S") 音の順番 $(adb shell dumpsys audio | grep -A3 'Audio Focus stack' | grep -c $P)"
adb logcat -c; J "$W" >/dev/null; J "(YadoKomado.listenStop(),YadoKomado.listenStart('ja-JP'),1)" >/dev/null; sleep 5; say "3 すぐ押し直す: $(J "JSON.stringify([__聞.slice(0,3),__終])")"
adb logcat -c; J "(setTimeout(function(){location.reload()},50),1)" >/dev/null; sleep 12; adb logcat -c; sleep 6; say "4 聞いている途中に宿を読み直したあと、6秒に始まり直した数（0のはず。0でなければ握ったまま）: $(hajime) $(J "$S")"
J "String(YadoKomado.listenStop())" >/dev/null; kiki muon; J "$W" >/dev/null; sleep 5; say "5 無音: $(J "JSON.stringify([__聞,__目,__終])")"; J "String(YadoKomado.listenStop())" >/dev/null
kiki bakari; adb logcat -c; J "$W" >/dev/null; sleep 9; say "6 ずっと BUSY: 終わりのわけ $(J "__終") 始めた数 $(hajime)"
kiki damaru; J "$W" >/dev/null; sleep 2; adb logcat -c; adb shell input keyevent KEYCODE_SLEEP; sleep 26; adb logcat -c; sleep 5; say "7 画面を消して26秒あと、5秒に始まり直した数（0のはず）: $(hajime)"; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 2
kiki damaru; J "String(YadoKomado.listenStop())" >/dev/null; J "$W" >/dev/null; sleep 98; say "8 98秒 何も聞こえない: わけ $(J "__終") $(J "$S")"
say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d | grep -E 'KOMADO_(LISTEN|FAKE)' | tail -60 > $O/マイクのログ.txt
