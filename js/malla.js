(function () {
  const cards = document.querySelectorAll('.mod-card');
  const panels = document.querySelectorAll('.panel');
  const hint = document.getElementById('malla-hint');

  function seleccionar(id) {
    cards.forEach(function (card) {
      const activa = card.dataset.target === id;
      card.classList.toggle('selected', activa);
      card.setAttribute('aria-pressed', activa ? 'true' : 'false');
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.id !== id;
    });

    if (hint) hint.hidden = true;

    const abierto = document.getElementById(id);
    if (abierto) abierto.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      seleccionar(card.dataset.target);
    });
  });
})();