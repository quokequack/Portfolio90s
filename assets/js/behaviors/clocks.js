(() => {
  const { pad } = window.PortfolioTV90.utils;

  function initClocks(root) {
    const timecode = root.querySelector('#timecode');
    const clock = root.querySelector('#clock');
    const start = Date.now();

    function tick() {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      if (timecode) {
        timecode.textContent = `${pad(Math.floor(elapsed / 3600))}:${pad(Math.floor(elapsed / 60) % 60)}:${pad(elapsed % 60)}`;
      }
      const now = new Date();
      if (clock)
        clock.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    }

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }

  window.PortfolioTV90.behaviors.initClocks = initClocks;
})();
