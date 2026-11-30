(() => {
  const entities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  // Dados textuais nunca são interpretados como HTML pelos componentes.
  function escapeHtml(value) {
    return String(value).replace(
      /[&<>"']/g,
      (character) => entities[character],
    );
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  Object.assign(window.PortfolioTV90.utils, { escapeHtml, pad });
})();
