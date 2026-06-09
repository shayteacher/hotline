/* ============================================================
   SCRIPT-LAB.JS
   Part tabs, verb choices, mini-timer, adjective pills
   ============================================================ */

let miniTimerSeconds = 120; // 2:00
let miniTimerInterval = null;
let miniTimerRunning = false;

function initScriptLab() {
  initLabTabs();
  initVerbChoices();
  initMiniTimer();
  renderAdjectives();
}

/* ---- Tab switching ---- */
function initLabTabs() {
  document.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lab-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.lab-part').forEach(p => {
        p.classList.remove('active');
        p.classList.add('hidden');
      });
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.part);
      if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
      }
    });
  });
}

/* ---- Verb pill selection (only one active at a time) ---- */
function initVerbChoices() {
  document.querySelectorAll('.verb-choice').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.verb-choice').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
    });
  });
}

/* ---- Mini discussion timer ---- */
function initMiniTimer() {
  document.getElementById('mini-start')?.addEventListener('click', startMiniTimer);
  document.getElementById('mini-reset')?.addEventListener('click', resetMiniTimer);
}

function renderMiniTimer() {
  const display = document.getElementById('mini-timer');
  if (!display) return;
  const m = Math.floor(miniTimerSeconds / 60).toString().padStart(2,'0');
  const s = (miniTimerSeconds % 60).toString().padStart(2,'0');
  display.textContent = `${m}:${s}`;
  display.classList.toggle('expired', miniTimerSeconds <= 0);
}

function startMiniTimer() {
  if (miniTimerRunning || miniTimerSeconds <= 0) return;
  miniTimerRunning = true;
  miniTimerInterval = setInterval(() => {
    miniTimerSeconds--;
    renderMiniTimer();
    if (miniTimerSeconds <= 0) {
      miniTimerRunning = false;
      clearInterval(miniTimerInterval);
    }
  }, 1000);
}

function resetMiniTimer() {
  miniTimerRunning = false;
  clearInterval(miniTimerInterval);
  miniTimerSeconds = 120;
  renderMiniTimer();
}

/* ---- Adjective pills ---- */
function renderAdjectives() {
  const bank = document.getElementById('adjective-bank');
  if (!bank) return;
  bank.innerHTML = hotlineAdjectives.map(adj =>
    `<div class="adj-pill">${adj}</div>`
  ).join('');
}
