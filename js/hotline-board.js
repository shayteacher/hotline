/* ============================================================
   HOTLINE-BOARD.JS
   Number input → category + subject reveal
   ============================================================ */

function initHotlineBoard() {
  const numInput  = document.getElementById('topic-number');
  const upBtn     = document.getElementById('num-up');
  const downBtn   = document.getElementById('num-down');
  const submitBtn = document.getElementById('topic-submit');
  const againBtn  = document.getElementById('pick-again');

  upBtn.addEventListener('click', () => {
    const v = parseInt(numInput.value) || 1;
    numInput.value = Math.min(100, v + 1);
  });

  downBtn.addEventListener('click', () => {
    const v = parseInt(numInput.value) || 1;
    numInput.value = Math.max(1, v - 1);
  });

  // Allow keyboard entry
  numInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') revealTopic();
  });

  submitBtn.addEventListener('click', revealTopic);
  againBtn.addEventListener('click', resetBoard);
}

function revealTopic() {
  const numInput = document.getElementById('topic-number');
  const num = parseInt(numInput.value);

  if (!num || num < 1 || num > 100) {
    numInput.style.borderColor = 'var(--neon-red)';
    setTimeout(() => numInput.style.borderColor = 'var(--neon-blue)', 1000);
    return;
  }

  const result = getTopicByNumber(num);
  if (!result) return;

  const { category, topic } = result;

  // Populate reveal elements
  const catEl = document.getElementById('reveal-category');
  catEl.textContent = category.name;
  catEl.className = `reveal-category ${category.colorClass}`;

  document.getElementById('reveal-subject').textContent = topic;
  document.getElementById('reveal-vibe').textContent = `The Vibe: ${category.vibe}`;

  // Store globally so Script Lab and Broadcast can access it
  window.activeCategory = category;
  window.activeTopic    = topic;
  window.activeNumber   = num;

  // Switch to reveal state
  document.getElementById('board-picker').classList.add('hidden');
  document.getElementById('board-reveal').classList.remove('hidden');
}

function resetBoard() {
  document.getElementById('board-picker').classList.remove('hidden');
  document.getElementById('board-reveal').classList.add('hidden');
  document.getElementById('topic-number').value = 1;
}
