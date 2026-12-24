#!/usr/bin/env bash
# 小窓（浮いた窓・まるごと）で、日付・選び・確かめ・字の欄が本当に使えるか（12-25）。前の宿と今の宿を同じ apk でくらべる。結果は out/選びの試し.txt と写し
P=jp.kenji.komado2; O=$PWD/out; mkdir -p $O; T=$O/選びの試し.txt; : > $T; say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 25 node .github/cdp.js 9222 chat-koe "$1" | sed 's/^.* → //'; }
sha() { adb exec-out screencap -p > $O/$1.png; }
F='window.__f=window.__f||function(s,r){r=r||document;return [].slice.call(r.querySelectorAll(s)).concat([].concat.apply([],[].slice.call(r.querySelectorAll("*")).filter(function(e){return e.shadowRoot}).map(function(e){return __f(s,e.shadowRoot)})))};window.__v=window.__v||function(s,t){return __f(s).filter(function(e){var r=e.getBoundingClientRect();return r.width>4&&r.height>4&&e.checkVisibility()&&(!t||e.textContent.trim()===t||(t.length>3&&e.textContent.indexOf(t)>=0))})[0]};'
xy() { cdp "(function(){$F var e=__v('$1','$2');if(!e)return 'なし';e.scrollIntoView({block:'center'});var r=e.getBoundingClientRect(),d=devicePixelRatio,t=${UE:-0};return Math.round((r.left+Math.min(r.width/2,70))*d)+' '+Math.round((r.top+r.height/2)*d+t)})()" | tr -d '"'; }
tap() { local q; q=$(xy "$1" "$2"); sleep 0.5; q=$(xy "$1" "$2"); [ "$q" = なし ] && { say "  （$1 $2 が無い）"; return 1; }; adb shell input tap $q; sleep ${3:-1.2}; }
J() { cdp "(function(){$F $1})()"; }
ita() { J "var b=document.querySelector('.土台-選ぶ板');return b?'宿の板が出た':'板なし'"; }
mado() { adb shell dumpsys window windows | grep -E 'Window #[0-9]+ Window' | grep -c "$P" | tr -d '\r'; }
hiraku() { local q; q=$(cdp "(function(){var m=document.querySelector('.土台-メニュー'),B=function(t){return [].slice.call(m.querySelectorAll('button')).find(function(b){return b.textContent.indexOf(t)>=0})};var h=[].slice.call(document.querySelectorAll('.wk-左の札')).find(function(b){return b.title.indexOf('$1')>=0});if(h){h.click();return '札'}if(!m.hidden){var a=B('⭐');a&&a.click();for(var i=0;i<4&&!B('$1');i++){var o=B('▼');if(!o)break;o.click()}}var e=B('$1');if(e){e.click();return '品'}var 字=[].slice.call(m.querySelectorAll('button')).map(function(b){return b.textContent}).join('/');if(!m.hidden){var x=B('✕');x&&x.click()}var u=window.__ykOpen&&window.__ykOpen('$1');return '口 '+u+' '+字})()"); say "  開く: $q"; sleep 5; }
naka() { # $1 = 名札
  hiraku 100の目標; tap '[data-act=name]' '' 1.5; sha $1_1_開いた
  local a=$(mado); tap '[data-f=due]' '' 2; say "$1 日付を押す: $(ita) ・窓の数 $a → $(mado)"; sha $1_2_日付
  if J "return !!document.querySelector('.土台-選ぶ板')" | grep -q true; then
    tap '.選板-月 .選板-ボ:nth-child(2)' '' 1; sha $1_3_年; tap '.選板-表 .選板-ボ' '2031年'; tap '.選板-表 .選板-ボ' '8月' 1; tap '.選板-表 .選板-ボ' '27' 1.5
  else [ $(mado) -gt $a ] && adb shell input keyevent KEYCODE_BACK; sleep 1; fi
  say "$1 日付の値: $(J "var e=__v('[data-f=due]');return e&&e.value")"; sha $1_4_日付のあと
  tap '[data-f=sort]' '' 2; say "$1 並べ替えを押す: $(ita) ・窓の数 $a → $(mado)"; sha $1_5_並べ替え
  if J "return !!document.querySelector('.土台-選ぶ板')" | grep -q true; then tap '.選板-列 .選板-ボ' '名前順'; fi; say "$1 並べ替えの値: $(J "var e=__v('[data-f=sort]');return e&&e.value")"
  tap '[data-f=memo]' '' 2; adb shell input text abc123; sleep 1; say "$1 メモに打つ: $(J "var e=__v('[data-f=memo]');return e&&e.value") ・キーボード $(adb shell dumpsys input_method | grep -oE 'mInputShown=[a-z]+' | head -1)"; sha $1_6_メモ
  J "var e=__f('[data-act=gear]')[0];document.activeElement.blur();e.click();return 1" >/dev/null; sleep 1; tap '[data-act=reset]' '' 2; say "$1 はじめにもどす を押す: $(J "var b=document.querySelector('.選板-文');return b?'確かめが出た: '+b.textContent:'宿の確かめなし'") ・窓の数 $a → $(mado) ・$(adb logcat -d | grep -ciE 'Cannot create a dialog' ) 回「ダイアログを作れない」"; sha $1_7_確かめ
  tap '.選板-下 .選板-ボ' 'やめる' 1; [ $(mado) -gt $a ] && { adb shell input keyevent KEYCODE_BACK; sleep 1; }; J "var e=__f('[data-act=gear]')[0];e.click();return 1" >/dev/null; }
