(() => {
  const { components, data, utils } = window.PortfolioTV90;

  function Header() {
    return /* HTML */ `
      <header style="position: sticky; top: 0; z-index: 20; padding: 16px 0 12px; background: rgba(255,230,240,0.88); backdrop-filter: blur(10px); border-bottom: 2.5px solid #120A0E">
        <nav class="wrap" aria-label="Canais" style="display: flex; flex-wrap: wrap; gap: 10px 20px; align-items: center; justify-content: space-between">
          <a href="#topo" class="vt" style="font-size: 28px; color: #120A0E; text-decoration: none; min-height: 44px; display: inline-flex; align-items: center; gap: 10px"><span class="blink" style="width: 12px; height: 12px; border-radius: 999px; background: #E0183A; display: inline-block"></span>REC · quokequack</a>
          <div style="display: flex; flex-wrap: wrap; gap: 8px">
            ${data.navigation.map((link) => `<a class="navbtn" href="${utils.escapeHtml(link.href)}">${utils.escapeHtml(link.label)}</a>`).join('\n')}
          </div>
        </nav>
      </header>
    `;
  }

  Object.assign(components, { Header });
})();
