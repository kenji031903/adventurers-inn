#!/usr/bin/env bash
# 署名ずみ 3.9 を 署名ずみ 3.8 の上に入れる試し（枝だけ）。本番の apk は中をのぞけないので、試しのスマホの管理者（adb root）で 覚えのファイルを くらべる
P=jp.kenji.komado2; O=out; T=$O/結果.txt; mkdir -p $O; : > $T; M=koe-no-mado/komado2-v3.8.apk; S=koe-no-mado/komado2-v3.9.apk; D=/data/data/$P
say() { echo "$*" | tee -a $T; }; ok() { if [ "$2" = "$3" ]; then say "○ $1: $2"; else say "× $1: $2（のはずは $3）"; fi; }
ver() { adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r'; }; fi1() { adb shell dumpsys package $P | grep -m1 firstInstallTime | tr -d '\r' | sed 's/^ *//'; }
tou() { adb logcat -d -s KOMADO:V | grep -a KOMADO_LANTERN | tail -1 | tr -d '\r' | sed 's/.*KOMADO_LANTERN //'; }
shot() { adb exec-out screencap -p > $O/$1.png; }
pan() { adb shell dumpsys window windows | node -e "
const s=require('fs').readFileSync(0,'utf8'); let r='なし'; for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w.split('\n')[0])||/Activity/.test(w.split('\n')[0]))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m||m[3]-m[1]<500||m[4]-m[2]<900)continue; r=/NOT_TOUCHABLE/.test(w)?'しまい':'開き'; } console.log(r)"; }
yomu() { adb shell cat $D/shared_prefs/$1.xml 2>/dev/null | tr -d '\r'; }
kurabe() { node -e "
const f=require('fs'),y=p=>{const o={};for(const m of f.readFileSync(p,'utf8').matchAll(/<(\w+) name=\"([^\"]+)\"(?: value=\"([^\"]*)\")?(?:\s*\/>|>([^<]*)<)/g))o[m[2]]=m[3]??m[4];return o};
const a=y('$1'),b=y('$2'),x=Object.keys(a).filter(k=>a[k]!==b[k]);console.log('覚え '+Object.keys(a).length+'こ 変わった '+(x.length?x.map(k=>k+':'+a[k]+'→'+b[k]).join(' / ').slice(0,400):'無し')+' 増えた '+(Object.keys(b).filter(k=>!(k in a)).join(',')||'無し'))"; }
adb root; sleep 3; adb wait-for-device; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton; adb logcat -G 8M
adb install -g $M >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 12; adb shell input keyevent KEYCODE_HOME; sleep 4; ok 前の版 "$(ver)" versionName=3.8; A=($(tou)); say "  灯 ${A[*]}"
[ -n "${A[1]}" ] && adb shell input swipe ${A[0]} ${A[1]} $((A[0]-10)) 1700 600; sleep 3; say "  下へ引いた灯 $(tou)"; adb shell am force-stop $P; sleep 2
# 設定を選んであるスマホのまね（作り物）
yomu komado > /tmp/a.xml; node -e "
const f=require('fs');let s=f.readFileSync('/tmp/a.xml','utf8');const j=JSON.stringify({mascot:'愛莉',mascotMotion:'愛莉_星空ドレス_',mascotScale:1.4,ecoMode:'low','試しの印':'のこる'}).replace(/\"/g,'&quot;');
s=s.replace(/\s*<string name=\"settings\">[^<]*<\/string>/,'').replace('</map>','    <string name=\"settings\">'+j+'</string>\n</map>');f.writeFileSync('/tmp/b.xml',s)"
U=$(adb shell stat -c %u:%g $D | tr -d '\r'); adb push /tmp/b.xml $D/shared_prefs/komado.xml >/dev/null; adb shell chown $U $D/shared_prefs/komado.xml; adb shell restorecon $D/shared_prefs/komado.xml
adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 12; adb shell input keyevent KEYCODE_HOME; sleep 6; B="$(tou)"; say "  3.8 の灯 $B"; F="$(fi1)"; shot 1_3.8; sleep 15
for n in komado komado_login2 line komado_motion; do yomu $n > /tmp/mae_$n.xml; done; adb shell "cd $D; find . -type f -path '*Cookies*' -o -type d -name 'Local Storage'" | tr -d '\r' | sort > /tmp/mae_w
K1="$(adb shell appops get $P SYSTEM_ALERT_WINDOW | tr -d '\r' | head -1 | cut -d';' -f1) $(adb shell dumpsys package $P | grep -m1 'RECORD_AUDIO: granted' | tr -d ' \r' | cut -d, -f1)"
adb logcat -c; ok "上書き" "$(adb install -r $S 2>&1 | tail -1 | tr -d '\r')" Success; sleep 15; ok あとの版 "$(ver)" versionName=3.9; ok "消さずに上書き" "$(fi1)" "$F"
say "  何も押さなくても動き直したか: $(adb shell pidof $P | wc -w)"; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 12; adb shell input keyevent KEYCODE_HOME; sleep 6; shot 2_3.9
for n in komado komado_login2 line komado_motion; do yomu $n > /tmp/ato_$n.xml; say "  $n: $(kurabe /tmp/mae_$n.xml /tmp/ato_$n.xml)"; done
ok "選んだ設定が残る" "$(grep -c 'のこる' /tmp/ato_komado.xml)" 1; ok "灯の場所が前のまま" "$(tou)" "$B"
adb shell "cd $D; find . -type f -path '*Cookies*' -o -type d -name 'Local Storage'" | tr -d '\r' | sort > /tmp/ato_w; ok "宿の覚えの置き場も残る" "$(comm -23 /tmp/mae_w /tmp/ato_w | wc -l)（$(wc -l < /tmp/mae_w)こ中 消えた数）" "0（$(wc -l < /tmp/mae_w)こ中 消えた数）"
ok "許しも前のまま" "$(adb shell appops get $P SYSTEM_ALERT_WINDOW | tr -d '\r' | head -1 | cut -d';' -f1) $(adb shell dumpsys package $P | grep -m1 'RECORD_AUDIO: granted' | tr -d ' \r' | cut -d, -f1)" "$K1"
C=($(tou)); adb shell input tap ${C[0]} ${C[1]}; sleep 4; ok "灯を押すと開く" "$(pan)" 開き; shot 3_開いた; adb shell input keyevent KEYCODE_HOME; sleep 3; ok "ホームで引っこむ" "$(pan)" しまい; shot 4_ホーム
kiroku() { adb logcat -d -s KOMADO:V | grep -a "$1" | sed 's/.*KOMADO  : //' | tr -d '\r' | tr '\n' ','; }
adb shell input tap ${C[0]} ${C[1]}; sleep 4; adb logcat -c; adb shell input keyevent KEYCODE_HOME; sleep 2; say "  小窓でホーム: $(adb logcat -d -v epoch -s KOMADO:V | grep -aE 'CLOSE|KOMADO_HOME' | awk '{print $1,$6,$7,$8,$9}' | tr -d '\r' | tr '\n' ',')"; [[ "$(kiroku CLOSE)" == *"homekey direct"* ]] && say "○ じかの知らせで閉じた" || say "× じかの知らせで閉じた"
adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; set -- $(adb shell cat /sdcard/u.xml | grep -oE '<node [^>]*(text|content-desc)="[^"]*小窓[^"]*"[^>]*>' | grep -v komado2 | head -1 | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | grep -oE '[0-9]+'); say "  アイコン $*"
[ -n "$4" ] && { for k in 1 2; do adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); sleep 6; shot 5_まるごと$k; adb logcat -c; adb shell input keyevent KEYCODE_HOME; sleep 0.3; shot 6_まるごとからホーム$k; sleep 3; L="$(kiroku FULL)"; [[ "$L" == *"gone home"* ]] && say "○ まるごと$k: $L" || say "× まるごと$k: $L"; done; }
say "  前の版に戻せるか: $(adb install -r $M 2>&1 | grep -oE 'INSTALL_FAILED[A-Z_]*|Success' | head -1)"; say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d -s KOMADO:V AndroidRuntime:E | grep -av http > $O/記録.txt; true
