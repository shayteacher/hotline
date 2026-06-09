/* ============================================================
   SPIN-WHEEL.JS — 15 teams
   ============================================================ */

const TOTAL_TEAMS = 15;
const teamColors15 = [
  "#FF6BAE","#00C8FF","#FFE600","#00FF88","#FF2442",
  "#A855F7","#FF6B00","#00FFD1","#3B82F6","#F59E0B",
  "#10B981","#EC4899","#6366F1","#14B8A6","#F97316"
];

let wheelAngle   = 0;
let isSpinning   = false;

function initSpinWheel() {
  const canvas = document.getElementById('spin-wheel');
  if (!canvas) return;
  drawWheel(canvas, wheelAngle);
  document.getElementById('spin-btn').addEventListener('click', () => {
    if (!isSpinning) spinWheel(canvas);
  });
}

function drawWheel(canvas, rotation) {
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r  = cx - 10;
  const slice = (2 * Math.PI) / TOTAL_TEAMS;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < TOTAL_TEAMS; i++) {
    const start = rotation + i * slice;
    const end   = start + slice;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = teamColors15[i];
    ctx.fill();
    ctx.strokeStyle = '#121214';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + slice / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px Barlow Condensed, sans-serif';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 5;
    ctx.fillText(`Team ${i + 1}`, r - 12, 5);
    ctx.restore();
  }

  // Hub
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, 2 * Math.PI);
  ctx.fillStyle = '#121214';
  ctx.fill();
  ctx.strokeStyle = '#00c8ff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Pointer
  ctx.beginPath();
  ctx.moveTo(cx - 12, 4);
  ctx.lineTo(cx + 12, 4);
  ctx.lineTo(cx, 32);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
}

function spinWheel(canvas) {
  isSpinning = true;
  document.getElementById('spin-btn').disabled = true;

  const extra = (6 + Math.random() * 6) * 2 * Math.PI;
  const target = wheelAngle + extra;
  const duration = 3800;
  const start = wheelAngle;
  const t0 = performance.now();

  function ease(t) { return 1 - Math.pow(1 - t, 4); }

  function animate(now) {
    const p = Math.min((now - t0) / duration, 1);
    wheelAngle = start + (target - start) * ease(p);
    drawWheel(canvas, wheelAngle);
    if (p < 1) {
      requestAnimationFrame(animate);
    } else {
      wheelAngle = target % (2 * Math.PI);
      isSpinning = false;
      document.getElementById('spin-btn').disabled = false;
      resolveWinner();
    }
  }

  requestAnimationFrame(animate);
}

function resolveWinner() {
  const slice = (2 * Math.PI) / TOTAL_TEAMS;
  const normalized = (2 * Math.PI - (wheelAngle % (2 * Math.PI))) % (2 * Math.PI);
  const winIndex = Math.floor(normalized / slice) % TOTAL_TEAMS;
  const teamNum  = winIndex + 1;

  const panel      = document.getElementById('on-air-panel');
  const placeholder = document.getElementById('on-air-placeholder');
  const teamDiv    = document.getElementById('on-air-team');
  const nameEl     = document.getElementById('on-air-team-name');
  const topicEl    = document.getElementById('on-air-topic');

  panel.classList.add('active');
  placeholder.classList.add('hidden');
  teamDiv.classList.remove('hidden');
  nameEl.textContent = `Team ${teamNum}`;

  // Show topic if it was assigned
  if (window.activeTopic && window.activeCategory) {
    topicEl.textContent = `${window.activeCategory.name} — ${window.activeTopic}`;
  } else {
    topicEl.textContent = 'No topic assigned yet';
  }

  // Store for emergency matching
  window.activeTeam = teamNum;
}
