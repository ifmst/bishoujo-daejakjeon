// 미소녀 되기 대작전 — 전체 E2E 점검
// 홈 설명 제거 · BGM 로드/토글 · 비율 조합 플레이 · 실패/배드엔딩/엔딩 · 360x640/430x932 넘침 0
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, existsSync, statSync, writeFileSync } from 'fs';
import { createServer } from 'http';
import { extname, join, normalize } from 'path';

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/' || p === '') p = '/index.html';
  const file = normalize(join('dist', p));
  if (!file.startsWith('dist') || !existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(4173, '127.0.0.1', r));

const CHROME = process.env.CHROME || '/workspace/.cache/chrome/chrome-linux64/chrome';
const OUT = 'report';
mkdirSync(OUT, { recursive: true });

const results = [];
const errors = [];
const check = (name, ok, extra = '') => { results.push({ name, ok: !!ok, extra }); console.log(`${ok ? '✓' : '✗'} ${name}${extra ? ' — ' + extra : ''}`); };

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('requestfailed', (r) => errors.push('reqfail: ' + r.url()));

const audioResponses = [];
const imgResponses = new Map();
page.on('response', (r) => {
  const u = r.url();
  if (u.includes('/audio/')) audioResponses.push({ url: u, status: r.status(), type: r.headers()['content-type'] || '' });
  if (u.includes('/img/')) imgResponses.set(u.split('/').pop(), r.status());
});

const shot = async (name) => { await page.waitForTimeout(420); await page.screenshot({ path: `${OUT}/${name}.png` }); };

await page.goto('http://localhost:4173/?debug', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);

// ── 1. 홈: 설명 제거 · 버튼 · 크레딧 ──
const home = await page.evaluate(() => {
  const txt = document.querySelector('main').innerText;
  const poster = document.querySelector('.poster');
  return {
    txt,
    hasInfo: !!document.querySelector('.home-info'),
    desc: /정답을 5번|자기관리 게이지|남자 옷을 고르면/.test(txt),
    cta: document.querySelector('[data-a=new]')?.innerText.trim(),
    credit: document.querySelector('.home-credit')?.innerText.trim(),
    posterOk: !!poster && poster.complete && poster.naturalWidth > 0,
    continueBtn: !!document.querySelector('[data-a=cont]'),
    mute: !!document.querySelector('[data-a=mute]'),
    lines: txt.split('\n').map((s) => s.trim()).filter(Boolean),
  };
});
check('홈: 3줄 설명 블록 제거', !home.hasInfo && !home.desc);
check('홈: CTA 문구', home.cta === '지금, 미소녀로 변신하기!', home.cta);
check('홈: ⓒ ifmst', home.credit === 'ⓒ ifmst', home.credit);
check('홈: 포스터 로드', home.posterOk);
check('홈: BGM 토글 버튼 존재', home.mute);
check('홈: 남은 요소는 버튼·크레딧뿐', home.lines.length <= 3, JSON.stringify(home.lines));
await shot('01-홈');

// ── 2. 시작 → BGM ──
await page.tap('[data-a=new]');
await page.waitForTimeout(1200);
const bgm = await page.evaluate(() => {
  const a = document.querySelector('audio');
  return a ? { src: a.getAttribute('src'), paused: a.paused, vol: +a.volume.toFixed(2), loop: a.loop } : null;
});
check('BGM: 오디오 요소 생성', !!bgm && /bgm_kawaii_8bit\.mp3$/.test(bgm.src || ''), bgm && bgm.src);
check('BGM: 첫 터치 후 재생', !!bgm && bgm.paused === false && bgm.vol > 0.1, bgm ? `paused=${bgm.paused}, vol=${bgm.vol}` : '');
check('BGM: 루프 설정', !!bgm && bgm.loop === true);
check('BGM: 파일 200 응답', audioResponses.some((r) => r.status === 200 && /\.mp3$/.test(r.url)), JSON.stringify(audioResponses.slice(0, 2)));
check('BGM: content-type audio', audioResponses.some((r) => /audio/.test(r.type)), audioResponses[0]?.type || '');

// 음소거 토글
await page.tap('[data-a=mute]');
await page.waitForTimeout(500);
const m1 = await page.evaluate(() => ({ pressed: document.querySelector('[data-a=mute]').getAttribute('aria-pressed'), paused: document.querySelector('audio').paused }));
check('BGM: 음소거 토글 ON', m1.pressed === 'true' && m1.paused === true, JSON.stringify(m1));
await page.tap('[data-a=mute]');
await page.waitForTimeout(700);
const m2 = await page.evaluate(() => ({ pressed: document.querySelector('[data-a=mute]').getAttribute('aria-pressed'), paused: document.querySelector('audio').paused, vol: +document.querySelector('audio').volume.toFixed(2) }));
check('BGM: 음소거 해제', m2.pressed === 'false' && m2.paused === false && m2.vol > 0.1, JSON.stringify(m2));

