#!/usr/bin/env bash
# 浮かぶ子が こけた時に自分で戻るか（前の版と今の版で同じ事をする）。使い方: okiagari-test.sh <apk> <名>。結果は out/起き_<名>.txt
O=out; N=$2; P=jp.kenji.komado2; T=$O/起き_$N.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 90 node .github/cdp.js 9222 "$1" "$2"; }
M() { cdp '!chat-koe' "$1" | sed 's/^.* → //'; }
put() { cdp chat-koe "YadoKomado.setSetting('$1',JSON.stringify($2))" >/dev/null; }
sugata() { M "今+' '+(箱[表].見.tagName==='CANVAS'?'軽い道':'重い道')+' '+(箱[表].v.paused?'止':'動')+' だめ='+機だめ"; }
# 3秒の間に 絵が進んだか
susumu() { M "new Promise(function(ok){var v=箱[表].v,a=v.currentTime;setTimeout(function(){ok(箱[表].v!==v||v.currentTime!==a?'進む':'止まったまま')},3000)})"; }
# 進み始めるまでの秒（$1 秒まで見る）
matsu() { M "new Promise(function(ok){var t0=Date.now(),v=箱[表].v,a=v.currentTime,n=0,k=setInterval(function(){var w=箱[表].v;if(w===v&&w.currentTime!==a||w!==v&&!w.paused&&w.currentTime>0)n++;else n=0;v=w;a=w.currentTime;if(n>=2){clearInterval(k);ok('戻った '+Math.round((Date.now()-t0)/1000)+'秒')}else if(Date.now()-t0>$1*1000){clearInterval(k);ok('$1秒たっても戻らない')}},500)})"; }
ko() { adb logcat -d | grep KOMADO_KO | sed 's/.*KOMADO_KO/KOMADO_KO/' | tr -d '\r'; }
[ -n "$(pgrep -f 'inn-server.mjs 8788')" ] || { node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & sleep 1; }; adb reverse tcp:8788 tcp:8788
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell svc power stayon true
adb uninstall $P >/dev/null 2>&1; adb install -g $1; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null
for t in $(seq 1 60); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; put mascot "'愛莉'"; put mascotMotion "'愛莉_星空ドレス_'"; adb shell input keyevent KEYCODE_HOME; sleep 20
say "== $N $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r') / Android $(adb shell getprop ro.build.version.release)"
say "0 はじめ: $(sugata) / $(susumu)"
sleep 90; say "1 ふだん90秒: $(sugata) / $(susumu) / 出し直しの印 $(ko | wc -l)"; ko >> $T
# 2 画面を消して・つけて を5回
adb shell svc power stayon false; for k in 1 2 3 4 5; do adb shell input keyevent KEYCODE_SLEEP; sleep 4; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 2; say "2 画面を消してつけた $k: $(susumu)"; done; adb shell svc power stayon true
# 3 宿を開いて・閉じて を5回（浮かぶ子は その間 休む）
for k in 1 2 3 4 5; do adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; adb shell input keyevent KEYCODE_HOME; sleep 3; say "3 宿を開いて閉じた $k: $(susumu)"; done
# 4 流すのを断られ、次の動きへの時計もなくなった
M "(function(){clearTimeout(時計);var P=HTMLMediaElement.prototype;window.__p=P.play;P.play=function(){return Promise.reject(new DOMException('試し','NotAllowedError'))};setTimeout(function(){P.play=window.__p},6000);箱[表].v.pause();return 1})()" >/dev/null; say "4 流すのを断られて止まった: $(matsu 80)"; ko | tail -4 >> $T
M "(次(),1)" > /dev/null; sleep 12
# 5 宿へ戻る・消す のあとで 起きる時に断られる
M "(function(){var P=HTMLMediaElement.prototype;P.play=function(){return Promise.reject(new DOMException('試し','NotAllowedError'))};setTimeout(function(){P.play=window.__p},2500);__pause();__resume();clearTimeout(時計);return 1})()" >/dev/null; say "5 起きる時に断られた: $(matsu 80)"; ko | tail -4 >> $T
M "(次(),1)" > /dev/null; sleep 12
# 6 絵の回路を失う → 重い道 → 軽い道へ戻るか（本当の時間で 6分まで見る）
M "(function(){window.__gl=[];var C=HTMLCanvasElement.prototype,g=C.getContext;C.getContext=function(k){var x=g.apply(this,arguments);if(k==='webgl')__gl.push(x);return x};機=null;機だめ=false;clearTimeout(時計);次();return 1})()" >/dev/null; sleep 10; say "6 失う前: $(sugata)"
M "(__gl.length?(__gl[__gl.length-1].getExtension('WEBGL_lose_context').loseContext(),'失った'):'回路がつかめない')" >> $T; sleep 5; say "6 失ったすぐあと: $(sugata) / $(susumu)"
for k in $(seq 1 24); do sleep 15; S=$(sugata); case "$S" in *軽い道*) say "6 軽い道に戻った（約$((k*15+8))秒）: $S / $(susumu)"; break;; esac; [ $k = 24 ] && say "6 6分たっても戻らない: $S / $(susumu)"; done
ko | tail -8 >> $T; adb exec-out screencap -p > $O/起き_$N.png
# 7 節電（ときどき休む）の間に、見張りが まちがえて出し直さないか
put ecoMode "'always'"; adb logcat -c; sleep 100; say "7 節電100秒: $(sugata) / 出し直しの印 $(ko | wc -l)"; ko >> $T; put ecoMode "'off'"
say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d -s KOMADO:V AndroidRuntime:E chromium:E > $O/logcat_$N.txt; true
