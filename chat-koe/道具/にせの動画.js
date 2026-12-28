// 動画の試しに使う にせの素材を作る: node chat-koe/道具/にせの動画.js <置き場>（ffmpeg が要る。もうある物は作り直さない。中身は 色の板と ピーという音だけ）
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const outDir = process.argv[2];
if (!outDir) {
  console.error('使い方: node にせの動画.js <置き場>');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

function runFfmpeg(args) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
}

function makeVideo(filePath, { width, height, fps, duration, freq }) {
  const args = [
    '-f', 'lavfi',
    '-i', `testsrc2=size=${width}x${height}:rate=${fps}:duration=${duration}`,
  ];
  if (freq != null) {
    args.push(
      '-f', 'lavfi',
      '-i', `sine=frequency=${freq}:sample_rate=48000:duration=${duration}`
    );
  }
  args.push(
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-pix_fmt', 'yuv420p',
    '-g', '60'
  );
  if (freq != null) {
    args.push('-c:a', 'aac', '-ar', '48000', '-ac', '2', '-shortest');
  } else {
    args.push('-an');
  }
  args.push(filePath);
  runFfmpeg(args);
}

function makeRotatedVideo(filePath, { duration, freq }) {
  const tmpPath = `${filePath}.tmp.mp4`;
  try {
    makeVideo(tmpPath, {
      width: 1920,
      height: 1080,
      fps: 30,
      duration,
      freq,
    });
    runFfmpeg([
      '-display_rotation', '90',
      '-i', tmpPath,
      '-c', 'copy',
      filePath,
    ]);
  } finally {
    if (fs.existsSync(tmpPath)) {
      fs.unlinkSync(tmpPath);
    }
  }
}

const tasks = [
  {
    name: '横.mp4',
    build: (p) => makeVideo(p, { width: 1280, height: 720, fps: 30, duration: 6, freq: 440 }),
  },
  {
    name: '縦.mp4',
    build: (p) => makeRotatedVideo(p, { duration: 8, freq: 550 }),
  },
  {
    name: '縦1分.mp4',
    build: (p) => makeRotatedVideo(p, { duration: 60, freq: 580 }),
  },
  {
    name: '縦3分.mp4',
    build: (p) => makeRotatedVideo(p, { duration: 180, freq: 610 }),
  },
  {
    name: '無音.mp4',
    build: (p) => makeVideo(p, { width: 720, height: 1280, fps: 30, duration: 4, freq: null }),
  },
  {
    name: '六十枚.mp4',
    build: (p) => makeVideo(p, { width: 720, height: 1280, fps: 60, duration: 4, freq: 660 }),
  },
  {
    name: '曲.mp3',
    build: (p) =>
      runFfmpeg([
        '-f', 'lavfi',
        '-i', 'sine=frequency=330:sample_rate=44100:duration=5',
        '-c:a', 'libmp3lame',
        '-ar', '44100',
        '-ac', '2',
        p,
      ]),
  },
  {
    name: '声.wav',
    build: (p) =>
      runFfmpeg([
        '-f', 'lavfi',
        '-i', 'sine=frequency=880:sample_rate=24000:duration=2',
        '-c:a', 'pcm_s16le',
        '-ar', '24000',
        '-ac', '1',
        p,
      ]),
  },
  {
    name: '重い型.mp4',
    build: (p) =>
      runFfmpeg([
        '-f', 'lavfi',
        '-i', 'testsrc2=size=720x1280:rate=30:duration=3',
        '-c:v', 'libx265',
        '-tag:v', 'hvc1',
        '-pix_fmt', 'yuv420p',
        '-an',
        p,
      ]),
  },
  {
    name: 'こわれ.mp4',
    build: (p) => fs.writeFileSync(p, crypto.randomBytes(5000)),
  },
  {
    name: '字だけ.mp4',
    build: (p) => fs.writeFileSync(p, 'これは動画ではない', 'utf8'),
  },
];

for (const task of tasks) {
  const filePath = path.join(outDir, task.name);
  if (!fs.existsSync(filePath)) {
    task.build(filePath);
  }
}

for (const task of tasks) {
  const filePath = path.join(outDir, task.name);
  const size = fs.statSync(filePath).size;
  console.log(`${task.name}	${size}`);
}
