// node render.js preview 1 5 ...  |  node render.js logo  |  node render.js audio  |  node render.js video
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, DUR = 53.0, FPS = 30;
const OUT = path.join(ROOT, '..', 'aqlam-3-signs.mp4');

// [sound, time(s), volume]
const SFX = [
  ['scribble', 0.05, 0.55], ['pop', 0.9, 0.5], ['pop', 1.4, 0.45], ['pop', 1.7, 0.45], ['mystery', 2.0, 0.6], ['sparkle', 4.05, 0.45],
  ['whoosh', 5.8, 0.6], ['pop', 6.25, 0.45], ['slide', 6.9, 0.7], ['pop', 8.76, 0.5], ['pop', 9.1, 0.5], ['pop', 9.4, 0.5], ['pop', 9.72, 0.5],
  ['pop', 10.55, 0.4], ['thud', 11.8, 0.55],
  ['whoosh', 13.8, 0.6], ['pop', 14.25, 0.45], ['pop', 15.95, 0.5], ['ding', 16.2, 0.5], ['pop', 17.85, 0.5], ['crickets', 19.55, 0.55], ['pop', 20.4, 0.45], ['ding', 20.7, 0.5],
  ['whoosh', 23.2, 0.6], ['pop', 23.65, 0.45], ['slide', 23.9, 0.5], ['ding', 24.7, 0.45], ['ding', 25.0, 0.45], ['ding', 25.3, 0.45],
  ['slide', 26.1, 0.5], ['thud', 26.6, 0.6], ['thud', 26.85, 0.45], ['thud', 27.1, 0.4], ['pop', 28.5, 0.5],
  ['pop', 30.45, 0.4], ['pop', 30.7, 0.4], ['pop', 30.95, 0.4], ['pop', 31.3, 0.45], ['crack', 32.05, 0.8],
  ['whoosh', 34.9, 0.6], ['pop', 35.35, 0.45], ['pop', 37.45, 0.4], ['scribble', 39.85, 0.55], ['sparkle', 40.8, 0.6], ['pop', 39.85, 0.4],
  ['whoosh', 42.8, 0.6], ['click', 43.52, 0.9], ['pop', 43.55, 0.5], ['pop', 43.75, 0.45], ['pop', 44.45, 0.4],
  ['whoosh', 46.4, 0.6], ['sting', 46.75, 0.7], ['pop', 47.65, 0.4],
];

function mixAudio() {
  const inputs = ['-i', path.join(ROOT, 'vo.wav'), '-i', path.join(ROOT, 'music.mp3')];
  SFX.forEach(([n]) => inputs.push('-i', path.join(ROOT, 'sfx', n + '.mp3')));
  let f = `[0:a]aresample=44100,apad=whole_dur=${DUR},volume=1.0,asplit=2[vo][sc];`;
  f += `[1:a]aresample=44100,atrim=0:${DUR},volume=0.22,afade=t=in:d=1.5,afade=t=out:st=${DUR - 2.5}:d=2.5[mus];`;
  f += `[mus][sc]sidechaincompress=threshold=0.02:ratio=5:attack=20:release=350[duck];`;
  const labels = [];
  SFX.forEach(([n, t, v], i) => { f += `[${i + 2}:a]aresample=44100,volume=${v},adelay=${Math.round(t * 1000)}:all=1[s${i}];`; labels.push(`[s${i}]`); });
  f += `[vo][duck]${labels.join('')}amix=inputs=${labels.length + 2}:normalize=0:dropout_transition=0,alimiter=limit=0.95,atrim=0:${DUR}[out]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', f, '-map', '[out]', '-ac', '2', path.join(ROOT, 'mix.wav')]);
  console.log('mixed audio');
}

const TYPES = { '.html': 'text/html', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  const mode = process.argv[2];
  if (mode === 'audio') return mixAudio();
  await new Promise(r => server.listen(8766, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  await page.goto('http://localhost:8766/scene.html');
  await page.evaluate(() => window.ready);
  fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
  if (mode === 'preview') {
    for (const t of process.argv.slice(3).map(Number)) {
      const b64 = await page.evaluate(t => window.frame(t), t);
      fs.writeFileSync(path.join(ROOT, 'preview', `t${t.toFixed(2)}.jpg`), Buffer.from(b64, 'base64'));
    }
  } else if (mode === 'logo') {
    const b64 = await page.evaluate(() => window.logoTest(1932 / 1932 * 0.56));
    fs.writeFileSync(path.join(ROOT, 'preview', 'logo.jpg'), Buffer.from(b64, 'base64'));
  } else {
    mixAudio();
    const N = Math.round(FPS * DUR);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-i', path.join(ROOT, 'mix.wav'), '-map', '0:v', '-map', '1:a', '-t', String(DUR),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '192k', OUT],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) {
      const b64 = await page.evaluate(t => window.frame(t), i / FPS);
      if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(`frame ${i}/${N}`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('wrote', OUT);
  }
  await browser.close(); server.close();
})();
