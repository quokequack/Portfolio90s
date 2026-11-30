(() => {
  const { components } = window.PortfolioTV90;

  function ScrollProgress() {
    return /* HTML */ `
      <div aria-hidden="true" class="progress" style="position: fixed; top: 0; left: 0; right: 0; height: 8px; z-index: 30; border-bottom: 2px solid #120A0E">
        ${components.ColorBars()}
      </div>
    `;
  }
  function TechMarquee() {
    const track = `<span style="display: inline-flex; gap: 40px; padding-right: 40px">▶ PLAY <span>LARAVEL</span> ◼ <span>VUE.JS</span> ▶▶ <span>PHP</span> ● <span>JAVASCRIPT</span> ⏏ <span>TYPESCRIPT</span> ▶ <span>MYSQL</span> ◀◀ <span>PYTHON</span> ●</span>`;
    return /* HTML */ `
      <div aria-hidden="true" style="background: #2E43D8; color: #FFFFFF; border-top: 2.5px solid #120A0E; border-bottom: 2.5px solid #120A0E; overflow: hidden; padding: 12px 0">
        <div class="marquee vt" style="display: flex; width: max-content; font-size: 34px; white-space: nowrap">
          ${track}
          ${track}
        </div>
      </div>
    `;
  }
  function ColorDivider() {
    return /* HTML */ `
      <div aria-hidden="true" style="height: 72px; border-top: 2.5px solid #120A0E; border-bottom: 2.5px solid #120A0E; overflow: hidden">
        ${components.ColorBars({ animate: true })}
      </div>
    `;
  }
  function Checker({ neon = false } = {}) {
    return /* HTML */ `
      <div aria-hidden="true" class="checker${neon ? ' checker-neon' : ''}"></div>
    `;
  }

  Object.assign(components, {
    ScrollProgress,
    TechMarquee,
    ColorDivider,
    Checker,
  });
})();
