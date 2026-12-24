#!/usr/bin/env bash
# イヤホンのマイクの試し（12-24 v3.5）。試しのスマホにイヤホンは無いので、受話口（種類1）を イヤホンのかわりにする（debug の版の komado_mimi）。結果は out/マイクの試し.txt
O=out; P=jp.kenji.komado2; T=$O/マイクの試し.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
mimi() { adb shell settings put global komado_mimi $1; }
michi() { adb shell dumpsys audio | grep -iE "active communication device|mode owner|Audio mode|mode \(actual|CommunicationDevice|preferred communication" | head -6 | tr '\n' '|'; }
node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm revoke $P android.permission.BLUETOOTH_CONNECT
adb shell settings put secure voice_recognition_service $P/$P.FakeListen; adb shell settings put global komado_kiki hanasu; mimi -1; adb logcat -c
hajime() { adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; }
G="(window.__片=0,window.__名='',navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}}).then(function(s){window.__s=s;var a=window.__a=new AudioContext(),n=a.createScriptProcessor(2048,1,1);a.createMediaStreamSource(s).connect(n);n.connect(a.destination);n.onaudioprocess=function(){__片++};return navigator.mediaDevices.enumerateDevices()}).then(function(l){__名=JSON.stringify([s0=__s.getAudioTracks()[0].label].concat(l.map(function(d){return d.kind[5]+':'+d.label})))},function(e){__名=String(e)}),1)"
N="JSON.stringify([__片,__名])"
hajime
say "1 許可なしの WebView が並べるマイク:"; J "$G" >/dev/null; sleep 4; say "  $(J "$N")"; say "  $(michi)"; adb logcat -d | grep -iE "bluetooth" | grep -iE "cr_|chromium|permission" | head -5 | tee -a $T
say "2 イヤホンなしで earMic: [$(J "String(YadoKomado.earMic(true))")]"
mimi 2; say "3 録っている間に、イヤホン（のかわり）へ: [$(J "String(YadoKomado.earMic(true))")]"; sleep 3; say "  3秒あと $(michi)"; A=$(J "__片"); sleep 2; say "  音の片は来つづけるか: $A → $(J "__片")　$(J "String(YadoKomado.micState())")"
J "String(YadoKomado.earMic(false))" >/dev/null; sleep 1; say "4 返したあと: $(michi) $(J "String(YadoKomado.micState())")"; J "(__s.getTracks().forEach(function(t){t.stop()}),__a.close(),1)" >/dev/null; sleep 2; say "  録るのをやめたあと: $(michi)"
W="(window.__聞=[],window.__終='',window.__ykHeard=function(t,k){__聞.push(t+(k?'。':'…'))},window.__ykListenEnd=function(w){__終=w},String(YadoKomado.listenStart('ja-JP')))"
J "$W" >/dev/null; sleep 6; say "5 🎤（文字起こし）: $(J "JSON.stringify([__聞.slice(0,3),__終])") $(michi) $(J "String(YadoKomado.micState())")"
J "String(YadoKomado.listenStop())" >/dev/null; sleep 1; say "  止めたあと: $(michi) $(J "String(YadoKomado.micState())")"
adb shell settings put global komado_kiki damaru; J "$W" >/dev/null; sleep 3; J "$W" >/dev/null; sleep 2; say "6 1字も来ないので聞き直し → スマホのマイクへ戻る: $(J "String(YadoKomado.micState())")"; J "String(YadoKomado.listenStop())" >/dev/null
J "(YadoKomado.earMic(true),setTimeout(function(){location.reload()},50),1)" >/dev/null; sleep 12; say "7 宿を読み直したら返す: $(J "String(YadoKomado.micState())")"
adb shell pm grant $P android.permission.BLUETOOTH_CONNECT; adb shell am force-stop $P; mimi -1; adb logcat -c; hajime; J "$G" >/dev/null; sleep 4; say "8 許可ありの WebView: $(J "$N")"; adb logcat -d | grep -iE "bluetooth" | grep -iE "cr_|chromium|permission" | head -5 | tee -a $T
say "WebView $(adb shell dumpsys package com.google.android.webview | grep versionName | head -1)"; say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d | grep -E 'KOMADO_(EAR|LISTEN|FAKE)|cr_media|AudioManagerAndroid|CommunicationDevice' | tail -60 > $O/マイクのログ.txt
