import { STEPS, TURNS, TOL, ORD, ART, OUTFITS, PRELOAD } from './steps.js';
import { isMuted, toggleMute, playBgm, duck, unduck, stopBgm, unlock, sfx, jingle } from './audio.js';

const app = document.getElementById('app');
const SAVE = 'bishoujo-save-v4';
const BEST = 'bishoujo-best-v4';
const COLORS = ['#ff4f9a', '#ff9f3d', '#7b5bd6'];
const TONES = [660, 880, 520];

let st = { step: 0, sec: 0 };
let counts = [];
let locked = false;
let holdT = null;
let holdI = null;
let timer = null;

const load = () => { try { return JSON.parse(localStorage.getItem(SAVE)); } catch { return null; } };
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(st)); } catch {} };
const clear = () => { try { localStorage.removeItem(SAVE); } catch {} };
const best = () => { try { return Number(localStorage.getItem(BEST)) || 0; } catch { return 0; } };
const setBest = (s) => { try { if (!best() || s < best()) localStorage.setItem(BEST, String(s)); } catch {} };
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const haptic = (ms) => { try { navigator.vibrate?.(ms); } catch {} };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sum = (a) => a.reduce((x, y) => x + y, 0);

function tick(on) {
  clearInterval(timer);
  if (on) timer = setInterval(() => {
    st.sec++;
    const el = document.querySelector('.time');
    if (el) el.textContent = fmt(st.sec);
  }, 1000);
}

