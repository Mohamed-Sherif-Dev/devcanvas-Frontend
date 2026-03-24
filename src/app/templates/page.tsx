"use client"

import { motion } from "framer-motion"
import { useEditorStore } from "@/store/editorStore"
import { useRouter } from "next/navigation"
import { Code2, ArrowLeft, Play } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const TEMPLATES = [
  {
    id: "landing",
    title: "Landing Page",
    description: "Modern hero section with gradient and CTA",
    category: "Layout",
    color: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/20",
    emoji: "🚀",
    code: {
      html: `<div class="hero">
  <nav class="nav">
    <div class="logo">Brand</div>
    <div class="nav-links">
      <a href="#">Features</a>
      <a href="#">Pricing</a>
      <button class="cta-btn">Get Started</button>
    </div>
  </nav>
  <div class="hero-content">
    <span class="badge">✨ New Release</span>
    <h1>Build Something <span class="gradient">Amazing</span></h1>
    <p>The fastest way to create beautiful web experiences. No code required.</p>
    <div class="hero-btns">
      <button class="btn-primary">Start for Free</button>
      <button class="btn-secondary">Watch Demo →</button>
    </div>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: white; min-height: 100vh; }
.hero { min-height: 100vh; display: flex; flex-direction: column; }
.nav { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 3rem; border-bottom: 1px solid rgba(255,255,255,0.05); }
.logo { font-weight: 800; font-size: 1.3rem; background: linear-gradient(to right, #60a5fa, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.nav-links { display: flex; align-items: center; gap: 2rem; }
.nav-links a { color: #9ca3af; text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
.nav-links a:hover { color: white; }
.cta-btn { background: #3b82f6; color: white; border: none; padding: 0.5rem 1.2rem; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: opacity 0.2s; }
.cta-btn:hover { opacity: 0.9; }
.hero-content { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 4rem 2rem; }
.badge { display: inline-block; background: rgba(139,92,246,0.15); border: 1px solid rgba(139,92,246,0.3); color: #a78bfa; padding: 0.4rem 1rem; border-radius: 999px; font-size: 0.85rem; margin-bottom: 2rem; }
h1 { font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 800; line-height: 1.1; margin-bottom: 1.5rem; }
.gradient { background: linear-gradient(to right, #60a5fa, #a78bfa, #f472b6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
p { color: #9ca3af; font-size: 1.2rem; max-width: 600px; margin-bottom: 3rem; line-height: 1.7; }
.hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
.btn-primary { background: linear-gradient(to right, #3b82f6, #8b5cf6); color: white; border: none; padding: 0.9rem 2.5rem; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: transform 0.2s, opacity 0.2s; }
.btn-primary:hover { transform: scale(1.05); opacity: 0.9; }
.btn-secondary { background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); padding: 0.9rem 2.5rem; border-radius: 12px; font-size: 1rem; cursor: pointer; transition: background 0.2s; }
.btn-secondary:hover { background: rgba(255,255,255,0.1); }`,
      js: `console.log('Landing page loaded!');`,
    }
  },
  {
    id: "card",
    title: "Profile Card",
    description: "Glassmorphism profile card with hover effects",
    category: "Components",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/20",
    emoji: "👤",
    code: {
      html: `<div class="scene">
  <div class="card">
    <div class="card-glow"></div>
    <div class="avatar">
      <span>MS</span>
    </div>
    <h2>Mohammed Sherif</h2>
    <p class="role">Full Stack Developer</p>
    <div class="tags">
      <span>React</span>
      <span>Next.js</span>
      <span>TypeScript</span>
    </div>
    <div class="stats">
      <div class="stat"><strong>24</strong><span>Projects</span></div>
      <div class="stat"><strong>4.9★</strong><span>Rating</span></div>
      <div class="stat"><strong>2yr</strong><span>Experience</span></div>
    </div>
    <button class="hire-btn">Hire Me</button>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%); min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.scene { perspective: 1000px; }
.card { position: relative; background: rgba(255,255,255,0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 2.5rem; text-align: center; width: 320px; color: white; transition: transform 0.3s; transform-style: preserve-3d; overflow: hidden; }
.card:hover { transform: translateY(-8px); }
.card-glow { position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%); pointer-events: none; }
.avatar { width: 80px; height: 80px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800; margin: 0 auto 1.2rem; border: 3px solid rgba(255,255,255,0.1); }
h2 { font-size: 1.4rem; font-weight: 700; margin-bottom: 0.3rem; }
.role { color: #a78bfa; font-size: 0.9rem; margin-bottom: 1.2rem; }
.tags { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.5rem; }
.tags span { background: rgba(59,130,246,0.15); border: 1px solid rgba(59,130,246,0.3); color: #60a5fa; padding: 0.2rem 0.7rem; border-radius: 999px; font-size: 0.75rem; }
.stats { display: flex; justify-content: space-around; margin-bottom: 1.5rem; padding: 1rem 0; border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); }
.stat strong { display: block; font-size: 1.2rem; font-weight: 700; }
.stat span { font-size: 0.75rem; color: #9ca3af; }
.hire-btn { width: 100%; background: linear-gradient(to right, #3b82f6, #8b5cf6); color: white; border: none; padding: 0.9rem; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: opacity 0.2s, transform 0.2s; }
.hire-btn:hover { opacity: 0.9; transform: scale(1.02); }`,
      js: `const card = document.querySelector('.card');
document.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width/2) / 20;
  const y = (e.clientY - rect.top - rect.height/2) / 20;
  card.style.transform = \`rotateY(\${x}deg) rotateX(\${-y}deg) translateY(-4px)\`;
});
document.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateY(0) rotateX(0)';
});`,
    }
  },
  {
    id: "loader",
    title: "CSS Loaders",
    description: "Collection of animated loading spinners",
    category: "Animation",
    color: "from-green-500/20 to-green-500/5",
    border: "border-green-500/20",
    emoji: "⚡",
    code: {
      html: `<div class="container">
  <h2>CSS Loaders</h2>
  <div class="loaders">
    <div class="loader-box">
      <div class="spinner"></div>
      <span>Spinner</span>
    </div>
    <div class="loader-box">
      <div class="dots"><div></div><div></div><div></div></div>
      <span>Dots</span>
    </div>
    <div class="loader-box">
      <div class="pulse"></div>
      <span>Pulse</span>
    </div>
    <div class="loader-box">
      <div class="bars"><div></div><div></div><div></div><div></div></div>
      <span>Bars</span>
    </div>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: white; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.container { text-align: center; }
h2 { font-size: 2rem; font-weight: 700; margin-bottom: 3rem; background: linear-gradient(to right, #60a5fa, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.loaders { display: flex; gap: 3rem; flex-wrap: wrap; justify-content: center; }
.loader-box { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.loader-box span { color: #6b7280; font-size: 0.85rem; }
.spinner { width: 48px; height: 48px; border: 3px solid rgba(99,102,241,0.2); border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.dots { display: flex; gap: 6px; }
.dots div { width: 12px; height: 12px; background: #a78bfa; border-radius: 50%; animation: bounce 0.6s ease-in-out infinite alternate; }
.dots div:nth-child(2) { animation-delay: 0.2s; }
.dots div:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce { to { transform: translateY(-12px); opacity: 0.5; } }
.pulse { width: 48px; height: 48px; background: #22c55e; border-radius: 50%; animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.4); opacity: 0.4; } }
.bars { display: flex; gap: 4px; align-items: flex-end; height: 48px; }
.bars div { width: 8px; background: #f59e0b; border-radius: 4px; animation: bar 0.8s ease-in-out infinite alternate; }
.bars div:nth-child(1) { height: 20px; animation-delay: 0s; }
.bars div:nth-child(2) { height: 35px; animation-delay: 0.1s; }
.bars div:nth-child(3) { height: 28px; animation-delay: 0.2s; }
.bars div:nth-child(4) { height: 45px; animation-delay: 0.3s; }
@keyframes bar { to { height: 48px; } }`,
      js: `console.log('Loaders ready!');`,
    }
  },
  {
    id: "calculator",
    title: "Calculator",
    description: "Fully functional calculator with keyboard support",
    category: "Apps",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
    emoji: "🔢",
    code: {
      html: `<div class="calc">
  <div class="display">
    <div class="expression" id="expression"></div>
    <div class="result" id="result">0</div>
  </div>
  <div class="buttons">
    <button class="btn span-2 clear" onclick="clearAll()">AC</button>
    <button class="btn op" onclick="appendOp('%')">%</button>
    <button class="btn op" onclick="appendOp('/')">÷</button>
    <button class="btn" onclick="appendNum('7')">7</button>
    <button class="btn" onclick="appendNum('8')">8</button>
    <button class="btn" onclick="appendNum('9')">9</button>
    <button class="btn op" onclick="appendOp('*')">×</button>
    <button class="btn" onclick="appendNum('4')">4</button>
    <button class="btn" onclick="appendNum('5')">5</button>
    <button class="btn" onclick="appendNum('6')">6</button>
    <button class="btn op" onclick="appendOp('-')">−</button>
    <button class="btn" onclick="appendNum('1')">1</button>
    <button class="btn" onclick="appendNum('2')">2</button>
    <button class="btn" onclick="appendNum('3')">3</button>
    <button class="btn op" onclick="appendOp('+')">+</button>
    <button class="btn span-2" onclick="appendNum('0')">0</button>
    <button class="btn" onclick="appendNum('.')">.</button>
    <button class="btn equals" onclick="calculate()">=</button>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.calc { background: #111; border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; padding: 1.5rem; width: 320px; box-shadow: 0 25px 50px rgba(0,0,0,0.5); }
.display { background: rgba(255,255,255,0.03); border-radius: 16px; padding: 1.5rem; margin-bottom: 1rem; text-align: right; min-height: 100px; display: flex; flex-direction: column; justify-content: flex-end; }
.expression { color: #6b7280; font-size: 0.9rem; min-height: 1.2rem; margin-bottom: 0.5rem; }
.result { color: white; font-size: 2.5rem; font-weight: 300; overflow: hidden; text-overflow: ellipsis; }
.buttons { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; }
.btn { background: rgba(255,255,255,0.06); border: none; color: white; border-radius: 12px; padding: 1.1rem; font-size: 1.1rem; cursor: pointer; transition: all 0.15s; border: 1px solid rgba(255,255,255,0.04); }
.btn:hover { background: rgba(255,255,255,0.12); transform: scale(1.05); }
.btn:active { transform: scale(0.95); }
.span-2 { grid-column: span 2; }
.clear { background: rgba(239,68,68,0.15); color: #f87171; border-color: rgba(239,68,68,0.2); }
.op { background: rgba(251,146,60,0.15); color: #fb923c; border-color: rgba(251,146,60,0.2); }
.equals { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; border: none; font-weight: 600; }`,
      js: `let expr = '';
const display = document.getElementById('result');
const exprEl = document.getElementById('expression');
function appendNum(n) { expr += n; display.textContent = expr; }
function appendOp(op) { if(expr) { expr += op; exprEl.textContent = expr; display.textContent = op; } }
function clearAll() { expr = ''; display.textContent = '0'; exprEl.textContent = ''; }
function calculate() {
  try {
    exprEl.textContent = expr + ' =';
    const result = Function('"use strict"; return (' + expr + ')')();
    display.textContent = parseFloat(result.toFixed(10));
    expr = String(result);
  } catch(e) { display.textContent = 'Error'; expr = ''; }
}
document.addEventListener('keydown', (e) => {
  if('0123456789.'.includes(e.key)) appendNum(e.key);
  else if('+-*/%'.includes(e.key)) appendOp(e.key);
  else if(e.key === 'Enter' || e.key === '=') calculate();
  else if(e.key === 'Escape') clearAll();
  else if(e.key === 'Backspace') { expr = expr.slice(0,-1); display.textContent = expr || '0'; }
});`,
    }
  },
  {
    id: "todo",
    title: "Todo App",
    description: "Beautiful todo app with animations",
    category: "Apps",
    color: "from-teal-500/20 to-teal-500/5",
    border: "border-teal-500/20",
    emoji: "✅",
    code: {
      html: `<div class="app">
  <h1>My Tasks</h1>
  <div class="input-row">
    <input id="input" type="text" placeholder="Add a new task...">
    <button onclick="addTodo()">Add</button>
  </div>
  <ul id="list"></ul>
  <div class="footer" id="footer" style="display:none">
    <span id="count"></span>
    <button onclick="clearDone()">Clear done</button>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: white; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; }
.app { background: #111; border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; padding: 2rem; width: 100%; max-width: 480px; }
h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 1.5rem; background: linear-gradient(to right, #2dd4bf, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.input-row { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; }
input { flex: 1; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 0.8rem 1rem; border-radius: 12px; font-size: 0.95rem; outline: none; transition: border-color 0.2s; }
input:focus { border-color: #2dd4bf; }
input::placeholder { color: #6b7280; }
button { background: linear-gradient(to right, #2dd4bf, #3b82f6); color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 12px; cursor: pointer; font-weight: 600; transition: opacity 0.2s; }
button:hover { opacity: 0.9; }
ul { list-style: none; space-y: 0.5rem; }
li { display: flex; align-items: center; gap: 0.75rem; padding: 0.9rem 1rem; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; margin-bottom: 0.5rem; animation: slideIn 0.3s ease; transition: opacity 0.3s; }
@keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } }
li.done { opacity: 0.5; }
li.done span { text-decoration: line-through; color: #6b7280; }
.check { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #374151; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; }
.check.checked { background: #2dd4bf; border-color: #2dd4bf; }
li span { flex: 1; font-size: 0.95rem; }
.del { background: none; border: none; color: #4b5563; padding: 0.25rem; cursor: pointer; transition: color 0.2s; font-size: 1.1rem; }
.del:hover { color: #ef4444; }
.footer { display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.05); font-size: 0.85rem; color: #6b7280; }
.footer button { background: rgba(255,255,255,0.05); padding: 0.4rem 0.8rem; font-size: 0.8rem; font-weight: 400; }`,
      js: `let todos = [];
function render() {
  const list = document.getElementById('list');
  const footer = document.getElementById('footer');
  const count = document.getElementById('count');
  const remaining = todos.filter(t => !t.done).length;
  list.innerHTML = todos.map((t,i) => \`
    <li class="\${t.done?'done':''}">
      <div class="check \${t.done?'checked':''}" onclick="toggle(\${i})">
        \${t.done ? '✓' : ''}
      </div>
      <span>\${t.text}</span>
      <button class="del" onclick="remove(\${i})">×</button>
    </li>
  \`).join('');
  footer.style.display = todos.length ? 'flex' : 'none';
  count.textContent = \`\${remaining} task\${remaining!==1?'s':''} remaining\`;
}
function addTodo() {
  const input = document.getElementById('input');
  if(input.value.trim()) { todos.unshift({text:input.value.trim(),done:false}); input.value=''; render(); }
}
function toggle(i) { todos[i].done = !todos[i].done; render(); }
function remove(i) { todos.splice(i,1); render(); }
function clearDone() { todos = todos.filter(t => !t.done); render(); }
document.getElementById('input').addEventListener('keydown', e => { if(e.key==='Enter') addTodo(); });`,
    }
  },
  {
    id: "clock",
    title: "Analog Clock",
    description: "Beautiful animated analog clock",
    category: "Animation",
    color: "from-pink-500/20 to-pink-500/5",
    border: "border-pink-500/20",
    emoji: "🕐",
    code: {
      html: `<div class="scene">
  <div class="clock">
    <div class="glow"></div>
    <canvas id="clock" width="300" height="300"></canvas>
    <div class="time" id="digital"></div>
  </div>
</div>`,
      css: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.scene { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.clock { position: relative; }
.glow { position: absolute; inset: -20px; background: radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%); border-radius: 50%; pointer-events: none; }
.time { color: #a78bfa; font-size: 1.1rem; text-align: center; letter-spacing: 0.1em; margin-top: 0.5rem; }`,
      js: `const canvas = document.getElementById('clock');
const ctx = canvas.getContext('2d');
const cx = 150, cy = 150, r = 130;
function draw() {
  const now = new Date();
  const h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds(), ms = now.getMilliseconds();
  ctx.clearRect(0,0,300,300);
  ctx.beginPath(); ctx.arc(cx,cy,r,0,2*Math.PI);
  const grad = ctx.createRadialGradient(cx,cy,0,cx,cy,r);
  grad.addColorStop(0,'#1a1a2e'); grad.addColorStop(1,'#0d0d1a');
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = 'rgba(139,92,246,0.3)'; ctx.lineWidth = 2; ctx.stroke();
  for(let i=0;i<60;i++) {
    const a = (i/60)*2*Math.PI-Math.PI/2;
    const isMajor = i%5===0;
    const x1=cx+Math.cos(a)*(r-16), y1=cy+Math.sin(a)*(r-16);
    const x2=cx+Math.cos(a)*(r-4), y2=cy+Math.sin(a)*(r-4);
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
    ctx.strokeStyle = isMajor?'rgba(255,255,255,0.6)':'rgba(255,255,255,0.15)';
    ctx.lineWidth = isMajor?2:1; ctx.stroke();
  }
  function hand(angle, len, width, color) {
    ctx.beginPath(); ctx.moveTo(cx,cy);
    ctx.lineTo(cx+Math.cos(angle-Math.PI/2)*len, cy+Math.sin(angle-Math.PI/2)*len);
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round'; ctx.stroke();
  }
  hand((h/12+m/720)*2*Math.PI, r*0.55, 6, '#e2e8f0');
  hand((m/60+s/3600)*2*Math.PI, r*0.75, 4, '#cbd5e1');
  hand(((s+ms/1000)/60)*2*Math.PI, r*0.85, 2, '#a78bfa');
  ctx.beginPath(); ctx.arc(cx,cy,6,0,2*Math.PI);
  ctx.fillStyle='#a78bfa'; ctx.fill();
  const pad = n => String(n).padStart(2,'0');
  document.getElementById('digital').textContent = \`\${pad(now.getHours())}:\${pad(m)}:\${pad(s)}\`;
  requestAnimationFrame(draw);
}
draw();`,
    }
  },
]

export default function TemplatesPage() {
  const { setHtml, setCss, setJs } = useEditorStore()
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = ["All", ...new Set(TEMPLATES.map(t => t.category))]
  const filtered = activeCategory === "All" ? TEMPLATES : TEMPLATES.filter(t => t.category === activeCategory)

  function useTemplate(template: typeof TEMPLATES[0]) {
    setHtml(template.code.html)
    setCss(template.code.css)
    setJs(template.code.js)
    router.push("/editor")
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">

      {/* Header */}
      <div className="border-b border-white/8 bg-[#0d0d0d] px-6 h-14 flex items-center gap-4">
        <Link href="/editor" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Editor</span>
        </Link>
        <div className="flex items-center gap-2 ml-4">
          <Code2 className="w-5 h-5 text-blue-400" />
          <span className="font-bold text-sm">Templates</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            Start with a <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Template</span>
          </h1>
          <p className="text-gray-400">Choose a template and customize it to your needs</p>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-blue-500 text-white"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-gradient-to-br ${template.color} border ${template.border} rounded-2xl p-6 hover:scale-[1.02] transition-all cursor-pointer group`}
              onClick={() => useTemplate(template)}
            >
              <div className="text-4xl mb-4">{template.emoji}</div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg">{template.title}</h3>
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-gray-400">
                  {template.category}
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-4">{template.description}</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-4 h-4" />
                Use Template
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}