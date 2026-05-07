import './style.css'
import { portals } from './portals.js'

const loginOverlay = document.getElementById('login-overlay');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username-input');
const playerNameDisplay = document.getElementById('player-name');

const linkStartOverlay = document.getElementById('link-start');
const loadingBar = document.getElementById('loading-bar');
const mainPortal = document.getElementById('main-portal');
const hackerCanvas = document.getElementById('hacker-bg');
const clockElement = document.getElementById('clock');
const portalGrid = document.getElementById('portal-grid');

// Login Logic
function handleLogin() {
  const username = usernameInput.value.trim() || 'PLAYER';
  localStorage.setItem('sao_player_name', username);
  playerNameDisplay.textContent = username.toUpperCase();
  
  loginOverlay.classList.add('hidden');
  setTimeout(initiateLinkStart, 500);
}

loginBtn.addEventListener('click', handleLogin);
usernameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleLogin();
});

// Check if already logged in (optional: if you want to skip login)
const savedName = localStorage.getItem('sao_player_name');
if (savedName) {
  usernameInput.value = savedName;
}

function renderPortals() {
  portalGrid.innerHTML = portals.map(portal => `
    <a href="${portal.url}" class="portal-card" target="_blank" rel="noopener noreferrer">
      <div class="card-icon">
        ${portal.icon}
      </div>
      <h3 class="card-title">${portal.title}</h3>
      <p class="card-desc">${portal.desc}</p>
    </a>
  `).join('');
}

// Hacker Background Logic (Matrix Style)
const ctx = hackerCanvas.getContext('2d');

let width, height, columns;
const fontSize = 16;
const chars = 'アカサタナハマヤラワガザダバパイキシチニヒミリヰギジヂビピウクスツヌフムユルグズヅブプエケセテネヘメレヱゲゼデベペオコソトノホモヨロヲゴゾドボポ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let drops = [];

function initCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  hackerCanvas.width = width;
  hackerCanvas.height = height;

  columns = Math.floor(width / fontSize);
  drops = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100; // Start at different offsets
  }
}

function drawHackerBg() {
  ctx.fillStyle = 'rgba(5, 10, 16, 0.1)'; // Fade effect
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#00aeef'; // SAO Cyan
  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

let animationFrame;
function startAnimation() {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  function animate() {
    drawHackerBg();
    animationFrame = requestAnimationFrame(animate);
  }
  animate();
}

window.addEventListener('resize', initCanvas);
initCanvas();
startAnimation();

// Clock functionality
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockElement.textContent = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();

// Link Start Sequence
function initiateLinkStart() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;

    loadingBar.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(interval);
      completeLinkStart();
    }
  }, 100);
}

function completeLinkStart() {
  setTimeout(() => {
    linkStartOverlay.classList.add('hidden');
    hackerCanvas.classList.add('active');
    mainPortal.classList.add('visible');
  }, 500);
}

// Start the sequence after a short delay
window.addEventListener('DOMContentLoaded', () => {
  renderPortals();
});

// Interactive cards
document.querySelectorAll('.portal-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    // Optional: Play a "beep" sound or add extra digital noise
  });
});
