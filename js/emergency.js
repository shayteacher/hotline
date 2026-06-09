/* ============================================================
   EMERGENCY.JS
   Pulls emergencies from the active team's category.
   Falls back to random if no category assigned.
   ============================================================ */

let emergencyQueue = [];
let emergencyIndex = 0;

function initEmergency() {
  document.getElementById('trigger-call-btn')?.addEventListener('click', openEmergency);
  document.getElementById('emergency-next-btn')?.addEventListener('click', nextEmergency);
  document.getElementById('emergency-close-btn')?.addEventListener('click', closeEmergency);
}

function buildEmergencyQueue() {
  // Use active category's emergencies if available, else use all
  let pool;
  if (window.activeCategory) {
    pool = [...window.activeCategory.emergencies];
  } else {
    pool = categories.flatMap(c => c.emergencies);
  }
  // Shuffle
  emergencyQueue = pool.sort(() => Math.random() - 0.5);
  emergencyIndex = 0;
}

function openEmergency() {
  buildEmergencyQueue();
  renderEmergency();
  document.getElementById('emergency-overlay').classList.remove('hidden');
}

function renderEmergency() {
  if (emergencyQueue.length === 0) return;
  const e = emergencyQueue[emergencyIndex % emergencyQueue.length];

  document.getElementById('emergency-title').textContent    = e.title;
  document.getElementById('emergency-scenario').textContent = e.scenario;
  document.getElementById('option-a-text').textContent      = e.optionA;
  document.getElementById('option-b-text').textContent      = e.optionB;

  const nextBtn = document.getElementById('emergency-next-btn');
  const isLast  = emergencyIndex >= emergencyQueue.length - 1;
  nextBtn.textContent = isLast ? 'Last Emergency' : 'Next Emergency';
  nextBtn.style.opacity = isLast ? '0.5' : '1';
}

function nextEmergency() {
  if (emergencyIndex < emergencyQueue.length - 1) {
    emergencyIndex++;
    renderEmergency();
  }
}

function closeEmergency() {
  document.getElementById('emergency-overlay').classList.add('hidden');
}
