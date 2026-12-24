#!/usr/bin/env bash
# 3.2 から 3.4 への上書きの試し（作り物の設定と通知だけ）。結果は out/上書き.txt
O=out; K34=$1; P=jp.kenji.komado2; T=$O/上書き.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 25 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
fake() { adb shell "am broadcast -n $P/.FakeLine $*" >/dev/null; sleep 1; }
warm() { for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; }
sugata() { say "$1 版 $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r')"
 say "   入れた日 $(adb shell dumpsys package $P | grep -m1 firstInstallTime | tr -d '\r')"
 say "   設定 $(J "(function(){var o=JSON.parse(YadoKomado.getSettings());return JSON.stringify(['mascot','mascotMotion','mascotScale','eco','ecoMode','試しの印'].map(k=>k+'='+o[k]))})()")"
 say "   宿の覚え $(J "localStorage.getItem('試しの印')+' / '+document.cookie")"
 say "   LINE の選び $(J "YadoKomado.lineNames(__ykLineKey)")"
 say "   LINE の箱 $(J "JSON.parse(YadoKomado.lineRead(__ykLineKey,'','')).行々.map(x=>x.文).join('|')")"
 [ "$K34" = 34 ] && say "   🔔 の選びと並び $(J "YadoKomado.notiState(__ykLineKey)") $(J "JSON.parse(YadoKomado.notiRead(__ykLineKey)).map(x=>x.title).join('|')")"
 say "   通知へのアクセス $(adb shell settings get secure enabled_notification_listeners | grep -c $P) 重ねて表示 $(adb shell appops get $P SYSTEM_ALERT_WINDOW | tr -d '\r' | head -1) マイク $(adb shell dumpsys package $P | grep -m1 'RECORD_AUDIO: granted' | tr -d ' \r') 通知を出す $(adb shell dumpsys package $P | grep -m1 'POST_NOTIFICATIONS: granted' | tr -d ' \r')"; }
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
node --no-warnings .github/line-gate.mjs 8787 > $O/line-gate.log 2>&1 &
adb shell settings put secure immersive_mode_confirmations confirmed
adb install $O/mae.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; warm; adb shell cmd notification allow_listener $P/$P.NotiService; sleep 3
cdp "(YadoKomado.setSetting('mascot',JSON.stringify('愛莉')),YadoKomado.setSetting('mascotMotion',JSON.stringify('愛莉_星空ドレス_')),YadoKomado.setSetting('mascotScale','1.4'),YadoKomado.setSetting('試しの印',JSON.stringify('のこる')),localStorage.setItem('試しの印','のこる'),document.cookie='tameshi=nokoru;max-age=9999999',1)" >/dev/null
fake "--es chat c1 --es title 見本花子 --es text はじめの文 --es mid m1 --ei id 1"
cdp "YadoKomado.linePick(__ykLineKey,JSON.parse(YadoKomado.lineNames(__ykLineKey))[0].id)" >/dev/null; sleep 2
fake "--es chat c1 --es title 見本花子 --es text 上書きの前の文 --es mid m2 --ei id 1"; sleep 2
[ "$1" = 34 ] && { cdp "YadoKomado.notiPick(__ykLineKey,'com.android.shell')" >/dev/null; sleep 1; adb shell "cmd notification post -t '前の知らせ' t1 '前の文'" >/dev/null; sleep 2; }
adb shell input keyevent KEYCODE_HOME; sleep 5; sugata "【前】"; adb exec-out screencap -p > $O/1_前.png; adb logcat -d | grep 'KOMADO_MASCOT\|KOMADO_LANTERN' | tail -2 | cut -c1-140 >> $T
sleep 20 # 印が書きこまれるまで
adb logcat -c; say "上書き $(adb install -r $O/komado2-debug-mihon.apk 2>&1 | tail -1)"; warm
say "何も押さなくても浮かび直したか: 動いている $(adb shell pidof $P | tr -d '\r' | wc -w)"; adb exec-out screencap -p > $O/2_上書きのすぐあと.png
sugata "【あと】"; adb logcat -d | grep 'KOMADO_MASCOT\|KOMADO_LANTERN' | tail -2 | cut -c1-140 >> $T
fake "--es chat c1 --es title 見本花子 --es text 上書きのあとの文 --es mid m3 --ei id 1"; sleep 3; say "あとから来た LINE $(J "JSON.parse(YadoKomado.lineRead(__ykLineKey,'','')).行々.map(x=>x.文).join('|')")"
say "🔔 ははじめ空 $(J "YadoKomado.notiState(__ykLineKey)")"; say "指紋の様子 $(J "YadoKomado.yubiState(__ykLineKey)") / 節電 $(J "YadoKomado.ecoState()")"
adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 6; adb exec-out screencap -p > $O/3_開いた.png
adb shell am force-stop $P; sleep 1; adb logcat -d | grep -c 'FATAL EXCEPTION' | sed 's/^/落ちた数 /' >> $T; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; warm; sugata "【もう1回開き直し】"
say "前の版には戻せないか: $(adb install -r $O/mae.apk 2>&1 | grep -oE 'INSTALL_FAILED[A-Z_]*|Success' | head -1)"
say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; true
