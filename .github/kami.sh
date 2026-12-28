mkdir -p out/e; export TZ=Asia/Tokyo
timeout 240 node chat-koe/試し/紙の試し.js out/e 390 > out/kami390.txt 2>&1 &
timeout 240 node chat-koe/試し/紙の試し.js out/e 1280 > out/kami1280.txt 2>&1 &
wait
