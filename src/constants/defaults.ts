import type { EditorState, Tab } from '../types'

export const SHOWCASE_HTML = `<div class="bg">
  <div class="blob blob-1"></div>
  <div class="blob blob-2"></div>
  <div class="blob blob-3"></div>
  <canvas id="particles"></canvas>
  <div class="cursor-glow" id="cursor"></div>
</div>

<main class="hero">
  <div class="badge stagger-1">
    <span class="dot"></span>
    v0.1 · Live Preview
  </div>

  <h1 class="title" id="title">Willkommen bei CodePlay</h1>
  <p class="subtitle">Dein Code. Deine Vorschau. In Echtzeit. ✨</p>

  <div class="cards">
    <div class="card stagger-2" data-tilt>
      <div class="icon">⚡</div>
      <h3>Blazing Fast</h3>
      <p>Powered by Vite & Monaco Editor</p>
    </div>
    <div class="card stagger-3" data-tilt>
      <div class="icon">🎨</div>
      <h3>Live Themes</h3>
      <p>Dark & Light – einfach umschaltbar</p>
    </div>
    <div class="card stagger-4" data-tilt>
      <div class="icon">🚀</div>
      <h3>Save Anywhere</h3>
      <p>Dein Code wird automatisch gespeichert</p>
    </div>
  </div>

  <div class="stats stagger-5">
    <div class="stat">
      <span class="num" data-count="1337">0</span>
      <span class="label">Besuche</span>
    </div>
    <div class="stat">
      <span class="num" data-count="42000" data-suffix="+">0</span>
      <span class="label">Snippets</span>
    </div>
    <div class="stat">
      <span class="num" data-count="99" data-suffix="%">0</span>
      <span class="label">Uptime</span>
    </div>
    <div class="stat">
      <span class="num" data-count="42" data-suffix="ms">0</span>
      <span class="label">Render</span>
    </div>
  </div>

  <button class="magic stagger-5" id="magicBtn">
    <span class="sparkle">✨</span>
    Drück mich!
    <span class="sparkle">✨</span>
  </button>

  <p class="hint">Tipp: Bewege die Maus über die Karten ↑</p>
</main>`

export const SHOWCASE_CSS = `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  min-height: 100vh;
  background: #0a0a0f;
  color: #fafafa;
  overflow-x: hidden;
  cursor: none;
}

@media (hover: none) {
  body { cursor: auto; }
  .cursor-glow { display: none; }
}

/* === Background Blobs === */
.bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: float 20s ease-in-out infinite;
}

.blob-1 {
  width: 500px;
  height: 500px;
  background: #667eea;
  top: -10%;
  left: -10%;
  animation-delay: 0s;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: #f472b6;
  bottom: -10%;
  right: -10%;
  animation-delay: -7s;
}

.blob-3 {
  width: 350px;
  height: 350px;
  background: #06b6d4;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -14s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(40px, -40px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.95); }
}

#particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cursor-glow {
  position: fixed;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.8), transparent 70%);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: width 0.2s, height 0.2s;
  mix-blend-mode: screen;
}

@media (hover: none) {
  .cursor-glow { display: none; }
}

/* === Hero === */
.hero {
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 0 auto;
  padding: 60px 24px 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  color: #a1a1aa;
  backdrop-filter: blur(10px);
}

.badge .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 0 #10b981;
  animation: pulse-dot 1.5s ease-out infinite;
}

@keyframes pulse-dot {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
  70% { box-shadow: 0 0 0 6px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}

.title {
  font-size: clamp(2.2rem, 6vw, 4.2rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.04em;
  background: linear-gradient(135deg, #fafafa 0%, #a78bfa 50%, #f472b6 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 6s ease infinite;
  min-height: 1.2em;
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.title::after {
  content: '|';
  -webkit-text-fill-color: #a78bfa;
  animation: blink 1s step-end infinite;
  margin-left: 2px;
}

.title.typed::after {
  display: none;
}

@keyframes blink {
  50% { opacity: 0; }
}

.subtitle {
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: #a1a1aa;
  max-width: 540px;
  line-height: 1.6;
}

/* === Cards === */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  width: 100%;
  margin-top: 16px;
  perspective: 1000px;
}

.card {
  position: relative;
  padding: 28px 24px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  text-align: left;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  transform-style: preserve-3d;
  will-change: transform;
}

.card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(167, 139, 250, 0.4);
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(167, 139, 250, 0.2);
}

.card .icon {
  font-size: 32px;
  margin-bottom: 12px;
  display: inline-block;
  transform: translateZ(30px);
}

.card h3 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
  color: #fafafa;
  transform: translateZ(20px);
}

.card p {
  font-size: 13px;
  color: #a1a1aa;
  line-height: 1.5;
  transform: translateZ(20px);
}

/* === Stats === */
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  justify-content: center;
  margin-top: 16px;
  padding: 24px 32px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  backdrop-filter: blur(20px);
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 80px;
}

.stat .num {
  font-size: 28px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  background: linear-gradient(135deg, #a78bfa 0%, #f472b6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat .label {
  font-size: 11px;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 600;
}

/* === Magic Button === */
.magic {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  padding: 16px 36px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 700;
  cursor: none;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}

.magic:hover {
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 16px 40px rgba(102, 126, 234, 0.5);
}

.magic:active {
  transform: translateY(-1px) scale(1.01);
}

.magic .sparkle {
  display: inline-block;
  animation: spin-sparkle 2s ease-in-out infinite;
}

.magic .sparkle:last-child {
  animation-delay: -1s;
}

@keyframes spin-sparkle {
  0%, 100% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.3); }
}

.ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transform: scale(0);
  animation: ripple-anim 0.6s ease-out;
  pointer-events: none;
}

@keyframes ripple-anim {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

.hint {
  font-size: 12px;
  color: #52525b;
  margin-top: 8px;
  font-style: italic;
}

@media (max-width: 600px) {
  .hero { padding: 40px 16px 30px; }
  .stats { padding: 16px; gap: 8px 20px; }
  .stat .num { font-size: 22px; }
}`

