(() => {
  const deck = document.querySelector('.deck');
  const turn = (card, on) => { card.classList.toggle('turned', on); card.setAttribute('aria-pressed', on); };
  deck.addEventListener('click', e => { const c = e.target.closest('.flash'); if (c) turn(c, !c.classList.contains('turned')); });
  document.querySelector('.deck-tools').addEventListener('click', e => {
    const what = e.target.dataset.deck; if (!what) return;
    const cards = [...deck.children];
    cards.forEach(c => turn(c, false));
    if (what !== 'shuffle') return;
    for (let i = cards.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [cards[i], cards[j]] = [cards[j], cards[i]]; }
    deck.append(...cards);
  });
})();
