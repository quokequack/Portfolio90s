(() => {
  const { components, behaviors } = window.PortfolioTV90;
  const root = document.querySelector('.tv90');

  root.innerHTML = [
    components.ScrollProgress(),
    components.Header(),
    components.Hero(),
    components.TechMarquee(),
    components.About(),
    components.Checker(),
    components.Projects(),
    components.Experience(),
    components.ColorDivider(),
    components.Education(),
    components.Checker({ neon: true }),
    components.Contact(),
  ].join('\n');

  behaviors.initClocks(root);
  behaviors.initProjectFilters(root);
})();
