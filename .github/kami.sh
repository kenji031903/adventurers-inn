mkdir -p out/e; export TZ=Asia/Tokyo
run() { n=$1; shift; timeout 280 node "$@" > out/$n.txt 2>&1; }; export -f run
printf '%s\n' 'kami390 chat-koe/試し/紙の試し.js out/e 390' 'kami1280 chat-koe/試し/紙の試し.js out/e 1280' $KAMI_MORE > /tmp/l
while read -r l; do [ -n "$l" ] && echo "$l"; done < .github/kami.list >> /tmp/l
xargs -P 4 -I{} bash -c 'run {}' < /tmp/l
