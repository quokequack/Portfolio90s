(() => {
  const { components } = window.PortfolioTV90;

  function Footer() {
    return /* HTML */ `
      <footer style="margin-top: 112px; border: 2.5px solid #120A0E; box-shadow: 6px 6px 0 #39FF5A; background: #FFF6FA; color: #120A0E">
        <div aria-hidden="true" style="height: 18px; border-bottom: 2.5px solid #120A0E">${components.ColorBars()}</div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px 24px; justify-content: space-between; align-items: center; padding: 12px 20px">
          <p class="vt" style="margin: 0; font-size: 22px">FIM DA TRANSMISSÃO · © 2026 Maria Luísa Alaquoke</p>
          <a href="#topo" class="vt" style="font-size: 22px; color: #120A0E; min-height: 44px; display: inline-flex; align-items: center; text-decoration: none">◀◀ rebobinar ao topo</a>
        </div>
      </footer>
    `;
  }

  Object.assign(components, { Footer });
})();