// 목표 비율을 TURNS 횟수로 나눈 정답 카운트 (예: 60/40 → 6/4)
function targetCounts(target) {
  const n = target.length;
  const raw = target.map((t) => (t * TURNS) / 100);
  const c = raw.map((v) => Math.floor(v + 0.0001));
  const rem = TURNS - sum(c);
  const order = raw.map((v, i) => [v - c[i], i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < rem; k++) c[order[k % n][1]]++;
  return c;
}

function pctOf(c) {
  const t = sum(c);
  if (!t) return c.map(() => 0);
  return c.map((v) => (v / t) * 100);
}

function isBalanced(c, target) {
  const p = pctOf(c);
  return p.every((v, i) => Math.abs(v - target[i]) <= TOL);
}

// ── 홈 ─────────────────────────────────────────────────────────────
function home() {
  tick(false);
  locked = false;
  const sv = load();
  app.innerHTML = `
  <main class="home">
    <button class="mute" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${isMuted()}"><span>${isMuted() ? '🔇' : '🔊'}</span></button>
    <div class="poster-wrap">
      <img class="poster" src="${ART.poster}" alt="미소녀 되기 대작전" width="900" height="993">
    </div>
    <div class="home-foot">
      <button class="btn primary big" data-a="new">지금, 미소녀로 변신하기!</button>
      ${sv && sv.step > 0 && sv.step < STEPS.length ? `<button class="btn ghost" data-a="cont">이어하기 · ${ORD[sv.step] || sv.step + 1} 번째 관리부터</button>` : ''}
      <p class="home-credit">ⓒ ifmst</p>
    </div>
  </main>`;
  app.querySelector('[data-a=new]').onclick = () => {
    unlock(); playBgm(); sfx(880, 0.08, 'sine', 0.05);
    st = { step: 0, sec: 0 }; clear(); start();
  };
  const c = app.querySelector('[data-a=cont]');
  if (c) c.onclick = () => { unlock(); playBgm(); sfx(760, 0.08, 'sine', 0.05); st = sv; start(); };
  bindMute();
  PRELOAD.forEach((src) => { const i = new Image(); i.src = src; });
}

function bindMute() {
  const b = app.querySelector('[data-a=mute]');
  if (!b) return;
  b.onclick = () => {
    unlock();
    const m = toggleMute();
    b.setAttribute('aria-pressed', String(m));
    const sp = b.querySelector('span');
    if (sp) sp.textContent = m ? '🔇' : '🔊';
    if (!m) playBgm();
  };
}

function start() {
  counts = STEPS[st.step].pads.map(() => 0);
  locked = false;
  tick(true);
  play();
}

// ── 플레이 ─────────────────────────────────────────────────────────
function play() {
  const s = STEPS[st.step];
  const c = counts;
  const total = sum(c);
  app.innerHTML = `
  <main class="play">
    <header class="bar">
      <span class="chip">${ORD[st.step] || st.step + 1} 번째</span>
      <span class="time">${fmt(st.sec)}</span>
      <button class="icn" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${isMuted()}"><span>${isMuted() ? '🔇' : '🔊'}</span></button>
      <button class="icn" data-a="home" aria-label="처음으로">✕</button>
    </header>
    <div class="dots">${STEPS.map((_, i) => `<i class="${i < st.step ? 'on' : i === st.step ? 'now' : ''}"></i>`).join('')}</div>
    <section class="stage">
      <p class="say">${esc(s.say)}</p>
      <div class="frame" id="frame">
        <img class="art" id="art" src="${s.art}" style="transform:scale(${s.zoom || 1})" alt="">
        <span class="glow"></span>
        <span class="spark s1">✦</span><span class="spark s2">✧</span><span class="spark s3">✦</span>
      </div>
    </section>
    <section class="mix">
      <div class="mix-head">
        <span class="tgt">목표 ${s.pads.map((p, i) => `<b style="color:${COLORS[i]}">${s.target[i]}</b>`).join('<i>:</i>')}</span>
        <span class="left">남은 <b id="left">${TURNS - total}</b>번</span>
      </div>
      <div class="mix-bar-wrap" id="bar">${barHTML(s, c)}</div>
      <div class="mix-now" id="now">${mixText(c, s)}</div>
    </section>
    <section class="pads ${s.pads.length === 3 ? 'three' : 'two'}" id="pads">
      ${s.pads.map((p, i) => `
        <button class="pad" data-pad="${i}" style="--c:${COLORS[i]}" aria-label="${esc(p.label)} 누르기">
          <em>${p.icon}</em><span>${esc(p.label)}</span><small>×<b id="n${i}">${c[i]}</b></small>
        </button>`).join('')}
    </section>
    <p class="hint" id="hint">버튼을 <b>번갈아</b> 눌러 목표 비율을 맞춰요 · 꾹 누르면 계속</p>
  </main>`;

  app.querySelector('[data-a=home]').onclick = () => { save(); release(); home(); };
  bindMute();
  app.querySelectorAll('.pad').forEach((b) => {
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); press(+b.dataset.pad, e); });
    b.addEventListener('pointerup', release);
    b.addEventListener('pointercancel', release);
    b.addEventListener('pointerleave', release);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
}


function barHTML(s, c) {
  const p = pctOf(c);
  const zones = s.target.map((t, i) => {
    const from = s.target.slice(0, i).reduce((a, b) => a + b, 0);
    return `<i class="zone" style="left:${from}%;width:${t}%;background:${COLORS[i]}"></i>`;
  }).join('');
  const segs = c.map((v, i) => `<i class="seg" data-seg="${i}" style="left:${p.slice(0, i).reduce((a, b) => a + b, 0)}%;width:${p[i]}%;background:${COLORS[i]}"></i>`).join('');
  const ticks = s.target.slice(0, -1).map((_, i) => {
    const at = s.target.slice(0, i + 1).reduce((a, b) => a + b, 0);
    return `<i class="tick" style="left:${at}%"></i>`;
  }).join('');
  const hands = sum(c) ? c.slice(0, -1).map((_, i) => {
    const at = p.slice(0, i + 1).reduce((a, b) => a + b, 0);
    const tAt = s.target.slice(0, i + 1).reduce((a, b) => a + b, 0);
    return `<b class="hand${Math.abs(at - tAt) <= TOL ? ' ok' : ''}" data-hand="${i}" style="left:${at}%"></b>`;
  }).join('') : '';
  return `<div class="mix-bar">${zones}${segs}</div><div class="mix-markers">${ticks}${hands}</div>`;
}

