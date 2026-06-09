/* ============================================================
   SPONSOR-MARKET.JS — 15 teams
   ============================================================ */

const sponsorClaims = {};

function initSponsorMarket() {
  const grid = document.getElementById('sponsor-grid');
  if (!grid) return;
  grid.innerHTML = '';

  hotlineSponsors.forEach(sponsor => {
    const card = document.createElement('div');
    card.className = 'sponsor-card';
    card.dataset.id = sponsor.id;
    card.innerHTML = `
      <div class="sponsor-emoji">${sponsor.emoji}</div>
      <div class="sponsor-name">${sponsor.name}</div>
    `;
    card.addEventListener('click', () => openClaimModal(sponsor, card));
    grid.appendChild(card);
  });
}

function openClaimModal(sponsor, card) {
  if (card.classList.contains('claimed')) return;

  const overlay = document.createElement('div');
  overlay.className = 'claim-overlay';

  // 15 team buttons
  const teamBtns = Array.from({length:15}, (_,i) => {
    const t = i + 1;
    return `<button class="team-btn" data-team="${t}">Team ${t}</button>`;
  }).join('');

  overlay.innerHTML = `
    <div class="claim-modal">
      <h3>Claim: ${sponsor.name}</h3>
      <p style="font-size:var(--size-base);color:var(--text-muted);margin-bottom:var(--gap-md)">Which team is claiming this sponsor?</p>
      <div class="team-btn-grid">${teamBtns}</div>
      <button class="claim-cancel">Cancel</button>
    </div>
  `;

  overlay.querySelectorAll('.team-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      claimSponsor(sponsor, card, parseInt(btn.dataset.team));
      document.body.removeChild(overlay);
    });
  });

  overlay.querySelector('.claim-cancel').addEventListener('click', () => {
    document.body.removeChild(overlay);
  });

  document.body.appendChild(overlay);
}

function claimSponsor(sponsor, card, team) {
  sponsorClaims[sponsor.id] = team;
  card.classList.add('claimed');
  const badge = document.createElement('div');
  badge.className = 'claimed-badge';
  badge.innerHTML = `<div class="claimed-text">TEAM ${team}</div>`;
  card.appendChild(badge);
}
