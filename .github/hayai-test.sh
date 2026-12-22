set -x
export HAYAI=1; mkdir -p out; node --no-warnings .github/inn-server.mjs 8788 > out/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
timeout 1000 bash .github/mascot3-test.sh
adb logcat -d > out/logcat.txt; true
