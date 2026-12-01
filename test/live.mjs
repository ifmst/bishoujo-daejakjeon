// 배포된 사이트 점검: https://ifmst.github.io/bishoujo-daejakjeon/
import { chromium } from 'playwright';
const URL = process.argv[2] || 'https://ifmst.github.io/bishoujo-daejakjeon/';
const browser = await chromium.launch({ executablePath: '/workspace/.cache/chrome/chrome-linux64/chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errs = [];
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
page.on('requestfailed', (r) => errs.push('failed: ' + r.url()));
const resp = [];
page.on('response', (r) => resp.push([r.status(), r.url()]));

await page.goto(URL, { waitUntil: 'networkidle', timeout: 40000 });
await page.waitForTimeout(900);
await page.screenshot({ path: 'test-shots/live-home.png' });
const homeTxt = await page.innerText('main');
await page.tap('[data-a=new]');
await page.waitForTimeout(1500);
await page.screenshot({ path: 'test-shots/live-play.png' });
await page.evaluate(() => window.__game && window.__game.solve());
await page.waitForTimeout(1500);
await page.screenshot({ path: 'test-shots/live-step2.png' });

console.log('title:', await page.title());
console.log('home has description block:', /정답을 5번/.test(homeTxt));
console.log('audio requests:', resp.filter(([s, u]) => u.includes('/audio/')).map(([s, u]) => `${s} ${u.split('/').pop()}`));
console.log('img requests:', resp.filter(([s, u]) => u.includes('/img/')).length, 'items');
console.log('bad responses:', resp.filter(([s]) => s >= 400).map(([s, u]) => `${s} ${u}`).slice(0, 6));
console.log('errors:', errs.length);
errs.slice(0, 6).forEach((e) => console.log(' !', e));
await browser.close();
