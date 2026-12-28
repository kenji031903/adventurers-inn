mkdir -p out/e; export TZ=Asia/Tokyo
run() { n=$1; shift; timeout 200 node "$@" > out/$n.txt 2>&1 || echo "（終わりの番号 $?）" >> out/$n.txt; }; export -f run
awk -v k=$1 'NF && !/^#/ && (n++ % 8) == k' .github/kami.list > /tmp/l; cat /tmp/l
xargs -P 3 -I{} bash -c 'run {}' < /tmp/l