// ── 3. 비율 조합 버튼: 실제 터치 · 꾹 누르기 ──
check('플레이: 1단계 진입', /첫 번째/.test(await page.innerText('.chip')));
const before = await page.evaluate(() => window.__game.state().counts);
await page.tap('.pad[data-pad="0"]');
await page.waitForTimeout(150);
const afterTap = await page.evaluate(() => window.__game.state().counts);
check('버튼: 한 번 탭 = +1', afterTap[0] === before[0] + 1, `${before} → ${afterTap}`);

const box = await page.locator('.pad[data-pad="1"]').boundingBox();
await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
await page.waitForTimeout(120);
const cTap2 = await page.evaluate(() => window.__game.state().counts);
check('버튼: 두번째 버튼 탭', cTap2[1] === 1, JSON.stringify(cTap2));

// 꾹 누르기(hold) — 0.45초
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.waitForTimeout(560);
await page.mouse.up();
await page.waitForTimeout(120);
const cHold = await page.evaluate(() => window.__game.state().counts);
check('버튼: 꾹 누르면 계속 채워짐', cHold[1] >= 3, JSON.stringify(cHold));
await shot('02-비율조합-플레이');

// 비율 표시 확인
const mix = await page.evaluate(() => ({
  now: document.querySelector('.mix-now').innerText.replace(/\s+/g, ' ').trim(),
  hands: document.querySelectorAll('.hand').length,
  ticks: document.querySelectorAll('.tick').length,
  target: document.querySelector('.mix-head .tgt').innerText.replace(/\s+/g, ' ').trim(),
}));
check('비율: 게이지/눈금/핸들 표시', mix.hands === 1 && mix.ticks === 1 && /목표\s*60\s*:\s*40/.test(mix.target), JSON.stringify(mix));

// ── 4. 정답 비율 → 다음 단계 ──
await page.evaluate(() => window.__game.jump(0));
await page.waitForTimeout(250);
const art0 = await page.getAttribute('.frame .art', 'src');
await page.evaluate(() => window.__game.solve());
await page.waitForTimeout(1500);
const step2 = await page.evaluate(() => ({ chip: document.querySelector('.chip').innerText, art: document.querySelector('.frame .art')?.getAttribute('src'), state: window.__game.state() }));
check('플레이: 목표 비율 달성 → 다음 단계', /두 번째/.test(step2.chip || ''), step2.chip);
check('이미지: 단계마다 변신 컷 교체', step2.art !== art0, `${art0} → ${step2.art}`);

// 이어하기: 진행 중 홈으로 → 이어하기 버튼
await page.click('[data-a=home]');
await page.waitForTimeout(500);
const resume = await page.evaluate(() => document.querySelector('[data-a=cont]')?.innerText.trim() || '');
check('홈: 이어하기 버튼(저장 있을 때)', /이어하기/.test(resume) && /두 번째/.test(resume), resume);
await page.tap('[data-a=cont]');
await page.waitForTimeout(500);
check('홈: 이어하기로 복귀', /두 번째/.test(await page.innerText('.chip')));

// ── 5. 실패(크게 어긋남) → 재시도 ──
await page.evaluate(() => { window.__game.jump(0); window.__game.press(0, 10); });
await page.waitForTimeout(900);
const failTxt = await page.evaluate(() => document.querySelector('main').innerText);
check('실패: 코믹 실패 화면', /탈락/.test(failTxt) && /다시 하기/.test(failTxt));
check('실패: 원인 문구', /물만 잔뜩|욕실이 물바다/.test(failTxt));
await shot('03-실패');
await page.tap('[data-a=retry]');
await page.waitForTimeout(500);
check('실패: 다시 하기 → 같은 단계', /첫 번째/.test(await page.innerText('.chip')));

// ── 6. 코디 선택 → 배드 엔딩 ──
await page.evaluate(() => window.__game.jump(7));
await page.waitForTimeout(250);
await page.evaluate(() => window.__game.solve());
await page.waitForTimeout(1500);
const pick = await page.evaluate(() => ({ items: [...document.querySelectorAll('.pick-item')].map((b) => b.innerText.replace(/\s+/g, ' ').trim()) }));
check('코디: 선택지 3개', pick.items.length === 3, JSON.stringify(pick.items));
await shot('04-코디선택');
await page.click('.pick-item.bad[data-o="suit"]');
await page.waitForTimeout(800);
const badTxt = await page.innerText('main');
check('배드엔딩: 진입', /BAD ENDING/.test(badTxt) && /변신 해제/.test(badTxt));
await shot('05-배드엔딩');

