#!/usr/bin/env bash
# 12-23 電池の測り（エミュレータ）: 動く服の読みほどき（透明つき webm / 色と透明を並べた mp4）と、小窓のマスコット。結果は out/電池.txt
P=jp.kenji.komado2; O=out; mkdir -p $O karu_tmp; T=$O/電池.txt; : > $T; cp -r .github/karu karu_tmp/karu; cp .github/karu/karu.html karu_tmp/
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb root; sleep 3; adb wait-for-device; adb reverse tcp:8788 tcp:8788
say() { echo "$*" | tee -a $T; }
snap() { adb shell 'cat /proc/[0-9]*/stat 2>/dev/null; echo; cat /proc/uptime'; }
# 30秒の間に、どのプロセスが 何%（1つの芯で100）使ったか
hakaru() { snap > /tmp/a; sleep ${2:-30}; snap > /tmp/b; say "$1 | $(node -e "
const f=n=>{const s=require('fs').readFileSync(n,'utf8'),r={};for(const l of s.split('\n')){const m=/^(\d+) \((.*)\) \S (.*)/.exec(l);if(m){const p=m[3].split(' ');r[m[1]+' '+m[2]]=(+p[10]+ +p[11]);}}r.T=+s.trim().split('\n').pop().split(' ')[0];return r};
const a=f('/tmp/a'),b=f('/tmp/b'),dt=b.T-a.T,g={};let all=0;for(const k in b){if(k==='T')continue;const d=(b[k]-(a[k]||0))/dt;if(d>.05){const n=k.replace(/^\d+ /,'');g[n]=(g[n]||0)+d;all+=d;}}
console.log('全部 '+all.toFixed(0)+'%  '+Object.entries(g).sort((x,y)=>y[1]-x[1]).slice(0,9).map(x=>x[0]+' '+x[1].toFixed(1)).join(' / '))")"; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
put() { cdp chat-koe "YadoKomado.setSetting('$1',JSON.stringify($2))" >/dev/null; }
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
say "Android $(adb shell getprop ro.build.version.release) / 芯 $(adb shell nproc)"; hakaru 何もしない 20
# （Chrome での4本くらべは 12-23 の1回目で済み。karu-a の前の結果: 透明つき webm = VpxVideoDecoder（計算）、詰め = MediaCodecVideoDecoder（回路））
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 5
# v3.4（12-23 けんじ「1ループを終えたら止まっちゃってる」）: 電池10%・充電なし・スマホの省電力でも、節電が切なら ずっとくり返す。「減ったら」は選んだ％から
sita() { cdp komado.invalid "'節電 '+節電"; }; toki() { cdp komado.invalid "(window.__見=[],clearInterval(window.__針),window.__針=setInterval(function(){var v=箱[表].v;__見.push([v.paused||休み中?1:0,v.currentTime,v.duration])},500),1)" >/dev/null; sleep 60; cdp komado.invalid "(function(a){var 止=0,同=0,周=0;for(var i=0;i<a.length;i++){止+=a[i][0];if(i&&a[i][1]===a[i-1][1])同++;if(i&&a[i][2]===a[i-1][2]&&a[i][1]<a[i-1][1]-1)周++}return a.length+'回見て 止まっていた'+止+'回・こまが進まない'+同+'回・くり返しの継ぎ目を通った'+周+'回'})(__見)"; }
put mascot "'愛莉'"; put mascotMotion "'愛莉_星空ドレス_'"; sleep 15
adb shell dumpsys battery unplug; adb shell dumpsys battery set level 10; adb shell settings put global low_power 1; sleep 4; say "電池10%・省電力・節電は初めのまま: $(sita) / $(toki)"; say "橋: $(cdp chat-koe "YadoKomado.ecoState()")"
put ecoMode "'low'"; sleep 3; say "減ったら・10%: $(sita)"; adb shell dumpsys battery set level 24; sleep 3; say "減ったら・24%: $(sita)"; put ecoPct 25; sleep 3; say "減ったら25%から・24%: $(sita)"; adb shell dumpsys battery set ac 1; sleep 3; say "減ったら・充電中: $(sita)"; adb shell dumpsys battery unplug; adb shell dumpsys battery set level 80; sleep 2
put ecoMode "'always'"; sleep 5; say "いつも: $(sita) / $(toki)"; put ecoMode "'off'"; sleep 4; say "切るに戻す: $(sita) / $(toki)"; adb shell settings put global low_power 0; adb shell dumpsys battery reset
adb logcat -d | grep KOMADO_ECO | cut -c1-160 >> $T
[ -n "$ZENBU" ] || { rm -rf karu_tmp; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; exit 0; } # 全部の測りは ZENBU=1 の時だけ
put mascot "'セツナ'"; put mascotMotion "''"; sleep 5; hakaru "小窓 止まった絵" 30
put mascotShown false; sleep 3; hakaru "小窓 マスコットなし（宿だけ裏にいる）" 30; put mascotShown true
put mascotMotion "'セツナ_'"; sleep 15; timeout 15 node .github/karu/media.js 9222 '!chat-koe' >> $T; hakaru "小窓 動く子" 60
adb exec-out screencap -p > $O/動く子.png; adb logcat -d | grep -E "KOMADO_(MOTION|STORE|ECO)" | tail -12 | cut -c1-160 >> $T
for m in 歩く 座る 寝る 話す 立つ; do cdp komado.invalid "(clearTimeout(時計),見せる('$m',function(){}),1)" > /dev/null; sleep 4; adb exec-out screencap -p > $O/動き_$m.png; say "$m $(cdp komado.invalid "今+' '+箱[表].見.tagName+' '+箱[表].v.videoWidth+'x'+箱[表].v.videoHeight+' '+箱[表].v.paused")"; done; cdp komado.invalid "(次(),1)" >/dev/null
put ecoMode "'always'"; sleep 45; hakaru "小窓 動く子・節電" 60; adb exec-out screencap -p > $O/節電.png; put ecoMode "'off'"; sleep 3; cdp komado.invalid "'節電 '+節電" >> $T
adb shell input keyevent KEYCODE_SLEEP; sleep 5; hakaru "小窓 動く子・画面を消した" 30; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 3
adb shell am start -W -n $P/.MainActivity; sleep 15; adb exec-out screencap -p > $O/宿.png; timeout 15 node .github/karu/media.js 9222 chat-koe >> $T; hakaru "宿をまるごと開いた" 30
rm -rf karu_tmp; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; true
