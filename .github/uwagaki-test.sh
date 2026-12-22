set -ex
P=jp.kenji.komado2; S=$(ls koe-no-mado/komado2-v*.apk | sort -V | tail -1); V=$(ls koe-no-mado/komado2-v*.apk | sort -V | tail -2 | head -1)
adb install -g $V; adb shell am start -W -n $P/.MainActivity; sleep 5; F1=$(adb shell dumpsys package $P | grep firstInstallTime)
adb install -r $S; F2=$(adb shell dumpsys package $P | grep firstInstallTime); [ "$F1" = "$F2" ]   # 消さずに上書き = 覚えていることが残る
adb shell dumpsys package $P | grep versionName; adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 12
adb shell pidof $P; ! adb logcat -d | grep -E "FATAL EXCEPTION"