// ── 7. 처음부터 끝까지 (TS · 엔딩) ──
await page.evaluate(() => { localStorage.clear(); location.reload(); });
await page.waitForTimeout(1200);
await page.tap('[data-a=new]');
await page.waitForTimeout(400);
for (let i = 0; i < 11; i++) {
  await page.evaluate(() => window.__game.solve());
  await page.waitForTimeout(1500);
  const isTs = await page.evaluate(() => !!document.querySelector('.ts-art'));
  if (isTs) { await page.waitForTimeout(2800); await shot('06-TS변신'); await page.tap('[data-a=go]'); await page.waitForTimeout(500); }
  const isPick = await page.evaluate(() => !!document.querySelector('.pick-list'));
  if (isPick) { await page.click('.pick-item[data-o="skirt"]'); await page.waitForTimeout(500); }
}
const endTxt = await page.innerText('main');
check('엔딩: 도달', /미소녀 변신 대성공!/.test(endTxt));
check('엔딩: 타임라인 5컷', (await page.locator('.grow img').count()) === 5);
await shot('07-엔딩');

// ── 8. 넘침 검사 (360x640 · 430x932) ──
const overflow = async (p, label) => p.evaluate((label) => {
  const de = document.documentElement;
  const body = document.body;
  const r = {
    label,
    sw: de.scrollWidth, iw: innerWidth,
    sh: Math.max(de.scrollHeight, body.scrollHeight), ih: innerHeight,
    mainSh: document.querySelector('main')?.scrollHeight, mainCh: document.querySelector('main')?.clientHeight,
  };
  r.ok = r.sw <= r.iw && r.sh <= r.ih + 1;
  return r;
}, label);

for (const [w, h] of [[360, 640], [430, 932]]) {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  p.on('pageerror', (e) => errors.push(`[${w}] pageerror: ` + e.message));
  await p.goto('http://localhost:4173/?debug', { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  const rows = [await overflow(p, 'home')];
  await p.tap('[data-a=new]');
  await p.waitForTimeout(400);
  rows.push(await overflow(p, 'play'));
  await p.screenshot({ path: `${OUT}/08-${w}x${h}-play.png` });
  await p.evaluate(() => window.__game.jump(3));
  await p.waitForTimeout(300);
  rows.push(await overflow(p, '3pad'));
  await p.evaluate(() => { window.__game.jump(0); window.__game.press(0, 10); });
  await p.waitForTimeout(900);
  rows.push(await overflow(p, 'fail'));
  await p.evaluate(() => { window.__game.jump(7); });
  await p.waitForTimeout(200);
  await p.evaluate(() => window.__game.solve());
  await p.waitForTimeout(1400);
  rows.push(await overflow(p, 'pick'));
  await p.evaluate(() => window.__game.ts());
  await p.waitForTimeout(3100);
  rows.push(await overflow(p, 'ts'));
  await p.screenshot({ path: `${OUT}/09-${w}x${h}-ts.png` });
  await p.evaluate(() => window.__game.end());
  await p.waitForTimeout(1300);
  rows.push(await overflow(p, 'end'));
  await p.screenshot({ path: `${OUT}/10-${w}x${h}-end.png` });
  await p.evaluate(() => window.__game.bad());
  await p.waitForTimeout(700);
  rows.push(await overflow(p, 'bad'));
  for (const r of rows) check(`넘침0 ${w}x${h} ${r.label}`, r.ok, `sw=${r.sw}/${r.iw} sh=${r.sh}/${r.ih}`);
  await p.close();
}

// ── 9. 새 중간 이미지 전부 로드 ──
const wanted = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't10', 't11', 'bad', 'hero_m', 'poster'];
for (const n of wanted) {
  const st = imgResponses.get(`${n}.webp`);
  check(`이미지 200: ${n}.webp`, st === 200, st ? String(st) : '요청 없음');
}

check('콘솔/네트워크 오류 없음', errors.length === 0, errors.slice(0, 4).join(' | '));

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} 통과`);
writeFileSync(`${OUT}/e2e-results.json`, JSON.stringify({ results, errors }, null, 2));
await browser.close();
server.close();
if (failed.length) { console.log('실패:', failed.map((f) => f.name).join(', ')); process.exit(1); }
