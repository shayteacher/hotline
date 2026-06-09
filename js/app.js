/* ============================================================
   SIGNOFF.JS
   ============================================================ */

function initSignoff() {
  document.getElementById('signoff-btn')?.addEventListener('click', openSignoff);
  document.getElementById('signoff-close-btn')?.addEventListener('click', closeSignoff);
}

function openSignoff() {
  document.getElementById('signoff-overlay').classList.remove('hidden');
}

function closeSignoff() {
  document.getElementById('signoff-overlay').classList.add('hidden');
  // Reset on-air panel
  document.getElementById('on-air-panel').classList.remove('active');
  document.getElementById('on-air-placeholder').classList.remove('hidden');
  document.getElementById('on-air-team').classList.add('hidden');
  window.activeTeam = null;
}


/* ============================================================
   APP.JS — Navigation + boot sequence
   ============================================================ */

function initNav() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const slides  = document.querySelectorAll('.slide');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.slide;

      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      slides.forEach(s => s.classList.remove('active'));

      const target = document.getElementById(targetId);
      if (target) target.classList.add('active');

      // Warm-up is gone the moment any nav tab is clicked — never comes back
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Build emergency pool
  buildEmergencyPool();

  // Navigation
  initNav();

  // Feature modules
  initHotlineBoard();
  initScriptLab();
  initSponsorMarket();
  initSpinWheel();
  initTimer();
  initEmergency();
  initSignoff();

  console.log(
    '%c THE HOTLINE — On Air ',
    'background:#00c8ff;color:#121214;font-weight:bold;font-size:14px;padding:4px 10px;border-radius:4px'
  );
});
