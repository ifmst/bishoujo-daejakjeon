// 오디오: CC0 BGM(루프) + Web Audio 효과음.
// 브라우저 정책상 첫 사용자 제스처(버튼 터치) 안에서만 재생을 시작한다.
const SRC = './audio/bgm_kawaii_8bit.mp3';
const KEY = 'bishoujo-mute-v4';

let el = null;
let muted = false;
let base = 0.32;        // 평소 BGM 볼륨
let fadeTimer = null;
let ac = null;

try { muted = localStorage.getItem(KEY) === '1'; } catch {}

function ensure() {
  if (el) return el;
  el = new Audio(SRC);
  el.loop = true;
  el.preload = 'none';
  el.volume = 0;
  el.id = 'bgm';
  el.setAttribute('playsinline', '');
  el.style.display = 'none';
  try { document.body.appendChild(el); } catch {}
  return el;
}

function fadeTo(v, ms) {
  if (!el) return;
  clearInterval(fadeTimer);
  const from = el.volume;
  const steps = Math.max(1, Math.round(ms / 40));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    if (!el) return clearInterval(fadeTimer);
    el.volume = Math.min(1, Math.max(0, from + (v - from) * (i / steps)));
    if (i >= steps) clearInterval(fadeTimer);
  }, 40);
}

export function isMuted() { return muted; }

export function playBgm() {
  const a = ensure();
  if (muted) return;
  const p = a.play();
  if (p && p.catch) p.catch(() => {});
  fadeTo(base, 1400);
}

export function toggleMute() {
  muted = !muted;
  try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch {}
  if (muted) {
    fadeTo(0, 220);
    setTimeout(() => { if (el && muted) el.pause(); }, 280);
  } else {
    playBgm();
  }
  return muted;
}

export function duck(level = 0.07, ms = 420) { fadeTo(Math.min(base, level), ms); }
export function unduck(ms = 900) { if (!muted) fadeTo(base, ms); }
export function stopBgm(ms = 1600) {
  if (!el) return;
  fadeTo(0, ms);
  setTimeout(() => { if (el && el.volume < 0.02) el.pause(); }, ms + 120);
}

// ── 효과음 ──
export function unlock() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
  } catch {}
}

export function sfx(freq = 720, dur = 0.07, type = 'sine', gain = 0.05) {
  try {
    if (!ac) return;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = gain;
    o.connect(g); g.connect(ac.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    o.stop(ac.currentTime + dur + 0.02);
  } catch {}
}

export function jingle(list, gap = 90) {
  list.forEach(([f, d, type], i) => setTimeout(() => sfx(f, 0.14, type || 'triangle', 0.055), i * gap + (d || 0)));
}