hajime() { adb logcat -c; adb shell am force-stop $P; sleep 1; adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 5; }
adb reverse tcp:8788 tcp:8788; adb shell settings put secure immersive_mode_confirmations confirmed; adb install -r -g $O/komado2-debug-mihon.apk >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow
for K in ${1:-前 今}; do
  pkill -f inn-server.mjs; [ $K = 前 ] && S=../mae/.github/inn-server.mjs || S=.github/inn-server.mjs; node --no-warnings $S 8788 >/dev/null 2>&1 & sleep 1
  adb shell pm clear $P >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; adb shell pm grant $P android.permission.RECORD_AUDIO
  hajime; say "==== $K まるごと: $(cdp "[innerWidth,innerHeight,devicePixelRatio,!!window.YadoKomado,document.documentElement.hasAttribute('data-小窓'),window.土台&&土台.版,navigator.userAgent.match(/Chrome.[0-9.]+/)[0]].join(' ')")"
  UE=$(cdp 'Math.round(screen.height*devicePixelRatio-innerHeight*devicePixelRatio)' | tr -d '"'); H=$(adb shell wm size | grep -oE '[0-9]+$' | tail -1); I=$(cdp 'Math.round(innerHeight*devicePixelRatio)' | tr -d '"'); UE=$((H-I)); say "頁の上の空き $UE"; [ -n "$MARU" ] && { sha ${K}_まる_0; naka ${K}_まる; }; UE=0
  adb shell input keyevent KEYCODE_HOME; sleep 5; hajime; adb shell input keyevent KEYCODE_HOME; sleep 5
  for k in 1 2 3; do L=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}'); adb shell input tap $L; sleep 4; cdp "String(!document.querySelector('.土台-メニュー').hidden)" | grep -q true && break; done; say "マスコット $L"; sha ${K}_浮_0
  say "==== $K 浮いた小窓: $(cdp "[innerWidth,innerHeight,devicePixelRatio,document.documentElement.hasAttribute('data-小窓'),document.documentElement.hasAttribute('data-話す')].join(' ')")"
  naka ${K}_浮
  hajime; hiraku 100の目標; J "var e=[].slice.call(document.querySelectorAll('.wk-左の札')).find(function(b){return b.title.indexOf('100の目標')>=0});if(e)e.click();return 1" >/dev/null; sleep 2; say "$K 開き直したあとの日付: $(J "var e=__f('.gl-row [data-act=name]').find(function(e){return /日本酒作り/.test(e.textContent)});e&&e.click();var d=__f('[data-f=due]')[0];return d&&d.value") ・メモ: $(J "var d=__f('[data-f=memo]')[0];return d&&d.value")" 
  say "落ちた $(adb logcat -d | grep -c 'FATAL EXCEPTION') 回"
done
adb logcat -d | grep -iE 'dialog|chromium' | tail -30 > $O/ログ.txt; true
