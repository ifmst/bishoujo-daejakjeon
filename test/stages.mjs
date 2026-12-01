import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'fs';
import { extname, join, normalize } from 'path';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
const server = createServer((req, res) => { let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = normalize(join('dist', p)); if (!f.startsWith('dist') || !existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404); return res.end('nf'); } res.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f)); });
await new Promise((r) => server.listen(4183, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: '/workspace/.cache/chrome/chrome-linux64/chrome', args: ['--no-sandbox'] });
const pg = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await pg.goto('http://localhost:4183/?debug', { waitUntil: 'networkidle' });
mkdirSync('report/stages', { recursive: true });
for (let i = 0; i < 11; i++) {
  await pg.evaluate((n) => window.__game.jump(n), i);
  await pg.waitForTimeout(450);
  await pg.locator('.frame').screenshot({ path: `report/stages/s${String(i + 1).padStart(2, '0')}.png` });
}
await b.close(); server.close();
console.log('done');
