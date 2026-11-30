(() => {
  const { components, data } = window.PortfolioTV90;

  function Experience() {
    return /* HTML */ `
      <section id="experiencia" style="padding: clamp(96px, 11vw, 150px) 0; background: #FFB8D6; border-top: 2.5px solid #120A0E">
        <div class="wrap">
          <p class="reveal" style="margin: 0 0 20px"><span class="osd">CH03 · EXPERIÊNCIAS</span></p>
          <h2 class="vt rgb reveal" style="margin: 0 0 48px; font-size: clamp(56px, 7vw, 96px); line-height: 0.9">GRADE DE PROGRAMAÇÃO</h2>
          <div class="tune" style="border: 2.5px solid #120A0E; box-shadow: 8px 8px 0 #120A0E">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding: 14px 28px; background: #2E43D8; color: #FFFFFF; border-bottom: 2.5px solid #120A0E">
              <span class="vt" style="font-size: 26px">TV QUOKE · GUIA</span>
              <span class="vt" style="font-size: 26px">HORÁRIO · PROGRAMA · SINOPSE</span>
            </div>
            ${data.experiences.map((experience, index) => components.ExperienceRow(experience, index === data.experiences.length - 1)).join('\n')}
          </div>
        </div>
      </section>
    `;
  }

  Object.assign(components, { Experience });
})();
