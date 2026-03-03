// Matrix Rain
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const cols = Math.floor(canvas.width / 14);
const drops = Array(cols).fill(1);
const chars = '01アイウエオカキクケコ!@#$%^&*HACK';

function drawMatrix() {
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ff0000';
  ctx.font = '12px Share Tech Mono';
  drops.forEach((y, i) => {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(ch, i * 14, y * 14);
    if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}
setInterval(drawMatrix, 50);

// Fake Device Info
function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

document.getElementById('device-name').textContent =
  /iPhone|iPad/.test(navigator.userAgent) ? 'Apple iPhone' :
  /Android/.test(navigator.userAgent) ? 'Android Device' : 'Windows PC';

document.getElementById('ip-addr').textContent =
  `${randInt(100,220)}.${randInt(0,255)}.${randInt(0,255)}.${randInt(1,254)}`;

const cities = ['Karachi, PK', 'Lahore, PK', 'Islamabad, PK', 'Dubai, UAE', 'London, UK'];
document.getElementById('location').textContent = cities[Math.floor(Math.random() * cities.length)];

// Log messages
const logMessages = [
  { txt: '> Accessing contact list...', cls: '' },
  { txt: '> Reading SMS messages...', cls: '' },
  { txt: '> Scanning photo gallery...', cls: '' },
  { txt: '> Extracting WhatsApp data...', cls: 'yellow' },
  { txt: '> Banking app detected!', cls: 'yellow' },
  { txt: '> Uploading 847 contacts...', cls: '' },
  { txt: '> Copying 1.2 GB photos...', cls: '' },
  { txt: '> Passwords extracted ✓', cls: 'yellow' },
  { txt: '> Sending to remote server...', cls: '' },
];

const logBox = document.getElementById('log-box');
let logIdx = 0;
function addLog() {
  if (logIdx >= logMessages.length) return;
  const div = document.createElement('div');
  div.className = 'log-line ' + logMessages[logIdx].cls;
  div.textContent = logMessages[logIdx].txt;
  logBox.appendChild(div);
  logBox.scrollTop = logBox.scrollHeight;
  logIdx++;
}

// Progress & Stats
const contacts = randInt(400, 1200);
const photos = randInt(200, 900);
const msgs = randInt(800, 3000);
let prog = 0;

const fillEl = document.getElementById('prog-fill');
const s1 = document.getElementById('s1');
const s2 = document.getElementById('s2');
const s3 = document.getElementById('s3');

function updateStats(p) {
  const r = p / 100;
  s1.textContent = Math.floor(contacts * r);
  s2.textContent = Math.floor(photos * r) + ' MB';
  s3.textContent = Math.floor(msgs * r);
}

// Countdown
let timeLeft = 10;
const countEl = document.getElementById('countdown-num');
const logInterval = setInterval(addLog, 900);

const timer = setInterval(() => {
  prog = Math.min(100, prog + 10);
  fillEl.style.width = prog + '%';
  updateStats(prog);
  timeLeft--;
  if (timeLeft > 0) {
    countEl.textContent = timeLeft;
  } else {
    countEl.style.display = 'none';
    clearInterval(timer);
    clearInterval(logInterval);
    document.getElementById('recovery-section').classList.add('visible');
  }
}, 1000);

// Recovery click
function startRecovery() {
  document.getElementById('r1').textContent = contacts;
  document.getElementById('r2').textContent = photos + ' MB';
  document.getElementById('r3').textContent = msgs;
  let c = 0;
  const rv = setInterval(() => {
    c++;
    const r = Math.min(c / 30, 1);
    document.getElementById('r1').textContent = Math.floor(contacts * r);
    document.getElementById('r2').textContent = Math.floor(photos * r) + ' MB';
    document.getElementById('r3').textContent = Math.floor(msgs * r);
    if (c >= 30) clearInterval(rv);
  }, 50);
  document.getElementById('done-screen').classList.add('show');
}