export const SHOWCASE_JS = `// === Custom Cursor ===
const cursor = document.getElementById('cursor');
let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
let tx = cx, ty = cy;

document.addEventListener('mousemove', (e) => {
  tx = e.clientX;
  ty = e.clientY;
});

function loop() {
  cx += (tx - cx) * 0.15;
  cy += (ty - cy) * 0.15;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  requestAnimationFrame(loop);
}
loop();

// === 3D Tilt on Cards ===
document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = \`translateY(-6px) rotateX(\${-y * 8}deg) rotateY(\${x * 8}deg)\`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// === Typewriter ===
const titleEl = document.getElementById('title');
const fullText = titleEl.textContent;
titleEl.textContent = '';
let i = 0;
function type() {
  if (i < fullText.length) {
    titleEl.textContent = fullText.slice(0, ++i);
    setTimeout(type, 60);
  } else {
    titleEl.classList.add('typed');
  }
}
setTimeout(type, 800);

// === Counter Animation ===
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    const v = Math.floor(eased * target);
    el.textContent = v.toLocaleString('de-DE') + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
setTimeout(() => {
  document.querySelectorAll('[data-count]').forEach(animateCount);
}, 1200);

// === Particles ===
const cvs = document.getElementById('particles');
const ctx = cvs.getContext('2d');
let particles = [];
function resize() {
  cvs.width = window.innerWidth;
  cvs.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);
for (let i = 0; i < 40; i++) {
  particles.push({
    x: Math.random() * cvs.width,
    y: Math.random() * cvs.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -Math.random() * 0.5 - 0.1,
    r: Math.random() * 1.5 + 0.5,
    a: Math.random() * 0.5 + 0.2,
  });
}
function drawParticles() {
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) { p.y = cvs.height + 10; p.x = Math.random() * cvs.width; }
    if (p.x < -10) p.x = cvs.width + 10;
    if (p.x > cvs.width + 10) p.x = -10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = \`rgba(167, 139, 250, \${p.a})\`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// === Magic Button ===
const btn = document.getElementById('magicBtn');
let clickCount = 0;
btn.addEventListener('click', (e) => {
  clickCount++;
  // Ripple
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.style.width = r.style.height = size + 'px';
  r.style.left = (e.clientX - rect.left - size / 2) + 'px';
  r.style.top = (e.clientY - rect.top - size / 2) + 'px';
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
  // Mini confetti
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.style.cssText = \`position:fixed;top:\${e.clientY}px;left:\${e.clientX}px;width:8px;height:8px;background:hsl(\${Math.random()*360},100%,65%);border-radius:50%;pointer-events:none;z-index:9999;\`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2;
    const v = 200 + Math.random() * 200;
    p.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: \`translate(\${Math.cos(a)*v}px, \${Math.sin(a)*v}px) scale(0)\`, opacity: 0 }
    ], { duration: 1100, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }).onfinish = () => p.remove();
  }
  // Update text
  const messages = ['Drück mich!', 'Wow! ✨', 'Nochmal!', '🔥 Geil!', 'Party!', 'Yaaas!'];
  btn.innerHTML = '<span class="sparkle">✨</span>' + messages[clickCount % messages.length] + '<span class="sparkle">✨</span>';
  console.log('✨ Magic click #' + clickCount);
});

console.log('%c⚡ CodePlay Showcase', 'font-size:24px;font-weight:bold;background:linear-gradient(135deg,#667eea,#764ba2);-webkit-background-clip:text;color:transparent;padding:8px 0;');
console.log('%cTipp: Bearbeite den Code links – die Vorschau aktualisiert sich automatisch!', 'color:#a78bfa;font-size:13px;');`

export const SHOWCASE_STATE: EditorState = {
  html: SHOWCASE_HTML,
  css: SHOWCASE_CSS,
  js: SHOWCASE_JS,
  activeTab: 'html',
  theme: 'light',
}

export const DEFAULT_HTML = SHOWCASE_HTML
export const DEFAULT_CSS = SHOWCASE_CSS
export const DEFAULT_JS = SHOWCASE_JS

export const DEFAULT_STATE: EditorState = SHOWCASE_STATE

export const STORAGE_KEY = 'codeplay-state-v3'
export const THEME_STORAGE_KEY = 'codeplay-theme-v3'
export const SOUND_STORAGE_KEY = 'codeplay-sound-v3'

export const LEGACY_KEYS = [
  'codeplay-state',
  'codeplay-state-v1',
  'codeplay-state-v2',
  'codeplay-theme',
  'codeplay-theme-v1',
  'codeplay-theme-v2',
  'codeplay-sound',
  'codeplay-sound-v1',
  'codeplay-sound-v2',
]

export const TABS: { id: Tab; label: string; language: string }[] = [
  { id: 'html', label: 'HTML', language: 'html' },
  { id: 'css', label: 'CSS', language: 'css' },
  { id: 'js', label: 'JS', language: 'javascript' },
]