function mixText(c, s) {
  const p = pctOf(c);
  const ok = isBalanced(c, s.target);
  return s.pads.map((pad, i) => `<span style="color:${COLORS[i]}">${esc(pad.short)} ${Math.round(p[i])}%</span>`).join('<i>·</i>')
    + (sum(c) && ok && sum(c) < TURNS ? '<b class="ok">균형 ✓</b>' : '');
}

function press(i, e) {
  release();
  add(i, e);
  holdT = setTimeout(() => { holdI = setInterval(() => add(i, null), 120); }, 200);
}

function release() {
  clearTimeout(holdT); clearInterval(holdI);
  holdT = null; holdI = null;
}

function add(i, e) {
  if (locked) return;
  if (sum(counts) >= TURNS) return;
  counts[i]++;
  const s = STEPS[st.step];
  haptic(9);
  sfx(TONES[i] + sum(counts) * 10, 0.05, 'sine', 0.04);
  if (e) pop(e, '+1');
  paint(s);
  if (sum(counts) >= TURNS) { locked = true; settle(s); }
}

function paint(s) {
  const c = counts;
  const p = pctOf(c);
  const total = sum(c);
  const bar = document.getElementById('bar');
  if (bar && total && !bar.querySelector('.hand')) bar.innerHTML = barHTML(s, c);
  const left = document.getElementById('left');
  if (left) left.textContent = String(TURNS - total);
  c.forEach((v, i) => {
    const seg = app.querySelector(`[data-seg="${i}"]`);
    if (seg) { seg.style.left = `${p.slice(0, i).reduce((a, b) => a + b, 0)}%`; seg.style.width = `${p[i]}%`; }
    const n = document.getElementById('n' + i);
    if (n) n.textContent = String(v);
  });
  s.target.slice(0, -1).forEach((_, i) => {
    const h = app.querySelector(`[data-hand="${i}"]`);
    if (!h) return;
    const at = p.slice(0, i + 1).reduce((a, b) => a + b, 0);
    h.style.left = `${at}%`;
    const tAt = s.target.slice(0, i + 1).reduce((a, b) => a + b, 0);
    h.classList.toggle('ok', Math.abs(at - tAt) <= TOL);
  });
  const now = document.getElementById('now');
  if (now) now.innerHTML = mixText(c, s);
  const art = document.getElementById('art');
  if (art) art.style.filter = `brightness(${1 + 0.04 * (total / TURNS)}) saturate(${1 + 0.12 * (total / TURNS)})`;
}

function settle(s) {
  const ok = isBalanced(counts, s.target);
  if (ok) {
    jingle([[880], [1100], [1320]]);
    const fr = document.getElementById('frame');
    if (fr) fr.classList.add('done');
    const hint = document.getElementById('hint');
    if (hint) hint.innerHTML = `<b>완성!</b> ${esc(s.done)}`;
    app.querySelectorAll('.pad').forEach((b) => (b.disabled = true));
    save();
    setTimeout(() => {
      if (s.pick === 'outfit') return outfit();
      if (s.after === 'ts') return tsScene();
      next();
    }, 1000);
    return;
  }
  // 실패: 목표보다 넘친 쪽 찾기
  const p = pctOf(counts);
  let over = 0, worst = -999;
  p.forEach((v, i) => { const d = v - s.target[i]; if (d > worst) { worst = d; over = i; } });
  setTimeout(() => fail(s, over), 260);
}

function pop(e, txt) {
  const el = document.createElement('span');
  el.className = 'pop';
  el.textContent = txt;
  el.style.left = `${e.clientX}px`;
  el.style.top = `${e.clientY}px`;
  el.style.color = COLORS[0];
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 620);
}

