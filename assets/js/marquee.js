// ====== marquee.js ======
// Все в DOMContentLoaded, щоб елемент #quoteTrack точно існував
document.addEventListener('DOMContentLoaded', () => {
  // Короткі смішні цитати — редагуй під себе
  const QUOTES = [
    "HODL KONGY, skip therapy",
    "KONGY TO THE MOON, no stops",
    "Buy high, buy higher",
    "Paper hands? Not in this jungle",
    "Chart up, heart up",
    "Only bananas, no bear-nanas",
    "No rug, only hug",
    "One dip = one sip",
    "If lost — blame the lemur",
    "Stonks are just vibes",
    "Toilet-think tank approved",
    "WAGMI (even my cactus)",
    "DYOR, then YOLO",
    "Bears fear cardio",
    "Gas fees = banana tax",
    "KONGY is my coping",
    "ATH? Almost There, Homie",
    "Not financial advice (obviously)",
    "Keep calm & degen on",
    "Up only (eventually)"
  ];

  // Емоджі-розділювачі між фразами
  const SEPS = ["🙈","🪙","🚀","🍌","💎","🔥","😎"];

  const track = document.getElementById('quoteTrack');
  if (!track) return; // захист від дублювань/інших сторінок

  // Допоміжна функція: один «прохід» фраз
  const buildPass = () => {
    const frag = document.createDocumentFragment();
    QUOTES.forEach((q, i) => {
      const item = document.createElement('span');
      item.className = 'q-item';
      item.innerHTML = `<span class="q-sep">${SEPS[i % SEPS.length]}</span> ${q}`;
      frag.appendChild(item);
    });
    return frag;
  };

  // Щоб анімація була безшовною: двічі один і той самий контент
  if (track.childElementCount === 0) {
    track.appendChild(buildPass());
    track.appendChild(buildPass());
  }

  // Якщо екран дуже широкий — підлити ще контенту
  const ensureLength = () => {
    const parentW = track.parentElement?.offsetWidth || 0;
    while (track.scrollWidth < parentW * 1.5) {
      track.appendChild(buildPass());
    }
  };
  ensureLength();
  window.addEventListener('resize', ensureLength);
});
