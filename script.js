// Animação de entrada nos cards
const featureCards = document.querySelectorAll('.feature-card');

function revealCards() {
  featureCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealCards);
window.addEventListener('load', revealCards);
