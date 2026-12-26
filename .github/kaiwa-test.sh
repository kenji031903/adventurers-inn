#!/usr/bin/env bash
# ● の会話が、小窓を閉じても続くか（12-26 けんじ「ランタンを閉じると会話も止まっちゃう。送った言葉も返答が来ない」）。結果は out/会話の試し.txt
O=out; P=jp.kenji.komado2; T=$O/会話の試し.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
node --no-warnings .github/kaiwa-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c
adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 4
# 作り物の声（__口 で大きさ）を本物のマイクに重ねる。本物のマイクの音の片・絵の片・1秒の時計も数える
SHIKOMI='(function(){var g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.__口=0;window.__片=0;window.__0=0;window.__絵=0;window.__時=0;(function f(){__絵++;requestAnimationFrame(f)})();setInterval(function(){__時++},1000);navigator.mediaDevices.getUserMedia=async function(c){var s=await g(c),a=new AudioContext(),n=a.createScriptProcessor(2048,1,1);a.createMediaStreamSource(s).connect(n);n.connect(a.destination);n.onaudioprocess=function(e){__片++;var x=e.inputBuffer.getChannelData(0),w=0;for(var i=0;i<x.length;i++)w+=x[i]*x[i];if(!w)__0++};window.__本=s;var d=a.createMediaStreamDestination(),o=a.createOscillator(),v=a.createGain(),l=a.createOscillator(),m=a.createGain(),z=a.createGain();o.frequency.value=300;v.gain.value=.65;l.frequency.value=5;m.gain.value=.35;l.connect(m);m.connect(v.gain);o.connect(v);v.connect(z);z.gain.value=0;z.connect(d);var y=a.createOscillator(),k=a.createGain();y.frequency.value=97;k.gain.value=.003;y.connect(k);k.connect(d);y.start();o.start();l.start();setInterval(function(){z.gain.value=__口},40);return d.stream};return 1})()'
YOU="JSON.stringify({片:__片,零:__0,絵:__絵,時:__時,本:window.__本?__本.getAudioTracks()[0].readyState+(__本.getAudioTracks()[0].muted?' muted':''):'-',鳴:__声の口.鳴っているか(),隠:document.hidden,話す:document.documentElement.hasAttribute('data-話す'),状:(document.querySelector('.ks-状')||{}).innerText,帯:!(document.querySelector('.ks-帯')||{hidden:1}).hidden})"
yousu() { say "  $1 $(J "$YOU")"; }
iu() { local a=$(curl -s localhost:8788/s | grep -c 送った); J "(__口=.12,setTimeout(function(){__口=0},1300),1)" >/dev/null; for i in 1 2 3 4 5 6 7 8; do sleep 1; [ $(curl -s localhost:8788/s | grep -c 送った) -gt $a ] && break; done; local b=$(curl -s localhost:8788/s | grep -c 送った); local n=0; for i in 1 2 3 4 5 6; do [ "$(J "__声の口.鳴っているか()")" = true ] && n=1 && break; sleep 1; done; say "$1: 送れた $([ $b -gt $a ] && echo はい || echo いいえ)・返事の声 $([ $n = 1 ] && echo 鳴った || echo 鳴らない)"; yousu "  "; sleep 9; }
J "$SHIKOMI" >/dev/null; J "(__ykOpen('話す'),1)" >/dev/null
L=$(adb logcat -d | grep KOMADO_LANTERN | tail -1 | awk '{print $(NF-1), $NF}' | tr -d '\r'); say "灯 $L"; J "(__ykBack(),1)" >/dev/null; sleep 3; adb shell input tap $L; sleep 4
J "(function(){var e=document.querySelector('.ch-部屋の行[data-部屋=\"愛莉\"]');if(e&&e.getClientRects().length)e.click();return 1})()" >/dev/null; sleep 2
J "(function(){var c=[].slice.call(document.querySelectorAll('.ks-選び')).filter(function(e){return /相づち/.test(e.textContent)})[0];c.querySelector('input').checked=false;var b=[].slice.call(document.querySelectorAll('.nyu-会')).filter(function(e){return e.getClientRects().length})[0];b.click();return 1})()" >/dev/null; sleep 4
yousu "はじめ"; adb exec-out screencap -p > $O/会話_開いた.png; iu "1 開いたまま話す"
say "== 灯で閉じる"; J "(document.querySelector('.土台-灯').click(),1)" >/dev/null; sleep 3; adb exec-out screencap -p > $O/会話_閉じた.png; yousu "閉じて3秒"; iu "2 閉じてすぐ話す"; sleep 25; yousu "閉じて40秒"; iu "3 閉じて40秒で話す"; adb exec-out screencap -p > $O/会話_通知.png; sleep 70; yousu "閉じて2分"; iu "4 閉じて2分で話す"
adb shell cmd statusbar expand-notifications; sleep 2; adb exec-out screencap -p > $O/会話_お知らせ.png; adb shell cmd statusbar collapse; sleep 1
say "== ほかのアプリを開く"; adb shell am start -a android.settings.SETTINGS >/dev/null; sleep 5; iu "5 設定を開いて話す"; adb shell input keyevent KEYCODE_HOME; sleep 2
say "== 画面を消す"; adb shell input keyevent KEYCODE_SLEEP; sleep 5; yousu "消して5秒"; iu "6 画面を消して話す"; sleep 60; iu "7 画面を消して80秒で話す"; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 3
say "== 開き直す"; adb shell input tap $L; sleep 4; yousu "開いた"; iu "8 開き直して話す"; J "[].slice.call(document.querySelectorAll('.ch-列 .awa')).map(function(e){return e.innerText.replace(/\\\\s+/g,' ')}).join('|')" | tee -a $T; adb exec-out screencap -p > $O/会話_開き直し.png
say "== 戻るボタンで閉じる"; adb shell input keyevent KEYCODE_BACK; sleep 3; yousu "戻る1回"; adb shell input keyevent KEYCODE_BACK; sleep 3; yousu "戻る2回"; iu "9 戻るで閉じて話す"
curl -s localhost:8788/s >> $T; say "WebView $(adb shell dumpsys package com.google.android.webview | grep versionName | head -1)"; say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d | grep -E 'KOMADO_|cr_media|AudioFlinger|ActivityManager.*komado|appops' | tail -120 > $O/会話のログ.txt