function next() {
  st.step++;
  counts = STEPS[st.step] ? STEPS[st.step].pads.map(() => 0) : [];
  locked = false;
  if (st.step >= STEPS.length) return ending();
  save();
  play();
}

// ── 코믹 실패 ───────────────────────────────────────────────────────
function fail(s, over) {
  release();
  duck(0.08, 400);
  haptic(80);
  jingle([[300, 0, 'square'], [220, 140, 'square']], 120);
  const msg = s.pads[over].fail;
  app.innerHTML = `
  <main class="play fail">
    <header class="bar"><span class="chip">배합 실패</span><span class="time">${fmt(st.sec)}</span>
      <button class="icn" data-a="mute" aria-label="BGM 켜기/끄기" aria-pressed="${isMuted()}"><span>${isMuted() ? '🔇' : '🔊'}</span></button>
      <button class="icn" data-a="home" aria-label="처음으로">✕</button></header>
    <section class="stage sad">
      <p class="say">괜찮아, 비율만 다시 맞추면 돼!</p>
      <div class="frame">
        <img class="art" src="${s.art}" style="transform:scale(${s.zoom || 1})" alt="">
        <span class="stamp">탈락</span>
      </div>
    </section>
    <section class="mix-result">
      <div class="mix-bar-wrap read">${barHTML(s, counts)}</div>
      <p class="mix-cmp">${s.pads.map((pad, i) => `${esc(pad.short)} <b>${Math.round(pctOf(counts)[i])}</b><i>/${s.target[i]}</i>`).join(' &nbsp; ')}</p>
    </section>
    <section class="result">
      <h2>${esc(msg)}</h2>
      <p>목표는 <b>${s.pads.map((p2, i) => `${esc(p2.short)} ${s.target[i]}%`).join(' · ')}</b>였어요. 한쪽만 누르면 안 돼요!</p>
      <button class="btn plum" data-a="retry">이 단계 다시 하기</button>
    </section>
  </main>`;
  app.querySelector('[data-a=home]').onclick = () => { save(); home(); };
  app.querySelector('[data-a=retry]').onclick = () => { unduck(); sfx(760, 0.08, 'sine', 0.05); start(); };
  bindMute();
}

// ── 코디 선택 (배드엔딩 분기) ────────────────────────────────────────
function outfit() {
  app.innerHTML = `
  <main class="pick">
    <p class="pick-top">코디 확정!</p>
    <div class="pick-art"><img src="${ART.pick}" alt="코디를 고르는 중"></div>
    <h2 class="pick-title">이제 마지막 코디만 남았어요</h2>
    <div class="pick-list">
      ${OUTFITS.map((o) => `<button class="pick-item ${o.bad ? 'bad' : ''}" data-o="${o.id}"><em>${o.icon}</em><span>${esc(o.label)}</span>${o.note ? `<small>${esc(o.note)}</small>` : ''}</button>`).join('')}
    </div>
  </main>`;
  app.querySelectorAll('.pick-item').forEach((b) => {
    b.onclick = () => {
      const o = OUTFITS.find((x) => x.id === b.dataset.o);
      sfx(o.bad ? 300 : 900, 0.1, o.bad ? 'square' : 'sine', 0.05);
      if (o.bad) return badEnd(o);
      next();
    };
  });
}

