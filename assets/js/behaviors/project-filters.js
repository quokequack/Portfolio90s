(() => {
  const { pad } = window.PortfolioTV90.utils;

  function initProjectFilters(root) {
    const buttons = root.querySelectorAll('.filtro');
    const cards = root.querySelectorAll('[data-kind]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        let visibleCount = 0;

        buttons.forEach((control) => {
          const active = control === button;
          control.setAttribute('aria-pressed', String(active));
          control.style.background = active ? '#39FF5A' : '#EADFE5';
        });

        cards.forEach((card) => {
          const visible = filter === 'todos' || card.dataset.kind === filter;
          card.style.display = visible ? '' : 'none';
          if (visible)
            card.querySelector('.num').textContent = pad(++visibleCount);
        });
      });
    });
  }

  window.PortfolioTV90.behaviors.initProjectFilters = initProjectFilters;
})();
