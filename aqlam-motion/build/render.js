// Usage: node render.js preview 1.5 6 13 ...   -> stills in preview/
//        node render.js video                   -> aqlam-free-class.mp4
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TYPES = { '.html': 'text/html', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(8765, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  await page.goto('http://localhost:8765/scene.html');
  await page.evaluate(() => window.ready);
  const mode = process.argv[2];

  if (mode === 'preview') {
    fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
    for (const t of process.argv.slice(3).map(Number)) {
      const b64 = await page.evaluate(t => window.frame(t), t);
      fs.writeFileSync(path.join(ROOT, 'preview', `t${t.toFixed(2)}.jpg`), Buffer.from(b64, 'base64'));
    }
  } else {
    const fps = 30, dur = 35.0, N = Math.round(fps * dur);
    const out = path.join(ROOT, '..', 'aqlam-free-class.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-i', path.join(ROOT, 'vo.mp3'),
      '-filter_complex', '[1:a]adelay=150|150,apad,afade=t=out:st=34.3:d=0.7[a]',
      '-map', '0:v', '-map', '[a]', '-t', String(dur),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart',
      '-c:a', 'aac', '-b:a', '192k', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) {
      const b64 = await page.evaluate(t => window.frame(t), (i / fps) - 0.15);
      if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log(`frame ${i}/${N}`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('wrote', out);
  }
  await browser.close();
  server.close();
})();
