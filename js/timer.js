/* ============================================================
   TIMER.JS
   ============================================================ */

let timerSecs    = 180;
let timerRunning = false;
let timerInterval = null;
const TIMER_DEFAULT = 180;

function initTimer() {
  renderTimer();
  document.getElementById('timer-start')?.addEventListener('click', startTimer);
  document.getElementById('timer-pause')?.addEventListener('click', pauseTimer);
  document.getElementById('timer-reset')?.addEventListener('click', resetTimer);
}

function renderTimer() {
  const d = document.getElementById('timer-display');
  if (!d) return;
  const m = Math.floor(timerSecs / 60).toString().padStart(2,'0');
  const s = (timerSecs % 60).toString().padStart(2,'0');
  d.textContent = `${m}:${s}`;
  d.classList.toggle('expired', timerSecs <= 0);
}

function startTimer() {
  if (timerRunning || timerSecs <= 0) return;
  timerRunning = true;
  timerInterval = setInterval(() => {
    timerSecs--;
    renderTimer();
    if (timerSecs <= 0) pauseTimer();
  }, 1000);
}

function pauseTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
}

function resetTimer() {
  pauseTimer();
  timerSecs = TIMER_DEFAULT;
  renderTimer();
}