function badEnd(o) {
  release();
  tick(false);
  duck(0.04, 600);
  haptic(160);
  jingle([[440, 0], [330, 120], [247, 260]], 140);
  app.innerHTML = `
  <main class="play dark">
    <header class="bar"><span class="chip">BAD ENDING</span><span class="time">${fmt(st.sec)}</span><span></span></header>
    <section class="stage sad">
      <p class="say">어…? 마법이… 풀려버렸다…!</p>
      <div class="frame">
        <img class="art fadein" src="${ART.badEnd}" alt="">
        <span class="glow dim"></span>
        <span class="stamp bad">변신 해제</span>
      </div>
    </section>
    <section class="result">
      <small>배드 엔딩 · ${esc(o.label)}</small>
      <h2>변신이 풀려버렸어요</h2>
      <p>남자 옷을 입는 순간 지금까지의 노력이 원래대로 돌아갔어요. 미소녀의 완성은 예쁜 옷이에요!</p>
      <button class="btn plum" data-a="retry">이 단계 다시 하기</button>
      <button class="btn ghost" data-a="new">처음부터 다시 하기</button>
    </section>
  </main>`;
  app.querySelector('[data-a=retry]').onclick = () => { unduck(); st.step = 7; counts = STEPS[7].pads.map(() => 0); locked = false; tick(true); play(); };
  app.querySelector('[data-a=new]').onclick = () => { clear(); st = { step: 0, sec: 0 }; start(); };
}

// ── TS 변신 ────────────────────────────────────────────────────────
function tsScene() {
  release();
  haptic(220);
  jingle([[523], [659], [784], [1046, 180]], 110);
  app.innerHTML = `
  <main class="ts">
    <p class="ts-top">자기관리 게이지 MAX!</p>
    <div class="ts-art">
      <img class="a" src="${ART.before}" alt="">
      <img class="b" src="${ART.after}" alt="">
      <img class="arw" src="${ART.arrow}" alt="">
      <i class="ring"></i>
    </div>
    <h2 class="ts-title">TS 변신!</h2>
    <p class="ts-sub">꾸준한 관리가 기적을 불렀어요</p>
    <button class="btn primary late" data-a="go">옷 고르러 가기</button>
  </main>`;
  app.querySelector('[data-a=go]').onclick = () => { sfx(900, 0.08, 'sine', 0.05); next(); };
}

// ── 엔딩 ───────────────────────────────────────────────────────────
function ending() {
  tick(false);
  clear();
  haptic(240);
  const prevBest = best();
  setBest(st.sec);
  stopBgm(1400);
  jingle([[784], [988], [1175], [1568, 220]], 130);
  app.innerHTML = `
  <main class="end">
    <p class="ts-top">쨘—!</p>
    <div class="end-art">
      <img src="${ART.final}" alt="변신 완료">
      <span class="tt l">✦</span><span class="tt r">✦</span>
      <i class="ring"></i>
    </div>
    <h2 class="ts-title">미소녀 변신 대성공!</h2>
    <p class="ts-sub">클리어 타임 <b>${fmt(st.sec)}</b>${prevBest && st.sec < prevBest ? ' · 신기록!' : ''}</p>
    <div class="grow">
      <span class="grow-title">변신 타임라인</span>
      <div class="grow-row">
        ${['t2', 't4', 't6', 't8', 't11'].map((n, i) => `<figure><img src="./img/${n}.webp" alt=""><figcaption>${['피부', '라인', '머리', '코디', '완성'][i]}</figcaption></figure>`).join('')}
      </div>
    </div>
    <button class="btn primary" data-a="new">처음부터 다시 하기</button>
  </main>`;
  app.querySelector('[data-a=new]').onclick = () => { playBgm(); st = { step: 0, sec: 0 }; start(); };
}

// ── 디버그 / 테스트 훅 ───────────────────────────────────────────────
if (new URLSearchParams(location.search).has('debug')) {
  window.__game = {
    jump: (n) => { st.step = n; st.sec = 0; counts = STEPS[n].pads.map(() => 0); locked = false; tick(true); play(); },
    press: (i, k = 1) => { for (let j = 0; j < k; j++) add(i); },
    target: (n = st.step) => targetCounts(STEPS[n].target),
    solve: () => {
      const c = targetCounts(STEPS[st.step].target);
      c.forEach((v, i) => { for (let j = 0; j < v; j++) add(i); });
    },
    ts: tsScene, end: ending, bad: () => badEnd(OUTFITS[1]), outfit,
    state: () => ({ ...st, counts: [...counts], locked, muted: isMuted(), stepKey: STEPS[st.step]?.key }),
  };
}

home();
