(() => {
  const { components, data } = window.PortfolioTV90;

  function Education() {
    return /* HTML */ `
      <section id="educacao" style="padding: clamp(96px, 11vw, 150px) 0">
        <div class="wrap">
          <p class="reveal" style="margin: 0 0 20px"><span class="osd">CH04 · EDUCAÇÃO</span></p>
          <h2 class="vt rgb reveal" style="margin: 0 0 48px; font-size: clamp(56px, 7vw, 96px); line-height: 0.9">REBOBINANDO OS ESTUDOS</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 36px">

            ${data.education.map(components.EducationCard).join('\n')}

          </div>
        </div>
      </section>
    `;
  }

  Object.assign(components, { Education });
})();
