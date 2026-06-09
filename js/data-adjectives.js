/* ============================================================
   DATA-ADJECTIVES.JS — Level 3-5 vocabulary pills
   ============================================================ */

const hotlineAdjectives = [
  "Life-changing",
  "Unbearable",
  "Legendary",
  "Suspicious",
  "Overwhelmingly spicy",
  "Emotionally dangerous",
  "Weirdly satisfying",
  "Absolutely chaotic",
  "Surprisingly addictive",
  "Deeply embarrassing",
  "Historically important",
  "Dangerously cheap",
  "Socially risky",
  "Physically impossible",
  "Unforgettably awkward"
];


/* ============================================================
   DATA-EMERGENCIES.JS
   Emergencies are now stored inside data-categories.js
   per category. This file is kept as a compatibility shim
   and exports a flat array for any module that needs it.
   ============================================================ */

// Built at runtime once data-categories.js is loaded
let allEmergencies = [];

function buildEmergencyPool() {
  allEmergencies = categories.flatMap(cat => cat.emergencies);
}
