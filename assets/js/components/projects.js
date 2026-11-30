(() => {
  const { components, data, utils } = window.PortfolioTV90;

  function Projects() {
    return /* HTML */ `
      <section id="projetos" class="dark" style="padding: clamp(96px, 11vw, 150px) 0">
        <div class="wrap">
          <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end; justify-content: space-between; margin-bottom: 56px">
            <div class="reveal">
              <p style="margin: 0 0 20px"><span class="osd">CH02 · PROJETOS</span></p>
              <h2 class="vt rgb" style="margin: 0; font-size: clamp(56px, 7vw, 96px); line-height: 0.9">LOCADORA ALAQUOKE</h2>
              <p style="margin: 12px 0 0; font-size: 17px; color: #D9C6CF">Escolha uma fita — passe o mouse para rebobinar.</p>
            </div>
            <div role="group" aria-label="Filtrar projetos" style="display: flex; flex-wrap: wrap; gap: 10px">
              ${data.filters.map((filter, index) => `<button type="button" class="remote filtro" data-filter="${utils.escapeHtml(filter.value)}" aria-pressed="${index === 0}" style="background: ${index === 0 ? '#39FF5A' : '#EADFE5'}; color: #120A0E">${utils.escapeHtml(filter.label)}</button>`).join('\n')}

            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 40px 28px">

            ${data.projects.map(components.ProjectCard).join('\n')}

          </div>
          <div class="reveal" style="margin-top: 56px; display: flex; justify-content: center">
            <a class="remote" href="https://github.com/quokequack?tab=repositories" target="_blank" rel="noopener noreferrer" style="background: #FFF6FA; color: #120A0E; text-decoration: none">⏏ ver todas as fitas no GitHub</a>
          </div>
        </div>
      </section>
    `;
  }

  Object.assign(components, { Projects });
})();
